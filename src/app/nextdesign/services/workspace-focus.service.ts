import { Injectable, signal } from '@angular/core';

@Injectable({providedIn:'root'})
export class WorkspaceFocusService {
  readonly active = signal(false);
}
