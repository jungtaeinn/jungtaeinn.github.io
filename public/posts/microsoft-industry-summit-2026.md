---
title: "🎤 Microsoft Industry Summit 2026 연사 회고 – 설화수와 함께 만든 Agentic GEO"
date: "2026-09-30"
updated: "2026-12-23"
excerpt: "설화수 GEO 프로젝트의 PM이자 코어 개발자로서 Microsoft와 함께 네 개의 AI 에이전트를 설계하고, 고객의 질문부터 콘텐츠 발행과 인용 측정까지 연결한 경험을 공유합니다."
tags: ["Agentic GEO", "GEO", "AI Agent", "Microsoft", "Sulwhasoo", "Amorepacific"]
category: "Conference"
featured: true
coverImage: "/images/posts/microsoft-industry-summit-2026/agents.webp"
---

## 🎤 AI 검색 시대의 브랜드 경쟁력

2026년 9월 30일, 서울 코엑스에서 열린 **Microsoft Industry Summit** 리테일 트랙에서 설화수 GEO 프로젝트의 PO이자 설계자이신 민지현 님과 함께 아모레퍼시픽의 GEO 전략을 발표했습니다.

지난 5월에 [Technical GEO 설계와 구현 방법](/posts/technical-geo-seminar/)을 사내에서 공유하고, 6월에는 [AX in Motion 부스](/posts/ax-in-motion-2026/)에서 여러 브랜드 담당자분들을 만났습니다. 7월부터는 **Agentic GEO의 PM이자 코어 개발자**로 Microsoft 엔지니어들과 함께 플랫폼을 만들고 있습니다.

이번 발표에서 제가 가장 설명하고 싶었던 부분은 네 개의 에이전트를 연결한 이유였습니다.

> 고객이 궁금해하는 내용을 찾아 글을 한 편 발행했습니다. 그러면 다음에는 어떤 글을 새로 쓰고, 어떤 글을 고쳐야 할까요?

## 🔄 네 개의 에이전트, 하나의 Loop

가령 고객이 “이 세럼은 스킨케어 몇 번째 단계에 바르나요?”라고 묻는 상황을 예로 들어보겠습니다.

### 1. FACTS · 제품 정보와 스키마 마크업

먼저 상품 상세 페이지(PDP)에서 제품명, 사용법 등 답변의 근거가 될 정보를 정리합니다. 스키마 생성 에이전트는 페이지에 맞는 구조화 데이터(JSON-LD)를 만들고 사이트에 적용합니다. 이 단계에서는 **브랜드가 공식적으로 안내하는 내용과 구조화 데이터가 일치하는지**가 중요합니다.

### 2. INTENT · 고객이 제품을 찾는 맥락

소셜과 리뷰를 살펴보면 ‘몇 번째에 써요?’, ‘토너 전인가요?’, ‘세안하자마자 바르나요?’처럼 표현은 달라도 같은 고민을 담은 질문이 있습니다. 이 질문들을 ‘사용 순서’라는 의도로 묶고, 답변에 필요한 제품 정보를 연결합니다.

### 3. CONTENT · 고객의 질문에 답하는 콘텐츠

고객의 표현과 제품 정보를 바탕으로 FAQ와 답변형 콘텐츠를 만듭니다. 이 경우 첫 문장에 고객이 찾는 사용 순서가 나와야 합니다. 브랜드가 공식적으로 안내하는 범위 안에서 설명했는지 검토한 뒤 사이트에 반영합니다.

### 4. MEASURE · 인용 결과를 다음 작업으로

발행 후에는 관련 질문에 AI가 어떻게 답하는지, 어떤 페이지를 출처로 인용했는지 확인합니다. 예를 들어 제품명까지 넣어야 공식 페이지가 인용된다면, 제품명을 모르는 고객이 사용하는 표현으로도 답을 찾을 수 있을지 다시 살펴봅니다.

이렇게 **측정 결과를 바탕으로 다음에 보완할 질문과 콘텐츠의 우선순위를 정하는 것**이 발표 자료의 화살표가 다시 처음으로 돌아가는 이유입니다.

<figure>
  <img src="/images/posts/microsoft-industry-summit-2026/retail.webp" alt="Microsoft Industry Summit 리테일 트랙에서 설화수 GEO 사례를 발표하는 정태인" width="1200" height="960" loading="lazy" />
  <figcaption>설화수의 GEO 에이전트 플랫폼을 소개한 리테일 세션</figcaption>
</figure>

## 🛠️ PM과 코어 개발자를 함께 하면서

엔지니어로서는 AI Search, RAG, Vision LLM을 활용한 멀티 에이전트 시스템을 설계하고, 데이터가 수집되고 가공되는 과정을 Medallion Architecture로 구성하는 일이 큰 과제였습니다. 서비스 기획과 디자인부터 개발, 테스트까지 직접 AI를 활용해 진행했습니다.

PM으로서 더 많이 공부해야 했던 분야는 의외로 마케팅이었습니다. 같은 ‘사용 순서’에 대한 답이라도 어떤 표현을 써야 설화수의 고객에게 자연스럽게 다가갈지 고민하게 됐습니다. 브랜드의 결을 이해해야 어떤 결과물을 좋은 콘텐츠라고 판단할지도 이야기할 수 있었습니다.

브랜드 마케팅 담당자와 Microsoft FDE(Forward Deployed Engineer) 분들 사이에서 무엇을 먼저 개발하고 어떻게 확인할지 조율하는 것도 제 역할이었습니다.

<figure>
  <img src="/images/posts/microsoft-industry-summit-2026/sulwhasoo.webp" alt="코엑스 Microsoft Industry Summit 행사장에 마련된 설화수 전시 공간" width="1200" height="900" loading="lazy" />
  <figcaption>Microsoft Industry Summit 행사장의 설화수 부스</figcaption>
</figure>

데이터 파이프라인을 설계하다가 브랜드의 문장 하나를 고민하고, 다시 코드로 돌아오는 날들이 이어지고 있습니다. 하루하루 정신없이 바쁘지만 엔지니어로서 이렇게 행복한 시간이 또 있을까 싶습니다. 함께 설계하고 개발해 주신 설화수와 Microsoft 동료분들, 그리고 프로젝트를 믿고 지원해 주신 모든 분께 감사드립니다.

## 📈 2026년 12월에 덧붙이는 도입 결과

현재 Agentic GEO를 **설화수 미국 사이트와 에스트라 국내 사이트**에 적용했습니다. 설화수의 경우 제가 미국 출장과 현지 사업부와의 소통을 맡았습니다. 아래 수치는 에스트라 국내 사이트에서 도입 전후를 비교한 결과입니다.

| AI 엔진 경유 유입 | 월평균 |
| --- | ---: |
| 도입 전 | 1,114건 |
| 도입 후 | 1,682건 |
| 증가분 | **568건 (+51%)** |

ChatGPT, Gemini, Claude, Perplexity 네 곳을 합산한 수치이며, 이 가운데 **ChatGPT를 통한 유입은 54% 증가**했습니다.

한편 <a href="https://www.newsworker.co.kr/news/articleView.html?idxno=519165" target="_blank" rel="noopener noreferrer">뉴스워커가 보도한 AI 브랜드 추천 조사</a>에서 에스트라는 스킨케어 부문 1위에 올랐습니다. 이 조사는 AI가 답변에서 어떤 브랜드를 추천하는지를 살펴봅니다. 위 표는 네 개 AI 엔진에서 에스트라 사이트로 유입된 방문 횟수를 보여줍니다.

---

## 🔗 관련 링크

- <a href="https://www.microsoft.com/ko-kr/microsoft-industry-day/" target="_blank" rel="noopener noreferrer">Microsoft Industry Summit 공식 프로그램 · 리테일 트랙</a>
- <a href="https://lnkd.in/p/g53uqbQg" target="_blank" rel="noopener noreferrer">LinkedIn 원문과 발표 현장 사진</a>
- [About · Agentic GEO에서 맡은 역할과 주요 성과](/about/#agentic-geo)

**🏷️ 태그**　#AgenticGEO #GEO #AIAgent #Microsoft #Sulwhasoo #Amorepacific
