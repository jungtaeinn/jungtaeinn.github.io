import { Badge } from '@/components/ui/badge';

export const geoStack = [
  'Multi-Agent Systems', 'AI Search', 'RAG', 'Vision LLM', 'Data Mining',
  'Medallion Architecture', 'Schema.org', 'JSON-LD',
];

const groups = [
  { name: 'Agentic GEO', skills: geoStack },
  { name: 'Applied AI', skills: ['Generative AI', 'Prompt Engineering', 'Multimodal AI', 'OCR', 'LLMOps', 'LLM Evaluation'] },
  { name: 'Search & Retrieval', skills: ['Embeddings', 'Vector Search', 'Semantic Search', 'Hybrid Search', 'Reranking'] },
  { name: 'AI Tools & Integration', skills: ['Azure OpenAI', 'Qdrant', 'Cohere Rerank', 'OpenAI Apps SDK', 'MCP', 'ACP', 'n8n'] },
  { name: 'Languages & Runtime', skills: ['Python', 'TypeScript', 'JavaScript', 'Node.js', 'Java'] },
  { name: 'Frontend', skills: ['React', 'Next.js', 'Turborepo', 'Vite', 'TanStack', 'Zustand', 'Redux', 'MobX', 'Tailwind CSS', 'Radix UI'] },
  { name: 'Testing & Infrastructure', skills: ['Jest', 'Playwright', 'Docker', 'Kubernetes', 'pnpm', 'Jenkins'] },
];

export default function TechStack() {
  return (
    <section aria-labelledby="tech-stack" className="space-y-3">
      <h3 id="tech-stack" className="font-semibold">Tech Stack</h3>
      {groups.map(({ name, skills }) => (
        <div key={name} className="space-y-1.5">
          <h4 className="text-xs font-semibold text-muted-foreground">{name}</h4>
          <ul className="flex flex-wrap gap-1">
            {skills.map(skill => (
              <li key={skill} className="flex">
                <Badge variant="secondary" className="text-center">{skill}</Badge>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
