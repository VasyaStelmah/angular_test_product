import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

import { CardsActions } from './card.actions';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import { catchError, map, of, switchMap, tap } from 'rxjs';
import { CardsService } from '../../../features/cards/services/cards.service';

@Injectable()
export class CardsEffects {
  private readonly actions$ = inject(Actions);
  private readonly router = inject(Router);
  private readonly cardsService = inject(CardsService);

  needRefreshCards$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(CardsActions.deleteCardSuccess, CardsActions.deleteCardFailed),
      map(() => CardsActions.getCardsList())
    );
  });

  getCardsList$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(CardsActions.getCardsList),
      switchMap(() =>
        this.cardsService.getCardsList().pipe(
          map((list) => CardsActions.getCardsListSuccess({ list })),
          catchError(() => [CardsActions.getCardsListFailure()])
        )
      )
    );
  });

  createCard$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(CardsActions.createCard),
      switchMap(({ card }) =>
        this.cardsService.createCard(card).pipe(
          map(() => CardsActions.createCardSuccess()),
          catchError(() => [CardsActions.createCardFailed()])
        )
      )
    );
  });

  updateCard$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(CardsActions.updateCard),
      switchMap(({ id, card }) =>
        this.cardsService.updateCard(id, card).pipe(
          map(() => CardsActions.updateCardSuccess()),
          catchError(() => [CardsActions.updateCardFailed()])
        )
      )
    );
  });

  deleteCard$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(CardsActions.deleteCard),
      switchMap(({ id }) =>
        this.cardsService.deleteCard(id).pipe(
          map(() => CardsActions.deleteCardSuccess()),
          catchError(() => [CardsActions.deleteCardFailed()])
        )
      )
    );
  });

  successCreateUpdate$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(CardsActions.createCardSuccess, CardsActions.updateCardSuccess),
        tap(() => {
          this.router.navigate(['/app/cards']);
        })
      );
    },
    { dispatch: false }
  );
}
