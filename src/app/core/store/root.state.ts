import { routerReducer } from '@ngrx/router-store';
import { cardsFeature } from './card/card.reducer';
import { CardsEffects } from './card/card.effects';

export const ROOT_REDUCERS = {
  router: routerReducer,
  cards: cardsFeature.reducer,
};

export const ROOT_EFFECTS = [
  CardsEffects,
];