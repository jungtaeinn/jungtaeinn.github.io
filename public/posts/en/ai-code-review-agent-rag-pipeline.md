---
title: "🤖 Building a RAG-powered AI code review agent from design to automation"
date: "2026-02-27"
excerpt: "How I combined Qdrant Hybrid Search, Cohere Rerank and GPT-5 to review GitLab MR diffs in project context and automated the workflow with n8n."
tags: ["AI Agent", "RAG", "Code Review", "Qdrant", "Cohere Rerank", "GPT-5", "n8n", "GitLab", "TypeScript", "Vector Search"]
category: "Architecture"
featured: true
coverImage: "/images/posts/ai-code-review-agent/cover.png"
---

### 📅 Overview

Code review is the final checkpoint for software quality. In practice, the process has some built-in limitations.

> “You missed `useCallback` in this component.” “Please check the z-index token rules.” “Could you add the accessibility attributes?”

The same feedback comes up **in practically every merge request (MR)**. Reviewers get tired of repeating themselves, and authors keep making the same mistakes. We have written coding standards, but checking every change against the entire guide each time we open an MR is impractical.

There’s a deeper problem beyond the repetition. **Reviewers are human.** Even experienced developers miss things when work piles up or deadlines loom. Those oversights can **increase the likelihood of production incidents**.

Here’s how the AI code review agent addresses these problems.

- **Consistent review quality** — It uses the project’s rules to **hold every review to the same standard**, regardless of the reviewer’s workload or how they’re feeling that day.
- **Early detection of blind spots** — It **catches unexpected issues early**, including missing accessibility attributes, memory leak patterns and security vulnerabilities a reviewer might overlook.
- **Support for junior developers** — It cites the project guidelines to explain why a change is needed. That **shows newer developers what to look for in a review** and helps them understand what went wrong.

**That’s why I built this agent.** It draws on the project’s coding standards and guides. When someone opens an MR, it **retrieves the context most relevant to the changed code** and reviews the changes automatically.

I’ll walk through **the full process of designing, implementing and automating the agent**.

> 💡 **What we’ll cover**
> - The overall architecture and data flow
> - A step-by-step walkthrough of an actual MR review
> - A closer look at the RAG pipeline, from adaptive chunking through Hybrid Search, RRF and Cohere Rerank
> - Prompt engineering, including persona design and structured output
> - Building the automation workflow in n8n
> - Practical considerations for building your own agent

---

### 🏗️ System architecture

Let’s start with the architecture and data flow. From the moment someone opens an MR to the first review comment, the agent goes through three stages. **Collect changes → retrieve context with RAG → generate an AI review**.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/ai-code-review-agent/architecture.png" alt="Architecture of the RAG-powered code review agent, from parsing a GitLab MR diff to retrieving context and generating a review" style="max-width: 100%; height: auto;" />
</div>

#### Collecting changes

| Module | Responsibility | Output |
|------|------|----------|
| **GitLab MR** | Fetches MR details (title, branch and description) and per-file diffs through the REST API | MR metadata and per-file diffs |
| **Diff Parser** | Parses each diff and collects up to 50 lines of code on either side of the changes | Structured diff and surrounding code |
| **Keyword Extractor** | Extracts search terms such as import statements, React hooks and API names | List of search queries |

#### Retrieving context with RAG

| Module | Responsibility | Output |
|------|------|----------|
| **Qdrant Hybrid Search** | Runs dense (semantic) and sparse (keyword) searches in parallel | 20 candidate documents |
| **RRF Fusion** | Merges the two sets of results by rank | 20 documents in a single ranked list |
| **Cohere Rerank** | Reassesses relevance with a dedicated reranking model and selects the top 5 | 5 final RAG documents |

#### Generating the AI review

| Module | Responsibility | Output |
|------|------|----------|
| **Prompt Builder** | Combines project rules, retrieved documents, the diff and surrounding code | System and user prompts |
| **GPT-5** | Generates a structured review in JSON Mode and validates it against a Zod schema | Review JSON organized by severity × category |
| **GitLab Comments** | Automatically posts the review to the MR as a summary and inline comments | Published review comments |

> 🏢 **An analogy for non-developers — AI-assisted proofreading**
>
> When a publisher receives a revised manuscript, the editors (1) identify what changed, (2) look up the relevant rules in the house style guide and (3) annotate the manuscript while consulting those rules.
>
> The review agent works the same way. **The manuscript is the code change**, **the style guide is the project documentation**, and **the editorial notes are the review comments**.

---

### 🔍 Walking through an actual MR review

It’s easier to see this in action. Let’s walk through the feedback the AI left on a real MR.

#### Review summary

When someone opens an MR, the agent starts by posting **a summary of its analysis of all the changes**.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/ai-code-review-agent/review-summary.png" alt="AI code review summary showing a MEDIUM risk level, positive feedback, suggested improvements and five references retrieved with RAG" style="max-width: 100%; height: auto;" />
</div>

A few details are worth a closer look.

- **Risk Level: 🟡 MEDIUM** — The agent automatically assigns one of three risk levels (LOW, MEDIUM or HIGH).
- **Positive feedback first** — It starts by recognizing good work, with comments like “I love how neatly you organized this with CSF3! 🎉”
- **Areas for improvement** — It lists specific changes the author can make.
- **📚 References (5)** — The agent cites the project documents it retrieved with RAG, so the author can see exactly where each recommendation comes from.

#### Inline comments

Alongside the summary, the agent **comments directly on specific lines of code**.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/ai-code-review-agent/review-inline.png" alt="Line-by-line AI feedback asking about the purpose of aria-haspopup and compliance with the z-index token policy" style="max-width: 100%; height: auto;" />
</div>

Each inline comment carries a **severity label**.

| Severity | Label | Meaning |
|--------|------|------|
| 🚨 critical | Please fix this | A required fix for a bug, security issue or similar problem |
| ⚠️ warning | I recommend a change | A strongly recommended improvement to performance, accessibility or a similar area |
| 🔍 check | Could you double-check this? | The author’s intent needs clarification |
| 💡 suggestion | Here’s another approach | A potentially better alternative |
| ✏️ nitpick | Just a thought | A minor style improvement |

For instance, the screenshot shows the agent asking whether the element really acts as a dialog after a change to `aria-haspopup="dialog"`. When the author adds `z-index: 1020`, it asks whether that value fits the overall layering policy.

---

### 📚 Inside the RAG pipeline

Let’s dig into the heart of the system. What actually happens when the agent looks up relevant material in the project guidelines? We’ll go through it step by step.

#### 1. Adaptive chunking — splitting documents intelligently

Before we can store project rules such as CLAUDE.md and SKILL.md in a vector database, we need to **split the documents into appropriately sized chunks**. The key is to **adapt the splitting strategy to each document type**.

```typescript
function detectDocType(source: string): 'markdown' | 'code' | 'html' | 'text' {
  if (source.endsWith('.md')) return 'markdown';
  if (source.endsWith('.ts') || source.endsWith('.tsx')) return 'code';
  if (source.endsWith('.html')) return 'html';
  return 'text';
}
```

| Document type | How we split it | Why it works |
|----------|----------|-----|
| **Markdown** | At headings (#, ##, ###) | Each section represents one concept |
| **Code** | At `export`, `function` and `class` boundaries | Each function becomes a searchable unit |
| **HTML** | At structural tags | Preserves the DOM structure |
| **Other** | By size, keeping code blocks intact | Provides a safe fallback |

One rule is particularly important. **Never split a code block in the middle.**

```typescript
let inCodeBlock = false;
for (const line of lines) {
  if (line.startsWith('```')) {
    inCodeBlock = !inCodeBlock;
  }
  if (currentTokens > targetSize && !inCodeBlock) {
    // Only split here, outside a code block!
    chunks.push(current.join('\n'));
  }
}
```

If a Markdown document contains a code example, cutting it in half can make the retrieved snippet meaningless.

#### 2. Hybrid Search — finding matches that a single search would miss

Once the chunks are in Qdrant, each new MR triggers a search for **documents relevant to the changes**. The important part is running **two searches in parallel**.

> 📚 **Imagine two librarians**
>
> Suppose you’re looking for library materials on “useCallback memoization.”
>
> **Librarian A (Dense Search)** searches **by meaning**. This librarian understands that you want a pattern for caching a function to avoid recreating it unnecessarily. They might find a document on memoization patterns even if it never mentions “useCallback.”
>
> **Librarian B (Sparse Search)** searches **by word**. This librarian looks for documents containing the exact string “useCallback,” which works particularly well for distinctive function and API names.
>
> **Hybrid Search** combines both librarians’ results. Documents that **match the meaning and contain the exact keyword** get the highest scores.

I implemented this with Qdrant’s `prefetch` and `fusion: 'rrf'`.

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

#### 3. RRF — merging results by rank

Dense and sparse search **use different scoring systems**. In this setup, dense search uses cosine similarity on a scale of 0 to 1, while sparse search uses TF-IDF scores. Simply adding them together would skew the results.

**Reciprocal Rank Fusion (RRF)** combines results using **only their ranks**. The raw scores don’t enter the calculation.

> 🗳️ **Think of it as a ranked vote**
>
> Two judges each submit a list of their top 10 recommended documents.
> - Judge A ranks document X first, Y second, Z third, and so on.
> - Judge B ranks document Z first, X second, W third, and so on.
>
> RRF promotes documents that **rank highly on both lists**. Document X takes first place overall because judge A ranked it first and judge B ranked it second.

Qdrant supports RRF out of the box, so a single line, `fusion: 'rrf'`, handles the merge.

#### 4. Cohere Rerank — the final interview

RRF gives us 20 candidates, but we only want **5 documents** in the prompt. A dedicated **Cohere Rerank** model reads each document and scores its relevance.

```typescript
async function rerankWithCohere(documents, diffSummary, finalTopK) {
  const docTexts = documents.map(
    doc => `[${doc.source}] ${doc.heading}\n${doc.content}`
  );
  const results = await cohereClient.rerank(
    diffSummary.slice(0, 4000),  // Query built from the diff summary
    docTexts,                     // All candidate documents
    finalTopK,                    // Only the top 5
  );
  return results.map(r => documents[r.index]);
}
```

What if the Cohere API fails? The agent **automatically falls back to LLM reranking**.

```typescript
try {
  return await rerankWithCohere(documents, diffSummary, finalTopK);
} catch (error) {
  logger.warn('Cohere Rerank failed, falling back to LLM reranking');
  return await rerankWithLLM(chatClient, documents, diffSummary, finalTopK);
}
```

For LLM reranking, we ask GPT-5 to “select the five documents most relevant to this diff.” It costs more and takes longer than Cohere, but **keeping the service running** matters most.

---

### 🎯 Prompt engineering

Review quality depends on **how we assemble the retrieved documents and the diff into a prompt**.

#### The system prompt — a supportive senior developer

```
You are a kind, skilled senior developer who genuinely wants your teammates to grow.
```

That single line defining the persona completely changes the tone. Blunt criticism like “This is wrong” gives way to constructive suggestions like “Here’s another way to do it 😊.”

The system prompt has three parts.

| Part | Contents | Purpose |
|------|------|------|
| **Persona** | A supportive senior developer | Sets the tone of the review |
| **Project rules** | CLAUDE.md, SKILL.md and similar files | Defines project-specific standards |
| **Retrieved documents** | Top 5 results from Hybrid Search and reranking | Provides context for the changes |

#### Structured output with JSON Mode and Zod validation

We use **JSON Mode** to require a response the application can parse.

```typescript
const response = await chatClient.chatCompletion({
  messages,
  response_format: { type: 'json_object' },
});
```

We immediately validate the response against a Zod schema.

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

We **sort validated comments by severity** to show the most important issues first. We cap each review at 15 comments to keep it manageable.

#### The diff plus 50 lines on either side — giving the model context

The AI can miss the context if it sees only the changed code. We also collect **50 lines above and below each change**.

```typescript
const CONTEXT_LINES = 50;
const minLine = Math.max(1, Math.min(...changedLineNumbers) - CONTEXT_LINES);
const maxLine = Math.min(lines.length, Math.max(...changedLineNumbers) + CONTEXT_LINES);

const surroundingCode = lines
  .slice(minLine - 1, maxLine)
  .map((line, i) => `${minLine + i}| ${line}`)
  .join('\n');
```

Including line numbers lets the AI pinpoint locations in inline comments, for example, “On line 78…”

---

### ⚡ Automating the workflow with n8n

Even a great agent is impractical if someone has to start it manually for every MR. I automated the entire process with **n8n**.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/ai-code-review-agent/n8n-workflow.png" alt="Automated n8n workflow from the GitLab webhook through Event Filter and AI Code Review to Respond" style="max-width: 100%; height: auto;" />
</div>

#### How the workflow runs

**① GitLab Webhook** — When someone creates or updates an MR, GitLab sends an event to the n8n webhook (`POST /webhook/gitlab-mr-review`).

**② Event Filter** — The filter skips events that don’t need a review.

```javascript
// Skip draft MRs
if (attrs.work_in_progress || attrs.draft) return skip;

// Skip MRs created by bots to prevent infinite loops
if (String(attrs.author_id) === botUserId) return skip;

// Handle only opened, update and reopen events
if (!['open', 'update', 'reopen'].includes(attrs.action)) return skip;
```

Events that pass the filter trigger **two parallel branches**.

**③-A Teams notification (upper branch)** — The workflow formats MR details (title, author, branch and labels) as Adaptive Card JSON and sends it to a Teams webhook. Reviewers immediately receive an MR review request.

**③-B AI Code Review (lower branch)** — The workflow calls `@support/code-review-agent` directly. The package runs the RAG pipeline using three external services, Azure OpenAI (GPT-5), Qdrant (Hybrid Search) and Cohere (Rerank v4.0). It posts the summary and inline comments to the MR through the GitLab API.

**④ Respond** — Once both branches finish, the webhook returns 200 OK.

#### Docker Compose configuration

Here’s the Docker Compose configuration for running n8n, Qdrant and the agent together.

```yaml
services:
  n8n:
    build:
      context: .
      dockerfile: Dockerfile  # Custom build that includes @support/code-review-agent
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

The key is setting `NODE_FUNCTION_ALLOW_EXTERNAL` so the n8n Code node can use external packages.

---

### 🛠️ Tech stack

| Role | Technology | Why I chose it |
|------|------|----------|
| **AI review generation** | Azure OpenAI GPT-5 (JSON Mode) | Structured output and strong Korean language support |
| **Document embeddings** | text-embedding-3-large (3,072 dimensions) | High dimensionality helps distinguish subtle differences in meaning |
| **Vector database** | Qdrant (Dense + Sparse) | Built-in Hybrid Search and RRF |
| **Reranking** | Cohere Rerank v4.0-fast | Fast, accurate ranking with a dedicated model |
| **Git integration** | GitLab REST API | Fetches MRs and diffs and posts comments |
| **Automation** | n8n + Docker Compose | No-code workflows and containers |
| **Schema validation** | Zod | Runtime type safety |
| **Logging** | pino | Structured JSON logs |
| **Build** | Vite (library mode) | Dual ESM/CJS builds |
| **CLI** | Commander.js | Support for subcommands |
| **Language** | TypeScript | Type safety and developer experience |

---

### 🚀 Want to build your own?

Here are the five steps I’d follow to implement this system.

#### Step 1. Organize the project guidelines

Start by gathering the documents the AI will consult. You can use **the rules your team already follows**, such as CLAUDE.md, CODING_GUIDE.md and SKILL.md, as they are.

```
docs/
├── CLAUDE.md           # Project coding standards
├── SKILL.md            # Code review guide
└── best-practices/
    ├── react-hooks.md  # React hook usage patterns
    └── accessibility.md # Accessibility guide
```

> 💡 **Watch out for outdated documentation.** Giving the AI obsolete rules can create confusion, so make sure the guides are current.

#### Step 2. Index the documents in the vector database

Split the documents into chunks, generate embeddings and store them in Qdrant. You can do all three with one CLI invocation.

```bash
code-review-agent build-index
```

The indexer generates **dense vectors (Azure OpenAI embeddings)** and **sparse vectors (TF-IDF)** in parallel to support Hybrid Search. Rebuild the index whenever you update the documentation.

#### Step 3. Collect changes through the GitLab API

Fetch the MR diff and collect up to 50 lines of surrounding code on either side of the changes in each file. Filter out test and configuration files.

```typescript
const filePatterns = ['**/*.ts', '**/*.tsx', '**/*.js'];
const ignorePatterns = ['**/*.test.*', '**/node_modules/**', '**/*.config.*'];
```

#### Step 4. Retrieve and rerank documents

Extract keywords from the diff, run Qdrant Hybrid Search and pass the results to Cohere Rerank. Include only the **top 5 documents** in the prompt to save tokens.

> 💡 **Plan for reranking failures.** External APIs can fail at any time. Implement a **tiered fallback**. If Cohere fails, use an LLM. If that fails too, continue the review without RAG.

#### Step 5. Assemble the prompt, generate the review and post comments

Once you have all the inputs, assemble the prompt and ask GPT-5 for a review in JSON Mode. Validate the response with Zod and post the comments through the GitLab API.

Positioning inline comments correctly is tricky. When the line number the AI specifies doesn’t exist in the diff, you need logic to **find the nearest valid line and map the comment to it**.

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

If there’s no valid line within 20 lines, I designed the agent to post a general comment instead.

---

### 🎉 Wrapping up

With AI handling repetitive review tasks, people can focus on higher-level work like **evaluating architectural decisions and reviewing business logic**. Here are the three main takeaways.

1. **RAG pipeline** — Hybrid Search, RRF and Cohere Rerank work together to retrieve the most relevant context from the project rules for each change.
2. **Structured output** — JSON Mode and Zod validation produce consistent reviews organized by severity × category. The agent automatically posts summaries and inline comments to GitLab.
3. **n8n automation** — Opening an MR triggers the review automatically. Developers just push their code.

#### Where I’d like to take this next

The system is already practical, but there are several ways to improve retrieval accuracy in the RAG pipeline.

**Improving Hybrid Search** — We currently use RRF to merge dense and sparse results with equal weights. I plan to try **adaptive fusion, which adjusts the weights dynamically** based on the query. For example, I’d give sparse search more weight when a query contains an exact API name like `useCallback` and favor dense search for a conceptual query like “performance optimization patterns.” Qdrant’s **multi-vector search** could also improve the precision of matches between code patterns and written rules by storing code and natural language embeddings as separate vectors.

**Introducing agentic chunking** — Our adaptive chunker currently follows rules to split documents at headings and function boundaries. A more recent approach, **agentic chunking**, lets an LLM read the document and **identify semantic boundaries itself**, deciding which passages belong to the same concept. That would let us keep a topic that spans several headings, such as the entire component accessibility guide, in a single chunk, so retrieval returns the full context. I’m also evaluating **late chunking** (chunking after embedding) and **contextual retrieval** (adding a summary of the full document’s context to each chunk). I expect these techniques to minimize meaning lost at chunk boundaries and further improve review quality.

---

## 🔗 Related links

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin: 2rem 0;">
  <a href="/en/posts/open-persona-v2-rag-orchestration/" style="text-decoration: none; padding: 1.5rem; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);">
    <div>🧠</div>
    <h4 style="margin: 0.5rem 0;">Building the RAG pipeline for OpenPersona v2.0</h4>
    <p style="font-size: 0.85rem; opacity: 0.7;">An in-depth look at Hybrid Search, RRF and LLM reranking</p>
  </a>
  <a href="https://qdrant.tech/documentation/concepts/hybrid-queries/" target="_blank" rel="noopener noreferrer" style="text-decoration: none; padding: 1.5rem; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);">
    <div>🔍</div>
    <h4 style="margin: 0.5rem 0;">Qdrant Hybrid Search Docs</h4>
    <p style="font-size: 0.85rem; opacity: 0.7;">Official documentation for dense and sparse search with RRF fusion</p>
  </a>
  <a href="https://docs.n8n.io/" target="_blank" rel="noopener noreferrer" style="text-decoration: none; padding: 1.5rem; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);">
    <div>⚡</div>
    <h4 style="margin: 0.5rem 0;">n8n Documentation</h4>
    <p style="font-size: 0.85rem; opacity: 0.7;">Official documentation for the workflow automation platform</p>
  </a>
</div>

## 🏷️ Tags

#ai_agent #rag #code_review #qdrant #cohere_rerank #gpt5 #n8n #gitlab #typescript #vector_search #hybrid_search
