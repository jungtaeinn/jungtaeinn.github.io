---
title: "Building OpenPersona, a desktop AI agent for macOS"
date: "2026-02-19"
excerpt: "Inside an Electron app with three characters, separate conversation histories, streaming responses and a choice of language models."
tags: ["AI Agent", "Electron", "React", "TypeScript", "Gemini", "OpenAI", "Zustand", "macOS", "Desktop App", "LLM", "RAG", "MCP"]
category: "Architecture"
featured: true
coverImage: "/images/posts/open-persona/open-persona-cover.png"
---

## Why a desktop agent?

I wanted an assistant I could call up while working without losing my place in another application. OpenPersona lives in a small transparent window on the Mac. A keyboard shortcut brings it forward, a character answers in a speech bubble and I can dismiss the chat when I’m finished.

<figure>
  <img src="/images/posts/open-persona/open-persona-screenshot.png" alt="Felix answering a question in the macOS desktop app" loading="lazy" />
  <figcaption>Felix answering a question in the macOS desktop app</figcaption>
</figure>

Felix the fox helps with development, Done the pig specializes in spreadsheets and Bomi the rabbit handles translation. Switching characters also switches conversations. The personality is visible, but the more consequential design decision is what state each character gets to keep.

## Dividing the work between processes

<figure>
  <img src="/images/posts/open-persona/architecture-current.png" alt="Responsibilities of the main process, preload bridge and renderer" loading="lazy" />
  <figcaption>Responsibilities of the main process, preload bridge and renderer</figcaption>
</figure>

The Electron main process owns the window, shortcuts, model clients and system resources. The renderer uses React and Zustand to draw the character, chat and settings. A preload bridge exposes the IPC operations the interface needs. Credentials and provider calls stay in the main process.

<figure>
  <img src="/images/posts/open-persona/data-flow-diagram.png" alt="Streaming a reply from the model to the character’s speech bubble" loading="lazy" />
  <figcaption>Streaming a reply from the model to the character’s speech bubble</figcaption>
</figure>

A message travels through the bridge to the main process. The router selects a provider and sends the character’s instructions plus recent conversation history. Response chunks travel back as they arrive so the speech bubble can update progressively.

```
idle → listening → thinking → responding → done → idle
```

## Implementation notes

### Routing between models

A common interface lets the rest of the application handle a response stream the same way for Gemini and OpenAI.

```typescript
export interface LLMProvider {
  readonly name: string;
  readonly models: ModelInfo[];
  chat(params: ChatParams): AsyncGenerator<StreamChunk>;
  dispose(): Promise<void>;
}
```

```typescript
export class LLMRouter {
  private providers = new Map<string, LLMProvider>();
  private activeProvider = 'openai';
  private activeModel = 'gpt-4o';

  register(provider: LLMProvider): void {
    this.providers.set(provider.name, provider);
    if (this.providers.size === 1) {
      this.activeProvider = provider.name;
      this.activeModel = provider.models[0]?.id ?? '';
    }
  }

  switchModel(provider: string, model: string): void {
    if (!this.providers.has(provider)) return;
    this.activeProvider = provider;
    this.activeModel = model;
  }

  async *chat(
    messages: MessageInput[],
    tools?: ToolDefinition[],
  ): AsyncGenerator<StreamChunk> {
    const provider = this.providers.get(this.activeProvider);
    if (!provider) {
      yield { text: 'No LLM provider configured.', done: true };
      return;
    }
    yield* provider.chat({
      model: this.activeModel,
      messages,
      tools,
      stream: true,
    });
  }
}
```

### Keeping each character consistent

A persona combines expertise with a tone of voice. I also translate provider errors into feedback the character can give the user. A service failure shouldn’t force the person reading a speech bubble to decipher an SDK error.

```typescript
export const CHARACTER_PERSONAS: Record<string, CharacterPersona> = {
  fox: {
    id: 'fox',
    systemPrompt: [
      'You are Felix, a fox and an AI developer.',
      'Speak with the playful confidence of an experienced developer.',
      'Use a little wit and an occasional chuckle.',
    ].join(' '),
    greeting: 'What are you curious about? I’ve got you. 😏',
    copyMessages: [
      'Heh, copied that one, did you? 😏',
      'Nice choice of answer to copy! 👆',
    ],
    errorMessages: {
      quota: 'Looks like we’re out of credits! 😏💸',
      network: 'Hmm, the connection looks a little shaky. 😏🌐',
      default: 'Something went wrong. Shall we try again? 😏',
    },
  },

};
```

### Conversation state

Switching a character restores its own history. The main process retains up to 50 history entries for context, while the renderer tracks the active character and the visible chat state.

```typescript
const useAgentStore = create<AgentStore>((set) => ({
  state: 'idle',
  messagesByCharacter: {},
  characters: DEFAULT_CHARACTERS,
  activeCharacter: DEFAULT_CHARACTERS[1],

  addMessage: (message) =>
    set((s) => {
      const charId = s.activeCharacter.id;
      const prev = s.messagesByCharacter[charId] ?? [];
      const next = [...prev, message];
      return {
        messagesByCharacter: {
          ...s.messagesByCharacter,
          [charId]: next.length > 100 ? next.slice(-100) : next,
        },
      };
    }),

  appendToLastAssistant: (text) =>
    set((s) => {
      const charId = s.activeCharacter.id;
      const msgs = [...(s.messagesByCharacter[charId] ?? [])];
      const last = msgs[msgs.length - 1];
      if (last?.role === 'assistant') {
        msgs[msgs.length - 1] = { ...last, content: last.content + text };
      }
      return {
        messagesByCharacter: { ...s.messagesByCharacter, [charId]: msgs },
      };
    }),
}));
```

### IPC and observability

I collected the handlers in one place to make it easier to see which operations cross the process boundary.

```typescript
export function registerIpcHandlers(
  win: BrowserWindow,
  router: LLMRouter,
  tokenTracker: TokenTracker,
): void {
  ipcMain.on('chat:send', async (_event, data) => {
    const history = getHistory(currentCharacterId);
    const persona = getPersona(currentCharacterId);
    const messages = [
      { role: 'system' as const, content: persona.systemPrompt },
      ...history.map((m) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    ];

    for await (const chunk of router.chat(messages)) {
      if (chunk.text) {
        win.webContents.send('chat:stream', {
          chunk: chunk.text,
          done: false,
        });
      }
      if (chunk.done && chunk.usage) {
        const activeModel = router.getActiveModel();
        tokenTracker.record(
          activeModel.provider,
          activeModel.id,
          chunk.usage,
        );
      }
    }
  });
}
```

The app tracks token use and watches memory. MemoryGuard checks resident memory every 30 seconds. If it exceeds 512 MB, the app notifies the user and shuts down gracefully. That matters for a desktop companion that can stay open for hours.

## Designing the window

A translucent panel keeps the conversation legible while leaving the surrounding desktop visible. Transparent overlays change facial expressions at randomized intervals of 25 to 55 seconds. I resize the window when chat opens so a hidden panel doesn’t occupy space over the user’s other apps.

```typescript
function resizeWindow(chatOpen: boolean) {
  if (chatOpen) {
    electronAPI.send('window:resize', { width: 600, height: 750 });
  } else {
    electronAPI.send('window:resize', { width: 600, height: 480 });
  }
}
```

<video controls style="width: 100%; max-width: 800px; margin: 2rem auto; display: block; border-radius: 12px; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);">
  <source src="/images/posts/open-persona/open-persona-demo.mov" type="video/mp4">

</video>

## Where I wanted to take version two

The first version sends a request directly to a model. That works well for general questions, but Done needs more specific knowledge to explain spreadsheet edge cases. I sketched a design with an orchestrator between the interface and the models.

<figure>
  <img src="/images/posts/open-persona/architecture-future-rag-mcp.png" alt="The proposed orchestration layer with retrieval and MCP tools" loading="lazy" />
  <figcaption>The proposed orchestration layer with retrieval and MCP tools</figcaption>
</figure>

The orchestrator would classify intent, plan tasks, combine conversation history with retrieved passages and synthesize a response in the selected voice. Retrieval would give each character a specialist library. MCP would provide a path to file, database, search and custom tools.

## Project setup

I used Electron 34 and Electron Forge, React 18, TypeScript 5.7, Zustand 5 and Webpack 5. The model adapters use the Gemini and OpenAI SDKs.

```bash

pnpm install

cat > .env << EOF
GEMINI_API_KEY=your_gemini_api_key
OPENAI_API_KEY=your_openai_api_key
EOF

pnpm start

pnpm make
```

| Shortcut | Action |
| --- | --- |
| Cmd + Shift + Space | Show or hide the character |
| Enter | Send a message |
| Esc | Close chat |

Keeping the interface, model providers and privileged system operations separate made it possible to change one without rewriting the others. The next step was to put the retrieval design to work.

[Continue to OpenPersona v2](/en/posts/open-persona-v2-rag-orchestration/)

## Further reading

- <a href="https://github.com/jungtaeinn/open-persona" target="_blank" rel="noopener noreferrer">OpenPersona source code</a>
- <a href="https://www.electronforge.io/" target="_blank" rel="noopener noreferrer">Electron Forge</a>
- <a href="https://modelcontextprotocol.io/" target="_blank" rel="noopener noreferrer">Model Context Protocol</a>
