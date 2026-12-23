---
title: "Designing a shared GEO platform for multiple brands"
date: "2026-01-27"
excerpt: "How we use product facts, customer reviews, structured data and versioned prompts to maintain content for generative search at Amorepacific."
tags: ["GEO", "Generative Engine Optimization", "SEO", "AI", "Architecture", "Amorepacific", "Schema.org", "E-E-A-T", "CEP"]
category: "Architecture"
featured: true
coverImage: "/images/posts/geo-platform-architecture/geo_background_top.png"
---

## What should a product page tell an AI engine?

When I began working on generative engine optimization (GEO), I saw many implementations that simply mapped the fields in a product API to a schema. That’s a reasonable way to publish a name, price and size. It leaves out much of what shoppers ask about.

In our internal study group and project work, I started exploring two questions. **What would an excellent result look like for one product? How could we keep that standard across a catalog without asking merchandisers to rewrite every page by hand?**

I expect traditional SEO and GEO to coexist as the way people search evolves. The architecture below uses the product detail page as a working example.

## Choose what to optimize

Publishing broadly can produce quick visibility on a range of queries. It is also easy to end up with pages that sound interchangeable. Our aim was for the content on each page to reflect the information available for that product. That requires a way to revise the output when the source or our standards change.

We needed five inputs.

- An understanding of brand marketing, including experience, expertise, authoritativeness and trustworthiness (E-E-A-T) and the creator economy platform (CEP) context.
- Technical guidance for SEO and Schema.org markup.
- Product records and customer reviews.
- A set of carefully prepared reference examples that show what good output looks like.
- Prompts that use those examples and can be revised independently of the storefront.

## Architecture and data flow

<figure>
  <img src="/images/posts/geo-platform-architecture/geo_architecture.jpeg" alt="Shared platform architecture for product content and structured data" loading="lazy" />
  <figcaption>Shared platform architecture for product content and structured data</figcaption>
</figure>

The storefront needs a result it can render. The team responsible for content needs to change how that result is generated without rebuilding the page for every brand.

<figure>
  <img src="/images/posts/geo-platform-architecture/geo_data_flow.png" alt="Cache lookup, product and review retrieval, agent execution and rendering" loading="lazy" />
  <figcaption>Cache lookup, product and review retrieval, agent execution and rendering</figcaption>
</figure>

### Seven steps from request to maintenance

1. **Check the cache.** Look for a GEO result for this product before generating a new one.
2. **Fetch the inputs.** On a miss, retrieve product details and customer reviews.
3. **Build the prompt.** Combine the reference examples with the relevant marketing, Schema.org and SEO documents.
4. **Run the agent.** Generate content and structured information for this product.
5. **Render the result.** The page reads the output and places metadata and markup where they belong.
6. **Plan visible content.** Use what we learned to improve the product description itself.
7. **Maintain the system.** Track versions of prompts and examples so we can revisit the choices that produced a result.

## Building a reference example

Start with the words that recur in product reviews. Compare them with the product information and decide which details the brand can substantiate. Then consider how a brand such as Sulwhasoo or LABO-H would express those details.

The resulting page becomes an example for future runs. When we add a brand, we review its own customer language and positioning before reusing that example. The data flow can stay the same even when the best answer changes.

<figure>
  <img src="/images/posts/geo-platform-architecture/geo_result_example.png" alt="An example of a search result using Amore Mall content" loading="lazy" />
  <figcaption>An example of a search result using Amore Mall content</figcaption>
</figure>

## What we gain

A curated example makes quality easier to discuss. Versioning gives us a manageable way to refine prompts for products, events and FAQs. Reusing generated results also limits repeated model calls and the work required from merchandisers.

The part I want to keep improving is the connection between the answer a customer needs and the evidence available on the page. That’s the standard I’d use to judge whether a new brand is ready to adopt the platform.

For another perspective on sharing infrastructure across teams, see [our Turborepo monorepo](/en/posts/frontend-architecture-turborepo/).

## Further reading

- <a href="https://www.linkedin.com/pulse/geogenerative-engine-optimization-%EC%A0%84%EC%82%AC-%ED%94%8C%EB%9E%AB%ED%8F%BC-%ED%99%95%EB%8C%80%EB%A5%BC-%EC%9C%84%ED%95%9C-%EC%95%84%ED%82%A4%ED%85%8D%EC%B3%90-%EB%B0%8F-%ED%83%9C%EC%9D%B8-%EC%A0%95-l7hmc/?trackingId=wf5kZPZFC0LgDutp%2FcLEdA%3D%3D" target="_blank" rel="noopener noreferrer">My original LinkedIn article</a>
- <a href="https://schema.org/" target="_blank" rel="noopener noreferrer">Schema.org</a>
- <a href="https://agentskills.io/home" target="_blank" rel="noopener noreferrer">Agent Skills</a>
