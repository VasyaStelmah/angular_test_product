import { inject } from "@angular/core";
import { CardsService } from "../services/cards.service";
import { ResolveFn } from "@angular/router";
import { ICard } from "../models/cards.models";


export const cardResolver: ResolveFn<
  | ICard
  | undefined
> = route => {
  const id = route.params["id"];
  if (!id) {
    return;
  }

  const cardsService = inject(CardsService);

  return cardsService.getCard(id);
};
