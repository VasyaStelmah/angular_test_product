import { inject, Injectable } from '@angular/core';

import { catchError, map, Observable, of } from 'rxjs';
import { IBaseResponseDto } from '../../../core/models/base';
import {
  CreateCardRequestDto,
  ICard,
  UpdateCardRequestDto,
} from '../models/cards.models';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environment/environment';

@Injectable({ providedIn: 'root' })
export class CardsService {
  private readonly cardsBaseUrl = environment.cardsBaseUrl;
  private readonly http = inject(HttpClient);

  public getCardsList(): Observable<IBaseResponseDto<ICard>> {
    return this.http.get<IBaseResponseDto<ICard>>(this.cardsBaseUrl);
  }

  public getCard(id: number): Observable<ICard> {
    return this.http.get<ICard>(`${this.cardsBaseUrl}/${id}`);
  }

  public createCard(card: CreateCardRequestDto): Observable<ICard> {
    return this.http.post<ICard>(this.cardsBaseUrl, card);
  }

  public updateCard(id: number, card: UpdateCardRequestDto): Observable<ICard> {
    return this.http.put<ICard>(`${this.cardsBaseUrl}/${id}`, card);
  }

  public deleteCard(id: number): Observable<null> {
    return this.http.delete<null>(`${this.cardsBaseUrl}/${id}`);
  }
}
