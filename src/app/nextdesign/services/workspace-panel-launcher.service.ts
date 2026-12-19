import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export type LiveWorkspacePanel = 'humanAi' | 'notifications' | 'messages';

@Injectable({ providedIn: 'root' })
export class WorkspacePanelLauncher {
  private readonly requests = new Subject<{ panel: LiveWorkspacePanel; event: Event }>();
  readonly opened = this.requests.asObservable();

  open(panel: LiveWorkspacePanel, event: Event): void {
    this.requests.next({ panel, event });
  }
}
