// robots.txt: дозволяє всім пошуковикам і AI-ботам читати сайт, показує sitemap
import type { APIRoute } from 'astro';

const aiBots = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'Bingbot', 'DuckAssistBot', 'CCBot',
];

export const GET: APIRoute = ({ site }) =>
  new Response(
    [
      'User-agent: *',
      'Allow: /',
      '',
      ...aiBots.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
      `Sitemap: ${new URL('sitemap.xml', site)}`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
