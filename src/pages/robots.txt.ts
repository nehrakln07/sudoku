import type { APIRoute } from 'astro';
import { SITE_URL } from '../config';

/**
 * Everything is allowed. The crawlers that feed search and AI answers are named so the
 * permission is explicit, not just implied by the wildcard.
 */
const NAMED_CRAWLERS = [
  'Googlebot', // Google Search
  'Mediapartners-Google', // Google AdSense: reads pages to choose and approve ads
  'GPTBot', // OpenAI: model training
  'OAI-SearchBot', // OpenAI: ChatGPT search
  'ChatGPT-User', // OpenAI: fetches when a ChatGPT user asks
  'ClaudeBot', // Anthropic: model training
  'Claude-SearchBot', // Anthropic: search results
  'PerplexityBot', // Perplexity: search index
  'Google-Extended', // Google: Gemini and AI grounding
  'AdsBot-Google', // Google: checks landing pages and ad quality
  'Bingbot', // Microsoft Bing, also behind Copilot answers
  'Applebot', // Apple: Siri and Spotlight
];

export const GET: APIRoute = () => {
  const named = NAMED_CRAWLERS.map((bot) => `User-agent: ${bot}\nAllow: /\n`).join('\n');
  return new Response(`User-agent: *\nAllow: /\n\n${named}\nSitemap: ${SITE_URL}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
