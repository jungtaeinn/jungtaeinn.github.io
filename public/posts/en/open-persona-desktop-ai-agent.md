---
title: "🦊 OpenPersona – Building a desktop AI agent for macOS"
date: "2026-02-19"
excerpt: "A macOS agent with Disney/Pixar-style characters and speech bubbles, from Electron, React and multiple LLMs to plans for RAG and MCP orchestration."
tags: ["AI Agent", "Electron", "React", "TypeScript", "Gemini", "OpenAI", "Zustand", "macOS", "Desktop App", "LLM", "RAG", "MCP"]
category: "Architecture"
featured: true
coverImage: "/images/posts/open-persona/open-persona-cover.png"
---

### 📅 Overview

AI has moved beyond the browser. With models like ChatGPT, Claude and Gemini accessible through APIs, **keeping a personal AI agent on your desktop** is now a practical option.

**OpenPersona** (by TAEINN) is a character-based desktop AI agent that lives in the macOS menu bar. Three Disney/Pixar-style characters chat in speech bubbles at the bottom of the screen. Each has a distinct personality and role. **Felix is a developer**, **Done is a document specialist**, and **Bomi is a planner**.

I built OpenPersona as a **side project**. I’ll walk through the architecture and implementation, then cover my plans for the next version of the orchestration layer using **retrieval-augmented generation (RAG)** and the **Model Context Protocol (MCP)**.

> 💡 **What we’ll cover**
> - Desktop AI agent architecture with Electron and React
> - Designing a multi-LLM router and handling streaming responses
> - Character personas and the state machine
> - Global state management with Zustand
> - Token usage tracking and system monitoring
> - Designing the next generation of orchestration with RAG and MCP

### 🎯 Project overview

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/open-persona/open-persona-screenshot.png" alt="OpenPersona running on macOS with Felix the fox answering in a speech bubble" style="max-width: 100%; height: auto; border-radius: 12px; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);" />
</div>

#### Why a desktop AI agent?

Chatbots often run in a browser and serve external customers. I wanted to build an AI agent for colleagues, with a friendly character interface they could reach easily.

A web chatbot requires switching browser tabs and takes you out of your desktop workflow. What if **the agent could stay on top of your screen so you could ask a question immediately, whatever you were doing**?

How much more useful would it be to open your computer and chat right on the desktop with characters who could act as your personal assistant, Excel expert or development specialist?

I built OpenPersona around four priorities.

- **Always on** — Press `Cmd+Shift+Space` to toggle it instantly and chat over any app.
- **Character-driven** — Talk to characters with distinctive personalities, each bringing something different to the conversation.
- **Multi-LLM** — Switch between providers such as Gemini and OpenAI in real time.
- **Lightweight** — A transparent window and glassmorphism UI keep the desktop experience unobtrusive.

#### Core features

| Feature | Description |
|------|------|
| **Character chat** | Three characters with distinct personalities, roles and speech styles |
| **Speech bubble UI** | Answers appear in a bubble above the character |
| **Facial expressions** | Idle animations such as blinking and smiling |
| **Multi-LLM** | Gemini 2.0 Flash/Pro, GPT-4o/Mini |
| **Token tracking** | Usage and cost per model, plus monthly budget management |
| **System monitor** | CPU and memory tracking and memory leak detection |
| **Glassmorphism UI** | A translucent bottom bar with a blurred background |

### 🏗️ Architecture

OpenPersona uses Electron’s main and renderer processes. Interprocess communication (IPC) separates the LLM services from the UI.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/open-persona/architecture-current.png" alt="OpenPersona architecture showing data flow between Electron’s main and renderer processes, the LLM router and character personas" style="max-width: 100%; height: auto;" />
</div>

#### 📊 Architecture components

**1. Electron Main Process**
- **Role** — Manage the application lifecycle, LLM communication and system resources
- **Core services**
  - `LLMRouter` handles routing across providers and switching models.
  - `TokenTracker` tracks token usage and calculates costs.
  - `MemoryGuard` monitors resident set size (RSS) and shuts down gracefully above 512 MB.
  - `IPC Handlers` coordinate communication between the renderer and main processes.

**2. Electron Renderer Process (React + TypeScript)**
- **Role** — Render the UI and handle user interactions
- **Core components**
  - `CharacterScene` displays the 3D characters and their idle animations.
  - `BubbleChat` provides a chat input built around speech bubbles.
  - `TokenUsagePanel` displays the token usage dashboard.
  - `SystemMonitorPanel` monitors system resources.
  - `Zustand Store` manages global state.

**3. LLM Provider Layer**
- **Role** — Stream responses from external LLM APIs
- **Supported providers**
  - Google Gemini (2.0 Flash, Pro)
  - OpenAI (GPT-4o, GPT-4o Mini)

**4. Character Personas**
- **Role** — Manage system prompts, greetings and error messages for each character
- **The characters**
  - Felix (fox) — A developer with a sly, self-assured way of speaking
  - Done (pig) — A document specialist with a warm, meticulous manner
  - Bomi (rabbit) — A planner who speaks with enthusiasm and energy

### 🔄 Data flow

Here’s how the application processes a message from the user.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/open-persona/data-flow-diagram.png" alt="Sequence diagram of OpenPersona from user input to the character’s speech bubble response" style="max-width: 100%; height: auto;" />
</div>

#### 🔑 How the components communicate

**1. Secure communication over IPC**

I used Electron’s `contextBridge` to let the renderer and main processes communicate safely. I also set `nodeIntegration: false` and `contextIsolation: true` to strengthen isolation.

**2. Streaming responses**

The LLM streams the response in chunks, and IPC forwards each chunk to the renderer. Users see the answer take shape in real time.

**3. Agent state machine**

```
idle → listening → thinking → responding → done → idle
```

Every state transition changes the character’s expression and animation, making the conversation feel more alive.

### 💻 Implementation details

#### 🔀 Multi-LLM Router

At the heart of OpenPersona is a router that can **switch dynamically between multiple LLM providers**.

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
      yield { text: 'No LLM provider has been configured.', done: true };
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

The `LLMProvider` interface lets you register any provider like a plugin.

```typescript
export interface LLMProvider {
  readonly name: string;
  readonly models: ModelInfo[];
  chat(params: ChatParams): AsyncGenerator<StreamChunk>;
  dispose(): Promise<void>;
}
```

#### 🎭 The character persona system

Each character has its own **system prompt**, **greeting** and **error messages** to keep its personality consistent.

```typescript
export const CHARACTER_PERSONAS: Record<string, CharacterPersona> = {
  fox: {
    id: 'fox',
    systemPrompt: [
      'You are Felix, a fox who works as an AI developer.',
      'Be sly and playful, and speak with the confidence of a skilled developer.',
      'Work phrases like "you see," "heh heh" and "yours truly" naturally into your replies.',
    ].join(' '),
    greeting: 'Heh heh, what are you curious about? Yours truly has the answers 😏',
    copyMessages: [
      'Heh heh, copied that, did you? 😏',
      'Copying an answer from yours truly? You have good taste 👆',
    ],
    errorMessages: {
      quota: 'Heh, sorry, looks like we’re out of credits 😏💸',
      network: 'Hmm, is your connection a little shaky? 😏🌐',
      default: 'Oops, something went wrong. Shall we try again? 😏',
    },
  },
  // Settings for the pig, rabbit and other characters...
};
```

Even error messages vary by character, so the personality comes through when something goes wrong.

```typescript
function convertErrorMessage(raw: string, characterId: string): string {
  const { errorMessages } = getPersona(characterId);
  if (raw.includes('429') || raw.includes('quota')) {
    return errorMessages.quota;
  }
  if (raw.includes('network') || raw.includes('ENOTFOUND')) {
    return errorMessages.network;
  }
  return errorMessages.default;
}
```

#### 🗃️ State management with Zustand

I use Zustand for global state management while keeping **a separate conversation history for each character**.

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

Switching characters automatically loads the corresponding history. The main process also retains up to 50 entries to provide context to the LLM.

#### 📡 The IPC communication hub

The IPC handlers in the main process manage all communication, including chat, model switching, token tracking and system monitoring.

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

#### 📊 Tracking token usage

The app tracks token usage for every LLM call and calculates costs per model. Users can set a monthly budget to keep spending under control.

- Usage statistics for **today and the current month**
- Token usage broken down **by model**
- A **monthly budget** gauge with warnings
- Persistent storage in a **JSON file**

#### 🛡️ Detecting memory leaks

`MemoryGuard` checks RSS memory every 30 seconds. If it exceeds 512 MB, the app alerts the user and shuts down gracefully. This helps keep the app stable when it runs for long periods.

### 🎨 UI and UX design

#### Glassmorphism

I applied **CSS glassmorphism** to a transparent, frameless window (`transparent: true`, `frame: false`) to make the interface appear to float naturally above the desktop.

- `backdrop-filter: blur()` creates the translucent blur effect.
- `alwaysOnTop: true` keeps the window above other apps.
- `setVisibleOnAllWorkspaces(true)` makes the agent available in every desktop Space.

#### Animating facial expressions

At random intervals of 25 to 55 seconds, each character switches between **blinking (blink)** and **smiling (happy)** overlays. Layering transparent PNGs over the base image makes the changes in expression feel natural.

#### Dynamic window resizing

The window automatically resizes when the chat panel opens or closes.

```typescript
function resizeWindow(chatOpen: boolean) {
  if (chatOpen) {
    electronAPI.send('window:resize', { width: 600, height: 750 });
  } else {
    electronAPI.send('window:resize', { width: 600, height: 480 });
  }
}
```

### 🎬 Demo

Here’s what it looks like to chat with the characters in OpenPersona.

<video controls style="width: 100%; max-width: 800px; margin: 2rem auto; display: block; border-radius: 12px; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);">
  <source src="/images/posts/open-persona/open-persona-demo.mov" type="video/mp4">
  Your browser doesn’t support the video element.
</video>

**Example scenarios**

1. **Asking Felix a development question**
   ```
   User: "How can I optimize useEffect in React?"
   Felix: "Heh heh, leave it to yours truly! Optimizing useEffect, you say? Well, you see…" 😏
   ```

2. **Asking Done to create a document**
   ```
   User: "Make me a weekly report template."
   Done: "Hi there! I’d love to help you put that report template together. Hehe!" 🐷📄
   ```

3. **Asking Bomi for ideas**
   ```
   User: "Help me brainstorm ideas for a new feature."
   Bomi: "Hop, hop! Of course I’ve got some great ideas for you!" 🥕✨
   ```

4. **Switching models**
   ```
   System tray → Switch between Gemini 2.0 Flash and GPT-4o in real time
   ```

### 🔮 Next-generation architecture with RAG and MCP orchestration

OpenPersona v1 focuses on direct conversations with LLMs. For **v2, I plan to integrate RAG and MCP around a central AI Agent Orchestrator** to give the agent much broader capabilities.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/open-persona/architecture-future-rag-mcp.png" alt="Proposed architecture for OpenPersona v2.0 showing how RAG and MCP orchestration extend the agent" style="max-width: 100%; height: auto;" />
</div>

#### 🧠 AI Agent Orchestrator

The heart of v2 is the **AI Agent Orchestrator**. It analyzes the user’s request and combines the right tools and context to produce the best response it can.

| Component | Responsibility |
|-----------|------|
| **Intent Classifier** | Classify the user’s intent and decide how to process the request |
| **Task Planner** | Break complex requests into a sequence of tasks |
| **Context Manager** | Manage conversation history and RAG results together |
| **Response Synthesizer** | Combine the collected information in the character’s voice |

#### 📚 The retrieval-augmented generation (RAG) pipeline

The RAG pipeline supplies **domain-specific context** beyond what the LLM already knows.

```
User question → Embedding Model → Vector Store search
     → Retrieve relevant documents → Context Enrichment → Send to the LLM
```

**Core components**
- **Embedding Model** converts user questions and documents into vectors.
- **Vector Store** (Pinecone/ChromaDB) stores document vectors and runs similarity searches.
- **Document Loader** loads documents in different formats and splits them into chunks.
- **Semantic Search** retrieves relevant context by comparing meaning.

**Use cases**
- Index the project codebase so Felix, the developer, can answer questions about the code accurately.
- Index company documents so Done, the document specialist, can explain internal policies and guidelines accurately.
- Index planning documents so Bomi, the planner, can assess project status and make plans.

#### 🔌 Integrating the Model Context Protocol (MCP)

[MCP](https://modelcontextprotocol.io/) gives AI agents a standard way to connect to external tools and services. OpenPersona v2 will use an MCP client to connect to a variety of MCP servers.

**MCP integration architecture**
- **MCP Client** — Runs inside the orchestrator and manages tools and resources
- **Tool Registry** — Dynamically maintains the list of available tools
- **Resource Manager** — Handles access to external resources and caches them

**Planned MCP server connections**

| MCP server | Role |
|----------|------|
| **File System MCP** | Read and write local files and browse directories |
| **Database MCP** | Run database queries and inspect schemas |
| **Web Search MCP** | Search the web in real time for up-to-date information |
| **Custom Tools MCP** | Connect to internal APIs, CI/CD, Jira and other custom tools |

**An example of MCP in action**
```
User: "Felix, help me tidy up the dependencies in this project’s package.json."

Orchestrator workflow:
1. Classify intent → "File operations + code analysis"
2. File System MCP → Read package.json
3. RAG → Load project context
4. LLM → Analyze dependencies and suggest cleanup
5. Synthesize a response in Felix’s voice
```

#### 🔄 Orchestration data flow

Here’s the complete data flow for v2.

```
User question
    ↓
[AI Agent Orchestrator]
    ├── Intent Classifier → Classify the request
    ├── RAG Pipeline → Retrieve relevant context
    ├── MCP Client → Run the required tools
    └── Context Manager → Combine all information
    ↓
[Multi-LLM Routing]
    ├── Google Gemini
    ├── OpenAI GPT-4o
    └── Anthropic Claude (planned)
    ↓
[Response Synthesizer]
    └── Generate a response in the character’s voice
    ↓
Display in the character’s speech bubble
```

### 🛠️ Project structure

```
src/
├── main/                        # Electron main process
│   ├── main.ts                  # App entry point, window and tray
│   ├── tray.ts                  # System tray menu
│   ├── ipc-handlers.ts          # IPC communication hub
│   └── services/
│       ├── llm/
│       │   ├── llm-router.ts    # Multi-provider LLM router
│       │   ├── gemini-provider.ts
│       │   ├── openai-provider.ts
│       │   └── types.ts
│       ├── token-tracker.ts     # Token usage tracking
│       └── memory-guard.ts      # Memory leak detection
├── renderer/                    # Electron renderer
│   ├── App.tsx                  # Root layout
│   ├── components/
│   │   ├── chat/BubbleChat.tsx
│   │   ├── scene/CharacterScene.tsx
│   │   └── panel/
│   │       ├── TokenUsagePanel.tsx
│   │       └── SystemMonitorPanel.tsx
│   ├── hooks/
│   │   ├── use-agent.ts
│   │   └── use-chat.ts
│   └── stores/agent-store.ts
├── preload/preload.ts           # IPC bridge
└── shared/
    ├── types.ts
    └── character-personas.ts    # Character personas
```

### 🛠️ Development environment

#### Tech stack

| Area | Technology |
|------|------|
| Framework | Electron 34 + Electron Forge |
| UI | React 18 + TypeScript 5.7 |
| State management | Zustand 5 |
| LLM | Google Gemini (`@google/genai`), OpenAI (`openai`) |
| Build | Webpack 5 |
| Styling | CSS (glassmorphism and CSS animations) |

#### Installation and startup

```bash
# 1. Install dependencies
pnpm install

# 2. Set environment variables
cat > .env << EOF
GEMINI_API_KEY=your_gemini_api_key
OPENAI_API_KEY=your_openai_api_key  # Optional
EOF

# 3. Start development mode
pnpm start

# 4. Build the macOS .dmg
pnpm make
```

#### Keyboard shortcuts

| Shortcut | Action |
|--------|------|
| `Cmd+Shift+Space` | Show or hide characters |
| `Enter` | Send a message |
| `Esc` | Close the chat |

### ✨ Key design principles

#### 🎯 1. Separation of concerns

The main process handles LLM communication and system resources. The renderer handles the UI and user interactions. The two communicate exclusively through IPC.

#### 🔧 2. Plugin architecture

The `LLMProvider` interface makes it easy to add a new LLM provider. Adding a character is as simple as adding an entry to `character-personas.ts`.

#### 🛡️ 3. Security first

I set `contextIsolation: true` and `nodeIntegration: false` to strengthen renderer isolation. Only the main process can access API keys.

#### 📈 4. Observability

Token tracking, system memory monitoring and memory leak detection let us observe application health in real time.

### 🎉 Wrapping up

OpenPersona explores **what an AI agent can look like on the desktop**. My goal is **a practical and enjoyable AI experience** that combines natural conversations with distinctive characters, support for multiple LLMs and systematic monitoring.

In particular, the **RAG and MCP orchestration architecture** planned for v2 will be key to developing these conversational characters into **agents that use real tools and give accurate answers grounded in domain knowledge**.

#### 💭 Roadmap

- **v2.0 — AI Agent Orchestrator** for centralized intent classification, task planning and context management
- **v2.1 — RAG pipeline** for domain-specific context from a vector store
- **v2.2 — MCP integration** for external tools including the file system, databases and web search
- **v2.3 — Multi-agent collaboration** with task delegation and collaborative workflows between characters
- **v3.0 — Cross-platform support** for Windows and Linux

---

> 🙏 **Thank you**
>
> OpenPersona is open source. I welcome contributions and feedback from anyone interested in the project. I hope this post helps people who want to build desktop AI agents. Thanks for reading.

---

## 🔗 Related links

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; margin: 1.5rem 0 1rem 0;">

<div style="background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); border-radius: 12px; padding: 1.25rem; color: white; box-shadow: 0 4px 12px rgba(249, 115, 22, 0.2);">
  <div style="display: flex; align-items: center; margin-bottom: 0.4rem;">
    <span style="font-size: 1.4rem; margin-right: 0.6rem;">🦊</span>
    <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600;">OpenPersona GitHub</h3>
  </div>
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">Project source code and documentation</p>
  <a href="https://github.com/jungtaeinn/open-persona"
     target="_blank"
     rel="noopener noreferrer"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Visit GitHub →
  </a>
</div>

<div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); border-radius: 12px; padding: 1.25rem; color: white; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);">
  <div style="display: flex; align-items: center; margin-bottom: 0.4rem;">
    <span style="font-size: 1.4rem; margin-right: 0.6rem;">⚡</span>
    <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600;">Electron Forge</h3>
  </div>
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">Tools for building and distributing Electron apps</p>
  <a href="https://www.electronforge.io/"
     target="_blank"
     rel="noopener noreferrer"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Visit website →
  </a>
</div>

<div style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); border-radius: 12px; padding: 1.25rem; color: white; box-shadow: 0 4px 12px rgba(139, 92, 246, 0.2);">
  <div style="display: flex; align-items: center; margin-bottom: 0.4rem;">
    <span style="font-size: 1.4rem; margin-right: 0.6rem;">🔌</span>
    <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600;">Model Context Protocol</h3>
  </div>
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">A standard protocol connecting AI agents to external tools</p>
  <a href="https://modelcontextprotocol.io/"
     target="_blank"
     rel="noopener noreferrer"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Visit website →
  </a>
</div>

</div>

## 🏷️ Tags

<div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 1rem 0 0.5rem 0;">

<span style="background: linear-gradient(135deg, #f97316, #ea580c); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(249, 115, 22, 0.2);">#ai_agent</span>

<span style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);">#electron</span>

<span style="background: linear-gradient(135deg, #06b6d4, #0891b2); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(6, 182, 212, 0.2);">#react</span>

<span style="background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(139, 92, 246, 0.2);">#typescript</span>

<span style="background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);">#gemini</span>

<span style="background: linear-gradient(135deg, #10a37f, #0d8c6f); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(16, 163, 127, 0.2);">#openai</span>

<span style="background: linear-gradient(135deg, #f59e0b, #d97706); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(245, 158, 11, 0.2);">#zustand</span>

<span style="background: linear-gradient(135deg, #ec4899, #db2777); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(236, 72, 153, 0.2);">#rag</span>

<span style="background: linear-gradient(135deg, #ef4444, #dc2626); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(239, 68, 68, 0.2);">#mcp</span>

<span style="background: linear-gradient(135deg, #84cc16, #65a30d); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(132, 204, 22, 0.2);">#desktop_app</span>

</div>
