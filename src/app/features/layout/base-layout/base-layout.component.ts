import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from "../../../shared/components/header/header.component";

@Component({
  selector: 'app-base-layout',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './base-layout.component.html',
  styleUrl: './base-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BaseLayoutComponent {

}
