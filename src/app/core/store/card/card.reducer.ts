import { CardsActions } from './card.actions';
import { createFeature, createReducer, on } from '@ngrx/store';
import { ICard } from '../../../features/cards/models/cards.models';
import { IBaseResponseDto } from '../../models/base';

export const cardsFeatureKey = 'cards';

export interface CardsState {
  list: IBaseResponseDto<ICard> | undefined;
  pending: boolean;
  error: boolean;
}

export const cardsInitialState: CardsState = {
  list: undefined,
  pending: false,
  error: false,
};

export const cardsFeature = createFeature({
  name: cardsFeatureKey,
  reducer: createReducer(
    cardsInitialState,
    on(
      CardsActions.getCardsList,
      (state: CardsState): CardsState => ({
        ...state,
        pending: true,
        error: false,
      })
    ),

    on(
      CardsActions.getCardsListSuccess,
      (state: CardsState, { list }): CardsState => ({
        ...state,
        list,
        pending: false,
        error: false,
      })
    ),
    on(
      CardsActions.getCardsListFailure,
      (state: CardsState): CardsState => ({
        ...state,
        pending: false,
        error: true,
      })
    )
  ),
});
