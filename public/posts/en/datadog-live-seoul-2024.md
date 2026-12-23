---
title: "Datadog Live Seoul 2024: Growing Amore Mall and choosing our logging tools"
date: "2024-09-29"
excerpt: "A look back at the four years leading up to my talk on service reliability and observability at Amore Mall."
tags: ["Datadog", "Conference", "Amorepacific", "Logging", "Monitoring", "Growth Strategy"]
category: "Conference"
featured: true
coverImage: "/images/posts/datadog-live-seoul/datadog_live_title.png"
---

## Four years at Amore Mall

On September 27, 2024, I spoke at Datadog Live Seoul in the Grand InterContinental Seoul Parnas. I wanted to explain how the way we built our store changed what we needed from a logging tool.

In the four years since I joined Amorepacific, we’d taken ownership of a previously outsourced frontend and adopted React. Amorepacific Mall became Amore Mall, complete with a new shopping experience. We’d also started building services around the store, including skincare tools, Beauty Feed and online reservations for in-person visits.

## Three stages of growth

<figure>
  <img src="/images/posts/datadog-live-seoul/amoremall_growth_strategy.png" alt="Amore Mall’s progression from in-house development to growth and reliability" loading="lazy" />
  <figcaption>Amore Mall’s progression from in-house development to growth and reliability</figcaption>
</figure>

1. **Bring development in-house.** We hired and developed the expertise to own the frontend architecture, make decisions locally and ship changes faster.
2. **Expand the product.** We redesigned the store and added community, online and in-person services. The platform had more ways for a customer to interact with us.
3. **Keep it dependable.** More interactions meant more places where a customer could get stuck. We needed a common way to monitor the service, investigate an incident and decide what to fix next.

## Start with the customer

<figure>
  <img src="/images/posts/datadog-live-seoul/communication_3_factors.png" alt="How incidents affect customers and the service" loading="lazy" />
  <figcaption>How incidents affect customers and the service</figcaption>
</figure>

An incident puts the relationship between the customer and the service under strain. What we can control is how we detect, understand and resolve that incident. I wanted the team to catch problems early, respond while they were happening, and use the evidence afterward to prevent a repeat.

## The seven things we tested

The next step was a proof of concept. We compared multiple tools in Amore Mall’s own environment, using the same operational questions for each.

<figure>
  <img src="/images/posts/datadog-live-seoul/troubleshoot_factor.png" alt="Alerts, live monitoring and operational dashboards" loading="lazy" />
  <figcaption>Alerts, live monitoring and operational dashboards</figcaption>
</figure>

**Troubleshooting and operations.** Could we set up actionable alerts, monitor a service around the clock and keep system health visible on a shared dashboard?

<figure>
  <img src="/images/posts/datadog-live-seoul/integrity_factor.png" alt="Integration with the existing stack, SSO and access control" loading="lazy" />
  <figcaption>Integration with the existing stack, SSO and access control</figcaption>
</figure>

**Integration and access.** Would the tool work with React, Node.js and AWS? Could we sign in through SSO and limit access according to each person’s responsibilities?

<figure>
  <img src="/images/posts/datadog-live-seoul/security_factor.png" alt="Security and visualization requirements" loading="lazy" />
  <figcaption>Security and visualization requirements</figcaption>
</figure>

**Security, visualization and monitoring.** Could we protect sensitive data and still give engineers an understandable picture of what was going wrong? These questions were easiest to answer by following a problem through the tools ourselves.

## Why we chose Datadog

<figure>
  <img src="/images/posts/datadog-live-seoul/datadog_4_factor.png" alt="The four factors behind our decision" loading="lazy" />
  <figcaption>The four factors behind our decision</figcaption>
</figure>

Four considerations carried the most weight.

- **One place to investigate.** We could move between infrastructure metrics, application behavior and logs while following the same problem.
- **Analysis.** We could use anomaly detection, live analysis and custom metrics tied to our business.
- **Growth.** Cloud integration and support for a distributed service gave us room to expand.
- **Cost.** Usage-based pricing made it possible to compare what we were paying with the engineering work the platform saved.

Attracting a new customer is hard. Earning a second visit is harder. The part of this project I keep coming back to is the time between a customer encountering a problem and our team understanding it. That’s the interval I wanted our monitoring work to shorten.

Thank you to everyone who came to the session in Seoul.

## Further reading

- <a href="https://www.linkedin.com/pulse/datadog-live-seoul-2024-%EC%97%B0%EC%82%AC-%ED%9A%8C%EA%B3%A0-%ED%83%9C%EC%9D%B8-%EC%A0%95-ivfnc/?trackingId=6bRwDsOHSVC2KJ7xFPV7aQ%3D%3D" target="_blank" rel="noopener noreferrer">My LinkedIn recap</a>
- <a href="https://www.datadoghq.com/" target="_blank" rel="noopener noreferrer">Datadog</a>
- <a href="https://www.amoremall.com/" target="_blank" rel="noopener noreferrer">Amore Mall</a>
