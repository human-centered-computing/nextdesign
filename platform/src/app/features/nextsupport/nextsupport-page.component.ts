import { ChangeDetectionStrategy, Component } from '@angular/core';
import { OnlineSupportComponent } from './online-support.component';

@Component({
  selector: 'nl-nextsupport-page',
  standalone: true,
  imports: [OnlineSupportComponent],
  template: '<nl-online-support />',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class NextSupportPageComponent {}
