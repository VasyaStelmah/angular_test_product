import { HttpEvent, HttpRequest, HttpResponse } from '@angular/common/http';
import { delay, Observable, of, throwError } from 'rxjs';
import { ICard } from '../../features/cards/models/cards.models';
import { IBaseResponseDto } from '../models/base';
import { environment } from '../../../environment/environment';
import { REQUEST_METHODS } from '../constants/request-methods.constant';
import {
  DEFAULT_CARD_RESPONSE,
  DEFAULT_CARDS_LIST_RESPONSE,
  DEFAULT_REQUEST_TEXT_ERROR,
} from '../constants/default.constant';

export function backendApiInterceptor(
  req: HttpRequest<unknown>
): Observable<HttpEvent<IBaseResponseDto<ICard> | ICard>> {
  switch (true) {
    case req.url.includes(environment.cardsBaseUrl):
      return getCardsResponse(req.method as REQUEST_METHODS, req.url).pipe(delay(2000));

    default:
      return throwError(
        () => new Error(DEFAULT_REQUEST_TEXT_ERROR.REQUEST_URL)
      );
  }
}

function getCardsResponse(
  method: REQUEST_METHODS,
  requestUrl: string
): Observable<HttpEvent<IBaseResponseDto<ICard> | ICard>> {
  switch (method) {
    case REQUEST_METHODS.GET:
      if (environment.cardsBaseUrl === requestUrl) {
        return of(
          new HttpResponse({
            body: DEFAULT_CARDS_LIST_RESPONSE,
          })
        );
      } else {
        return of(
          new HttpResponse({
            body: DEFAULT_CARD_RESPONSE,
          })
        );
      }

    case REQUEST_METHODS.POST:
    case REQUEST_METHODS.PUT:
    case REQUEST_METHODS.DELETE:
      return of(
        new HttpResponse({
          body: DEFAULT_CARD_RESPONSE,
        })
      );
    default:
      return throwError(
        () => new Error(DEFAULT_REQUEST_TEXT_ERROR.REQUEST_METHOD)
      );
  }
}
