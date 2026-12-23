---
title: "🎤 Speaking at Microsoft Industry Summit 2026 – Building Agentic GEO with Sulwhasoo"
date: "2026-09-30"
updated: "2026-12-23"
excerpt: "As PM and core developer for Sulwhasoo GEO, I helped design four agents with Microsoft to connect customer questions, publishing and citation tracking."
tags: ["Agentic GEO", "GEO", "AI Agent", "Microsoft", "Sulwhasoo", "Amorepacific"]
category: "Conference"
featured: true
coverImage: "/images/posts/microsoft-industry-summit-2026/agents.webp"
---

## 🎤 How brands compete in the age of AI search

On September 30, 2026, I presented Amorepacific’s GEO strategy in the retail track at **Microsoft Industry Summit** at COEX in Seoul alongside Jihyun Min, the product owner and architect of Sulwhasoo’s GEO project.

In May, I gave an internal talk on [designing and implementing technical GEO](/en/posts/technical-geo-seminar/). In June, I met people from several brand teams at [our AX in Motion booth](/en/posts/ax-in-motion-2026/). Since July, I’ve been building the platform with Microsoft engineers as **the project manager and a core developer of Agentic GEO**.

What I most wanted to explain on stage was why we connected four agents.

> We’ve found a question customers are asking and published an article that answers it. How do we decide what to write next and which articles to revise?

## 🔄 Four agents, one loop

Imagine a customer asking, “At what point in my skincare routine should I apply this serum?”

### 1. FACTS · Product information and schema markup

First, we gather the product name, instructions and other details from the product detail page (PDP) to support the answer. The schema generation agent creates structured data (JSON-LD) for the page and applies it to the site. At this stage, the key is making sure **the structured data matches the brand’s official guidance**.

### 2. INTENT · The context behind a customer’s search

On social media and in reviews, customers express the same concern in different ways. “Which step?” “Before toner?” “Right after cleansing?” We group these questions under the intent “order of application” and link them to the product information needed to answer them.

### 3. CONTENT · Answering the customer’s question

We use the customer’s own phrasing and the product details to create FAQs and other content that answers their questions. In this case, the first sentence should tell readers exactly when to apply the serum. We check that the explanation stays within the brand’s official guidance before publishing it on the site.

### 4. MEASURE · Using citations to decide what to do next

After publication, we check how AI engines answer related questions and which pages they cite. For example, if they only cite the official page when the question includes the product name, we revisit whether customers who don’t know the name can find the answer using their own words.

That’s why the arrow on the slide loops back to the beginning. **We use the results to prioritize which questions to address and which content to improve next.**

<figure>
  <img src="/images/posts/microsoft-industry-summit-2026/retail.webp" alt="Taeinn Jung presenting Sulwhasoo’s GEO work in the retail track at Microsoft Industry Summit" width="1200" height="960" loading="lazy" />
  <figcaption>The retail session introducing Sulwhasoo’s GEO agent platform</figcaption>
</figure>

## 🛠️ Working as both PM and core developer

As an engineer, my biggest challenges were designing a multi-agent system using AI Search, RAG and vision language models, and organizing data collection and processing around a medallion architecture. I used AI myself at every stage, from product planning and design through development and testing.

To my surprise, the subject I had to study most as a PM was marketing. Even when answering a straightforward question about application order, I found myself wondering which words would sound natural to a Sulwhasoo customer. I needed to understand the brand’s voice before I could discuss what good content looked like.

I also coordinated with the brand’s marketing team and Microsoft’s forward deployed engineers (FDEs) to decide what to build first and how to verify it.

<figure>
  <img src="/images/posts/microsoft-industry-summit-2026/sulwhasoo.webp" alt="Sulwhasoo’s exhibition space at Microsoft Industry Summit at COEX" width="1200" height="900" loading="lazy" />
  <figcaption>The Sulwhasoo booth at Microsoft Industry Summit</figcaption>
</figure>

These days, I go from designing a data pipeline to thinking through a single line of brand copy and back to writing code. Every day is hectic, but I can’t remember a time when I’ve been happier as an engineer. Thank you to my colleagues at Sulwhasoo and Microsoft who designed and built this with me, and to everyone who believed in the project and supported us.

## 📈 December 2026 update on the rollout

We’ve now deployed Agentic GEO on **the Sulwhasoo US and AESTURA Korea sites**. I traveled to the US for Sulwhasoo and handled communication with the local business team. The figures below compare traffic to AESTURA’s Korean site before and after rollout.

| Visits from AI engines | Monthly average |
| --- | ---: |
| Before rollout | 1,114 visits |
| After rollout | 1,682 visits |
| Increase | **568 visits (+51%)** |

The figures combine ChatGPT, Gemini, Claude and Perplexity. **Visits from ChatGPT alone increased by 54%.**

Separately, AESTURA ranked first in skincare in <a href="https://www.newsworker.co.kr/news/articleView.html?idxno=519165" target="_blank" rel="noopener noreferrer">a study of AI brand recommendations reported by Newsworker</a>. The study looked at which brands AI systems recommended in their answers. The table above counts visits to AESTURA’s site from the four AI engines.

---

## 🔗 Related links

- <a href="https://www.microsoft.com/ko-kr/microsoft-industry-day/" target="_blank" rel="noopener noreferrer">Microsoft Industry Summit official program · Retail track</a>
- <a href="https://lnkd.in/p/g53uqbQg" target="_blank" rel="noopener noreferrer">Original LinkedIn post and photos from the talk</a>
- [About · My role and key achievements on Agentic GEO](/en/about/#agentic-geo)

**🏷️ Tags**　#AgenticGEO #GEO #AIAgent #Microsoft #Sulwhasoo #Amorepacific
