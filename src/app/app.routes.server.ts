import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'country/:id',
    renderMode: RenderMode.Server  // 👈 SSR for dynamic country pages
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender // 👈 prerender everything else
  }
];
