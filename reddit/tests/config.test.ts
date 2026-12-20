import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '..');
const read = (path: string) => readFileSync(resolve(root, path), 'utf8');
const config = JSON.parse(read('devvit.json')) as {
  name: string;
  post: { dir: string; entrypoints: Record<string, { entry: string; inline?: boolean }> };
  server: { dir: string; entry: string };
  permissions: Record<string, unknown>;
  menu: { items: { endpoint: string }[] };
  triggers: Record<string, string>;
  additionalSourceRoots: string[];
};

describe('devvit.json', () => {
  it('has a valid app name', () => {
    expect(config.name).toMatch(/^[a-z][a-z0-9-]{2,19}$/);
  });

  it('has an inline default entrypoint and an expanded game entrypoint', () => {
    expect(config.post.entrypoints.default).toMatchObject({ inline: true, entry: 'splash.html' });
    expect(config.post.entrypoints.game?.entry).toBe('game.html');
    expect(config.post.entrypoints.game?.inline).toBeFalsy();
  });

  it('points every entrypoint at a source html file', () => {
    for (const { entry } of Object.values(config.post.entrypoints)) {
      expect(existsSync(resolve(root, 'src/client', entry))).toBe(true);
    }
  });

  it('builds a CommonJS server bundle', () => {
    expect(config.server.entry).toBe('index.cjs');
  });

  it('enables Redis and nothing it does not use (no outside network)', () => {
    expect(config.permissions).toEqual({ redis: true });
  });

  it('keeps internal endpoints under /internal/', () => {
    for (const item of config.menu.items) expect(item.endpoint.startsWith('/internal/')).toBe(true);
    for (const endpoint of Object.values(config.triggers)) expect(endpoint.startsWith('/internal/')).toBe(true);
  });

  it('includes the shared website sources in the review archive, and they exist', () => {
    for (const dir of config.additionalSourceRoots) expect(existsSync(resolve(root, dir))).toBe(true);
    expect(config.additionalSourceRoots).toEqual(expect.arrayContaining(['../src/engine', '../src/game']));
  });
});

describe('mobile layout', () => {
  const css = read('../src/styles/board.css');

  it('uses a mobile viewport in both webviews', () => {
    for (const file of ['splash.html', 'game.html']) expect(read(`src/client/${file}`)).toContain('width=device-width');
  });

  it('is dark by default in both webviews, and the post loads on a dark background', () => {
    for (const file of ['splash.html', 'game.html']) expect(read(`src/client/${file}`)).toContain('data-theme="dark"');
    const post = read('src/server/core/post.ts');
    expect(post).toContain("backgroundColor: '#13161EFF'");
    expect(post).toContain("backgroundColorDark: '#13161EFF'");
  });

  it('does not reuse site CSS class names whose rules would change the layout', () => {
    expect(read('src/client/Menu.tsx')).not.toContain('class="card"');
  });

  it('keeps number keys and tool buttons at least 44px tall for touch', () => {
    for (const selector of ['.pad__key', '.tool']) {
      const rule = new RegExp(`${selector.replace('.', '\\.')}\\s*\\{[^}]*min-height:\\s*(\\d+)px`).exec(css);
      expect(rule, selector).not.toBeNull();
      expect(Number(rule![1])).toBeGreaterThanOrEqual(44);
    }
  });

  it('makes the board a responsive square that fills the available width', () => {
    expect(css).toMatch(/\.board\s*\{[^}]*width:\s*100%[^}]*aspect-ratio:\s*1/s);
  });

  it('never loads anything from outside the webview domain', () => {
    const client = ['splash.tsx', 'game.tsx', 'App.tsx', 'api.ts', 'styles.css'].map((f) => read(`src/client/${f}`)).join('\n');
    expect(client).not.toMatch(/https?:\/\/(?!www\.sudokutoki\.com)/);
  });
});
