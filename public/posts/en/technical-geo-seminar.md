---
title: "Technical GEO at Amorepacific: How does AI read a product page?"
date: "2026-05-15"
excerpt: "A practical look at product detail pages, Schema.org and FAQs from a session with over 160 colleagues at Amorepacific."
tags: ["GEO", "Schema.org", "SEO", "Amorepacific", "AX"]
category: "Seminar"
featured: true
coverImage: "/images/posts/technical-geo-seminar/stage.webp"
---

## From a product page to an answer

In January, I wrote about [the architecture and data flow of our GEO platform](/en/posts/geo-platform-architecture/). In May I had the chance to share what we’d tried so far with more than 160 colleagues at Amorepacific.

As a frontend engineer at Amore Mall I spent a lot of time thinking about the order in which a shopper sees information. Generative engine optimization (GEO) gave me another question to ask about the same page.

> A shopper can read the instructions in a product image. Can an AI system find those instructions on the page too?

## Where I look first

Imagine someone asks, **“Can I use this cream before sunscreen in the morning?”** A product feed could get the name, price and size exactly right and still leave the question unanswered. The shopper needs to know the order of application.

<figure>
  <img src="/images/posts/technical-geo-seminar/crawler.webp" alt="Tracing the sources available to a crawler, from product pages to FAQs" loading="lazy" />
  <figcaption>Tracing the sources available to a crawler, from product pages to FAQs</figcaption>
</figure>

1. **The product detail page.** I look for the brand’s instructions and check whether the only copy is inside an image.
2. **The FAQ.** I phrase the question the way a shopper would and use verified instructions for the answer. If the information is missing, the next stop is the product team.
3. **Schema.org markup.** I compare the product name, options and volume with what the shopper sees. It’s surprisingly easy to get this wrong for a product sold in several sizes.

Think about what happens when a shopper selects a different size. If the page updates but the structured data still reports the old volume, one URL is giving two answers. That’s why I spent so much of the January article on maintaining the content and markup together.

## What changes after publication?

Let’s ask the sunscreen question again. An answer might mention our product while relying on a review elsewhere. It might cite our official page and give the shopper enough information to finish without clicking.

I want to know three things separately. **Did the answer mention the brand? Did it cite our page? Did someone visit?** Each gives me a different place to look when deciding what to improve.

<figure>
  <img src="/images/posts/technical-geo-seminar/speaker.webp" alt="Presenting technical GEO at Amorepacific" loading="lazy" />
  <figcaption>Presenting technical GEO at Amorepacific</figcaption>
</figure>

At Amorepacific, teams are exploring everything from GEO to UCP. Preparing this session helped me move from defining GEO to deciding how to apply it to a specific brand and measure the results. Thank you to everyone who made time to join.

[Next · Talking with brand teams at AX in Motion](/en/posts/ax-in-motion-2026/)

## Further reading

- <a href="https://lnkd.in/p/gpRaMTqs" target="_blank" rel="noopener noreferrer">The original LinkedIn post and photos</a>
