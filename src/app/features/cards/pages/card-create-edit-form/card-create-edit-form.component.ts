import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BaseLayoutComponent } from '../../../layout/base-layout/base-layout.component';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  CARDS_ROUTE_DATA_PARAMS,
  DEFAULT_CARD_FORM,
} from '../../constants/card-create-edit-form.constants';
import { ActivatedRoute } from '@angular/router';
import {
  CreateCardRequestDto,
  ICard,
  ICardFormData,
  UpdateCardRequestDto,
} from '../../models/cards.models';
import { CardFacade } from '../../../../core/store/card/card.facade';

@Component({
  selector: 'app-card-create-edit-form',
  standalone: true,
  imports: [BaseLayoutComponent, ReactiveFormsModule],
  templateUrl: './card-create-edit-form.component.html',
  styleUrl: './card-create-edit-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardCreateEditFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly cardFacade = inject(CardFacade);

  public readonly card: ICard | undefined =
    this.route.snapshot.data[CARDS_ROUTE_DATA_PARAMS.CARD];
  public readonly DEFAULT_CARD_FORM = DEFAULT_CARD_FORM;

  public cardForm = this.fb.nonNullable.group({
    title: this.fb.nonNullable.control(this.card?.title ?? '', [
      Validators.required,
      Validators.maxLength(DEFAULT_CARD_FORM.TITLE_MAX_LENGTH),
    ]),
    description: this.fb.nonNullable.control(
      this.card?.description ?? '',
      [
        Validators.required,
        Validators.minLength(DEFAULT_CARD_FORM.DESCRIPTION_MIN_LENGTH),
        Validators.maxLength(DEFAULT_CARD_FORM.DESCRIPTION_MAX_LENGTH),
      ]
    ),
  });

  get title() {
    return this.cardForm.get('title');
  }

  get description() {
    return this.cardForm.get('description');
  }

  onSubmit(): void {
    if (this.cardForm.invalid) {
      return this.cardForm.markAllAsTouched();
    }

    const formData: ICardFormData = this.cardForm.getRawValue();
    console.log(formData);

    this.card
      ? this.cardFacade.updateCard(this.card.id, {
          ...this.getUpdateCardRequestDto(formData),
        })
      : this.cardFacade.createCard({
          ...this.getCreateCardRequestDto(formData),
        });
  }

  getUpdateCardRequestDto({
    description,
    title,
  }: ICardFormData): UpdateCardRequestDto {
    return { id: this.card!.id, description, title };
  }

  getCreateCardRequestDto({
    description,
    title,
  }: ICardFormData): CreateCardRequestDto {
    return { description, title };
  }
}
