---
title: "Building an Amore Mall shopping assistant in ChatGPT"
date: "2026-01-28"
excerpt: "How I connected a Python MCP server and React widgets to Amore Mall’s catalog for conversational product search and recommendations."
tags: ["ChatGPT", "OpenAI", "Apps SDK", "MCP", "Model Context Protocol", "AI", "E-commerce", "Amorepacific", "React", "Python", "FastMCP"]
category: "Architecture"
featured: true
coverImage: "/images/posts/amoremall-in-sdk/amoremall_in_chatgpt_cover.png"
---

## From a shopping question to a product card

I wanted to see what it would take to search Amore Mall without leaving a conversation. A customer might begin with popular products, narrow the results to skincare, then ask about one specific item. The conversation already contains useful context. The catalog holds the current facts.

In this prototype, the OpenAI Apps SDK provides the interface inside ChatGPT. Model Context Protocol (MCP) connects the client to the tools and resources that implement the shopping experience.

## Four pieces of the system

<figure>
  <img src="/images/posts/amoremall-in-sdk/architecture-diagram.png" alt="ChatGPT, the MCP server, React widgets and the Amore Mall product API" loading="lazy" />
  <figcaption>ChatGPT, the MCP server, React widgets and the Amore Mall product API</figcaption>
</figure>

1. **MCP server.** A Python service built with FastMCP, Pydantic and Uvicorn lists tools and resources, executes calls and serves widget HTML.
2. **Widget UI.** React, TypeScript, Vite and Tailwind CSS render a ProductCarousel for browsing, a ProductCard for details and a CartSummary for the basket.
3. **Product service.** This layer handles popular products, keyword search and detail lookup. It owns the business logic for each request.
4. **Amore Mall API gateway.** The gateway handles routing and authentication for the product data API.

## How a request travels

<figure>
  <img src="/images/posts/amoremall-in-sdk/data-flow-diagram.png" alt="Request, tool execution, product lookup and widget rendering" loading="lazy" />
  <figcaption>Request, tool execution, product lookup and widget rendering</figcaption>
</figure>

When someone asks for popular products, the client chooses a tool from its description and input schema. The server calls the product service and returns a response that the conversation and the widget can use. A resource identifier connects that output to its HTML template.

### Declaring the tool

```python
types.Tool(
    name="get_popular_products",
    description="Retrieve popular product recommendations from Amore Mall.",
    inputSchema={...},
    _meta={
        "openai/outputTemplate": "ui://widget/product-carousel.html",
        "openai/widgetAccessible": True,
    }
)
```

### Returning the result

```python
types.CallToolResult(
    content=[types.TextContent(type="text", text="I found some popular products.")],
    structuredContent={
        "products": [...],
        "meta": {...}
    }
)
```

### Wiring the Python server

```python
from mcp.server.fastmcp import FastMCP

mcp = FastMCP(
    name="amoremall-app",
    stateless_http=True,
)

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

async def _call_tool_request(req: types.CallToolRequest) -> types.ServerResult:
    tool_name = req.params.name
    arguments = req.params.arguments or {}

    if tool_name == "get_popular_products":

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

## Building the widget

A carousel keeps several options visible without requiring a long text response. The component reads the tool output through a bridge. During local development I feed it mock data so I can test the same states without a live conversation.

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

The Vite build packages the widget for the HTML resource exposed by the server.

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

## Demo

<video controls style="width: 100%; max-width: 800px; margin: 2rem auto; display: block;">
  <source src="/images/posts/amoremall-in-sdk/apps_in_sdk_amoremall.mov" type="video/mp4">

</video>

I tested four paths in the demo. I asked for popular products, browsed a category, searched by keyword and opened details for a specific result. Each path uses a small, explicit tool contract. Adding another capability means adding a tool and deciding what information belongs in its visual result.

## Running the prototype

This build used Python 3.10 or later, Node.js 20 or later, pnpm, uv and ngrok. I built the widgets before starting the server, then opened the tunnel in a second terminal.

```bash

cd apps/amoremall-in-sdk
uv venv
source .venv/bin/activate
uv pip install -e ".[dev]"

cd widgets
pnpm install
pnpm build:all

cd ..
python -m server.main

ngrok http 8787 --host-header=localhost:8787

# Settings → Connectors → Create
# URL: https://YOUR_NGROK_URL/mcp
```

For this prototype I registered the tunnel’s MCP endpoint in ChatGPT. The widget needed to stay readable inside the conversation, show only the information needed for the next decision and make each action clear. I used an inline carousel for choices and a single card when the customer had already chosen an item.

The most useful separation was between the data and the presentation. I could revise the way we displayed products without changing how we retrieved the catalog.

## Further reading

- <a href="https://openai.com/ko-KR/index/introducing-apps-in-chatgpt/" target="_blank" rel="noopener noreferrer">Introducing apps in ChatGPT</a>
- <a href="https://developers.openai.com/apps-sdk/quickstart" target="_blank" rel="noopener noreferrer">Apps SDK quickstart</a>
- <a href="https://github.com/openai/openai-apps-sdk-examples" target="_blank" rel="noopener noreferrer">Apps SDK examples</a>
