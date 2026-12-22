import { WorkspaceFocusService } from './nextdesign/services/workspace-focus.service';
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastOutletComponent } from '@platform/core/notifications/toast-outlet.component';

@Component({
  selector: 'nd-root', standalone: true,
  imports: [RouterOutlet, ToastOutletComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: '<router-outlet /> @if (!focus.active()) { <nl-toast-outlet /> }'
})
export class App {
  readonly focus=inject(WorkspaceFocusService);
}

