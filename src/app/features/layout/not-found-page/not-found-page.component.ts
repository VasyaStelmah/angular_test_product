import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BaseLayoutComponent } from "../base-layout/base-layout.component";

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [BaseLayoutComponent],
  templateUrl: './not-found-page.component.html',
  styleUrl: './not-found-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPageComponent {

}
