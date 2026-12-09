import './styles.css';
import { render } from 'preact';
import { navigateTo, showLoginPrompt } from '@devvit/web/client';
import { App, type Platform } from './App';

const platform: Platform = {
  openSite: (url) => navigateTo(url),
  login: () => showLoginPrompt(),
};

render(<App platform={platform} />, document.getElementById('root')!);
