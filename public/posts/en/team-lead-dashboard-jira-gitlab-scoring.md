---
title: "📊 TeamScope — Designing a team lead dashboard that turns Jira and GitLab data into measurable scores"
date: "2026-03-16"
excerpt: "How I combined Jira and GitLab API data in Plasma DB to build a scoring dashboard that helps team leads spot bottlenecks and decide where to offer support."
tags: ["Management", "Jira", "GitLab", "Dashboard", "Scoring", "Data Visualization", "Next.js", "TypeScript", "Plasma DB"]
category: "Architecture"
featured: true
coverImage: "/images/posts/team-lead-dashboard-jira-gitlab-scoring/cover.png"
---

### 📅 Overview

One of the hardest parts of leading a team is **getting an accurate read on how everyone is doing**, day in and day out.

Who’s busy? Whose schedule is at risk? Who’s contributing most to code quality? Who needs help? The clues are scattered across meetings, gut feelings, memories and chat threads.

When those scattered signals are all you have, **you spot bottlenecks too late and spend your time reacting**.

I wanted to move from managing by intuition to **a system grounded in data**.

- I used the Jira API to collect individual ticket progress, schedules, Gantt data, work logs and effort estimates and actuals.
- I used the GitLab API to gather code quality indicators such as merge requests (MRs), review comments, the share of feedback addressed, lead time and CI pass rates.
- I normalized the data in Plasma DB.
- I turned it into scores and a dashboard a team lead could interpret at a glance.

> **The main idea**
>
> A polished dashboard is only one part of the story.
> This post explains **how team leads can use Jira, GitLab and Plasma DB to quantify how their teams operate**.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/dashboard-overview.png" alt="TeamScope’s main performance dashboard with date and developer filters, KPI cards, team score trends and a skills radar chart in one view" style="max-width: 100%; height: auto;" />
</div>

> 💡 **What we’ll cover**
> - Why I needed a way to quantify team operations
> - Designing a data pipeline connecting the Jira API, GitLab API and Plasma DB
> - The formulas behind the Jira delivery score and GitLab code quality score
> - Designing views that help leaders spot bottlenecks and opportunities for support quickly
> - Design principles for using scores to coach people while avoiding surveillance

### 🧩 Why I needed a way to quantify team operations

There’s always a lot to do. The harder part is **explaining clearly how things stand**.

- One teammate might close a lot of tickets but rarely participate in reviews.
- Another might submit high-quality MRs but struggle to meet deadlines consistently.
- Someone who repeatedly misses their effort estimates might be carrying an unreasonable workload.

Broad judgments like “doing well” or “could do better” leave a leader with equally vague options for action.

Collecting more activity logs alone won’t help. We need a way to assess **delivery, contributions to collaboration, code quality and schedule reliability** together.

> **Why quantify these signals?**
>
> It’s easy to start with “Who’s doing well?”
> The more urgent question for a leader is **“Where are the bottlenecks, who needs help, and what kind of support would make a difference?”**

I set four criteria for the design.

1. A leader should be able to assess the whole team in 10 seconds.
2. It should be easy to drill down from the team view to coaching opportunities for one person.
3. Leaders should be able to interpret schedules, effort and Jira metrics alongside MRs, reviews and GitLab metrics.
4. Scores should help spot bottlenecks early and prioritize support. They should never become a leaderboard.

### 🏗️ How I designed the dashboard

Faced with a pile of logs, a team lead wants a concise answer to one question. **“Is the team working at a sustainable, predictable pace right now?”**

I divided the system into the following layers, from collection through visualization.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/architecture-flow.png" alt="TeamScope architecture showing Jira and GitLab API data flowing into Plasma DB and through the scoring engine to the dashboard UI" style="max-width: 100%; height: auto;" />
</div>

| Layer | Role | What the team lead learns |
|------|------|----------------|
| **Jira API collection** | Collect tickets, schedules, Gantt data, work logs and effort | Is work progressing as planned? |
| **GitLab API collection** | Collect MRs, comments, review participation, lead times and CI data | Are the codebase and collaboration practices healthy? |
| **Plasma DB integration** | Normalize and reaggregate by developer, project and period | Compare different sources on a common basis |
| **Scoring Engine** | Convert complex logs into scores, grades and trends | Get a summary that’s quick to interpret |
| **Dashboard UI** | Filter, drill down, compare and explore across views | Spot bottlenecks, identify coaching opportunities and make staffing decisions |

The key was giving each system a clear responsibility.

- **Jira shows how closely delivery followed the plan.**
- **GitLab shows how well we wrote code and collaborated on it.**
- **Plasma DB brings the two together by person, project and period.**
- **The scoring engine simplifies complex data so a leader can interpret it quickly.**
- **The dashboard gives leaders an interface for making timely decisions.**

> **The design in one sentence**
>
> Before designing any screens, I worked through the system in this order.
> **Data collection → integrated storage → scoring → an interface for interpreting the results.**

With that structure in place, we can add data sources without destabilizing the whole system.

The dashboard becomes **a visual representation of how the team operates**, with the UI as the final layer.

### 🔌 What I collected through the Jira API and how leaders can use it

For Jira, I focused on **how work gets done**.

Issue counts tell only part of that story. I also wanted to see **whether work stays on schedule**, **whether effort estimates are realistic** and **whether the team keeps a transparent record of its work**.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/schedule-gantt.png" alt="TeamScope’s Gantt and effort view showing each member’s schedule and workload together to help identify risks" style="max-width: 100%; height: auto;" />
</div>

These were the core metrics I derived from the Jira API.

| Metric | Meaning | How a lead can use it |
|------|------|------------------|
| **Tickets per person** | Assigned workload | Check whether work is concentrated on a few people |
| **Ticket completion rate** | Share of assigned tickets completed | Assess execution and ability to handle scheduled work |
| **Gantt schedule adherence** | Completion relative to the baseline | Detect potential delays early |
| **Planned versus actual effort** | Estimation accuracy | Identify underestimation, overestimation and structural bottlenecks |
| **Work log consistency** | Frequency and regularity of logging | Assess transparency and how reliably teammates can coordinate |

This data helps leaders answer questions like these.

- Who is overloaded right now?
- Is a delay a sign of trouble with execution, or was the assignment unrealistic from the start?
- Is there a structural reason why a certain kind of work keeps exceeding its estimate?
- Are missing records giving the leader a misleading picture of progress?

> **What leaders can learn from Jira**
>
> Knowing who’s busy is a start.
> Management gets easier when you can explain **why the schedule is slipping**.

For example, if schedule adherence and estimation accuracy are both low, the first thing to revisit might be **how the team breaks down tasks or sets priorities**. The cause could extend well beyond one individual.

I put the Gantt chart and effort data on the same screen so a lead could spot that pattern quickly.

### 💬 What I collected through the GitLab API and how I assessed code quality

Jira shows how work progresses. GitLab gives us a view of collaboration and code quality.

Closing a lot of tickets doesn’t guarantee a healthy team.

If developers rarely review each other’s work, leave feedback unresolved or wait too long to merge, overall team efficiency can drop even when individual output looks high.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/developer-mrs.png" alt="TeamScope’s GitLab MR view showing status, comment counts, creation and merge dates and lead time for each merge request" style="max-width: 100%; height: auto;" />
</div>

I focused on the following GitLab API metrics.

| Metric | Meaning | How a lead can use it |
|------|------|------------------|
| **MR throughput** | Number of MRs merged during the period | Assess the pace of delivery |
| **Review participation** | Comments left on other people’s MRs | Assess contributions to the team and depth of collaboration |
| **Feedback resolution rate** | Share of received comments resolved | Assess responsiveness and how quickly changes are made |
| **MR lead time** | Time from creation to merge | Identify bottlenecks, waiting time and communication delays |
| **CI/CD pass rate** | Share of successful pipelines | Assess stability and deployment health |

What matters most is **how the metrics relate to each other**, beyond the raw MR count.

- High MR throughput alongside a low feedback resolution rate can signal that speed is introducing quality risks.
- If someone rarely reviews others’ work while their own MRs merge quickly, collaboration may be getting out of balance.
- Repeatedly low CI pass rates might call for a review of the test and deployment pipeline itself before drawing conclusions about a developer.

> **What leaders can learn from GitLab**
>
> It’s tempting to ask who produced the most.
> A more useful question is **“Is the team’s approach to collaborating on code healthy?”**

I treat GitLab data as a signal about **the health of the team’s collaboration practices** and avoid turning it into a judgment of individuals.

### 🗃️ Why I organized the data around Plasma DB

Jira and GitLab structure their raw data differently and operate on different timelines.

Simply joining the records doesn’t make them comparable.

- Jira organizes work management around issues, status transitions, due dates and work logs.
- GitLab organizes code changes around MRs, commits, comments and pipelines.

That’s why we need an integrated storage layer such as **Plasma DB** between the sources and the dashboard.

This layer stores data and reorganizes it into units a team lead can interpret.

Here are the basic dimensions I chose.

1. **Normalize by developer**
   Map Jira usernames, GitLab usernames and internal membership records to one team member entity.
2. **Normalize by project**
   Group multiple Jira and GitLab projects into operational units a team can filter together.
3. **Reaggregate by period**
   Let leaders examine the same dataset by month, quarter, year or custom date range.
4. **Aggregate for scoring**
   Preaggregate raw events into the inputs each scoring formula needs before presenting the results.

Once that’s in place, a leader can answer these questions just by changing the filters.

- How is the team doing overall this month?
- Looking at a single project, whose work is getting held up?
- Looking at one developer month by month, which metrics are consistently unstable?

> **The role of Plasma DB**
>
> Storage is only the starting point.
> The key is **regrouping the data into units that make sense to leaders**.

Plasma DB serves as **an operational layer that reorganizes data around the way a team lead thinks**, going beyond simply collecting records.

### 📐 Designing the scoring model

Scoring is central to this dashboard and also the part that requires the most care.

Poorly designed scores can easily make the system feel like a way to rank teammates.

I followed one clear principle.

> **Scores should help us catch bottlenecks early and start coaching conversations. Scoring for its own sake serves no purpose.**

The model has two main dimensions.

- **Jira score** — Are we delivering work as planned?
- **GitLab score** — Are we writing healthy code and collaborating effectively?

#### 1. Jira delivery score

| Metric | Points | How to interpret it |
|------|------|------------|
| Ticket completion rate | 25 | Is the person getting through their assigned work? |
| Schedule adherence | 25 | How closely does delivery follow the plan? |
| Effort estimation accuracy | 25 | Are estimates realistic? |
| Work log consistency | 25 | Is progress shared transparently? |

#### 2. GitLab code quality score

| Metric | Points | How to interpret it |
|------|------|------------|
| MR productivity | 20 | Is output consistent? |
| Code review participation | 25 | Is the person helping others and contributing to team quality? |
| Feedback resolution rate | 20 | Does the person act on feedback and improve the code? |
| MR lead time | 20 | Do changes move through the process without delays? |
| CI pass rate | 15 | Do changes consistently reach a stable state? |

#### 3. Overall score

```text
Overall score = (Jira score x 50%) + (GitLab score x 50%)
```

The crucial detail is that **the weights are adjustable**.

An even 50/50 split between Jira and GitLab won’t suit every team or situation.

- Early in a new project, speed of execution may matter more than schedule adherence.
- During a quality stabilization phase, a team may give GitLab reviews and CI more weight.
- A team stabilizing operations may prioritize effort estimation accuracy and lead time.

> **The thinking behind the scores**
>
> A score shouldn’t become a league table for employees.
> It should be **an operational aid for identifying bottlenecks and prioritizing coaching**.

That’s why I made the weights directly adjustable in the settings screen.

Priorities differ across leaders and organizations and change over time.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/scoring-weights.png" alt="TeamScope scoring settings showing how to adjust the overall Jira and GitLab weights and the weight of each metric" style="max-width: 100%; height: auto;" />
</div>

### 📊 How the dashboard makes team management easier

A scoring model is only useful if team leads can read it easily.

I designed the screens to **start with the whole team and then drill into individual details where needed**.

#### Main team dashboard

The main screen answers these questions first.

- What’s the team’s average score for this period?
- Which dimension looks weaker, Jira or GitLab?
- How does the trend change when I select a particular teammate or project?

> **The purpose of the main dashboard**
>
> A leader should be able to spend 10 seconds before a meeting
> and answer **“How is the team doing right now?”**

I brought filters, KPI cards, team score trends and a radar chart together to **help leaders quickly assess the team before a meeting**.

#### Drilling down into individual developers

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/developer-overview.png" alt="TeamScope developer view showing individual results and opportunities for support through Jira and GitLab scores, a radar chart and gauges" style="max-width: 100%; height: auto;" />
</div>

When a team metric flags something unusual, the leader can go straight to the individual view.

The important question here is **which metric is slipping**. A total score can hide that detail.

- Is the schedule on track while review participation is low?
- Is productivity high while the feedback resolution rate is low?
- Is ticket completion high while effort estimates are inaccurate?

> **The purpose of the developer view**
>
> A total score alone gives little direction.
> This view should **turn the data into specific coaching topics**.

That perspective lets a leader move from saying “Your performance is low” to asking **“What support do you need?”**

#### Tickets, MRs, effort analysis and settings

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/ticket-status.png" alt="TeamScope ticket view showing Jira issue numbers, titles, statuses, start dates and completion dates so leaders can trace the underlying records" style="max-width: 100%; height: auto;" />
</div>

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/effort-analysis.png" alt="TeamScope effort chart comparing monthly planned and actual effort to analyze estimate accuracy and resource usage patterns" style="max-width: 100%; height: auto;" />
</div>

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/project-management.png" alt="TeamScope project settings connecting multiple Jira and GitLab projects for unified management" style="max-width: 100%; height: auto;" />
</div>

These supporting screens provide the evidence to answer **“Why did we get this score?”**

A scorecard alone can be hard to interpret. Pairing it with source data and analytical views creates **a management process leaders can explain**.

### 👤 Decisions leaders can make with these screens

Showing team leads more numbers was never the end goal.

I wanted to help them make quicker, more accurate decisions and handle those decisions with greater care.

Here are some examples.

- **Identify overload** — Find teammates whose schedule adherence and estimation accuracy are both slipping and redistribute work.
- **Improve collaboration** — When someone produces a lot of work but rarely participates in reviews, adjust how they contribute to the team.
- **Detect quality risks** — Catch a pattern of high MR volume alongside low feedback resolution and CI pass rates early.
- **Distinguish coaching needs** — Separate an individual skills gap from a structural bottleneck and respond accordingly.
- **Reset priorities** — Filter to a specific project and address the areas with the greatest actual risk first.

> **What changes for the team lead**
>
> The question shifts away from “Who’s the problem?”
> Leaders can quickly decide **“What should we adjust first to help the team work better?”**

The goal is to help a leader look past the label of “someone with a low score” and see **a teammate who needs specific support or a change in working conditions right now**.

### 🎯 What the dashboard ultimately changed

I had a clear reason for building TeamScope.

I wanted leaders to be able to assess the team without jumping between systems and guessing at the current situation.

Organizing raw Jira and GitLab API data in Plasma DB and turning it into scores and visualizations makes team operations much easier to understand.

That clarity does more than save a few clicks.

- It helps leaders detect bottlenecks sooner.
- It gives them a more accurate picture of who needs support.
- It helps them explain risks on each project more quickly.
- It significantly reduces their management workload.

> **The takeaway**
>
> The dashboard leaves performance judgments to people.
> It’s **an operational tool that makes day-to-day team management easier for leaders**.

Ultimately, I designed TeamScope as **an operational tool that simplifies team management and helps leaders start better conversations**, keeping the focus on support and away from grading people.

### 🔗 Further reading

- [🤖 Building a RAG-powered AI code review agent from design to automation](/en/posts/ai-code-review-agent-rag-pipeline/)
- [🏗️ Frontend architecture – Building a monorepo with Turborepo](/en/posts/frontend-architecture-turborepo/)
