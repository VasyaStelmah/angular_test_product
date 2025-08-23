import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { CommonModule } from '@angular/common';
import { BaseLayoutComponent } from '../../../layout/base-layout/base-layout.component';
import { RouterLink } from '@angular/router';
import { CardFacade } from '../../../../core/store/card/card.facade';

@Component({
  selector: 'app-cards-list',
  standalone: true,
  imports: [CardComponent, CommonModule, BaseLayoutComponent, RouterLink],
  templateUrl: './cards-list.component.html',
  styleUrl: './cards-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardsListComponent {
  private readonly cardFacade = inject(CardFacade);
  public readonly $cardList = this.cardFacade.list$;
  public readonly pending$ = this.cardFacade.pending$;

  public ngOnInit(): void {
    this.loadCards();
  }

  private loadCards(): void {
    this.cardFacade.getCardsList();
  }
}
