---
title: "🤖 Integrating Amore Mall with the ChatGPT Apps SDK — building an AI shopping assistant with an MCP server"
date: "2026-01-28"
updated: "2026-12-23"
excerpt: "How we prototyped Amore Mall search and recommendations with the OpenAI Apps SDK and MCP, and a look at the first ChatGPT app from a Korean beauty company."
tags: ["ChatGPT", "OpenAI", "Apps SDK", "MCP", "Model Context Protocol", "AI", "E-commerce", "Amorepacific", "React", "Python", "FastMCP"]
category: "Architecture"
featured: true
coverImage: "/images/posts/amoremall-in-sdk/amoremall_in_chatgpt_cover.png"
---

### 🛍️ March 2026 update · Amore Mall is live in ChatGPT

In November 2025, the two of us built a search and recommendation prototype so shoppers could find products on Amore Mall through ChatGPT even if they didn’t know a product name. When I first wrote this post in January, I focused on how we connected the MCP server to the widgets. On March 13, <a href="https://www.apgroup.com/int/ko/news/2026-03-13-1.html" target="_blank" rel="noopener noreferrer">Amorepacific announced the launch of Amore Mall on ChatGPT (in Korean)</a>. It was **the first ChatGPT app from a Korean beauty company**.

<figure>
  <a href="/images/posts/amoremall-in-sdk/amore-mall-chatgpt-launch.png" target="_blank" rel="noopener noreferrer">
    <img src="/images/posts/amoremall-in-sdk/amore-mall-chatgpt-launch.png" width="750" height="493" alt="Three ChatGPT screens showing how to find and connect Amore Mall and get body cream recommendations for dry skin" loading="lazy" />
  </a>
  <figcaption>From left to right, a shopper finds Amore Mall, authorizes the connection and gets product recommendations. <a href="https://view.asiae.co.kr/article/2026032008295581636" target="_blank" rel="noopener noreferrer">The Asia Business Daily · March 20, 2026 (in Korean)</a></figcaption>
</figure>

In the screenshot on the right, the shopper asks, **“Can you recommend a body cream for dry skin?”** They haven’t named a brand or product, yet several options appear side by side. The cards let them compare sizes, prices and ratings, while the answer below explains why each product might suit them. A follow-up question like “Which of these contain ceramides?” lets them compare ingredients and benefits in light of their skin concerns or how they plan to use the product.

From a developer’s perspective, the screenshot illustrates **the different roles of product cards and conversational answers**. Prices are easier to compare when they appear in the same place on every card. The explanation needs to address the concern the shopper just described. You can see how the cards work in the example below. The MCP server sends a list of products in `structuredContent`, and React’s `ProductCarousel` renders a `ProductCard` for each one.

The code and demo below show **the original prototype**. The launch covered product discovery, recommendations and comparisons. Amorepacific described payment and delivery integration as future plans.

### 📅 Overview

When OpenAI introduced apps in ChatGPT, assistants gained a new way to connect directly to external services and deliver real-time information. As [OpenAI explains in its introduction to apps in ChatGPT](https://openai.com/ko-KR/index/introducing-apps-in-chatgpt/), developers can connect their services to ChatGPT through the **Model Context Protocol (MCP)**.

With that foundation, we built **an AI shopping assistant that looks up and recommends Amore Mall products directly in ChatGPT**. A user can type “Recommend some popular products” or “Find products from Sulwhasoo” in the chat. ChatGPT retrieves live product information from the Amore Mall MCP server and displays it in a visual widget.

> 💡 **What we’ll cover**
> - An overview of the ChatGPT Apps SDK and MCP (Model Context Protocol)
> - Designing the Amore Mall MCP server architecture
> - Integrating a Python FastMCP server with React widgets
> - Data flow and communication between components
> - A working demo and real use cases

### 🎯 The ChatGPT Apps SDK and MCP

#### 🤖 What are apps in ChatGPT?

According to [OpenAI’s announcement](https://openai.com/ko-KR/index/introducing-apps-in-chatgpt/), apps let **an AI assistant communicate directly with external services to provide real-time information**. That gives ChatGPT a path from conversational AI to **an agent that can take action**.

**Key features**
- **Model Context Protocol (MCP)** — A standard protocol for connecting ChatGPT to external services
- **Widget-based UI** — Visual widgets render the data returned by the server
- **Natural language interface** — Users describe what they want, and ChatGPT automatically calls the appropriate tool

#### 🔌 Model Context Protocol (MCP)

MCP standardizes communication between ChatGPT and external services. Three concepts are central to this integration.

- **Tools** — Functions ChatGPT can call, such as `get_popular_products` and `search_products`
- **Resources** — Resources that supply widget UI markup, such as `ui://widget/product-carousel.html`
- **Streamable HTTP** — An HTTP-based mechanism for real-time communication

### 🏗️ Architecture

We designed the Amore Mall integration for ChatGPT around the following layers.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/amoremall-in-sdk/architecture-diagram.png" alt="Amore Mall app architecture showing data flow between the ChatGPT client, MCP server, widget UI and external API" style="max-width: 100%; height: auto;" />
</div>

#### 📊 Architecture components

**1. MCP Server (Python FastMCP)**
- **Role** — Handles communication with ChatGPT
- **Tech stack** — Python, FastMCP, Pydantic and uvicorn
- **Main functions**
  - List tools (`list_tools`)
  - List resources (`list_resources`)
  - Handle tool calls (`call_tool`)
  - Read resources (`read_resource`)

**2. Widget UI (React + TypeScript)**
- **Role** — Displays product information visually
- **Tech stack** — React, TypeScript, Vite and Tailwind CSS
- **Main components**
  - `ProductCarousel` displays popular products in an inline carousel.
  - `ProductCard` displays details for one product in an inline card.
  - `CartSummary` displays a shopping cart summary in an inline card.

**3. Product Service**
- **Role** — Handles business logic and communicates with the product data API through the Amoremall API Gateway
- **Functions**
  - Retrieve popular products
  - Search for products
  - Fetch product details

**4. Amoremall API Gateway**
- **Role** — Acts as the gateway for communication with the product data API
- **Functions**
  - Route and authenticate API requests
  - Retrieve and return product information

### 🔄 Data flow

Here’s how data moves through the system when someone makes a request in ChatGPT.

<div style="text-align: center; margin: 2rem 0;">
  <img src="/images/posts/amoremall-in-sdk/data-flow-diagram.png" alt="Sequence diagram of the Amore Mall app in ChatGPT, from user request to widget rendering" style="max-width: 100%; height: auto;" />
</div>

#### 🔑 How the components communicate

**1. Tool definitions and metadata**

Each tool includes widget information in its `_meta` field.

```python
types.Tool(
    name="get_popular_products",
    description="Retrieve a list of popular products recommended on Amore Mall.",
    inputSchema={...},
    _meta={
        "openai/outputTemplate": "ui://widget/product-carousel.html",
        "openai/widgetAccessible": True,
    }
)
```

**2. Tool results**

When a tool runs, it returns its data in `structuredContent`.

```python
types.CallToolResult(
    content=[types.TextContent(type="text", text="I found some popular products.")],
    structuredContent={
        "products": [...],
        "meta": {...}
    }
)
```

**3. Loading the widget HTML**

ChatGPT requests the resource identified by the `outputTemplate` URI and renders its HTML.

### 💻 Implementation details

#### 🐍 Implementing the MCP server

**Server structure using FastMCP**

```python
from mcp.server.fastmcp import FastMCP

mcp = FastMCP(
    name="amoremall-app",
    stateless_http=True,
)

# List available tools
@mcp._mcp_server.list_tools()
async def _list_tools() -> List[types.Tool]:
    return [
        types.Tool(
            name="get_popular_products",
            description="...",
            inputSchema=GET_POPULAR_PRODUCTS_SCHEMA,
            _meta={
                "openai/outputTemplate": "ui://widget/product-carousel.html",
                "openai/widgetAccessible": True,
            }
        )
    ]

# Handle tool calls
async def _call_tool_request(req: types.CallToolRequest) -> types.ServerResult:
    tool_name = req.params.name
    arguments = req.params.arguments or {}

    if tool_name == "get_popular_products":
        # Call the product data API through the Amoremall API Gateway
        products = await product_service.get_popular_products(
            category=arguments.get("category", "all"),
            limit=arguments.get("limit", 6),
        )
        return types.ServerResult(
            types.CallToolResult(
                structuredContent={
                    "products": [p.model_dump() for p in products],
                }
            )
        )
```

#### ⚛️ Implementing the widget UI

**React component structure**

```tsx
// widgets/src/components/ProductCarousel.tsx
export const ProductCarousel = memo(function ProductCarousel({ products }) {
  return (
    <div className="product-carousel">
      {products.map((product) => (
        <ProductCard key={product.onlineProdSn} product={product} />
      ))}
    </div>
  );
});

// widgets/src/entries/product-carousel.tsx
import { ProductCarousel } from '@/components';
import { useOpenAI } from '@/hooks';

function App() {
  const { toolOutput } = useOpenAI<{ products: Product[] }>();
  return <ProductCarousel products={toolOutput?.products || []} />;
}
```

**Vite build configuration**

We use Vite’s Single File Plugin to build each widget as a single HTML file.

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [
    viteSingleFile({ removeViteModuleLoader: true }),
  ],
  build: {
    rollupOptions: {
      input: 'src/entries/product-carousel.tsx',
      output: {
        entryFileNames: '[name].html',
      },
    },
  },
});
```

### 🎬 Demo

Here’s what looking up Amore Mall products in ChatGPT looks like in practice.

<video controls style="width: 100%; max-width: 800px; margin: 2rem auto; display: block;">
  <source src="/images/posts/amoremall-in-sdk/apps_in_sdk_amoremall.mov" type="video/mp4">
  Your browser doesn’t support the video element.
</video>

**Example conversations**

1. **Popular product recommendations**
   ```
   User: "@amoremall Recommend some popular products."
   ChatGPT: [Displays the ProductCarousel widget]
   ```

2. **Search by category**
   ```
   User: "Show me bestselling skincare products."
   ChatGPT: [Displays a carousel of popular products in the skincare category]
   ```

3. **Keyword search**
   ```
   User: "Find products from Sulwhasoo."
   ChatGPT: [Displays a carousel of search results for Sulwhasoo products]
   ```

4. **Product details**
   ```
   User: "Tell me more about this product."
   ChatGPT: [Displays the details in a ProductCard widget]
   ```

### ✨ Key features and benefits

#### 🎯 1. A natural language interface

People can describe what they want in conversation without having to enter complicated search criteria.

#### 🚀 2. Real-time data

ChatGPT calls the Amore Mall API directly to get up-to-date product information.

#### 🎨 3. A visual widget UI

Interactive widgets show actual product photos and details alongside the text response.

#### 🔧 4. An extensible architecture

We can expand the app’s capabilities by adding new tools and widgets.

### 🛠️ Setting up the development environment

#### Requirements

- Python 3.10 or later
- Node.js 20 or later
- pnpm (package manager)
- ngrok (for connecting to ChatGPT)

#### Installation and startup

```bash
# 1. Set up a Python virtual environment
cd apps/amoremall-in-sdk
uv venv
source .venv/bin/activate
uv pip install -e ".[dev]"

# 2. Install the widget UI dependencies
cd widgets
pnpm install
pnpm build:all

# 3. Start the MCP server
cd ..
python -m server.main

# 4. Set up an ngrok tunnel for ChatGPT
ngrok http 8787 --host-header=localhost:8787

# 5. Register the connector in ChatGPT
# Settings → Connectors → Create
# URL: https://YOUR_NGROK_URL/mcp
```

### 📋 Following OpenAI’s guidelines

#### UX Principles

- ✅ **Atomic actions** — Each tool serves one purpose.
- ✅ **Conversational leverage** — Tools support natural language requests.
- ✅ **Native fit** — The app fits naturally into a ChatGPT conversation.
- ✅ **readOnlyHint** — Read-only tools set `readOnlyHint=True`.

#### UI Guidelines

- ✅ **Display modes** — We use inline carousels and inline cards.
- ✅ **System colors** — Widgets use ChatGPT’s system colors.
- ✅ **Typography** — Widgets use the system font stack.
- ✅ **Accessibility** — Widgets follow WCAG AA and support keyboard navigation.
- ✅ **MIME type** — We use `text/html+skybridge`.

### 🎉 Wrapping up

Integrating Amore Mall with the ChatGPT Apps SDK and MCP let us build an experience where **an AI assistant connects to a live shopping service and provides real-time product information**.

This approach offers a glimpse of a future where AI can deliver information and **act on the user’s behalf**. In e-commerce in particular, it opens up **a new way to shop**. People can describe the products they’re looking for in their own words, and AI can recommend and compare them in real time.

#### 💭 What could come next

- **Personalized recommendations** based on the user’s conversation history
- **Cart integration** so people can add products to their cart directly in ChatGPT
- **Payment integration** for one-click checkout through the assistant
- **Support for multiple brands** to extend the integration beyond Amore Mall

---

> 🙏 **Thank you**
>
> I hope you’ve found something useful here. Thanks for reading.

---

## 🔗 Related links

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; margin: 1.5rem 0 1rem 0;">

<div style="background: linear-gradient(135deg, #10a37f 0%, #0d8c6f 100%); border-radius: 12px; padding: 1.25rem; color: white; box-shadow: 0 4px 12px rgba(16, 163, 127, 0.2);">
  <div style="display: flex; align-items: center; margin-bottom: 0.4rem;">
    <span style="font-size: 1.4rem; margin-right: 0.6rem;">🤖</span>
    <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600;">OpenAI Apps in ChatGPT</h3>
  </div>
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">Official introduction and guide to the ChatGPT Apps SDK</p>
  <a href="https://openai.com/ko-KR/index/introducing-apps-in-chatgpt/"
     target="_blank"
     rel="noopener noreferrer"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Visit website →
  </a>
</div>

<div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); border-radius: 12px; padding: 1.25rem; color: white; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);">
  <div style="display: flex; align-items: center; margin-bottom: 0.4rem;">
    <span style="font-size: 1.4rem; margin-right: 0.6rem;">📚</span>
    <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600;">OpenAI Apps SDK Quickstart</h3>
  </div>
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">Quickstart guide to building an MCP server</p>
  <a href="https://developers.openai.com/apps-sdk/quickstart"
     target="_blank"
     rel="noopener noreferrer"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Visit website →
  </a>
</div>

<div style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); border-radius: 12px; padding: 1.25rem; color: white; box-shadow: 0 4px 12px rgba(139, 92, 246, 0.2);">
  <div style="display: flex; align-items: center; margin-bottom: 0.4rem;">
    <span style="font-size: 1.4rem; margin-right: 0.6rem;">💻</span>
    <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600;">OpenAI Apps SDK Examples</h3>
  </div>
  <p style="margin: 0.4rem 0; opacity: 0.9; font-size: 0.85rem;">Official sample code and implementation references</p>
  <a href="https://github.com/openai/openai-apps-sdk-examples"
     target="_blank"
     rel="noopener noreferrer"
     style="color: white; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.6rem;">
    Visit GitHub →
  </a>
</div>

</div>

## 🏷️ Tags

<div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 1rem 0 0.5rem 0;">

<span style="background: linear-gradient(135deg, #10a37f, #0d8c6f); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(16, 163, 127, 0.2);">#chatgpt</span>

<span style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);">#openai</span>

<span style="background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(139, 92, 246, 0.2);">#apps_sdk</span>

<span style="background: linear-gradient(135deg, #ec4899, #db2777); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(236, 72, 153, 0.2);">#mcp</span>

<span style="background: linear-gradient(135deg, #f59e0b, #d97706); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(245, 158, 11, 0.2);">#ai</span>

<span style="background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);">#ecommerce</span>

<span style="background: linear-gradient(135deg, #ef4444, #dc2626); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(239, 68, 68, 0.2);">#amorepacific</span>

<span style="background: linear-gradient(135deg, #06b6d4, #0891b2); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(6, 182, 212, 0.2);">#react</span>

<span style="background: linear-gradient(135deg, #84cc16, #65a30d); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; box-shadow: 0 2px 4px rgba(132, 204, 22, 0.2);">#python</span>

</div>
