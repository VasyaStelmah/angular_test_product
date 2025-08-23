import { cardsFeature } from './card.reducer';

const { selectList, selectPending, selectError } = cardsFeature;

export const cardsQuery = {
  selectList: selectList,
  selectPending: selectPending,
  selectError: selectError,
};
