---
title: "🏗️ Frontend architecture – Building a monorepo with Turborepo"
date: "2025-01-15"
excerpt: "How a Turborepo monorepo helps us manage Amore Mall services, speed up builds, maintain core libraries and boost productivity with AI automation."
tags: ["Frontend", "Architecture", "Turborepo", "Monorepo", "React", "Next.js", "Amorepacific", "Vercel", "AX"]
category: "Architecture"
featured: true
coverImage: "/images/posts/frontend-architecture-turborepo/Turborepo_main_top_img.png"
---

### 📅 Overview

Amore Mall has grown by experimenting with ways to reach new audiences and win loyal customers. We try different kinds of services, collect data on how customers respond, analyze the results and use what we learn to improve the next iteration.

**Frontend architecture** plays a crucial role as the business grows and diversifies. I’ll share how we use **a Turborepo monorepo** to manage multiple services efficiently and help developers get more done.

> 💡 **What we’ll cover**
> - Keeping development efficient as the number of services grows
> - Designing a monorepo around Turborepo
> - Improving collaboration between in-house and external development teams
> - What the architecture delivers and where we plan to take it

### 🎯 More services, more coordination

As services diversify, part of a developer’s job is to reduce the overhead of managing multiple projects and communicating across in-house and external teams.

**Our main goals**
- ⚡ **A development environment that lets us deliver quickly**
- 🤝 **Better mutual understanding between internal and external developers, and higher code quality**
- 🛡️ **An architecture that supports a wide variety of services reliably**

### 🔍 Key considerations

Amorepacific runs a mix of services, including Amore Mall, Amore Store and Skin Note. Each is a separate project.

#### 📊 Seven questions we needed to address

1. **⚡ Build speed**
   - How do we prevent build times from growing with the project?

2. **🛡️ Service reliability**
   - How do we isolate a critical failure in one service so it doesn’t affect the others?

3. **📦 Shared code management**
   - How do we systematically manage core libraries for authentication, logging and other shared capabilities?

4. **🔀 Managing multiple service projects**
   - What structure lets us manage a range of services efficiently?

5. **👥 Productivity and code quality across in-house and external teams**
   - How do we streamline code reviews and decide what needs oversight?

6. **🌅 Product retirement**
   - How can we launch new services quickly, test them with customers and retire them promptly when appropriate?

7. **🔗 Minimizing dependencies between services**
   - As services grow, I believe the risk and effort of checking the impact of shared changes can outweigh the benefits of sharing code.

#### 🎯 Architecture principles

**Dividing responsibilities between in-house and external teams**
- **In-house team** — Develop and operate the core platform and key services
- **External teams** — Continuously develop and operate lightweight new services

**Core design principles**
- Core packages inject dependencies into each service.
- Each package must standardize how it receives service-specific configuration and supply the resulting values to the service.

### 🏗️ How the architecture fits together

We designed the following structure around a Turborepo monorepo.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/frontend-architecture-turborepo/turborepo_architecture_img.png" alt="Amorepacific’s Turborepo frontend monorepo showing Core Packages, Services and Shared modules" style="max-width: 100%; height: auto;" />
</div>

#### 📦 Repository structure

- **Core Packages** — Libraries for shared capabilities such as authentication and logging
- **Services** — Independent applications such as Amore Mall, Amore Store and Skin Note
- **Shared** — Common utilities and components

#### 🏛️ Core libraries

We designed and built **more than 10 enterprise-grade core libraries** for use across Amorepacific’s frontend projects.

##### 📦 Package namespaces by domain

- **@amoremall, @amorestore and similar scopes** contain packages for specific business domains.
- **@support** contains general-purpose packages.

These namespaces give us a clear separation between domain-specific features and general-purpose capabilities.

##### 🎨 Key core libraries

**@amoremall/ui-framework**
- A reusable design system built with Radix UI and Motion
- Consistent UI and UX and faster development

**@amoremall/native-bridge**
- A single bridge library for Android and iOS WebViews
- 201 unit tests to safeguard reliability
- Five standardized communication patterns

**@amoremall/eslint-config, @amoremall/typescript-config**
- Standard packages for shared Amore Mall development settings
- Consistent code quality and a better developer experience

##### 🔄 Version management

**Semantic versioning with Changesets**
- Reliable package releases and automated dependency management
- Automatic tracking of package version history
- Automatically generated changelogs that make releases transparent

**Integration with our internal repository (Nexus)**
- A pipeline to package and publish core libraries
- Greater reuse of core modules across internal systems

**Tree-shakable packages in both ESM and CJS formats**
- Smaller bundles and broad applicability
- Compatibility across different environments

### 💎 What the architecture gives us

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/frontend-architecture-turborepo/turborepo_architecture_effect_img.png" alt="Benefits of the Turborepo monorepo, including faster builds, independent services, core library management and AI automation" style="max-width: 100%; height: auto;" />
</div>

#### ⚡ 1. Faster builds

> **Key benefit** — Turborepo’s cache speeds up builds.

- 🚀 **Faster builds through caching** — We skip rebuilding unchanged code.
- ⏱️ **Higher developer productivity** — Shorter feedback cycles speed up development.
- 📊 **Measured performance** — An AMORE STORE build took 9.4 seconds. With a cache hit, AMORE MALL took 80 ms, roughly 117 times faster.

Compared with our experience using Lerna, Turborepo substantially reduced total build time by scheduling parallel work around dependencies. It automatically identifies package dependencies, runs independent tasks in parallel and sequences tasks that rely on one another.

#### 🛡️ 2. Independent services

> **Key benefit** — Removing dependencies between services improves reliability.

- 🔒 **Operational independence** — A failure in one service doesn’t affect another.
- 🎯 **Reliable delivery** — We deploy and operate each service independently.

#### 🎨 3. Freedom to choose how we develop

> **Key benefit** — We can choose the best technology stack for each service.

- 🔧 **Choice of language** — Teams select technologies that suit their service.
- 🎪 **Flexibility within a service** — Teams can adapt their development practices to the service’s needs.

#### 👥 4. Efficient collaboration

> **Key benefit** — A structure that helps in-house and external developers work together

- 📚 **Faster onboarding** — External teams can learn from the in-house team’s code for key services.
- 🔍 **More focused code reviews** — The in-house team owns the core, which helps maintain code quality.

#### 📦 5. Systematic management of the core

> **Key benefit** — Libraries give us a way to maintain the core centrally.

- 🔐 **Core libraries for authentication, logging and more** help new external teams get started quickly.
- 📊 **Consistent logging** gives every team the same system for managing logs.
- 🏷️ **Version control** with Changesets and semantic versioning makes releases reliable and automates dependency management.
- 🏢 **Central ownership of core libraries** lets us maintain consistent code quality standards across internal and external teams.
- 📦 **Enterprise-grade core libraries** now include more than 10 reusable packages.

#### 🌅 6. Faster product retirement

> **Key benefit** — We can both develop and retire new services quickly.

- ⚡ **Faster launches** — Reusing core libraries shortens development time.
- 🎯 **Efficient retirement** — External teams focus only on building the new service, making it easier to wind down that product quickly.

#### 🎯 7. Code quality and reliability

> **Key benefit** — Stable operation of key services and the core platform

- ✅ **Higher code quality** — The in-house team develops and operates key services and the core.
- 🛡️ **Reliable services** — Systematic oversight helps keep them stable.

#### 🤖 8. AI automation and agent skills

> **Key benefit** — AI automates development tasks and improves productivity.

##### 🎨 Design automation

- **Figma MCP** automates design generation to help us deliver consistent UI and UX.
- **Closing the gap between design and code** — We automatically synchronize code with the design system.

##### 📝 Development workflow automation

- **AI-generated commit messages** make day-to-day development more efficient.
- **AI-generated merge requests** automate part of the review process.
- **Automated code review** uses AI agent skills to check quality and suggest improvements.

##### 🧠 Putting AI agent skills to work

We give our AI agents the following skills.

- **Convention checks** — Automatically verify compliance with Amorepacific’s coding standards.
- **Refactoring suggestions** — Automatically suggest changes that improve code quality.
- **Documentation generation** — Generate API documentation and guides from the code.
- **Test case generation** — Produce test cases based on business logic.

Together, these skills reduce repetitive work for developers and help maintain code quality and consistency automatically.

### 🚀 Improving the architecture

Here’s what we plan to work on next.

#### 📚 1. Managing the architecture through documentation

> **Key benefit** — Systematic documentation with Docusaurus

- 📖 **Docusaurus.io** — Document the architecture and code to make them easier to manage.
- 🤖 **Deep learning** — Train AI on our documentation and code to establish Amorepacific’s coding conventions.

#### 📦 2. Version management

> **Key benefit** — A systematic approach to versioning library packages

- 🏷️ **Package versioning** lets us use libraries across a variety of Amorepacific services.
- 🔄 **Controlled updates** help keep services stable as versions change.

#### 🔗 3. Automation

> **Key benefit** — Connecting workflows through webhooks

- 🚀 **Automated deployment** triggered by webhooks
- 🚨 **Incident notifications** sent automatically when something goes wrong
- 🔀 **MR automation** for merge request workflows

### 💭 Balancing engineering and business needs

Lately, I’ve been thinking about the importance of balancing two priorities.

- **Engineering** — Building excellent code and systems
- **Business** — Delivering a working system quickly at the right level of quality

> 💭 **The question I keep coming back to** is where to strike the balance so the system meets both technical and business needs and works well for developers and business teams alike.

I’m looking at it from several angles as I work toward the right balance.

### 🎉 Wrapping up

These are the questions I’ve been working through as I design our frontend architecture.

If you’re interested in reliability and monitoring, I also wrote about [speaking at DATADOG LIVE SEOUL 2024](/en/posts/datadog-live-seoul-2024/). That post covers our strategy for adopting a log analytics tool and the work we did to stabilize Amore Mall.

#### 🚀 What’s next

Development is still underway, with plenty of trial and error. Once we’re finished, I plan to evaluate the results objectively and write a follow-up.

Thanks for reading this work in progress. I’d love to hear any suggestions for improvements or things I might have missed.

---

> 🙏 **Thank you**
>
> I hope you’ve found something useful here. Thanks for reading.

---

## 🔗 Related links

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; margin: 1.5rem 0 1rem 0;">

<div style="background: linear-gradient(135deg, #0077b5 0%, #005885 100%); border-radius: 12px; padding: 1.25rem; color: white; box-shadow: 0 4px 12px rgba(0, 119, 181, 0.2);">
  <div style="display: flex; align-items: center; margin-bottom: 0.4rem;">
    <span style="font-size: 1.4rem; margin-right: 0.6rem;">📝</span>
    <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600;">Original LinkedIn post</h3>
  </div>
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">More insights and background on our frontend architecture decisions</p>
  <a href="https://www.linkedin.com/pulse/frontend-architecture-turborepo-%ED%83%9C%EC%9D%B8-%EC%A0%95-ss2kc/?trackingId=WBVI9sc0TbeGtTKRDmXhhA%3D%3D"
     target="_blank"
     rel="noopener noreferrer"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Read the post →
  </a>
</div>

<div style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); border-radius: 12px; padding: 1.25rem; color: white; box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);">
  <div style="display: flex; align-items: center; margin-bottom: 0.4rem;">
    <span style="font-size: 1.4rem; margin-right: 0.6rem;">⚡</span>
    <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600;">Official Turborepo website</h3>
  </div>
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">Explore the features of this high-performance build system</p>
  <a href="https://turbo.build/repo"
     target="_blank"
     rel="noopener noreferrer"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Visit website →
  </a>
</div>

<div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); border-radius: 12px; padding: 1.25rem; color: white; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);">
  <div style="display: flex; align-items: center; margin-bottom: 0.4rem;">
    <span style="font-size: 1.4rem; margin-right: 0.6rem;">📚</span>
    <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600;">Further reading on Turborepo</h3>
  </div>
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">Why Turborepo will be the first big trend of 2022</p>
  <a href="https://dev.to/swyx/why-turborepo-will-be-the-first-big-trend-of-2022-4gfj"
     target="_blank"
     rel="noopener noreferrer"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Read the article →
  </a>
</div>

</div>

## 🏷️ Tags

<div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 1rem 0 0.5rem 0;">

<span style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);">#frontend_architecture</span>

<span style="background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(139, 92, 246, 0.2);">#turborepo</span>

<span style="background: linear-gradient(135deg, #ec4899, #db2777); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(236, 72, 153, 0.2);">#monorepo</span>

<span style="background: linear-gradient(135deg, #f59e0b, #d97706); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(245, 158, 11, 0.2);">#amorepacific</span>

<span style="background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);">#react</span>

<span style="background: linear-gradient(135deg, #ef4444, #dc2626); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(239, 68, 68, 0.2);">#nextjs</span>

<span style="background: linear-gradient(135deg, #06b6d4, #0891b2); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(6, 182, 212, 0.2);">#architecture</span>

<span style="background: linear-gradient(135deg, #84cc16, #65a30d); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(132, 204, 22, 0.2);">#frontend</span>

<span style="background: linear-gradient(135deg, #000000, #1a1a1a); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);">#vercel</span>

<span style="background: linear-gradient(135deg, #6366f1, #4f46e5); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(99, 102, 241, 0.2);">#ax</span>

</div>
