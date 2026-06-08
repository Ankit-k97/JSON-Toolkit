import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/json-formatter/json-formatter.component').then(m => m.JsonFormatterComponent)
  },
  {
    path: 'gzip',
    loadComponent: () => import('./pages/gzip/gzip.component').then(m => m.GzipComponent)
  },
  {
    path: 'image-compressor',
    loadComponent: () => import('./pages/image-compressor/image-compressor.component').then(m => m.ImageCompressorComponent)
  },
  {
    path: 'base64',
    loadComponent: () => import('./pages/base64/base64.component').then(m => m.Base64Component)
  },
  {
    path: 'jwt',
    loadComponent: () => import('./pages/jwt/jwt.component').then(m => m.JwtComponent)
  },
  {
    path: 'url',
    loadComponent: () => import('./pages/url/url.component').then(m => m.UrlComponent)
  },
  {
    path: 'hash',
    loadComponent: () => import('./pages/hash/hash.component').then(m => m.HashComponent)
  },
  {
    path: 'text',
    loadComponent: () => import('./pages/text/text.component').then(m => m.TextComponent)
  },
  {
    path: 'qr',
    loadComponent: () => import('./pages/qr/qr.component').then(m => m.QrComponent)
  },
  {
    path: 'diff',
    loadComponent: () => import('./pages/diff/diff.component').then(m => m.DiffComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
