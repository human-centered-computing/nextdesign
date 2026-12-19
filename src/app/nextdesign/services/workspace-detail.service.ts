import { Injectable, computed, signal } from '@angular/core';

export type WorkspaceDetailMode = 'simple' | 'detailed';
const preference = 'nextlife.workspace.detail-mode';

function readMode(): WorkspaceDetailMode {
  try { return sessionStorage.getItem(preference) === 'detailed' ? 'detailed' : 'simple'; }
  catch { return 'simple'; }
}

@Injectable({ providedIn: 'root' })
export class WorkspaceDetailService {
  private readonly selection = signal<WorkspaceDetailMode>(readMode());
  readonly mode = this.selection.asReadonly();
  readonly detailed = computed(() => this.mode() === 'detailed');

  setMode(mode: WorkspaceDetailMode): void {
    this.selection.set(mode);
    try { sessionStorage.setItem(preference, mode); } catch { /* keep the in-memory choice */ }
  }
}
