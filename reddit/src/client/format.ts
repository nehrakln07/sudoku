/** 83000 -> "1:23", 3_725_000 -> "1:02:05". */
export function formatTime(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

export const SITE_URL = 'https://www.sudokutoki.com/';

/** Link to the main site, tagged so visits from the Reddit app show up as Reddit traffic. */
export function siteLink(campaign = 'reddit_app'): string {
  const url = new URL(SITE_URL);
  url.searchParams.set('utm_source', 'reddit');
  url.searchParams.set('utm_medium', 'devvit');
  url.searchParams.set('utm_campaign', campaign);
  return url.toString();
}
