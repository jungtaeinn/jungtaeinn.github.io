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

발표에서 다룬 설화수 사례는 <a href="https://www.economicreview.kr/news/articleView.html?idxno=64021" target="_blank" rel="noopener noreferrer">이코노믹리뷰의 서밋 현장 기사</a>에도 소개됐습니다. 네 에이전트가 어떻게 협업하는지 살펴보기 위해 고객이 “이 세럼은 스킨케어 몇 번째 단계에 바르나요?”라고 묻는 상황을 가정해 보겠습니다.

### 1. INTENT · 고객이 제품을 찾는 맥락

소셜과 리뷰를 살펴보면 ‘몇 번째에 써요?’, ‘토너 전인가요?’, ‘세안하자마자 바르나요?’처럼 표현은 달라도 같은 고민을 담은 질문이 있습니다. 이 질문들을 ‘사용 순서’라는 의도로 묶고, 답변에 필요한 제품 정보를 연결합니다.

발표 당시에는 Microsoft Fabric에서 과거 2년치 데이터와 매일 새로 들어오는 소셜 게시물, 리뷰, 시장 자료를 합쳐 약 1,500만 건을 분석했습니다. 마케터는 대시보드에서 고객이 제품을 찾는 상황을 카드로 보고, 근거가 된 원문까지 열어볼 수 있습니다. **마케터가 승인한 카드만** 스키마와 콘텐츠를 만드는 데 사용합니다.

### 2. FACTS · 제품 정보와 스키마 마크업

상품 상세 페이지(PDP)에서 제품명, 사용법 등 답변의 근거가 될 정보를 정리합니다. 스키마 생성 에이전트는 페이지에 맞는 구조화 데이터(JSON-LD)를 만들고 사이트에 적용합니다. 이 단계에서는 **브랜드가 공식적으로 안내하는 내용과 구조화 데이터가 일치하는지**가 중요합니다.

발표 때 보여드린 설화수 미국 사이트의 윤조에센스가 좋은 예입니다. 고객 눈에는 한 제품인데, 기존 스키마에서는 옵션별로 제품 노드가 세 개로 나뉘어 있었습니다. 이 상태에서 사용법을 추가하면 어느 제품에 연결해야 할까요?

제품 노드 세 개를 하나로 합치고 상세 페이지와 사용법, 새로 만든 FAQ 여섯 개가 모두 같은 제품을 가리키도록 연결했습니다. 이제 ‘세안 직후에 쓰는가’라는 질문과 그 답이 **어떤 제품에 대한 설명인지** 데이터에서도 분명해졌습니다.

### 3. CONTENT · 고객의 질문에 답하는 콘텐츠

고객의 표현과 제품 정보를 바탕으로 FAQ와 답변형 콘텐츠를 만듭니다. 이 경우 첫 문장에 고객이 찾는 사용 순서가 나와야 합니다. AI가 초안을 쓰면 브랜드 담당자가 공식 안내와 일치하는지 검토하고 직접 발행합니다.

### 4. MEASURE · 인용 결과를 다음 작업으로

발행 후에는 관련 질문에 AI가 어떻게 답하는지, 어떤 페이지를 출처로 인용했는지 확인합니다. 예를 들어 제품명까지 넣어야 공식 페이지가 인용된다면, 제품명을 모르는 고객이 사용하는 표현으로도 답을 찾을 수 있을지 다시 살펴봅니다.

같은 질문에도 매번 답이 달라지기 때문에 비교의 기준이 될 질문 세트인 **골든 쿼리**를 만들었습니다. 브랜드를 대표하는 질문은 고정하고, 최근 고객의 관심사를 반영한 질문은 주기적으로 교체합니다. ChatGPT, Gemini, Google AI Overviews에서 같은 질문을 반복해 확인하면서 엔진별로 공식 페이지가 인용되는 비율이 어떻게 변하는지 살펴봅니다.

이렇게 **측정 결과를 바탕으로 다음에 보완할 질문과 콘텐츠의 우선순위를 정하는 것**이 발표 자료의 화살표가 다시 처음으로 돌아가는 이유입니다.

<figure>
  <img src="/images/posts/microsoft-industry-summit-2026/retail.webp" alt="Microsoft Industry Summit 리테일 트랙에서 설화수 GEO 사례를 발표하는 정태인" width="1200" height="960" loading="lazy" />
  <figcaption>설화수의 GEO 에이전트 플랫폼을 소개한 리테일 세션</figcaption>
</figure>

## 🛠️ PM과 코어 개발자를 함께 하면서

엔지니어로서는 AI Search, RAG, Vision LLM을 활용한 멀티 에이전트 시스템을 설계하고, 데이터가 수집되고 가공되는 과정을 Medallion Architecture로 구성하는 일이 큰 과제였습니다. 서비스 기획과 디자인부터 개발, 테스트까지 직접 AI를 활용해 진행했습니다.

특히 스키마를 만들 때는 **모델이 제안할 일과 코드가 검증할 일**을 나눴습니다. URL이 들어오면 페이지의 마크업과 리뷰를 읽고 Vision LLM으로 이미지 속 문구가 어떤 제품 속성을 설명하는지 파악합니다. 제품 JSON이 들어오면 이 추출 단계를 건너뜁니다. 두 경로 모두 데이터를 정규화한 뒤 스키마를 생성하고, 코드로 검증해 기준을 통과하지 못한 결과는 교정 단계로 돌려보냅니다.

PM으로서 더 많이 공부해야 했던 분야는 의외로 마케팅이었습니다. 같은 ‘사용 순서’에 대한 답이라도 어떤 표현을 써야 설화수의 고객에게 자연스럽게 다가갈지 고민하게 됐습니다. 브랜드의 결을 이해해야 어떤 결과물을 좋은 콘텐츠라고 판단할지도 이야기할 수 있었습니다.

브랜드 마케팅 담당자와 Microsoft FDE(Forward Deployed Engineer) 분들 사이에서 무엇을 먼저 개발하고 어떻게 확인할지 조율하는 것도 제 역할이었습니다.

<figure>
  <img src="/images/posts/microsoft-industry-summit-2026/sulwhasoo.webp" alt="코엑스 Microsoft Industry Summit 행사장에 마련된 설화수 전시 공간" width="1200" height="900" loading="lazy" />
  <figcaption>Microsoft Industry Summit 행사장의 설화수 부스</figcaption>
</figure>

데이터 파이프라인을 설계하다가 브랜드의 문장 하나를 고민하고, 다시 코드로 돌아오는 날들이 이어지고 있습니다. 하루하루 정신없이 바쁘지만 엔지니어로서 이렇게 행복한 시간이 또 있을까 싶습니다. 함께 설계하고 개발해 주신 설화수와 Microsoft 동료분들, 그리고 프로젝트를 믿고 지원해 주신 모든 분께 감사드립니다.

## 📈 2026년 12월에 덧붙이는 에스트라 성과와 설화수 출시 계획

### 에스트라 국내 사이트에 적용한 범위

서밋에서 소개한 네 에이전트 중 에스트라 국내 공식 사이트에는 **스키마 마크업 AI 에이전트(FACTS)만** 적용했습니다. 제품 정보와 FAQ를 연결하는 JSON-LD의 생성과 최적화를 자동화했습니다. 이와 함께 AI 답변에서 공식 페이지의 인용률을 높이기 위한 추가 GEO 개선안을 제가 직접 제안하고 사이트에 반영했습니다.

개선 전후를 비교할 때는 AI 검색 결과에 페이지가 **노출된 횟수**, AI가 답변의 출처로 페이지를 **인용한 횟수**, 고객이 AI를 통해 사이트를 **방문한 횟수**를 따로 살펴봤습니다.

| 지표와 집계 기준 | 개선 전 → 개선 후 |
| --- | ---: |
| AI 경유 방문 수 (월평균) | 1,114 → 1,682<br>**+51%** |
| Microsoft Copilot 답변 인용 수 (월별 합계) | 41 → 592<br>**약 14.4배** |
| Google AI 검색 노출 수 (월별 일평균) | 1,192 → 2,958<br>**+148%** |

ChatGPT, Gemini, Claude, Perplexity를 통한 에스트라 사이트 방문은 **월평균 568건** 늘었습니다. 이 가운데 **ChatGPT를 통한 유입은 54% 증가**했습니다. Copilot 인용 수와 Google AI 노출 수는 방문 수에 합산하지 않았습니다.

한편 <a href="https://www.newsworker.co.kr/news/articleView.html?idxno=519165" target="_blank" rel="noopener noreferrer">뉴스워커가 보도한 에이아이빅스랩의 11월 조사</a>에서 에스트라는 스킨케어 부문 1위에 올랐습니다. 이 순위는 AI가 답변에서 어떤 브랜드를 추천하는지 분석한 외부 조사 결과로, 위 표의 사이트 지표와는 별개입니다.

### 설화수에서 준비하는 전체 서비스

Agentic GEO는 설화수의 제안으로 시작했습니다. 프로젝트의 PO인 민지현 님, 설화수 팀과 함께 서비스 방향을 구체화했습니다. 저는 미국 출장과 현지 사업부와의 소통을 맡았습니다.

서밋에서 보여드린 미국 사이트의 윤조에센스 사례는 스키마를 어떻게 개선했는지 설명하는 예시였습니다. 설화수에서는 고객의 질문을 찾는 일부터 콘텐츠 생성, 스키마 마크업 적용, 인용 측정까지 **네 에이전트를 연결한 전체 서비스를 2027년 6월에 출시하는 것을 목표로** 준비하고 있습니다.

---

## 🔗 관련 링크

- <a href="https://www.microsoft.com/ko-kr/microsoft-industry-day/" target="_blank" rel="noopener noreferrer">Microsoft Industry Summit 공식 프로그램 · 리테일 트랙</a>
- <a href="https://lnkd.in/p/g53uqbQg" target="_blank" rel="noopener noreferrer">LinkedIn 원문과 발표 현장 사진</a>
- <a href="https://lnkd.in/p/gD76HSZf" target="_blank" rel="noopener noreferrer">LinkedIn · 에스트라 GEO 개선 성과와 설화수 출시 계획</a>
- [About · Agentic GEO에서 맡은 역할과 주요 성과](/about/#agentic-geo)

**🏷️ 태그**　#AgenticGEO #GEO #AIAgent #Microsoft #Sulwhasoo #Amorepacific
