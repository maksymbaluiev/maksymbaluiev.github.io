// llms.txt: короткий текстовий опис сайту для AI-пошуку (ChatGPT, Claude, Perplexity).
// Збирається з site.config.ts і проєктів, тож оновлюється сам.
import type { APIRoute } from 'astro';
import { getProjects } from '../lib/projects';
import { SITE } from '../site.config';

export const GET: APIRoute = async ({ site }) => {
  const projects = await getProjects();
  const url = (p: string) => new URL(p, site).href;
  const a = SITE.about;
  const text = `# ${SITE.name} — ${SITE.role}

> ${SITE.description}

${SITE.intro}

- Based in: Zürich, Switzerland
- From: Kyiv, Ukraine
- Works with clients in: Switzerland, Ukraine
- Languages of the site: English
- Contact: ${SITE.email}

## Profile

${a.profile}

${a.approach}

## Services

${a.services.map((s) => `- ${s}`).join('\n')}

## Selected clients

${a.clients.map((c) => `- ${c}`).join('\n')}

## Projects

${projects.map((p) => `- [${p.data.title}](${url(`/work/${p.id}/`)}): ${p.data.summary}${p.data.services.length ? ` (${p.data.services.join(', ')})` : ''}`).join('\n')}

## Pages

- [Work](${url('/')}): all projects
- [About & Contact](${url('/about/')}): profile, services, clients, contact

## Elsewhere

${SITE.social.map((s) => `- [${s.label}](${s.url})`).join('\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
