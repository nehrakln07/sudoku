/**
 * The "this page is available in your language" banner. The site never
 * redirects by location or browser language; it only offers a link.
 *
 * Both functions are written as plain, self-contained JavaScript because they
 * are inlined into every page with Function.prototype.toString().
 */

/** Picks the first browser language that matches an available locale code, or null. */
export function preferredLocale(languages: string[], available: string[]): string | null {
  for (let i = 0; i < languages.length; i++) {
    const lang = String(languages[i]).toLowerCase().replace('_', '-');
    const base = lang.split('-')[0];
    let wanted: string | null = null;
    if (base === 'zh') {
      wanted = /^zh-(hant|tw|hk|mo)/.test(lang) ? 'zh-Hant' : 'zh-Hans';
    } else if (base === 'no' || base === 'nb' || base === 'nn') {
      wanted = 'nb';
    } else if (base === 'pt') {
      wanted = 'pt-BR';
    } else if (base === 'iw') {
      wanted = 'he';
    }
    if (wanted) {
      if (available.indexOf(wanted) >= 0) return wanted;
      continue;
    }
    for (let j = 0; j < available.length; j++) {
      if (available[j].toLowerCase().split('-')[0] === base) return available[j];
    }
  }
  return null;
}

export interface BannerData {
  current: string;
  /** Per live locale: text already in that language. */
  messages: Record<string, { text: string; dismiss: string; dir: string }>;
  storageKey: string;
}

/** Shows a small dismissible bar offering the same page in the visitor's language. */
export function runBanner(data: BannerData, match: (languages: string[], available: string[]) => string | null): void {
  try {
    var dismissed: string[] = [];
    try {
      dismissed = JSON.parse(localStorage.getItem(data.storageKey) || '[]');
    } catch (e) {
      dismissed = [];
    }
    var links: Record<string, string> = {};
    var nodes = document.querySelectorAll('link[rel="alternate"][hreflang]');
    for (var i = 0; i < nodes.length; i++) {
      links[nodes[i].getAttribute('hreflang') as string] = nodes[i].getAttribute('href') as string;
    }
    var available = Object.keys(data.messages).filter(function (code) {
      return code !== data.current && links[code] && dismissed.indexOf(code) < 0;
    });
    var languages = navigator.languages && navigator.languages.length ? Array.prototype.slice.call(navigator.languages) : [navigator.language];
    var code = match(languages, available);
    if (!code) return;
    var message = data.messages[code];
    var remember = function () {
      try {
        dismissed.push(code as string);
        localStorage.setItem(data.storageKey, JSON.stringify(dismissed));
      } catch (e) {
        /* storage blocked: the banner simply returns on the next visit */
      }
    };
    var bar = document.createElement('div');
    bar.className = 'lang-banner';
    bar.setAttribute('role', 'region');
    bar.setAttribute('lang', code);
    bar.setAttribute('dir', message.dir);
    var link = document.createElement('a');
    link.href = links[code];
    link.setAttribute('hreflang', code);
    link.textContent = message.text;
    link.addEventListener('click', remember);
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'lang-banner__close';
    close.setAttribute('aria-label', message.dismiss);
    close.textContent = '×';
    close.addEventListener('click', function () {
      remember();
      bar.remove();
    });
    bar.appendChild(link);
    bar.appendChild(close);
    document.body.appendChild(bar);
  } catch (e) {
    /* never let the banner break a page */
  }
}
