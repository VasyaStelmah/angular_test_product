import { ICard } from '../../features/cards/models/cards.models';
import { IBaseResponseDto } from '../models/base';

export const DEFAULT_CARD_RESPONSE: ICard = {
  description: 'description card',
  id: 1,
  title: 'title',
};

export const DEFAULT_CARDS_LIST_RESPONSE: IBaseResponseDto<ICard> = {
  data: [
    { description: 'description card', id: 1, title: 'title' },
    { description: 'description card', id: 2, title: 'title' },
    { description: 'description card', id: 3, title: 'title' },
    { description: 'description card', id: 4, title: 'title' },
    { description: 'description card', id: 5, title: 'title' },
    { description: 'description card', id: 6, title: 'title' },
  ],
};


export enum DEFAULT_REQUEST_TEXT_ERROR {
    REQUEST_URL = "Request url doesn\'t match",
    REQUEST_METHOD = "Request method doesn\'t match"
} 