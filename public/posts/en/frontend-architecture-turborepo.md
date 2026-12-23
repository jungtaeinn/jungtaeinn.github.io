---
title: "Designing a Turborepo monorepo for Amorepacific"
date: "2025-01-15"
excerpt: "How we separated application code from shared frontend packages while keeping builds fast and giving each service room to change."
tags: ["Frontend", "Architecture", "Turborepo", "Monorepo", "React", "Next.js", "Amorepacific", "Vercel", "AX"]
category: "Architecture"
featured: true
coverImage: "/images/posts/frontend-architecture-turborepo/Turborepo_main_top_img.png"
---

## When one storefront becomes several services

Amore Mall, Amore Store and Skin Note have different release schedules. They also share a surprising amount of work. Every time a team needs authentication, logging or native app communication, should it implement the same behavior again?

I wanted teams to be able to launch a service quickly, change it independently and retire it cleanly. That last requirement helped clarify the design. Deleting an application shouldn’t mean searching every other service for copies of its code.

## The constraints we designed around

We considered build time, independence between services, freedom to choose implementation details, collaboration with partner teams, ownership of core code, the cost of winding down a product and the quality of what we ship.

<figure>
  <img src="/images/posts/frontend-architecture-turborepo/turborepo_architecture_img.png" alt="Amorepacific services, core packages and shared utilities in the monorepo" loading="lazy" />
  <figcaption>Amorepacific services, core packages and shared utilities in the monorepo</figcaption>
</figure>

The repository has three main parts. **Services** own customer journeys. **Core packages** provide capabilities such as authentication and logging. **Shared utilities and components** hold smaller pieces that multiple services can use. Turborepo coordinates tasks and reuses cached output.

### Where shared code lives

We built more than ten libraries. Package names tell developers whether a dependency belongs to a domain such as `@amoremall` or `@amorestore`, or to the general-purpose `@support` scope.

| Package | Responsibility |
| --- | --- |
| `@amoremall/ui-framework` | Reusable design components built on Radix UI and Motion |
| `@amoremall/native-bridge` | Android and iOS WebView integration, with five communication patterns and 201 unit tests |
| `@amoremall/eslint-config` | Shared linting rules |
| `@amoremall/typescript-config` | Consistent compiler settings |

Changesets tracks semantic versions, dependencies and changelogs. Our pipeline publishes packages to Nexus. We support ESM and CommonJS and let consumers tree-shake unused exports.

## How this changed development

<figure>
  <img src="/images/posts/frontend-architecture-turborepo/turborepo_architecture_effect_img.png" alt="Build caching and package boundaries across independent applications" loading="lazy" />
  <figcaption>Build caching and package boundaries across independent applications</figcaption>
</figure>

- **Builds.** In one comparison, an Amore Store task took 9.4 seconds and a cached Amore Mall run took 80 milliseconds, roughly 117 times faster. The cache hit is an essential part of that comparison.
- **Service ownership.** Teams can change their app without assuming responsibility for every other app. They can also choose local tools when those choices don’t affect the shared contract.
- **Collaboration.** Internal developers and partner teams work against the same package interfaces. A fix can be released once and adopted by consumers on their own schedules.
- **Product retirement.** An application can be removed while the shared libraries used elsewhere stay in place.
- **Quality.** Reusable configuration, component examples and tests make the expected behavior easier to discover.

## Documentation, releases and AI assistance

We use Docusaurus for developer guides and Storybook for live component examples. Keeping both close to the implementation helps us update the guidance when a package changes.

Shared conventions also give AI tools a concrete reference. Figma MCP connects design work to the component system. We use automation for commit messages and merge requests, and agent skills for checking conventions, suggesting refactors, writing documentation and drafting tests.

I try to judge a platform decision by what happens on the next product deadline. A new abstraction is worthwhile when it removes recurring work without forcing unrelated teams to move together. That balance matters as much as the build numbers.

For the operational side of the same journey, see [my Datadog Live Seoul talk](/en/posts/datadog-live-seoul-2024/).

## Further reading

- <a href="https://www.linkedin.com/pulse/frontend-architecture-turborepo-%ED%83%9C%EC%9D%B8-%EC%A0%95-ss2kc/?trackingId=WBVI9sc0TbeGtTKRDmXhhA%3D%3D" target="_blank" rel="noopener noreferrer">My LinkedIn article</a>
- <a href="https://turbo.build/repo" target="_blank" rel="noopener noreferrer">Turborepo</a>
- <a href="https://dev.to/swyx/why-turborepo-will-be-the-first-big-trend-of-2022-4gfj" target="_blank" rel="noopener noreferrer">An early perspective on Turborepo by swyx</a>
