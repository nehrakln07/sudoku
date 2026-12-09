import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { devvit } from '@devvit/start/vite';

// The Devvit plugin builds src/client (webviews) and src/server (Node, CJS) from devvit.json.
export default defineConfig({
  plugins: [preact(), devvit()],
  // The shared website code in ../src lives under the site's own node_modules. Without this the
  // webview would bundle two copies of Preact and hooks would break.
  resolve: { dedupe: ['preact'] },
});
