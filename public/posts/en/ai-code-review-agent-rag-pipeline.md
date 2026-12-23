---
title: "Building a RAG code review agent for GitLab"
date: "2026-02-27"
excerpt: "From parsing merge requests to posting inline comments with Qdrant hybrid search, Cohere Rerank, GPT-5 and n8n."
tags: ["AI Agent", "RAG", "Code Review", "Qdrant", "Cohere Rerank", "GPT-5", "n8n", "GitLab", "TypeScript", "Vector Search"]
category: "Architecture"
featured: true
coverImage: "/images/posts/ai-code-review-agent/cover.png"
---

## Why give a reviewer access to project documents?

A model can read a diff and find a common mistake. It’s much harder for it to infer why our team chose one package over another, or which component already solves a problem. Those answers usually live in our project guides. I wanted a reviewer that could find them and point to the source of its advice.

<figure>
  <img src="/images/posts/ai-code-review-agent/architecture.png" alt="From GitLab events to retrieval, review generation and publication" loading="lazy" />
  <figcaption>From GitLab events to retrieval, review generation and publication</figcaption>
</figure>

## Following one merge request

When GitLab sends a webhook, n8n filters out drafts and bot events. The reviewer fetches the change, parses each file and gathers up to **50 lines above and below** a changed line. It also keeps line numbers so GitLab can attach a comment to the right place.

The search pipeline uses the change to find relevant passages. Qdrant returns a shortlist of 20 candidates. Cohere selects five. GPT-5 receives those references alongside the diff, the nearby code and instructions for writing the review.

<figure>
  <img src="/images/posts/ai-code-review-agent/review-summary.png" alt="The summary report with risk, feedback and five references" loading="lazy" />
  <figcaption>The summary report with risk, feedback and five references</figcaption>
</figure>

The summary gives the reviewer a risk level, what went well, the issues worth addressing and the references used. In the example, the overall risk was medium. The inline discussion gets more specific, including whether a popup uses the right accessibility attribute and whether its stacking order is appropriate.

<figure>
  <img src="/images/posts/ai-code-review-agent/review-inline.png" alt="Review notes attached to specific changes" loading="lazy" />
  <figcaption>Review notes attached to specific changes</figcaption>
</figure>

## How the search pipeline works

### Split documents by type

The most useful boundary in a guide is often a heading. In a source file it might be a function or an export. HTML has its own structural boundaries. I detect the type first and keep fenced code together when splitting Markdown.

```typescript
function detectDocType(source: string): 'markdown' | 'code' | 'html' | 'text' {
  if (source.endsWith('.md')) return 'markdown';
  if (source.endsWith('.ts') || source.endsWith('.tsx')) return 'code';
  if (source.endsWith('.html')) return 'html';
  return 'text';
}
```

```typescript
let inCodeBlock = false;
for (const line of lines) {
  if (line.startsWith('```')) {
    inCodeBlock = !inCodeBlock;
  }
  if (currentTokens > targetSize && !inCodeBlock) {

    chunks.push(current.join('\n'));
  }
}
```

### Retrieve by meaning and by exact terms

Dense vectors help with paraphrases. A sparse TF-IDF representation preserves exact names that might be unusual in ordinary prose. Qdrant runs both searches and merges the lists with reciprocal rank fusion, which uses positions instead of trying to calibrate the raw scores against one another.

```typescript
const results = await qdrant.client.query(collection, {
  prefetch: [
    { query: queryVector, using: 'dense', limit: 20 },
    { query: { indices: sparseIndices, values: sparseValues }, using: 'sparse', limit: 20 },
  ],
  query: { fusion: 'rrf' },
  limit: 20,
  with_payload: true,
});
```

### Rerank and recover from failure

I use the diff summary to rerank the candidates and limit the final context to five documents.

```typescript
async function rerankWithCohere(documents, diffSummary, finalTopK) {
  const docTexts = documents.map(
    doc => `[${doc.source}] ${doc.heading}\n${doc.content}`
  );
  const results = await cohereClient.rerank(
    diffSummary.slice(0, 4000),
    docTexts,
    finalTopK,
  );
  return results.map(r => documents[r.index]);
}
```

If the reranking service fails, the reviewer asks the language model to select passages instead. This fallback costs more time and tokens, but it keeps the review running. I also use exponential backoff on Azure OpenAI rate limits.

```typescript
try {
  return await rerankWithCohere(documents, diffSummary, finalTopK);
} catch (error) {
  logger.warn('Cohere Rerank failed, falling back to LLM reranking');
  return await rerankWithLLM(chatClient, documents, diffSummary, finalTopK);
}
```

## Writing feedback someone can act on

The prompt asks for the tone of a supportive senior engineer. A useful comment names the location, explains the likely effect, cites the relevant project convention when one exists and suggests a concrete change.

I request JSON and validate it with Zod. This lets me sort by severity, group by category and cap feedback at 15 comments.

```typescript
const response = await chatClient.chatCompletion({
  messages,
  response_format: { type: 'json_object' },
});
```

```typescript
const aiResponseSchema = z.object({
  summary: z.string(),
  riskLevel: z.enum(['low', 'medium', 'high']),
  comments: z.array(z.object({
    filePath: z.string().optional(),
    line: z.number().int().positive().optional(),
    title: z.string(),
    body: z.string(),
    severity: z.enum(['critical', 'warning', 'check', 'suggestion', 'nitpick']),
    category: z.string(),
    suggestion: z.string().optional(),
  })),
});

const parsed = aiResponseSchema.safeParse(JSON.parse(response.content));
```

With only a few changed lines, the model can miss cleanup or validation elsewhere in a function. Numbered surrounding context helps it recognize those cases.

```typescript
const CONTEXT_LINES = 50;
const minLine = Math.max(1, Math.min(...changedLineNumbers) - CONTEXT_LINES);
const maxLine = Math.min(lines.length, Math.max(...changedLineNumbers) + CONTEXT_LINES);

const surroundingCode = lines
  .slice(minLine - 1, maxLine)
  .map((line, i) => `${minLine + i}| ${line}`)
  .join('\n');
```

## Automating the workflow

<figure>
  <img src="/images/posts/ai-code-review-agent/n8n-workflow.png" alt="The n8n event filter and review workflow" loading="lazy" />
  <figcaption>The n8n event filter and review workflow</figcaption>
</figure>

The event filter runs before the expensive part of the workflow. An update triggered by the reviewer itself should never start a second review.

```javascript

if (attrs.work_in_progress || attrs.draft) return skip;

if (String(attrs.author_id) === botUserId) return skip;

if (!['open', 'update', 'reopen'].includes(attrs.action)) return skip;
```

The deployment brings the required services together in Docker Compose.

```yaml
services:
  n8n:
    build:
      context: .
      dockerfile: Dockerfile
    environment:
      - NODE_FUNCTION_ALLOW_EXTERNAL=@support/code-review-agent
      - GITLAB_TOKEN=${GITLAB_TOKEN}
      - AZURE_OPENAI_API_KEY=${AZURE_OPENAI_API_KEY}
    ports:
      - "5678:5678"

  qdrant:
    image: qdrant/qdrant:latest
    ports:
      - "6333:6333"
```

## Reproducing the integration

1. Gather the rules and guides that a new engineer would need to review a change.
2. Chunk and index those documents in Qdrant.
3. Fetch the MR and select relevant source files. Filter out generated, test and configuration files where appropriate.
4. Run hybrid retrieval and reranking. Inspect the five selected passages before tuning the prompt.
5. Validate the response and post the summary and line-level comments.

```bash
code-review-agent build-index
```

```typescript
const filePatterns = ['**/*.ts', '**/*.tsx', '**/*.js'];
const ignorePatterns = ['**/*.test.*', '**/node_modules/**', '**/*.config.*'];
```

GitLab can only attach an inline note to a valid diff position. I search for a nearby valid line and send the finding to the general discussion if there isn’t one within 20 lines.

```typescript
function findClosestValidLine(targetLine: number, validLines: Set<number>): number | null {
  if (validLines.has(targetLine)) return targetLine;
  let closest = null;
  let minDist = Infinity;
  for (const line of validLines) {
    const dist = Math.abs(line - targetLine);
    if (dist < minDist) { minDist = dist; closest = line; }
  }
  return minDist <= 20 ? closest : null;
}
```

I packaged the reviewer as **@support/code-review-agent** in our Turborepo workspace, with ESM and CommonJS builds. A CLI, library API, Express server and n8n workflow all use the same review logic. That lets me reproduce a review locally before I change the automation.

The next thing I’d check when a comment misses the mark is the evidence it was given. A bad retrieval result often looks like a writing problem until you inspect the cited guide.

## Further reading

- [Retrieval and orchestration in OpenPersona](/en/posts/open-persona-v2-rag-orchestration/)
- <a href="https://qdrant.tech/documentation/concepts/hybrid-queries/" target="_blank" rel="noopener noreferrer">Qdrant hybrid search</a>
- <a href="https://docs.n8n.io/" target="_blank" rel="noopener noreferrer">n8n documentation</a>
