import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { IBaseResponseDto } from '../../models/base';
import { CreateCardRequestDto, ICard, UpdateCardRequestDto } from '../../../features/cards/models/cards.models';

export const CardsActions = createActionGroup({
  source: 'Cards',
  events: {
    'Get Cards List': emptyProps(),
    'Get Cards List Failure': emptyProps(),
    'Get Cards List Success': props<{
      list: IBaseResponseDto<ICard>;
    }>(),

    'Create Card': props<{ card: CreateCardRequestDto }>(),
    'Create Card Success': emptyProps(),
    'Create Card Failed': emptyProps(),

    'Update Card': props<{
      id: number;
      card: UpdateCardRequestDto;
    }>(),
    'Update Card Success': emptyProps(),
    'Update Card Failed': emptyProps(),

    'Delete Card': props<{
      id: number;
    }>(),
    'Delete Card Success': emptyProps(),
    'Delete Card Failed': emptyProps(),
  },
});
