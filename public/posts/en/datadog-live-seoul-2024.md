---
title: "🚀 Speaking at DATADOG LIVE SEOUL 2024 – Amore Mall’s growth strategy and our move to log analytics"
date: "2024-09-29"
excerpt: "At DATADOG LIVE Seoul 2024 in Grand InterContinental Parnas Hall, I shared Amore Mall’s growth strategy and how logging improved reliability."
tags: ["Datadog", "Conference", "Amorepacific", "Logging", "Monitoring", "Growth Strategy"]
category: "Conference"
featured: true
coverImage: "/images/posts/datadog-live-seoul/datadog_live_title.png"
---

### 📅 About the talk

On Friday, September 27, 2024, I spoke at **DATADOG LIVE Seoul 2024** in the Grand InterContinental Parnas Hall. I shared Amore Mall’s growth strategy and how adopting a logging tool helped us improve and stabilize the service.

> 💡 **What we’ll cover**
> - Four years of digital transformation at Amore Mall
> - How we developed and executed a three-stage growth strategy
> - How customer experience shaped our approach to logging
> - How we chose Datadog and what happened after adoption

### 🏢 Four years of change at Amore Mall

In my four years at Amorepacific, I’ve seen Amore Mall go through some **fundamental changes**.

#### 🔄 Technology
- **We brought development in-house and moved to React after relying on an external vendor.**
- **We adopted a modern frontend architecture.**

#### 🎨 Brand and user experience
- **We shortened the name from Amorepacific Mall to Amore Mall.**
- **We redesigned the entire UI and UX as part of a major relaunch.**

#### 🌐 Platform expansion
- **We connected physical stores with the online mall through services including Skin Note, Beauty Feed and O2O.**

### 🎯 Three stages of growth at Amore Mall

One of the first things I did when I joined Amorepacific was develop and put into practice **a structured, long-term growth strategy**.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/datadog-live-seoul/amoremall_growth_strategy.png" alt="Amore Mall’s growth strategy" style="max-width: 100%; height: auto;" />
</div>

To support Amorepacific’s broader digital transformation, we worked to grow the service in three stages. **Bring development in-house → enhance the service → stabilize operations.**

#### 🏗️ Stage 1. Bringing development in-house

> **Goal** — Reduce dependence on external vendors and build our own development capabilities.

- ✅ **Build in-house expertise and reduce outsourcing**
- ✅ **Introduce a modern React-based frontend architecture**
- ✅ **Gain technical independence by building an internal development team**

**Key results** — Faster development and control over technical decisions

#### 🚀 Stage 2. Enhancing the service

> **Goal** — Optimize performance and expand the platform.

- ✅ **Improve performance and the user experience**
- ✅ **Expand the range of services** with Skin Note, Beauty Feed and O2O
- ✅ **Strengthen the brand through a complete UI and UX redesign**

**Key results** — Higher user satisfaction and a broader service portfolio

#### 🛡️ Stage 3. Stabilizing operations

> **Goal** — Make the service reliable and base operational decisions on data.

- 🔄 **Introduce log analytics to make service monitoring systematic**
- 🔄 **Build a system for anticipating and responding to incidents**
- 🔄 **Use data to make decisions that improve the customer experience**

**Key results** — Proactive incident management and a better customer experience

### 👥 Starting with the customer experience

Having brought development in-house and enhanced the service, we entered **the stabilization stage**, the focus of this post. My first priority was **the customer experience**.

#### 🔍 A key insight about incidents, services and customers

To communicate effectively with customers, we need to understand and analyze **the relationship between incidents, the service and the people who use it**.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/datadog-live-seoul/communication_3_factors.png" alt="How incidents, the service and customers affect one another" style="max-width: 100%; height: auto;" />
</div>

> 💭 **What I realized** was that the part we could control was **how we managed incidents**.

I concluded that **anticipating and controlling incidents** was essential to move from the first two stages into stabilization.

#### 🎯 Our strategic priorities

- **Preventive management** — Act before an incident occurs
- **Real-time monitoring** — Keep a continuous watch on service health
- **Data-driven decisions** — Use objective metrics to guide improvements

### 🔧 Our strategy for adopting a logging tool

We decided to **adopt a logging tool** to collect, analyze and visualize customer behavior, giving us an objective basis for our decisions.

#### 📊 Seven factors in selecting a logging tool

We systematically compared the options using **seven key factors**.

##### 🔧 1. Troubleshooting and operations

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/datadog-live-seoul/troubleshoot_factor.png" alt="Troubleshooting and operational requirements" style="max-width: 100%; height: auto;" />
</div>

- ⚡ **Shorter incident response times** through real-time notifications that help us resolve problems quickly
- 📈 **Real-time monitoring** of service health around the clock
- 🚨 **Notifications and alerts** triggered automatically when metrics cross a threshold

##### 🔗 2. Integration and identity and access management (IAM)

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/datadog-live-seoul/integrity_factor.png" alt="Integration and IAM" style="max-width: 100%; height: auto;" />
</div>

- 🔌 **Integration with existing systems** and compatibility with our infrastructure
- 👥 **User permissions** with fine-grained access controls
- 🔐 **Single sign-on (SSO) integration** to meet corporate security policies

##### 🛡️ 3. Security, visualization and monitoring

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/datadog-live-seoul/security_factor.png" alt="Security, visualization and monitoring" style="max-width: 100%; height: auto;" />
</div>

- 🔒 **Data security** to protect sensitive log data
- 📊 **Dashboards and visualizations** that make data easy to interpret
- 📈 **Performance monitoring** to track system metrics

#### 🧪 Running a proof of concept (PoC)

We grouped the capabilities we needed by theme, then **compared several logging tools in a PoC** and documented the strengths and weaknesses of each.

> 💡 **How we ran the PoC** — We tested each tool’s performance and compatibility in the actual Amore Mall environment.

### 🎯 Why we chose Datadog

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/datadog-live-seoul/datadog_4_factor.png" alt="Why we chose Datadog" style="max-width: 100%; height: auto;" />
</div>

We concluded that **Datadog was the best fit for Amore Mall**. **Four factors** drove our decision.

#### 🏗️ 1. A unified monitoring platform

> **Key benefit** — We could manage all our monitoring in one place.

- 🔗 **One platform for infrastructure, applications and logs**
- 🔌 **Compatibility with a wide range of technologies**, including React, Node.js and AWS
- 📊 **Real-time dashboards** for an immediate view of what’s happening

#### 🧠 2. Powerful analytics

> **Key benefit** — We could use data to understand what was happening.

- 🔍 **Advanced queries and filters** to retrieve exactly the data we needed
- 🤖 **Machine learning–based anomaly detection** to help prevent incidents
- 📈 **Custom metrics** to track indicators specific to our business

#### ⚡ 3. Scalability and reliability

> **Key benefit** — A stable platform that could grow with us

- ☁️ **Cloud-native architecture** for flexible scaling
- 🛡️ **High availability** to minimize downtime
- 🌍 **Global service support** to prepare for international expansion

#### 💰 4. Cost efficiency

> **Key benefit** — Getting the most out of our investment

- 📊 **Usage-based pricing** for transparent cost management
- 💡 **Savings over our previous tools** to make better use of our budget
- 📈 **Measurable ROI** to quantify the return on our investment

### 💎 Customer loyalty and service reliability

#### 🎯 The central challenge

Bringing new customers to our service is hard. **Turning them into loyal customers and keeping them is even harder.**

#### 🛡️ How we approached it

That makes reliability and **preventive management through continuous monitoring** all the more important.

- **Incident prevention** — Take action before problems arise
- **Real-time monitoring** — Watch service health 24/7
- **Customer experience optimization** — Use data to guide improvements

### 🎉 Wrapping up

Speaking at **DATADOG LIVE Seoul 2024** was a meaningful opportunity to share how Amore Mall has grown and what we learned from adopting a log analytics tool.

#### 🚀 Looking ahead

We’ll keep improving our technology and services with customers in mind to deliver **a better digital experience**.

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
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">Read more about the talk and the lessons behind it</p>
  <a href="https://www.linkedin.com/pulse/datadog-live-seoul-2024-%EC%97%B0%EC%82%AC-%ED%9A%8C%EA%B3%A0-%ED%83%9C%EC%9D%B8-%EC%A0%95-ivfnc/?trackingId=6bRwDsOHSVC2KJ7xFPV7aQ%3D%3D"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Read the post →
  </a>
</div>

<div style="background: linear-gradient(135deg, #632ca6 0%, #4a1f7a 100%); border-radius: 12px; padding: 1.25rem; color: white; box-shadow: 0 4px 12px rgba(99, 44, 166, 0.2);">
  <div style="display: flex; align-items: center; margin-bottom: 0.4rem;">
    <span style="font-size: 1.4rem; margin-right: 0.6rem;">🐕</span>
    <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600;">Datadog’s official website</h3>
  </div>
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">Explore all the features of its unified monitoring platform</p>
  <a href="https://www.datadoghq.com/"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Visit website →
  </a>
</div>

<div style="background: linear-gradient(135deg, #e91e63 0%, #c2185b 100%); border-radius: 12px; padding: 1.25rem; color: white; box-shadow: 0 4px 12px rgba(233, 30, 99, 0.2);">
  <div style="display: flex; align-items: center; margin-bottom: 0.4rem;">
    <span style="font-size: 1.4rem; margin-right: 0.6rem;">🛍️</span>
    <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600;">Amore Mall’s official website</h3>
  </div>
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">Experience our beauty platform firsthand</p>
  <a href="https://www.amoremall.com/"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Visit the store →
  </a>
</div>

</div>

## 🏷️ Tags

<div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 1rem 0 0.5rem 0;">

<span style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);">#datadog_live_seoul2024</span>

<span style="background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(139, 92, 246, 0.2);">#datadog</span>

<span style="background: linear-gradient(135deg, #ec4899, #db2777); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(236, 72, 153, 0.2);">#amorepacific</span>

<span style="background: linear-gradient(135deg, #f59e0b, #d97706); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(245, 158, 11, 0.2);">#amoremall</span>

<span style="background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);">#Datadog</span>

<span style="background: linear-gradient(135deg, #ef4444, #dc2626); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(239, 68, 68, 0.2);">#Amorepacific</span>

<span style="background: linear-gradient(135deg, #06b6d4, #0891b2); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(6, 182, 212, 0.2);">#LogAnalytics</span>

<span style="background: linear-gradient(135deg, #84cc16, #65a30d); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(132, 204, 22, 0.2);">#Monitoring</span>

<span style="background: linear-gradient(135deg, #f97316, #ea580c); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(249, 115, 22, 0.2);">#GrowthStrategy</span>

</div>
