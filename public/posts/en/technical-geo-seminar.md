---
title: "🎤 Reflections on my internal Technical GEO talk – How does AI read our product pages?"
date: "2026-05-15"
excerpt: "The Technical GEO design and implementation I shared with over 160 Amorepacific colleagues, using product pages, Schema.org and FAQs as examples."
tags: ["GEO", "Schema.org", "SEO", "Amorepacific", "AX"]
category: "Seminar"
featured: true
coverImage: "/images/posts/technical-geo-seminar/stage.webp"
---

## 🎤 Designing and implementing technical GEO

In January, I wrote about [the architecture and data flow of our company-wide GEO platform](/en/posts/geo-platform-architecture/). This time, I had a chance to share what I’d been researching and putting into practice with colleagues at Amorepacific. **More than 160 people** made time to join me.

When I built product detail pages for Amore Mall as a frontend developer, I spent a lot of time thinking about the order in which customers would see the information. Working on generative engine optimization (GEO) gave me another question to ask about those same pages.

> Can AI find the information on this page that a customer picks up by looking at the product images?

## 🔍 A closer look at one product page

Imagine a customer asking, **“Can I use this cream in the morning before I put on sunscreen?”** Even an accurate product name, price and size won’t answer that question. The customer wants to know the order in which to apply the products.

<figure>
  <img src="/images/posts/technical-geo-seminar/crawler.webp" alt="Taeinn Jung explaining how AI crawlers collect information from product detail pages, Schema.org markup and FAQs" width="1200" height="900" loading="lazy" />
  <figcaption>Where brand data comes from and how AI crawlers collect it, as discussed in the talk</figcaption>
</figure>

Here are the first three things I check.

1. On the **product detail page (PDP)**, I look for the brand’s instructions on application order and check whether they appear only in images.
2. In the **FAQ**, I phrase the question the way customers actually ask it and base the answer on directions the brand has verified. If the evidence is thin, I check with the product team first.
3. I make sure the product name, options and size in the **Schema.org** markup match what customers see on the page. This is especially important when a product comes in multiple sizes under the same name.

We also have to plan for changes. If someone updates the size on the page but the structured data still lists the previous size, one page now gives two conflicting answers. That’s why I devoted so much space in my earlier post to **keeping content and schema markup in sync**.

## 📊 What should we check after rollout?

Let’s ask the same question again. An AI system might mention our product but base its answer on a review from another site. Even if it cites our official page, a customer who already has an answer may never visit.

That’s why I track three things separately. **Did the answer mention the brand? Did it cite our page as a source? Did the customer actually visit?** Knowing how far the customer got helps us choose what to improve next.

<figure>
  <img src="/images/posts/technical-geo-seminar/speaker.webp" alt="Taeinn Jung on stage at Amorepacific’s internal Technical GEO seminar" width="1152" height="1536" loading="lazy" style="max-width: min(100%, 26rem); margin: auto;" />
</figure>

We’re exploring a range of approaches internally, from GEO to UCP. Preparing this talk helped me go beyond the initial question of what GEO is and think about **how to apply it to our brands and measure the results**. Thank you to everyone who joined me.

---

## 🔗 Related links

- <a href="https://lnkd.in/p/gpRaMTqs" target="_blank" rel="noopener noreferrer">Original LinkedIn post and photos from the talk</a>
- [Next · Meeting brand teams at AX in Motion](/en/posts/ax-in-motion-2026/)

**🏷️ Tags**　#GEO #Schema.org #SEO #Amorepacific #AX
