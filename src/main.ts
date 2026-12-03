import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';

// Configuration must be available before routes and the NextID client are constructed.
fetch('/assets/runtime-config.json', { cache: 'no-store' })
  .then(response => { if (!response.ok) throw new Error('Runtime configuration unavailable'); return response.json(); })
  .then(async config => {
    (window as Window & { nextLifeConfig?: unknown }).nextLifeConfig = config;
    const { appConfig } = await import('./app/app.config');
    return bootstrapApplication(App, appConfig);
  })
  .catch(error => {
    console.error('NextDesign bootstrap failed', error);
    const root = document.querySelector('nd-root');
    if (root) root.textContent = 'NextLife could not start. Please reload or contact support.';
  });
