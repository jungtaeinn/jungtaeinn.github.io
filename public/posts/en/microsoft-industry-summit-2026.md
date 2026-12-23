---
title: "Speaking at Microsoft Industry Summit 2026: Building Agentic GEO with Sulwhasoo"
date: "2026-09-30"
updated: "2026-12-23"
excerpt: "How we connected four AI agents to turn customer questions into brand content and measure citations, from my perspective as PM and core developer."
tags: ["Agentic GEO", "GEO", "AI Agent", "Microsoft", "Sulwhasoo", "Amorepacific"]
category: "Conference"
featured: true
coverImage: "/images/posts/microsoft-industry-summit-2026/agents.webp"
---

## Brand visibility in AI search

On September 30, 2026, I joined Jihyun Min, the product owner and architect of Sulwhasoo’s GEO project, on the retail stage at Microsoft Industry Summit at COEX in Seoul. We shared Amorepacific’s approach to generative engine optimization.

I’d given an internal [technical GEO talk in May](/en/posts/technical-geo-seminar/) and met brand teams at [AX in Motion in June](/en/posts/ax-in-motion-2026/). In July I began working with Microsoft engineers as the project manager and a core developer of Agentic GEO.

What I most wanted to explain on stage was why we connected four agents.

> We found a customer question and published a page that answers it. How do we decide what to write next and which pages to revise?

## Four agents working in a loop

Imagine a customer asks, “At what point in my routine should I use this serum?”

### 1. FACTS · Product information and markup

The first agent gathers the product name, directions and other supporting details from the product page. It produces JSON-LD for that page and applies the markup to the site. We check that the structured data agrees with the brand’s published guidance.

### 2. INTENT · The context behind a question

“Which step?”, “Before my toner?” and “Right after cleansing?” can express the same concern. We group questions from reviews and social posts by intent and associate them with the product information needed for an answer.

### 3. CONTENT · An answer in the customer’s language

The agent uses those expressions and product details to draft FAQs and other content. In this example, the first sentence should tell the reader where the serum fits in their routine. We review the draft against the brand’s guidance before publishing.

### 4. MEASURE · What to work on next

We look at how AI engines answer related questions and which pages they cite. If our page is only cited when someone includes the exact product name, I’d check whether a customer unfamiliar with that name could find the same information.

The arrow on the slide loops back to the beginning because **the results change which questions and pages we work on next**.

<figure>
  <img src="/images/posts/microsoft-industry-summit-2026/retail.webp" alt="Presenting the Sulwhasoo platform on the retail stage" loading="lazy" />
  <figcaption>Presenting the Sulwhasoo platform on the retail stage</figcaption>
</figure>

## Being both PM and engineer

The technical challenge was designing a multi-agent system with AI Search, retrieval-augmented generation and vision language models. We used a medallion architecture for the data pipeline. I also used AI directly in planning, design, implementation and testing.

The subject I had to study most as a PM was marketing. There are many ways to explain when to apply a serum. Which one sounds natural to a Sulwhasoo customer? I had to understand the brand before I could discuss what a good answer looked like.

I worked with the brand’s marketing team and Microsoft’s forward deployed engineers to agree on what to build first and how to check it.

<figure>
  <img src="/images/posts/microsoft-industry-summit-2026/sulwhasoo.webp" alt="The Sulwhasoo booth at COEX" loading="lazy" />
  <figcaption>The Sulwhasoo booth at COEX</figcaption>
</figure>

Some days I go from designing a data pipeline to thinking through one sentence of brand copy, then back to code. It’s busy, but I can’t remember a time when I’ve been happier as an engineer. I’m grateful to the Sulwhasoo and Microsoft colleagues who designed and built this with me and to everyone who supported the project.

## December 2026 update

We’ve rolled out Agentic GEO to **Sulwhasoo US and AESTURA Korea**. I traveled to the US and handled communication with the local Sulwhasoo team. Here’s the before-and-after comparison for AESTURA’s Korean site.

| AI referral traffic | Monthly average |
| --- | ---: |
| Before rollout | 1,114 visits |
| After rollout | 1,682 visits |
| Increase | **568 visits (+51%)** |

The total covers ChatGPT, Gemini, Claude and Perplexity. **ChatGPT referrals alone rose 54%.**

Separately, AESTURA ranked first for skincare in a brand recommendation study covered by Newsworker. The study looked at which brands appeared in AI recommendations. Our figures count visits to the site from the four engines.

[My role and project results](/en/about/#agentic-geo)

## Further reading

- <a href="https://www.newsworker.co.kr/news/articleView.html?idxno=519165" target="_blank" rel="noopener noreferrer">Newsworker’s coverage of the recommendation study (Korean)</a>
- <a href="https://www.microsoft.com/ko-kr/microsoft-industry-day/" target="_blank" rel="noopener noreferrer">Microsoft Industry Summit retail program</a>
- <a href="https://lnkd.in/p/g53uqbQg" target="_blank" rel="noopener noreferrer">Original LinkedIn post and photos</a>
