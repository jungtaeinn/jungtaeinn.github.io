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

Our Sulwhasoo case study was featured in <a href="https://www.economicreview.kr/news/articleView.html?idxno=64021" target="_blank" rel="noopener noreferrer">Economic Review’s coverage of the summit (in Korean)</a>. To see how the four agents work together, imagine a customer asking, “At what point in my skincare routine should I apply this serum?”

### 1. INTENT · The context behind a customer’s search

On social media and in reviews, customers express the same concern in different ways. “Which step?” “Before toner?” “Right after cleansing?” We group these questions under the intent “order of application” and link them to the product information needed to answer them.

At the time of the talk, we were using Microsoft Fabric to analyze about 15 million records, combining two years of historical data with a daily stream of social posts, reviews and market research. Each card on the dashboard describes a situation that prompts someone to look for a product. Marketers can open the original sources behind each card. **Only cards they approve** feed into schema and content generation.

### 2. FACTS · Product information and schema markup

We gather the product name, instructions and other details from the product detail page (PDP) to support the answer. The schema generation agent creates structured data (JSON-LD) for the page and applies it to the site. At this stage, the key is making sure **the structured data matches the brand’s official guidance**.

One example I showed on stage was First Care Activating Serum on Sulwhasoo’s US site. A shopper saw one product, but the schema represented its variants as three separate product nodes. If we wanted to add instructions, which node should they point to?

We merged the three nodes into one and linked the product page, the instructions and six new FAQ entries to that single node. Now the data makes it clear **which product the question and answer refer to** when someone asks whether to use the serum right after cleansing.

### 3. CONTENT · Answering the customer’s question

We use the customer’s own phrasing and the product details to create FAQs and other content that answers their questions. In this case, the first sentence should tell readers exactly when to apply the serum. AI drafts the copy, and the brand team checks it against official guidance and publishes it.

### 4. MEASURE · Using citations to decide what to do next

After publication, we check how AI engines answer related questions and which pages they cite. For example, if they only cite the official page when the question includes the product name, we revisit whether customers who don’t know the name can find the answer using their own words.

Because the same question can yield different answers each time, we put together a reference set of questions we call **golden queries**. We keep a core set of questions that reflect the brand’s identity and rotate in others as customer interests change. We run the same queries repeatedly across ChatGPT, Gemini and Google AI Overviews to see how often each engine cites the official page over time.

That’s why the arrow on the slide loops back to the beginning. **We use the results to prioritize which questions to address and which content to improve next.**

<figure>
  <img src="/images/posts/microsoft-industry-summit-2026/retail.webp" alt="Taeinn Jung presenting Sulwhasoo’s GEO work in the retail track at Microsoft Industry Summit" width="1200" height="960" loading="lazy" />
  <figcaption>The retail session introducing Sulwhasoo’s GEO agent platform</figcaption>
</figure>

## 🛠️ Working as both PM and core developer

As an engineer, my biggest challenges were designing a multi-agent system using AI Search, RAG and vision language models, and organizing data collection and processing around a medallion architecture. I used AI myself at every stage, from product planning and design through development and testing.

For schema generation, we drew a clear line between **what the model proposes and what the code verifies**. Given a URL, the agent reads the page markup and reviews, then uses a vision language model to identify which product attributes the text in each image describes. If we receive product data as JSON, we skip extraction. Both paths converge on the same steps. We normalize the data, generate the schema and run checks in code. Anything that fails goes back for correction.

To my surprise, the subject I had to study most as a PM was marketing. Even when answering a straightforward question about application order, I found myself wondering which words would sound natural to a Sulwhasoo customer. I needed to understand the brand’s voice before I could discuss what good content looked like.

I also coordinated with the brand’s marketing team and Microsoft’s forward deployed engineers (FDEs) to decide what to build first and how to verify it.

<figure>
  <img src="/images/posts/microsoft-industry-summit-2026/sulwhasoo.webp" alt="Sulwhasoo’s exhibition space at Microsoft Industry Summit at COEX" width="1200" height="900" loading="lazy" />
  <figcaption>The Sulwhasoo booth at Microsoft Industry Summit</figcaption>
</figure>

These days, I go from designing a data pipeline to thinking through a single line of brand copy and back to writing code. Every day is hectic, but I can’t remember a time when I’ve been happier as an engineer. Thank you to my colleagues at Sulwhasoo and Microsoft who designed and built this with me, and to everyone who believed in the project and supported us.

## 📈 December 2026 update on AESTURA’s results and Sulwhasoo’s launch plans

### What we deployed on AESTURA’s Korean site

Of the four agents we presented at the summit, **only the schema markup agent (FACTS)** went live on AESTURA’s Korean site. It automates the creation and optimization of JSON-LD that links product information to FAQs. I also recommended and implemented additional GEO improvements to help AI engines cite the brand’s official pages more often.

We tracked three metrics separately before and after these changes. How often did a page **appear in AI search**? How often did an AI answer **cite it as a source**? How often did people **visit the site from an AI engine**?

| Metric and reporting period | Before → After |
| --- | ---: |
| Visits from AI engines (monthly average) | 1,114 → 1,682<br>**+51%** |
| Citations in Microsoft Copilot answers (monthly total) | 41 → 592<br>**≈14.4×** |
| Google AI search impressions (daily average for each month) | 1,192 → 2,958<br>**+148%** |

ChatGPT, Gemini, Claude and Perplexity together sent **568 more visits per month on average** to AESTURA’s site. **Visits from ChatGPT alone increased by 54%.** We counted Copilot citations and Google AI impressions separately from visits.

AESTURA also ranked first in skincare in <a href="https://www.newsworker.co.kr/news/articleView.html?idxno=519165" target="_blank" rel="noopener noreferrer">AIBIX lab’s November study, reported by Newsworker</a>. This independent study looked at which brands AI systems recommended in their answers. The ranking is separate from the site metrics in the table.

### Preparing for the full launch at Sulwhasoo

Agentic GEO began with a proposal from Sulwhasoo. I worked with our product owner, Jihyun Min, and the Sulwhasoo team to shape the service. I traveled to the US and served as the point of contact for the local business team.

The First Care Activating Serum example from Sulwhasoo’s US site illustrated how we improved the schema. For Sulwhasoo, we’re **targeting June 2027 for the full launch of all four agents**. They’ll work together to identify customer questions, generate content, publish schema markup and track citations.

---

## 🔗 Related links

- <a href="https://www.microsoft.com/ko-kr/microsoft-industry-day/" target="_blank" rel="noopener noreferrer">Microsoft Industry Summit official program · Retail track</a>
- <a href="https://lnkd.in/p/g53uqbQg" target="_blank" rel="noopener noreferrer">Original LinkedIn post and photos from the talk</a>
- <a href="https://lnkd.in/p/gD76HSZf" target="_blank" rel="noopener noreferrer">LinkedIn · AESTURA’s GEO results and Sulwhasoo’s launch plans</a>
- [About · My role and key achievements on Agentic GEO](/en/about/#agentic-geo)

**🏷️ Tags**　#AgenticGEO #GEO #AIAgent #Microsoft #Sulwhasoo #Amorepacific
