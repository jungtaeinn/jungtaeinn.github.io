---
title: "🧠 OpenPersona v2.0 — Building the RAG pipeline and orchestrating AI agents"
date: "2026-02-23"
excerpt: "OpenPersona v2.0 code for Vectra vector and BM25 search, RRF, LLM reranking, intent classification, model selection and the tool call loop."
tags: ["AI Agent", "RAG", "Orchestration", "Electron", "TypeScript", "Gemini", "Vector Search", "BM25", "Reranking", "LLM"]
category: "Architecture"
featured: true
coverImage: "/images/posts/open-persona-v2/cover.png"
---

### 📅 Overview

I ended [my previous post](/en/posts/open-persona-desktop-ai-agent/) on OpenPersona v1’s architecture with this plan.

> “For v2, I plan to integrate RAG and MCP around a central AI Agent Orchestrator to give the agent much broader capabilities.”

And I did it. **3,917 lines of code added across 35 changed files** turned v1’s simple chatbot into **an AI agent that retrieves knowledge, recognizes intent and runs tools**.

Let’s walk through that journey. I’ll use code and analogies to answer questions like “What’s RAG?”, “Why run two kinds of search?” and “What does reranking mean?”

> 💡 **What we’ll cover**
> - Designing and implementing a retrieval-augmented generation (RAG) pipeline
> - Hybrid search combining semantic vector search with BM25 keyword search
> - Merging search results with Reciprocal Rank Fusion (RRF)
> - Lightweight LLM reranking with Gemini Flash
> - Structure-aware chunking and token optimization
> - The AI Agent Orchestrator, from intent classification to model selection and the tool call loop

### 🏗️ The v2.0 architecture

Let’s start with the big picture. In v1, user messages went straight to the LLM. In v2, **the orchestrator acts as a central hub** that coordinates every request.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/open-persona-v2/architecture-v2.png" alt="OpenPersona v2.0 architecture showing the RAG pipeline and AI Agent Orchestrator" style="max-width: 100%; height: auto;" />
</div>

Compared with v1, the architecture adds **four new layers** before a message reaches the LLM.

| Component | Role |
|------|------|
| **Intent Classifier** | Determines whether the user wants a translation, code review, file operation or something else |
| **RAG Engine** | Retrieves relevant information from each character’s specialist knowledge base and passes it to the LLM |
| **Model Selector** | Dynamically chooses the best LLM for the user’s intent |
| **Tool Registry** | Manages 11 tools, including file system operations and Excel reading and writing |

Ask Felix the fox about code and he draws on **React and TypeScript knowledge**. Ask Done the pig about Excel and the answer draws on **Excel functions and pivot tables**. Ask Bomi the rabbit to translate something and she uses **translation patterns and tone guides**. One pipeline gives each character a completely different area of expertise.

---

### 🔍 Following two real queries through the RAG pipeline

It’s easier to see the process in action. Let’s trace two actual queries step by step.

#### Example 1. “🐷 Done, how do I use VLOOKUP in Excel?”

**Step 1 — Classify the intent**

When the orchestrator receives a message, the Intent Classifier runs first. The original query was “엑셀에서 VLOOKUP 사용법 알려줘.”

```typescript
// intent-classifier.ts — Match keyword patterns
const KEYWORD_RULES = [
  { pattern: /어떻게|방법|사용법|문법|함수|API/i,
    type: 'knowledge_query', needsKnowledge: true, needsTool: false },
  // ...
];

// "사용법" (how to use) matches → classify as knowledge_query
// The character is pig (Done), so infer category: 'excel'
```

Result: `{ type: 'knowledge_query', category: 'excel', needsKnowledge: true, confidence: 0.9 }`

**Step 2 — Retrieve knowledge with RAG (the key step!)**

Because `needsKnowledge: true`, the RAG Engine searches the pig character’s knowledge index for “VLOOKUP 사용법” (“how to use VLOOKUP”).

```
[Search scope] pig/excel/functions.md, pig/excel/advanced-formulas.md ...
[Semantic search] Top 10 chunks closest in meaning to "how to use VLOOKUP"
[Keyword search] Top 10 chunks containing the exact term "VLOOKUP"
[RRF fusion] Merge the two result sets into a final top 10
[LLM reranking] Gemini Flash selects the 5 most relevant chunks from the top 10
```

The resulting context looks like this.

```
[1] ## The VLOOKUP function
    Basic syntax: =VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])
    Parameters: ...
[2] ## VLOOKUP vs INDEX/MATCH
    VLOOKUP searches only from left to right, while INDEX/MATCH works in both directions...
[3] ## Advanced usage — approximate matches and wildcards
    ...
```

**Step 3 — Inject context**

The Context Builder inserts the retrieved context into the system prompt.

```
[System Prompt]
You are Done, a pig character and AI document specialist...

--- Reference knowledge (RAG) ---
Use the following relevant expert knowledge when answering.
If it doesn’t cover something, be honest about what you don’t know.

[1] ## The VLOOKUP function
    Basic syntax: =VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])...
[2] ## VLOOKUP vs INDEX/MATCH...
--- End of reference knowledge ---
```

**Step 4 — Generate the LLM response**

The LLM combines Done’s personality with specialist knowledge of VLOOKUP.

```
"Hi there! Let me show you how to use VLOOKUP! Hehe 🐷

VLOOKUP is a function that finds the value you want in a table!
The basic syntax is =VLOOKUP(lookup_value, table_array, col_index_num, range_lookup)..."
```

Without RAG, the LLM would probably give a generic explanation of VLOOKUP. With RAG, it draws on **the exact syntax and tips from the Excel documents in Done’s knowledge base**.

---

#### Example 2. “🐰 Bomi, how do you say ‘Hello, Taeinn Jung’ in Japanese?”

The same pipeline produces a completely different result.

**Step 1 — Classify the intent**

```typescript
// "일본어로" (in Japanese) matches → translation intent
{ pattern: /한국어로|영어로|일본어로|중국어로/i,
  type: 'translation', needsKnowledge: true, needsTool: false }

// Character rabbit (Bomi) + "일본어" (Japanese) → category: 'ja-ko'
```

Result: `{ type: 'translation', category: 'ja-ko', needsKnowledge: true, confidence: 0.9 }`

**Step 2 — Retrieve knowledge with RAG**

This time, we search the rabbit character’s `ja-ko` category.

```
[Search scope] rabbit/ja-ko/translation-patterns.md, rabbit/style-guides/tone-guide.md
[Hybrid search → RRF → reranking]
```

Here’s the retrieved context.

```
[1] ## Using similarities in word order
    Japanese and Korean share subject–object–verb (SOV) word order.
    Particle equivalents: は→은/는, が→이/가, を→을/를...
[2] ## Converting polite forms
    ~です → ~입니다/~이에요
    ~ます → ~합니다/~해요...
[3] ## Cultural nuances
    よろしくお願いします → "잘 부탁드립니다" (I look forward to working with you)...
```

**Step 3 — Inject context and generate the LLM response**

Here’s how Bomi’s lively personality comes through in an answer informed by Japanese translation knowledge.

```
"Hop, hop! Of course I can help with Japanese! 🥕✨

Here’s how to say '정태인 안녕하세요' (Hello, Taeinn Jung) in Japanese:
정태인(チョン・テイン)さん、こんにちは

By the way, when greeting someone in Japanese, it’s polite to add 'さん'
after their name. In a more formal setting, you can also use '様(さま)'!"
```

**The key point** is that the same RAG pipeline searched **entirely different knowledge bases**. Done consulted an Excel function guide. Bomi used Japanese translation patterns. That’s the essence of specialist RAG for each character.

---

### 📚 A closer look at the RAG pipeline

Let’s examine each stage with the code.

#### 1. Document ingestion — the document loader

RAG starts with reading documents. OpenPersona has a unified loader that parses a range of formats.

```typescript
// document-loader/index.ts
export async function loadDocument(filePath: string): Promise<ParsedDocument> {
  const ext = path.extname(filePath).toLowerCase();

  switch (ext) {
    case '.xlsx': case '.xls': return loadExcel(filePath);
    case '.docx':               return loadDocx(filePath);
    case '.md': case '.txt':    return loadTextFile(filePath, ext);
    case '.json':               return loadJsonFile(filePath);
    default: throw new Error(`Unsupported file format: ${ext}`);
  }
}
```

The loader splits Excel files into sections **by worksheet** and converts them to Markdown tables. For Word documents, it uses Mammoth to generate HTML and then cleans it up into Markdown. Every document enters the chunking pipeline in the same `ParsedDocument` format.

#### 2. The structure-aware chunker — splitting documents intelligently

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/open-persona-v2/rag-chunking-process.png" alt="Structure-aware chunking from document boundaries through 500-token chunks with a 50-token overlap to storage in Vectra" style="max-width: 100%; height: auto; border-radius: 12px;" />
</div>

Embedding an entire document in one piece isn’t practical. The LLM has a limited context window, and precise retrieval requires chunks of the right size.

OpenPersona’s chunker splits the text **while respecting the document’s structure**.

```typescript
// chunker.ts
const DEFAULT_CONFIG: ChunkerConfig = {
  maxTokens: 500,     // Maximum of 500 tokens per chunk
  overlapTokens: 50,  // 50 tokens of overlap between consecutive chunks
};
```

**Why 500 tokens?**
- Too small (100 tokens) and a retrieved chunk may lack the context to make sense.
- Too large (2,000 tokens) and retrieval loses precision while wasting space in the LLM’s context window.
- At 500 tokens, a chunk is **large enough to explain one concept and focused enough for precise retrieval**.

**Why overlap by 50 tokens?**

Here’s what happens if you split the text without overlap.

```
[Chunk 1] "...VLOOKUP can only search from left to right."
[Chunk 2] "To work around this limitation, combine INDEX and MATCH."
```

If we retrieve only chunk 2, what limitation are we talking about? Here’s the same example with 50 tokens of overlap.

```
[Chunk 2] "...VLOOKUP can only search from left to right.
          To work around this limitation, combine INDEX and MATCH."
```

The end of the preceding chunk appears at the start of the next, **preserving the context**.

Splitting works in three stages.

```typescript
// First pass: Split sections at structural boundaries (headings and worksheets)
export function splitMarkdownIntoSections(content: string): DocumentSection[] {
  // Split at ## headings
  for (const line of lines) {
    if (line.match(/^#{1,3}\s+/)) {
      // Start a new section
    }
  }
}

// Second pass: Split sections over 500 tokens at paragraph boundaries (\\n\\n) with overlap
function splitWithOverlap(text: string, maxTokens: number, overlapTokens: number): string[] {
  const paragraphs = text.split(/\n\n+/);
  // Respect paragraph boundaries and apply overlap
}

// Third pass: If one paragraph exceeds 500 tokens, break it into sentences
function splitLongParagraph(text: string, maxTokens: number): string[] {
  const sentences = text.split(/(?<=[.!?。！？])\s+/);
  // Split at sentence boundaries
}
```

The **token estimation** function is interesting too. I reduced dependencies by using an empirical ratio in place of an exact tokenizer such as tiktoken.

```typescript
export function estimateTokens(text: string): number {
  if (!text) return 0;
  const koreanChars = (text.match(/[\uAC00-\uD7AF]/g) || []).length;
  // Use 2 chars/token for at least 30% Korean text, otherwise 3 chars/token
  const ratio = koreanChars > text.length * 0.3 ? 2 : 3;
  return Math.ceil(text.length / ratio);
}
```

Korean has a higher token density than English, at roughly 0.5 tokens per character. These ratios reflect the mix of Korean and English in many OpenPersona documents.

#### 3. Embeddings — the Ports and Adapters pattern

Once we’ve created the chunks, we need to convert them into vectors. OpenPersona abstracts the embedding model using the **Ports and Adapters (hexagonal architecture)** pattern.

```typescript
// ports/embedding.port.ts — Interface (Port)
export interface EmbeddingPort {
  embed(text: string): Promise<number[]>;
  embedBatch(texts: string[]): Promise<number[][]>;
  readonly dimensions: number;
  readonly modelName: string;
}
```

```typescript
// adapters/gemini-embedding.adapter.ts — Implementation (Adapter)
export class GeminiEmbeddingAdapter implements EmbeddingPort {
  readonly dimensions = 768;
  readonly modelName = 'gemini-embedding-001';
  // ...
}

// adapters/openai-embedding.adapter.ts
export class OpenAIEmbeddingAdapter implements EmbeddingPort {
  readonly dimensions = 1536;
  readonly modelName = 'text-embedding-3-small';
  // ...
}
```

The strategy is **Gemini first, OpenAI as a fallback**. Gemini Embedding offers a cost-effective free tier, and the system switches to OpenAI automatically only when the Gemini API key is missing.

Changing the embedding model makes existing vectors incompatible, so I added logic to **detect a model change and automatically rebuild the index**.

```typescript
// rag-engine.ts
async ensureEmbeddingConsistency(): Promise<boolean> {
  const currentModel = `${this.embedding.modelName}:${this.embedding.dimensions}`;
  const stored = await fs.readFile(markerPath, 'utf-8');

  if (stored !== currentModel) {
    console.log(`Embedding model changed: ${stored} → ${currentModel}, rebuilding index`);
    await this.clearAllIndexes();
    return true;
  }
  return false;
}
```

The vector store uses the same abstraction. Moving from Vectra (local file storage) to LanceDB or ChromaDB later would take **just one adapter change**.

#### 4. Hybrid search — catching what one search might miss

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/open-persona-v2/rag-hybrid-search-pipeline.png" alt="Hybrid Search, RRF Merge and LLM Reranking pipeline combining semantic and keyword results with RRF before a final ranking by the LLM" style="max-width: 100%; height: auto; border-radius: 12px;" />
</div>

Now we’re at the heart of the pipeline. Why run two searches?

> 🏫 **Think of a library**
>
> Suppose you’re looking for a book on the VLOOKUP function.
>
> **Semantic search (vectors)** is like **searching by subject**.
> - It searches for the **meaning** behind “how to look up data in Excel.”
> - It can find material about “functions that look up values in a table” even if the text never mentions “VLOOKUP.”
> - Strength — It understands synonyms and similar expressions.
> - Weakness — It might give too little weight to the **exact term** “VLOOKUP.”
>
> **Keyword search (BM25)** is like **searching for words in titles and tables of contents**.
> - It finds documents containing the **exact string** “VLOOKUP.”
> - Strength — It matches proper names, function names and abbreviations precisely.
> - Weakness — It can miss a document that only says “table lookup function.”
>
> **Hybrid search** is like **asking two librarians at once**.
> - A subject specialist and an indexing specialist each find materials, then combine their results.
> - Documents that match the meaning and contain the exact term receive the highest scores.

You can see this strategy in the RAG Engine’s `search` method.

```typescript
// rag-engine.ts
async search(request: RAGSearchRequest): Promise<SearchResult[]> {
  const { query, characterId, category, topK = 5, useReranking = true } = request;
  const queryVector = await this.embedding.embed(query);

  // 1) Semantic vector search — search the static and learned indexes in parallel
  const [staticResults, learnedResults] = await Promise.all([
    this.queryStore(characterId, 'static', queryVector, filter, topK * 2),
    this.queryStore(characterId, 'learned', queryVector, filter, topK * 2),
  ]);
  const allSemanticResults = [...staticResults, ...learnedResults]
    .sort((a, b) => b.score - a.score)
    .slice(0, topK * 2);

  // 2) BM25 keyword search
  const allChunks = await this.getAllChunks(characterId, category);
  const keywordResults = keywordSearch(query, allChunks, topK * 2);

  // 3) Merge with RRF
  const merged = mergeWithRRF(allSemanticResults, keywordResults, topK * 2);

  // 4) Rerank with an LLM
  if (useReranking && merged.length > topK) {
    return rerankWithLLM(query, merged, topK, this.config.quickLLMCall);
  }
  return merged.slice(0, topK);
}
```

This is a **funnel strategy**. We start with a generous `topK * 2` results, then narrow them down through merging and reranking. I’d rather retrieve extra candidates and refine the list than miss a relevant document.

Let’s also look at the BM25 keyword search implementation.

```typescript
// keyword-search.ts
function calculateBM25Score(
  queryTerms: string[], document: string, totalDocs: number,
): number {
  const docTerms = tokenize(document);
  const k1 = 1.2;   // Term frequency saturation parameter
  const b = 0.75;    // Document length normalization parameter

  for (const queryTerm of queryTerms) {
    const tf = termFreq.get(queryTerm) ?? 0;
    if (tf === 0) continue;
    const idf = Math.log(1 + (totalDocs - 1) / (1 + 1));
    const tfNorm = (tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (docLen / avgDocLen)));
    score += idf * tfNorm;
  }
  return score;
}
```

`k1 = 1.2` keeps a word’s score from growing indefinitely as it repeats. `b = 0.75` corrects for the unfair advantage long documents might otherwise have. These parameters have decades of use in information retrieval behind them.

#### 5. RRF merge — combining two experts’ votes

We have two sets of results, one semantic and one keyword-based. How should we combine them?

> 🗳️ **Think of a vote**
>
> Imagine two film critics each giving you their top 10 movies of the month.
>
> - Critic A (semantic) ranks Inception first, Interstellar second, The Matrix third, and so on.
> - Critic B (keyword) ranks The Matrix first, Inception second, Blade Runner third, and so on.
>
> Adding the scores would be unfair. Critic A uses a scale of 0 to 1 and critic B uses 0 to 50.
>
> **RRF combines the lists using ranks alone.**
> - Inception ranks first with A (high score) and second with B (high score), putting it **first overall**.
> - The Matrix ranks third with A and first with B, putting it **second overall**.
> - Titles that both critics rate highly naturally rise to the top.

The code is surprisingly simple.

```typescript
// keyword-search.ts
export function mergeWithRRF(
  semanticResults: SearchResult[],
  keywordResults: SearchResult[],
  topK: number,
  k: number = 60,  // RRF constant recommended in the paper
): SearchResult[] {
  const scoreMap = new Map<string, { result: SearchResult; rrfScore: number }>();

  // Calculate scores from semantic search ranks
  for (let rank = 0; rank < semanticResults.length; rank++) {
    const r = semanticResults[rank];
    const rrfScore = 1 / (k + rank + 1);
    scoreMap.set(r.id, { result: r, rrfScore });
  }

  // Accumulate scores from keyword search ranks
  for (let rank = 0; rank < keywordResults.length; rank++) {
    const r = keywordResults[rank];
    const rrfScore = 1 / (k + rank + 1);
    const existing = scoreMap.get(r.id);
    if (existing) {
      existing.rrfScore += rrfScore;  // Add the scores when a result appears in both lists!
    } else {
      scoreMap.set(r.id, { result: r, rrfScore });
    }
  }

  return [...scoreMap.values()]
    .sort((a, b) => b.rrfScore - a.rrfScore)
    .slice(0, topK);
}
```

`k = 60` is the value proposed by [Cormack et al. (2009)](https://plg.uwaterloo.ca/~gvcormac/cormack09.pdf). A larger value narrows the score gap between ranks, giving a wider range of results more even representation.

#### 6. LLM reranking — the final interviewer

RRF has selected 10 candidates, but only 5 will go to the LLM for the answer. At this stage, **an LLM reads the candidates itself** and ranks them again by relevance.

> 🎯 **Think of a job interview**
>
> The initial résumé screening (semantic and keyword search) has shortlisted 10 applicants.
> The **final interviewer (Gemini Flash)** reads each candidate’s résumé
> and picks the five people who best fit the role.
>
> The initial screen can quickly filter applicants by matching keywords and experience.
> The interviewer can ask, “Would this content actually help answer the question?”
> and **weigh the context** before deciding.

```typescript
// reranker.ts
export async function rerankWithLLM(
  query: string, results: SearchResult[], topK: number, llmCall: QuickLLMCall,
): Promise<SearchResult[]> {
  if (results.length <= topK) return results;

  // Send only the first 150 characters of each result to the LLM to save costs
  const snippets = results
    .map((r, i) => `[${i}] ${r.content.slice(0, 150).replace(/\n/g, ' ')}`)
    .join('\n');

  const prompt = [
    'Select the search results most relevant to the question.',
    '',
    `Question: "${query}"`,
    '',
    'Search results:',
    snippets,
    '',
    `Return only a JSON array of the ${topK} most relevant indices. Example: [0, 3, 1]`,
  ].join('\n');

  const response = await llmCall(prompt);
  const indices = parseIndices(response, results.length);
  return indices.slice(0, topK).map((i) => results[i]);
}
```

**How much does it cost?** At roughly 100 tokens per prompt, it’s **practically free** with Gemini Flash in this setup. Yet the improvement in retrieval quality is noticeable. Suppose you ask how to fix a VLOOKUP error and retrieve both “Basic VLOOKUP syntax” and “VLOOKUP error handling.” The LLM promotes the latter.

Reranking can also fail safely. I used **graceful degradation** so the `catch` block returns the original order.

#### 7. Token optimization

Even great context is useless if it exceeds the LLM’s context window. I used a few strategies to save tokens.

**Cap RAG context at 8,000 characters.**

```typescript
// context-builder.ts
const MAX_RAG_CONTEXT_CHARS = 8000;

function buildSystemPrompt(basePrompt: string, ragContext: string): string {
  const trimmedContext = ragContext.length > MAX_RAG_CONTEXT_CHARS
    ? ragContext.slice(0, MAX_RAG_CONTEXT_CHARS) + '\n...(truncated)'
    : ragContext;
  // ...
}
```

**Limit conversation history to 20 turns.** The Context Builder includes only the most recent 20 turns to keep token usage from ballooning.

**Send just 150 characters for reranking.** Sending entire chunks gets expensive, so the model judges the first 150 characters of each. That’s usually enough because most documents put key information near the beginning.

---

### 🎯 Orchestrator architecture

If RAG is the engine that retrieves knowledge, the orchestrator is **the conductor that coordinates everything**.

#### Intent Classifier — figuring out what the user wants

The agent needs to understand the request before it can act. The Intent Classifier uses **keyword pattern matching** to classify intent quickly.

```typescript
// intent-classifier.ts
const KEYWORD_RULES = [
  // File operations
  { pattern: /파일\s*(읽|쓰|생성|삭제|목록|열어|만들어)/i,
    type: 'file_operation', needsKnowledge: false, needsTool: true },
  // Translation
  { pattern: /번역|translate|翻訳|통역/i,
    type: 'translation', needsKnowledge: true, needsTool: false },
  // Excel
  { pattern: /엑셀|excel|스프레드시트/i,
    type: 'document_generation', needsKnowledge: true, needsTool: true },
  // ...10+ patterns
];
```

The classifier also maps each character to a specialty. Questions for Fox prioritize `code_review` and `code_generation`, while Rabbit defaults to `translation`.

Classification determines **whether the request needs retrieval (`needsKnowledge`) or tools (`needsTool`)**. The orchestrator can skip unnecessary searches and tool loading. Casual conversation, for example, goes straight to the LLM without RAG.

#### Smart Model Selector + Auto-Fallback

We choose a model based on intent. Our default is **Gemini Flash first** because it’s fast and offers a free tier. If the Gemini API fails, for example because we’ve exceeded the quota, the system automatically falls back to OpenAI.

```typescript
// orchestrator.ts
const FALLBACK_MODELS: Record<string, { provider: string; model: string }> = {
  openai: { provider: 'gemini', model: 'gemini-2.0-flash' },
  gemini: { provider: 'openai', model: 'gpt-4o-mini' },
};

// Fall back automatically if the selected provider fails
try {
  yield* this.chatWithToolLoop(modelSelection.provider, modelSelection.model, messages, toolDefs);
} catch (error) {
  if (isQuotaOrAuthError(error)) {
    const fallback = FALLBACK_MODELS[modelSelection.provider];
    yield* this.chatWithToolLoop(fallback.provider, fallback.model, messages, toolDefs);
  }
}
```

From the user’s perspective, there’s no sign that the model changed. They simply get an answer. That’s key to maintaining **availability**.

#### Tool call loop — an agent that uses tools

An LLM alone can’t handle requests like “Read this file” or “Create an Excel workbook.” The orchestrator **alternates between the LLM and tool execution for up to 5 rounds**.

```typescript
// orchestrator.ts
private async *chatWithToolLoop(
  provider: string, model: string, messages: MessageInput[], tools?: ToolDefinition[],
): AsyncGenerator<StreamChunk> {
  let round = 0;

  while (round < MAX_TOOL_ROUNDS) {  // Up to 5 rounds
    for await (const chunk of this.router.chatWith(provider, model, currentMessages, tools)) {
      if (chunk.toolCall) {
        pendingToolCalls.push(chunk.toolCall);
      }
      // Stream text...
    }

    if (pendingToolCalls.length === 0) break;  // Stop if there are no tool calls

    // Run tools → append results to messages → start the next round
    for (const tc of pendingToolCalls) {
      const result = await this.toolRegistry.execute(tc);
      currentMessages.push({
        role: 'tool',
        content: result.success ? result.output : `Error: ${result.error}`,
        toolCallId: tc.id,
      });
    }
    round++;
  }
}
```

For instance, suppose you ask, “Read this project’s package.json.”
1. The LLM generates a call to the `readFile` tool.
2. The Tool Registry reads the actual file.
3. The result goes back to the LLM.
4. The LLM analyzes the contents and replies to the user.

With up to 5 passes through this loop, the agent can handle multi-step requests like “Read the file → analyze it → save the results in Excel.”

---

### 📖 Knowledge Base & Learning System

At startup, the app loads **16 types of static knowledge across 30 files** into character-specific Vectra indexes.

| Character | Knowledge areas | Files |
|------|------|------|
| **Fox (development)** | Next.js, React Hooks, TypeScript, Figma Guide, Code Review, QA | 13 |
| **Pig (documents)** | 6 Excel, 3 PowerPoint, 1 Word and 3 HWP files | 13 |
| **Rabbit (translation)** | Korean ↔ English, Korean ↔ Japanese and English ↔ Korean translation patterns, plus a tone guide | 4 |

Alongside the static knowledge, the **Learning Manager** continuously learns through three channels.

- **Conversation learning** — Automatically extracts high-quality question-and-answer pairs and stores them in the `learned` index.
- **Feedback learning** — Learns the corrected content when a user provides “correction” feedback.
- **Knowledge uploads** — Parses and chunks uploaded files such as .xlsx, .docx and .md before learning from them.

Separate `static` (bundled with the app) and `learned` (user-supplied learning) indexes keep learned data from contaminating the original knowledge while allowing searches to consult both.

---

### 🎉 Wrapping up

OpenPersona started in v1 as a chatbot with characters. In v2, it became **an AI agent that retrieves knowledge, recognizes intent and executes tools**. Three changes made the difference.

1. **Hybrid Search + RRF + Reranking** — We improved retrieval quality with a three-stage pipeline that combines semantic and keyword searches and gives the LLM the final decision.
2. **Structure-aware chunking** — Splitting along document boundaries into 500-token chunks with a 50-token overlap preserves both retrieval precision and continuity of context.
3. **Orchestrator** — It handles intent classification, model selection, the tool call loop and automatic fallback. All the user has to do is ask.

---

## 🔗 Related links

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin: 2rem 0;">
  <a href="https://github.com/jungtaeinn/open-persona" target="_blank" style="text-decoration: none; padding: 1.5rem; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);">
    <div>🦊</div>
    <h4 style="margin: 0.5rem 0;">OpenPersona GitHub</h4>
    <p style="font-size: 0.85rem; opacity: 0.7;">Project source code and documentation</p>
  </a>
  <a href="/en/posts/open-persona-desktop-ai-agent/" style="text-decoration: none; padding: 1.5rem; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);">
    <div>📝</div>
    <h4 style="margin: 0.5rem 0;">How I built v1</h4>
    <p style="font-size: 0.85rem; opacity: 0.7;">Designing the Electron and multi-LLM architecture</p>
  </a>
  <a href="https://plg.uwaterloo.ca/~gvcormac/cormack09.pdf" target="_blank" style="text-decoration: none; padding: 1.5rem; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);">
    <div>📄</div>
    <h4 style="margin: 0.5rem 0;">RRF paper (Cormack 2009)</h4>
    <p style="font-size: 0.85rem; opacity: 0.7;">Original paper on Reciprocal Rank Fusion</p>
  </a>
</div>

## 🏷️ Tags

#rag #hybrid_search #reranking #orchestration #ai_agent #electron #typescript #gemini #vector_search #bm25
