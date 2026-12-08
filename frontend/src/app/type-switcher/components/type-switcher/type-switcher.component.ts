import { Component, ChangeDetectionStrategy } from '@angular/core';
import { QrCodeTypes } from 'src/types/qr-code-types';
import { ApplicationFacade } from '../../../application-state/application.facade';

@Component({
  selector: 'type-switcher',
  templateUrl: './type-switcher.component.html',
  styleUrls: ['./type-switcher.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class TypeSwitcherComponent {
  types = QrCodeTypes;
  constructor(readonly applicationFacade: ApplicationFacade) {}
  onTypeSwitched(event: any) {
    this.applicationFacade.setType(event.target.value);
  }
}
