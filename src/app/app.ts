import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastOutletComponent } from '@platform/core/notifications/toast-outlet.component';

@Component({
  selector: 'nd-root', standalone: true,
  imports: [RouterOutlet, ToastOutletComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: '<router-outlet /><nl-toast-outlet />'
})
export class App {}

