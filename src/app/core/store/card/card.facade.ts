import { inject, Injectable } from '@angular/core';

import { CardsActions } from './card.actions';
import { cardsQuery } from './card.selectors';
import { Store } from '@ngrx/store';

import {
  CreateCardRequestDto,
  UpdateCardRequestDto,
} from '../../../features/cards/models/cards.models';

@Injectable({
  providedIn: 'root',
})
export class CardFacade {
  private readonly store = inject(Store);

  public readonly list$ = this.store.selectSignal(cardsQuery.selectList);

  public readonly pending$ = this.store.select(cardsQuery.selectPending);

  public readonly error$ = this.store.select(cardsQuery.selectError);

  public getCardsList(): void {
    this.store.dispatch(CardsActions.getCardsList());
  }

  public createCard(card: CreateCardRequestDto): void {
    this.store.dispatch(CardsActions.createCard({ card }));
  }

  public updateCard(id: number, card: UpdateCardRequestDto): void {
    this.store.dispatch(CardsActions.updateCard({ id, card }));
  }

  public deleteCard(id: number): void {
    this.store.dispatch(CardsActions.deleteCard({ id }));
  }
}
