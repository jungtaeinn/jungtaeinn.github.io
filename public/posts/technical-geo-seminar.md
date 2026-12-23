---
title: "🎤 Technical GEO 사내 발표 후기 – AI는 우리 상품을 어떻게 읽을까?"
date: "2026-05-15"
excerpt: "아모레퍼시픽 임직원 160명 이상과 공유한 Technical GEO 설계와 구현 방법을 상품 상세 페이지, Schema.org, FAQ 예시로 풀어봅니다."
tags: ["GEO", "Schema.org", "SEO", "Amorepacific", "AX"]
category: "Seminar"
featured: true
coverImage: "/images/posts/technical-geo-seminar/stage.webp"
---

## 🎤 Technical GEO 설계 및 구현 방법

지난 1월에 [GEO 전사 플랫폼의 아키텍처와 데이터 흐름](/posts/geo-platform-architecture/)에 대한 글을 작성했었는데요. 이번에는 아모레퍼시픽 사내에서 그동안 연구하고 실제로 적용해 본 사례를 공유할 기회가 있었습니다. 바쁘신 와중에도 **160명 이상**이 참석해 주셨습니다.

프론트엔드 개발자로 아모레몰의 상품 상세 페이지를 만들 때는 고객이 어떤 순서로 정보를 보게 될지 많이 고민했습니다. GEO(Generative Engine Optimization)를 하다 보니 같은 페이지를 두고 한 가지 질문이 더 생겼습니다.

> 고객은 상세 이미지를 보고 이해한 내용을 AI도 이 페이지에서 찾아낼 수 있을까요?

## 🔍 상품 상세 페이지 한 장을 놓고 보면

예를 들어 고객이 **“이 크림은 아침에 선크림을 바르기 전에 써도 될까?”**라고 물었다고 가정해 보겠습니다. 상품명과 가격, 용량을 정확하게 전달해도 이 질문에는 답하기 어렵습니다. 고객이 궁금한 건 사용 순서니까요.

<figure>
  <img src="/images/posts/technical-geo-seminar/crawler.webp" alt="상품 상세 페이지, Schema.org와 FAQ를 AI 크롤러가 수집하는 과정을 설명하는 정태인" width="1200" height="900" loading="lazy" />
  <figcaption>발표에서 다룬 브랜드 데이터의 출처와 AI 크롤러의 수집 과정</figcaption>
</figure>

이럴 때 제가 먼저 확인하는 건 세 가지입니다.

1. **상품 상세 페이지(PDP)**에 브랜드가 안내하는 사용 순서가 있는지, 이미지에만 담겨 있지는 않은지 살펴봅니다.
2. **FAQ**에는 고객이 실제로 물어보는 표현으로 질문을 적고, 브랜드가 확인한 사용법을 근거로 답합니다. 근거가 부족하면 제품 담당자에게 먼저 확인합니다.
3. **Schema.org**로 표현한 상품명, 옵션, 용량 등이 고객이 보는 페이지와 일치하는지 확인합니다. 같은 이름으로 여러 용량을 판매하는 상품이라면 특히 이 부분이 중요합니다.

상품 정보가 바뀌는 경우도 생각해야 합니다. 화면에서 용량을 변경했는데 구조화 데이터에 이전 용량이 남아 있다면 한 페이지에서 서로 다른 정보를 제공하게 됩니다. 제가 앞선 글에서 콘텐츠와 스키마를 **어떻게 함께 유지보수할 것인가**에 많은 지면을 할애했던 이유입니다.

## 📊 적용하고 나서 무엇을 확인할까?

앞의 질문을 다시 해보겠습니다. AI가 우리 제품을 언급했더라도 다른 사이트의 후기를 보고 답했을 수 있습니다. 공식 사이트를 인용했더라도 고객이 이미 답을 얻었다면 방문까지 이어지지 않을 수 있고요.

그래서 저는 **브랜드가 언급됐는지, 우리 페이지가 출처로 인용됐는지, 실제로 고객이 방문했는지**를 각각 확인하려고 합니다. 어디까지 이어졌는지 알아야 다음에 손볼 곳도 정할 수 있습니다.

<figure>
  <img src="/images/posts/technical-geo-seminar/speaker.webp" alt="아모레퍼시픽 사내 Technical GEO 세미나 연단에서 발표하는 정태인" width="1152" height="1536" loading="lazy" style="max-width: min(100%, 26rem); margin: auto;" />
</figure>

사내에서도 GEO부터 UCP까지 여러 시도를 하고 있습니다. 이번 발표를 준비하면서 저 역시 ‘GEO가 무엇인가’에서 한 걸음 더 들어가, **우리 브랜드에 적용하고 그 효과를 어떻게 확인할 것인가**를 돌아볼 수 있었습니다. 함께해 주신 분들께 감사드립니다.

---

## 🔗 관련 링크

- <a href="https://lnkd.in/p/gpRaMTqs" target="_blank" rel="noopener noreferrer">LinkedIn 원문과 발표 사진</a>
- [다음 이야기 · AX in Motion에서 만난 브랜드 담당자들](/posts/ax-in-motion-2026/)

**🏷️ 태그**　#GEO #Schema.org #SEO #Amorepacific #AX
