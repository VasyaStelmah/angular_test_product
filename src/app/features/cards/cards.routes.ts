import { Routes } from '@angular/router';
import { CardsListComponent } from './pages/cards-list/cards-list.component';
import { CardCreateEditFormComponent } from './pages/card-create-edit-form/card-create-edit-form.component';
import { cardResolver } from './resolvers/card.resolver';

export const routes: Routes = [
  {
    path: '',
    component: CardsListComponent,
  },
  {
    path: 'create',
    component: CardCreateEditFormComponent,
  },
  {
    path: ':id',
    loadComponent: () =>
      import(
        './pages/card-create-edit-form/card-create-edit-form.component'
      ).then((m) => m.CardCreateEditFormComponent),
    resolve: { card: cardResolver },
  },
];
