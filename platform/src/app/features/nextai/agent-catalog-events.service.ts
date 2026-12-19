import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({providedIn:'root'})
export class AgentCatalogEvents {
  private readonly updates = new Subject<void>();
  readonly saved = this.updates.asObservable();
  notifySaved(): void { this.updates.next(); }
}
