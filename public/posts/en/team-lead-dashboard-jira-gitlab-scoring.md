---
title: "TeamScope: A team dashboard built with Jira and GitLab"
date: "2026-03-16"
excerpt: "How I combined schedules, effort, merge requests and reviews in Plasma DB to help team leads investigate delays and balance workloads."
tags: ["Management", "Jira", "GitLab", "Dashboard", "Scoring", "Data Visualization", "Next.js", "TypeScript", "Plasma DB"]
category: "Architecture"
featured: true
coverImage: "/images/posts/team-lead-dashboard-jira-gitlab-scoring/cover.png"
---

## Why I built TeamScope

When a deadline slips, the first thing I want to know is where the work is waiting. Someone may be juggling too many tickets. A finished change may be sitting in a review queue. An estimate may have missed a dependency. Those situations call for different conversations, yet they can look identical in a status meeting.

I built TeamScope to connect what we planned in Jira with what actually happened in GitLab.

<figure>
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/dashboard-overview.png" alt="TeamScope team overview" loading="lazy" />
  <figcaption>TeamScope team overview</figcaption>
</figure>

## How the dashboard works

<figure>
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/architecture-flow.png" alt="Data collection, normalization, scoring and presentation" loading="lazy" />
  <figcaption>Data collection, normalization, scoring and presentation</figcaption>
</figure>

I split the system into five parts. The Jira and GitLab collectors preserve the details specific to their respective tools. Plasma DB aligns records by developer, project and reporting period. The scoring engine calculates trends and scores. The Next.js and TypeScript interface lets a lead move from a team overview to the records behind a number.

### Following a commitment in Jira

Ticket counts help me find an uneven distribution of work. Completion tells me how much of the original assignment made it through. The Gantt view puts that in context by comparing planned dates with actual completion, while worklogs help explain the gap between estimated and recorded effort.

<figure>
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/schedule-gantt.png" alt="A Gantt view of assignments and effort" loading="lazy" />
  <figcaption>A Gantt view of assignments and effort</figcaption>
</figure>

I look for patterns across several tickets. A recurring underestimate in one part of a project may call for a change to planning. Two overlapping deadlines for the same specialist may instead call for a change to assignments.

### Following a change in GitLab

I collect merge requests, review comments, feedback resolution, time from opening to merge, and pipeline results. A developer with fewer merged requests may be spending a large part of the week helping everyone else get their changes reviewed.

<figure>
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/developer-mrs.png" alt="Merge requests and review activity by developer" loading="lazy" />
  <figcaption>Merge requests and review activity by developer</figcaption>
</figure>

### Why keep a common data layer?

A ticket and an MR represent different units of work. Joining them in the browser every time someone changes a filter would make it difficult to keep comparisons consistent. Plasma DB lets me align identities and dates once and reaggregate the data for each view. I can then compare the same period across the two systems.

## Scoring and its limits

> I use the score to decide where to ask a question. A ranking alone tells me very little about what support someone needs.

Each source has a 100-point budget.

| Jira measure | Points | What I check |
| --- | ---: | --- |
| Ticket completion | 25 | Work finished against assignments |
| Schedule adherence | 25 | Delivery against the baseline |
| Effort accuracy | 25 | How close estimates were to recorded work |
| Worklog consistency | 25 | Whether progress is visible |

| GitLab measure | Points | What I check |
| --- | ---: | --- |
| Merged requests | 20 | Flow of completed changes |
| Review participation | 25 | Help given to colleagues |
| Feedback resolution | 20 | Follow-through on review comments |
| MR lead time | 20 | Time spent waiting for a merge |
| CI pass rate | 15 | Reliability of the pipeline |

The default is **50% Jira and 50% GitLab**. A team starting a new product might care more about pace. During stabilization it may emphasize reviews and CI. A team maintaining a live service may look more closely at effort estimates and lead time.

<figure>
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/scoring-weights.png" alt="Adjustable Jira and GitLab weights" loading="lazy" />
  <figcaption>Adjustable Jira and GitLab weights</figcaption>
</figure>

## From an overview to a decision

I start with the team view, select a time range and open the individual record when something stands out.

<figure>
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/developer-overview.png" alt="An individual view combining planning and engineering activity" loading="lazy" />
  <figcaption>An individual view combining planning and engineering activity</figcaption>
</figure>

Next I check the tickets behind the trend. Was the scope changed? Were several pieces of work assigned simultaneously?

<figure>
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/ticket-status.png" alt="Ticket history and progress" loading="lazy" />
  <figcaption>Ticket history and progress</figcaption>
</figure>

I compare effort over time. One difficult ticket can skew a month, so I want the history before drawing a conclusion.

<figure>
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/effort-analysis.png" alt="Monthly estimates and actual effort" loading="lazy" />
  <figcaption>Monthly estimates and actual effort</figcaption>
</figure>

Finally, the project view lets me check whether moving an assignment would simply move a conflict to another project.

<figure>
  <img src="/images/posts/team-lead-dashboard-jira-gitlab-scoring/project-management.png" alt="Work across multiple projects" loading="lazy" />
  <figcaption>Work across multiple projects</figcaption>
</figure>

The most useful outcome is a concrete next action. I can move a deadline, find another reviewer, revisit a bad estimate or ask a teammate what got in the way. That’s a better starting point for a one-on-one than a number on a leaderboard.

## Related posts

- [Automating code review with RAG](/en/posts/ai-code-review-agent-rag-pipeline/)
- [Our Turborepo monorepo](/en/posts/frontend-architecture-turborepo/)
