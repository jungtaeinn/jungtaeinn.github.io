---
title: "OpenPersona v2: Building a RAG pipeline and an AI orchestrator"
date: "2026-02-23"
excerpt: "How I gave three desktop characters their own knowledge sources, combined semantic and keyword search and kept the context budget under control."
tags: ["AI Agent", "RAG", "Orchestration", "Electron", "TypeScript", "Gemini", "Vector Search", "BM25", "Reranking", "LLM"]
category: "Architecture"
featured: true
coverImage: "/images/posts/open-persona-v2/cover.png"
---

## The second version

At the end of [my first OpenPersona post](/en/posts/open-persona-desktop-ai-agent/), I drew an architecture diagram for an agent that could look things up before replying. The next version took 3,917 additional lines across 35 files. The most revealing change is what happens between pressing Enter and sending the first model request.

<figure>
  <img src="/images/posts/open-persona-v2/architecture-v2.png" alt="OpenPersona v2 with intent classification, retrieval, model routing and tool execution" loading="lazy" />
  <figcaption>OpenPersona v2 with intent classification, retrieval, model routing and tool execution</figcaption>
</figure>

## Follow two questions through the system

### “Done, how do I use VLOOKUP in Excel?”

The classifier recognizes a spreadsheet question and routes it to Done’s knowledge base. A literal match for VLOOKUP is valuable, but the surrounding words matter too. An example of the basic syntax is more useful here than a long troubleshooting guide.

The retriever searches the spreadsheet documents. We combine the ranked results, rerank the candidates against the question and include the best passages alongside Done’s persona and conversation history. Done can then explain the lookup value, range, return column and match mode with an example.

### “Bomi, how would I say this greeting in Japanese?”

For Bomi, the useful sources are translation patterns and examples of how names, word order and politeness work in the target language. We use the same retrieval implementation with a different collection of documents. That separation keeps Excel material out of the translation prompt.

## Building the retrieval pipeline

### 1. Load documents

The loader normalizes source documents and keeps metadata so a result can be traced to its original file.

```typescript
// document-loader/index.ts
export async function loadDocument(filePath: string): Promise<ParsedDocument> {
  const ext = path.extname(filePath).toLowerCase();

  switch (ext) {
    case '.xlsx': case '.xls': return loadExcel(filePath);
    case '.docx':               return loadDocx(filePath);
    case '.md': case '.txt':    return loadTextFile(filePath, ext);
    case '.json':               return loadJsonFile(filePath);
    default: throw new Error(`Unsupported file type: ${ext}`);
  }
}
```

### 2. Split on meaningful boundaries

<figure>
  <img src="/images/posts/open-persona-v2/rag-chunking-process.png" alt="Heading-based splitting with a 500-token target and 50-token overlap" loading="lazy" />
  <figcaption>Heading-based splitting with a 500-token target and 50-token overlap</figcaption>
</figure>

I start with Markdown headings, split long sections at paragraphs and fall back to sentences for oversized paragraphs. I use a target of **500 tokens with 50 tokens of overlap**. A 100-token fragment often separates an example from its explanation. At 2,000 tokens I end up paying for several unrelated concepts.

```typescript
// chunker.ts
const DEFAULT_CONFIG: ChunkerConfig = {
  maxTokens: 500,
  overlapTokens: 50,
};
```

```typescript

export function splitMarkdownIntoSections(content: string): DocumentSection[] {

  for (const line of lines) {
    if (line.match(/^#{1,3}\s+/)) {

    }
  }
}

function splitWithOverlap(text: string, maxTokens: number, overlapTokens: number): string[] {
  const paragraphs = text.split(/\n\n+/);

}

function splitLongParagraph(text: string, maxTokens: number): string[] {
  const sentences = text.split(/(?<=[.!?。！？])\s+/);

}
```

Suppose a paragraph explains that VLOOKUP only searches from left to right. The next paragraph begins with “To get around this limitation…” The overlap gives the second chunk a chance to retain the limitation it’s referring to.

The corpus mixes Korean and English. I use a rough estimate of two characters per token when at least 30% of the text is Korean, and three otherwise.

```typescript
export function estimateTokens(text: string): number {
  if (!text) return 0;
  const koreanChars = (text.match(/[\uAC00-\uD7AF]/g) || []).length;

  const ratio = koreanChars > text.length * 0.3 ? 2 : 3;
  return Math.ceil(text.length / ratio);
}
```

### 3. Isolate embedding providers

A port defines the operation the retriever needs. The adapter handles the provider-specific call.

```typescript

export interface EmbeddingPort {
  embed(text: string): Promise<number[]>;
  embedBatch(texts: string[]): Promise<number[][]>;
  readonly dimensions: number;
  readonly modelName: string;
}
```

```typescript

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

When the embedding model changes, previously stored vectors may no longer be comparable. I check the index before reusing it.

```typescript
// rag-engine.ts
async ensureEmbeddingConsistency(): Promise<boolean> {
  const currentModel = `${this.embedding.modelName}:${this.embedding.dimensions}`;
  const stored = await fs.readFile(markerPath, 'utf-8');

  if (stored !== currentModel) {
    console.log(`Embedding model changed: ${stored} → ${currentModel}, rebuilding the index`);
    await this.clearAllIndexes();
    return true;
  }
  return false;
}
```

### 4. Combine semantic and keyword search

<figure>
  <img src="/images/posts/open-persona-v2/rag-hybrid-search-pipeline.png" alt="Parallel retrieval, rank fusion and model reranking" loading="lazy" />
  <figcaption>Parallel retrieval, rank fusion and model reranking</figcaption>
</figure>

Vector similarity is useful when someone describes a concept without the exact wording. BM25 is useful for function names and literal errors. I run both and keep the rankings separate until the fusion step.

```typescript
// rag-engine.ts
async search(request: RAGSearchRequest): Promise<SearchResult[]> {
  const { query, characterId, category, topK = 5, useReranking = true } = request;
  const queryVector = await this.embedding.embed(query);

  const [staticResults, learnedResults] = await Promise.all([
    this.queryStore(characterId, 'static', queryVector, filter, topK * 2),
    this.queryStore(characterId, 'learned', queryVector, filter, topK * 2),
  ]);
  const allSemanticResults = [...staticResults, ...learnedResults]
    .sort((a, b) => b.score - a.score)
    .slice(0, topK * 2);

  const allChunks = await this.getAllChunks(characterId, category);
  const keywordResults = keywordSearch(query, allChunks, topK * 2);

  const merged = mergeWithRRF(allSemanticResults, keywordResults, topK * 2);

  if (useReranking && merged.length > topK) {
    return rerankWithLLM(query, merged, topK, this.config.quickLLMCall);
  }
  return merged.slice(0, topK);
}
```

```typescript
// keyword-search.ts
function calculateBM25Score(
  queryTerms: string[], document: string, totalDocs: number,
): number {
  const docTerms = tokenize(document);
  const k1 = 1.2;
  const b = 0.75;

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

### 5. Merge the rankings

A similarity score and a BM25 score live on different scales. Reciprocal rank fusion gives each document credit based on its position in each list. A document near the top of both lists has a good chance of surviving the cut.

```typescript
// keyword-search.ts
export function mergeWithRRF(
  semanticResults: SearchResult[],
  keywordResults: SearchResult[],
  topK: number,
  k: number = 60,
): SearchResult[] {
  const scoreMap = new Map<string, { result: SearchResult; rrfScore: number }>();

  for (let rank = 0; rank < semanticResults.length; rank++) {
    const r = semanticResults[rank];
    const rrfScore = 1 / (k + rank + 1);
    scoreMap.set(r.id, { result: r, rrfScore });
  }

  for (let rank = 0; rank < keywordResults.length; rank++) {
    const r = keywordResults[rank];
    const rrfScore = 1 / (k + rank + 1);
    const existing = scoreMap.get(r.id);
    if (existing) {
      existing.rrfScore += rrfScore;
    } else {
      scoreMap.set(r.id, { result: r, rrfScore });
    }
  }

  return [...scoreMap.values()]
    .sort((a, b) => b.rrfScore - a.rrfScore)
    .slice(0, topK);
}
```

### 6. Rerank the shortlist

Ten candidates survive fusion. I ask the model to choose five, showing only the first 150 characters of each candidate during reranking. For a question about a VLOOKUP error, this gives the troubleshooting passage a chance to overtake the basic syntax page.

```typescript
// reranker.ts
export async function rerankWithLLM(
  query: string, results: SearchResult[], topK: number, llmCall: QuickLLMCall,
): Promise<SearchResult[]> {
  if (results.length <= topK) return results;

  const snippets = results
    .map((r, i) => `[${i}] ${r.content.slice(0, 150).replace(/\n/g, ' ')}`)
    .join('\n');

  const prompt = [
    'Select the results most relevant to the question.',
    '',
    `Question: "${query}"`,
    '',
    'Search results:',
    snippets,
    '',
    `Return only a JSON array of the ${topK} most relevant indices, e.g. [0, 3, 1]`,
  ].join('\n');

  const response = await llmCall(prompt);
  const indices = parseIndices(response, results.length);
  return indices.slice(0, topK).map((i) => results[i]);
}
```

### 7. Keep a context budget

I cap retrieved context at **8,000 characters**. Previewing short passages and sending only the final selection helped reduce token use by roughly 30–50% in my experiments.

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

## How the orchestrator decides what to do

I use keyword rules to recognize common tasks, a model selector to choose a provider and a fallback map to keep requests moving when a model is unavailable.

```typescript
// orchestrator.ts
const FALLBACK_MODELS: Record<string, { provider: string; model: string }> = {
  openai: { provider: 'gemini', model: 'gemini-2.0-flash' },
  gemini: { provider: 'openai', model: 'gpt-4o-mini' },
};

try {
  yield* this.chatWithToolLoop(modelSelection.provider, modelSelection.model, messages, toolDefs);
} catch (error) {
  if (isQuotaOrAuthError(error)) {
    const fallback = FALLBACK_MODELS[modelSelection.provider];
    yield* this.chatWithToolLoop(fallback.provider, fallback.model, messages, toolDefs);
  }
}
```

Some tasks require more than one call. The agent can inspect a tool result before deciding how to proceed. I cap this loop at five iterations so a request can’t keep calling tools indefinitely.

```typescript
// orchestrator.ts
private async *chatWithToolLoop(
  provider: string, model: string, messages: MessageInput[], tools?: ToolDefinition[],
): AsyncGenerator<StreamChunk> {
  let round = 0;

  while (round < MAX_TOOL_ROUNDS) {
    for await (const chunk of this.router.chatWith(provider, model, currentMessages, tools)) {
      if (chunk.toolCall) {
        pendingToolCalls.push(chunk.toolCall);
      }

    }

    if (pendingToolCalls.length === 0) break;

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

## What each character knows

At startup I load 30 files across 16 knowledge categories into a local Vectra index. Felix gets React, TypeScript, code review and QA material. Done gets spreadsheet references. Bomi gets language and translation examples.

The most useful lesson for me was how much the document boundary affects the final answer. If a chunk starts halfway through an explanation, even the best reranker has little to work with. I now inspect the retrieved passages before I start changing the generation prompt.

## Further reading

- <a href="https://github.com/jungtaeinn/open-persona" target="_blank" rel="noopener noreferrer">Source code</a>
- [Building OpenPersona v1](/en/posts/open-persona-desktop-ai-agent/)
- <a href="https://plg.uwaterloo.ca/~gvcormac/cormack09.pdf" target="_blank" rel="noopener noreferrer">The paper on reciprocal rank fusion</a>
