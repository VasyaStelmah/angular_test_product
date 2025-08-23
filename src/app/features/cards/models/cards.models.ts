import { IBaseDto } from "../../../core/models/base";

export interface ICard extends IBaseDto {
    title: string;
    description: string;
}

export type ICardFormData = Omit<ICard, "id">;
export type CreateCardRequestDto = Omit<ICard, "id">;
export type UpdateCardRequestDto = ICard;
