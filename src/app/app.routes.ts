import { Routes } from '@angular/router';
import { AppComponent } from './app.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'app/cards',
  },
  {
    path: 'app',
    component: AppComponent,
    children: [
      {
        path: 'cards',
        loadChildren: () =>
          import('./features/cards/cards.routes').then((m) => m.routes),
      },
      {
        path: 'not-found',
        loadComponent: () =>
          import(
            './features/layout/not-found-page/not-found-page.component'
          ).then((m) => m.NotFoundPageComponent),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'app/not-found',
  },
];
