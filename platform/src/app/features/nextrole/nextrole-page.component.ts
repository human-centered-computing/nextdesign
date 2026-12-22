import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import {
  NextRoleApplicationAccess,
  NextRoleApplication,
  NextRoleAssignmentRequest,
  NextRoleAuditEvent,
  NextRoleGroupSummary,
  NextRolePermissionMap,
  NextRoleRole,
  NextRoleRoleAssignment,
  NextRoleSummary,
  NextRoleTargetType,
  NextRoleUserSummary
} from './nextrole.models';
import { WorkspaceDetailService } from '../../../../../src/app/nextdesign/services/workspace-detail.service';
import { InfoNotePanelComponent } from '../../shared/ui/info-note-panel.component';
import { NextRoleService } from './nextrole.service';

type Tab = 'users' | 'groups' | 'assign' | 'audit';

@Component({
  selector: 'nl-nextrole-page',
  standalone: true,
  imports: [DatePipe, FormsModule, InfoNotePanelComponent],
  template: `
    <section class="nd-application nextrole-page">
      <header class="hero">
        <div>
          <p>GÖRSEL YETKİ YÖNETİMİ</p>
          <h1>NextRole</h1>
          <span>Kimin hangi uygulamaya hangi rol, grup veya permission üzerinden eriştiğini tek ekranda görün.</span>
        </div>
        <button type="button" (click)="refresh()">Yenile</button>
      </header>

      @if (summary(); as item) {
        <section class="metrics">
          <article><small>Kullanıcı</small><b>{{ item.userCount.toLocaleString('tr-TR') }}</b></article>
          <article><small>Grup</small><b>{{ item.groupCount }}</b></article>
          <article><small>Rol</small><b>{{ item.roleCount }}</b></article>
          <article class="danger"><small>Riskli Yetki</small><b>{{ item.riskyAssignmentCount }}</b></article>
          <article class="warning"><small>Süreli Yetki</small><b>{{ item.expiringAssignmentCount }}</b></article>
        </section>
      }

      <div class="role-mode-guidance" [hidden]="!detailMode.detailed()">
        <nd-info-note-panel label="Bilgilendirme">
          <p>Önce kullanıcıyı veya grubu seçin, ardından bir uygulama açın. Doğrudan ve grup üzerinden gelen yetkileri kaynaklarıyla karşılaştırın.</p>
          <p>Risk işaretleri, işlem gerekçesi ve yetki işlemleri iki görünümde de değişmez.</p>
        </nd-info-note-panel>
      </div>
      <nav class="tabs" aria-label="Yetki yönetimi bölümleri">
        <button type="button" [attr.aria-pressed]="tab() === 'users'" (click)="selectTab('users')">
          @if (tab() === 'users') { <span class="selection-marker" aria-hidden="true">✓</span> }
          Kullanıcı Yetki Haritası</button>
        <button type="button" [attr.aria-pressed]="tab() === 'groups'" (click)="selectTab('groups')">
          @if (tab() === 'groups') { <span class="selection-marker" aria-hidden="true">✓</span> }
          Grup Yetki Haritası</button>
        <button type="button" [attr.aria-pressed]="tab() === 'assign'" (click)="selectTab('assign')">
          @if (tab() === 'assign') { <span class="selection-marker" aria-hidden="true">✓</span> }
          Yetki Ver / Kaldır</button>
        <button type="button" [attr.aria-pressed]="tab() === 'audit'" (click)="selectTab('audit')">
          @if (tab() === 'audit') { <span class="selection-marker" aria-hidden="true">✓</span> }
          Audit</button>
      </nav>

      @if (notice()) {
        <div class="notice"><span role="status">{{ notice() }}</span><button type="button" aria-label="Bildirimi kapat" (click)="notice.set('')">×</button></div>
      }

      @if (tab() === 'users') {
        <section class="workspace three">
          <aside class="panel">
            <h2>Kullanıcı Ara</h2>
            <div class="search-row"><input [(ngModel)]="userQuery" aria-label="Kullanıcı ara" (keydown.enter)="searchUsers()" placeholder="Kullanıcı adı, ad soyad veya e-posta"><button type="button" (click)="searchUsers()">Ara</button></div>
            <div class="list">
              @for (user of users(); track user.id) {
                <button type="button" [attr.aria-pressed]="selectedUser()?.id === user.id" (click)="selectUser(user)">@if (selectedUser()?.id === user.id) { <small class="selection-marker" aria-hidden="true">✓ Seçili</small> }<b>{{ user.displayName }}</b><span>{{ user.username }} · {{ user.department }}</span></button>
              }
            </div>
          </aside>

          @if (userMap(); as map) {
            <div class="map">
              <article class="profile"><div>{{ initials(map.targetLabel) }}</div><span><small>Kullanıcı</small><h2>{{ map.targetLabel }}</h2><p>{{ map.targetSubtitle }}</p></span></article>
              <section class="panel"><h2>Uygulama Erişimleri</h2><div class="apps">
                @for (app of map.applications; track app.code) {
                  <button type="button" class="app" [attr.data-access]="app.status" [attr.aria-pressed]="selectedApplication()?.code === app.code" (click)="selectedApplication.set(app)">
                    <i aria-hidden="true">{{ app.icon }}</i>
                    @if (selectedApplication()?.code === app.code) { <span class="selection-marker app-selected" aria-hidden="true">✓ Seçili</span> }
                    <b>{{ app.name }}</b>
                    <span class="access-tag"><span aria-hidden="true">{{ accessState(app.status).icon }}</span> {{ accessState(app.status).label }}</span>
                    @if (app.accessLabel !== accessState(app.status).label) { <small>{{ app.accessLabel }}</small> }
                  </button>
                }
              </div></section>
              <section class="roles" [hidden]="!detailMode.detailed()">
                <article class="panel"><h2>Doğrudan Roller</h2>@for (role of map.directRoles; track role.id) {<div class="role direct"><b>{{ role.roleCode }}</b><span>{{ role.roleName }}</span><small>{{ role.sourceLabel }}</small></div>} @empty {<p class="empty">Doğrudan rol yok.</p>}</article>
                <article class="panel"><h2>Grup Üzerinden Gelenler</h2>@for (role of map.inheritedRoles; track role.id) {<div class="role group"><b>{{ role.roleCode }}</b><span>{{ role.roleName }}</span><small>{{ role.sourceLabel }}</small></div>} @empty {<p class="empty">Grup kaynaklı rol yok.</p>}</article>
              </section>
            </div>

            <aside class="panel detail">
              <h2>Yetki Kaynağı</h2>
              @if (selectedApplication(); as app) {
                <h3>{{ app.name }}</h3><p><strong>{{ accessState(app.status).label }}</strong> · {{ app.accessLabel }}</p>
                @for (permission of app.permissions; track permission.code) {<div [class]="'source '+permission.source.toLowerCase()"><b>{{ permission.code }}</b><span>{{ permission.sourceLabel }}</span><small>{{ sourceLabel(permission.source) }} · {{ permission.riskLevel }}</small></div>}
                @for (role of app.roles; track role.id) {<div [class]="'source '+role.source.toLowerCase()" [class.risky]="isRisky(role)"><b>{{ role.roleCode }}</b><span>{{ role.sourceLabel }}</span><small>{{ sourceLabel(role.source) }} · {{ role.riskLevel }}</small></div>}
                @if (!app.permissions.length && !app.roles.length) {<p class="empty">Bu uygulama için erişim yok.</p>}
              }
              <div class="legend" [hidden]="!detailMode.detailed()"><span class="direct-key">Doğrudan</span><span class="group-key">Grup</span><span class="client-key">Client</span><span class="system-key">Sistem</span><span class="risk-key">Riskli</span></div>
              <h2>Riskli Yetkiler</h2>
              @for (risk of map.risks; track risk.id) {<div class="risk"><b>{{ risk.title }}</b><span>{{ risk.description }}</span></div>} @empty {<p class="empty">Riskli yetki yok.</p>}
            </aside>
          }
        </section>
      }

      @if (tab() === 'groups') {
        <section class="workspace two">
          <aside class="panel"><h2>Grup Ağacı</h2><div class="list">@for (group of groups(); track group.id) {<button type="button" [attr.aria-pressed]="selectedGroup()?.id === group.id" (click)="selectGroup(group)">@if (selectedGroup()?.id === group.id) { <small class="selection-marker" aria-hidden="true">✓ Seçili</small> }<b>{{ group.path }}</b><span>{{ group.memberCount }} üye · {{ group.description }}</span></button>}</div></aside>
          @if (groupMap(); as map) {<div class="map"><article class="profile group-profile"><div>GR</div><span><small>Grup</small><h2>{{ map.targetLabel }}</h2><p>{{ map.targetSubtitle }}</p></span></article><section class="panel"><h2>Bu Grubun Verdiği Erişimler</h2><div class="apps">@for (app of map.applications; track app.code) {<button type="button" class="app" [attr.data-access]="app.status" [attr.aria-pressed]="selectedApplication()?.code === app.code" (click)="selectedApplication.set(app)">
                    <i aria-hidden="true">{{ app.icon }}</i>
                    @if (selectedApplication()?.code === app.code) { <span class="selection-marker app-selected" aria-hidden="true">✓ Seçili</span> }
                    <b>{{ app.name }}</b>
                    <span class="access-tag"><span aria-hidden="true">{{ accessState(app.status).icon }}</span> {{ accessState(app.status).label }}</span>
                    @if (app.accessLabel !== accessState(app.status).label) { <small>{{ app.accessLabel }}</small> }
                  </button>}</div></section>
            @if (selectedApplication(); as app) {<section class="panel"><h2>{{ app.name }} Yetki Kaynakları</h2><div class="source-grid">@for (role of app.roles; track role.id) {<div [class]="'source '+role.source.toLowerCase()" [class.risky]="isRisky(role)"><b>{{ role.roleCode }}</b><span>{{ role.sourceLabel }}</span><small>{{ sourceLabel(role.source) }} · {{ role.riskLevel }}</small></div>} @empty {<p class="empty">Bu uygulama için gruptan gelen yetki yok.</p>}</div></section>}
            <section class="roles"><article class="panel"><h2>Grup Rolleri</h2>@for (role of map.directRoles; track role.id) {<div class="role group" [class.risky-role]="isRisky(role)"><b>{{ role.roleCode }}</b><span>{{ role.roleName }}</span><small><span [hidden]="!detailMode.detailed()">{{ role.description }} · </span>{{ role.riskLevel }}</small></div>} @empty {<p class="empty">Bu gruba bağlı rol yok.</p>}</article><article class="panel warning-box"><h2>Etki Alanı</h2><p>Bu gruba verilen her yetki, gruptaki tüm kullanıcılara yansır. Kritik roller için onay akışı zorunlu olmalıdır.</p></article></section></div>}
        </section>
      }

      @if (tab() === 'assign') {
        <section class="workspace two">
          <article class="panel form"><h2>Görsel Yetki Ver</h2>
            <label>Hedef tipi<select [(ngModel)]="assignmentTargetType" (change)="resetTarget()"><option value="USER">Kullanıcı</option><option value="GROUP">Grup</option></select></label>
            <label>Hedef@if (assignmentTargetType === 'USER') {<select [(ngModel)]="assignmentTargetId" (change)="loadAssignmentTarget()">@for (user of users(); track user.id) {<option [value]="user.id">{{ user.displayName }} · {{ user.username }}</option>}</select>} @else {<select [(ngModel)]="assignmentTargetId" (change)="loadAssignmentTarget()">@for (group of groups(); track group.id) {<option [value]="group.id">{{ group.path }} · {{ group.memberCount }} üye</option>}</select>}</label>
            <label>Uygulama<select [(ngModel)]="assignmentApplication" (change)="syncAssignmentRole()">@for (app of assignmentApplicationOptions(); track app.code) {<option [value]="app.code">{{ app.name }}{{ app.readiness === 'PLANNED' ? ' · Planlandı' : '' }}</option>}</select></label>
            <label>Rol / Yetki<select [(ngModel)]="assignmentRoleCode">@for (role of assignmentRoleOptions(); track role.code) {<option [value]="role.code">{{ role.code }} · {{ role.name }}{{ role.enforcement === 'PLANNED' ? ' · İşlem henüz uygulanmadı' : '' }}</option>}</select></label>
            <label>Süre<select [(ngModel)]="assignmentDuration"><option value="PERMANENT">Süresiz (NextID)</option></select></label>
            <label>Gerekçe <span class="required">zorunlu</span><textarea [(ngModel)]="assignmentReason" rows="4" required placeholder="Bu yetki neden veriliyor?"></textarea></label>
            @if (assignmentTargetType === 'GROUP') {<div class="group-impact"><b>Dikkat: Bu işlem tüm grup üyelerini etkiler.</b><span>{{ selectedAssignmentGroupMemberCount() }} kullanıcı bu yetkiden etkilenebilir.</span></div>}
            <button type="button" class="primary" [disabled]="!assignmentReason.trim() || !assignmentRoleCode" (click)="assign()">Yetkiyi Uygula</button>
          </article>
          <aside class="panel"><h2>İşlem Önizleme</h2><div class="preview"><small>Hedef</small><b>{{ targetLabel() }}</b><span>{{ assignmentTargetType === 'GROUP' ? 'Gruba verilecek; tüm üyeleri etkiler.' : 'Kullanıcıya doğrudan verilecek.' }}</span></div><div class="preview" [class.danger]="isSelectedRoleRisky()"><small>Rol</small><b>{{ assignmentRoleCode }}</b><span>{{ selectedRole()?.approvalRequired ? 'Yüksek riskli rol; kurumun onay sürecini izleyin.' : isSelectedRoleRisky() ? 'Riskli/admin yetki.' : 'Standart erişim seviyesi.' }}</span></div><div class="preview" [hidden]="!detailMode.detailed()"><small>NextLog Audit</small><b>ROLE_ASSIGNED</b><span>İşlem gerekçesiyle birlikte audit kaydı oluşturulacak.</span></div>
            <h2 class="revoke-title">Mevcut Doğrudan Atamalar</h2>
            @for (role of assignmentMap()?.directRoles ?? []; track role.id) {<div class="revoke-row" [class.risky]="isRisky(role)"><span><b>{{ role.roleCode }}</b><small>{{ role.sourceLabel }} · {{ role.riskLevel }}</small></span><button type="button" (click)="revoke(role)">Kaldır</button></div>} @empty {<p class="empty">Kaldırılabilir doğrudan atama yok.</p>}
          </aside>
        </section>
      }

      @if (tab() === 'audit') {<section class="panel"><h2>Yetki Geçmişi</h2><div class="audit">@for (event of auditEvents(); track event.id) {<article><b>{{ event.action }}</b><span>{{ event.description }}</span><small>{{ event.actorUsername }} → {{ event.targetLabel }} · {{ event.createdAt | date:'dd.MM.yyyy HH:mm' }}</small><em>{{ event.reason }}</em></article>} @empty {<p class="empty">Henüz yetki işlemi kaydı yok.</p>}</div></section>}
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './nextrole-page.component.scss'
})
export class NextRolePageComponent implements OnInit {
  accessState(status: NextRoleApplicationAccess['status']): {icon: string; label: string} {
    switch(status) {
      case 'ACTIVE': return {icon:'✓',label:'Aktif · Erişim var'};
      case 'NO_ACCESS': return {icon:'—',label:'Pasif · Erişim yok'};
      case 'LIMITED': return {icon:'◐',label:'Sınırlı erişim'};
      default: return {icon:'?',label:'Erişim doğrulanamadı'};
    }
  }

  readonly detailMode = inject(WorkspaceDetailService);
  private readonly nextrole = inject(NextRoleService);

  readonly tab = signal<Tab>('users');
  readonly summary = signal<NextRoleSummary | null>(null);
  readonly users = signal<NextRoleUserSummary[]>([]);
  readonly groups = signal<NextRoleGroupSummary[]>([]);
  readonly roles = signal<NextRoleRole[]>([]);
  readonly applications = signal<NextRoleApplication[]>([]);
  readonly auditEvents = signal<NextRoleAuditEvent[]>([]);
  readonly selectedUser = signal<NextRoleUserSummary | null>(null);
  readonly selectedGroup = signal<NextRoleGroupSummary | null>(null);
  readonly userMap = signal<NextRolePermissionMap | null>(null);
  readonly groupMap = signal<NextRolePermissionMap | null>(null);
  readonly assignmentMap = signal<NextRolePermissionMap | null>(null);
  readonly selectedApplication = signal<NextRoleApplicationAccess | null>(null);
  readonly notice = signal('');

  userQuery = '';
  assignmentTargetType: NextRoleTargetType = 'USER';
  assignmentTargetId = '';
  assignmentApplication = 'nextrole';
  assignmentRoleCode = 'NEXTROLE_ACCESS_MANAGER';
  assignmentDuration: NextRoleAssignmentRequest['duration'] = 'PERMANENT';
  assignmentReason = '';

  ngOnInit(): void { this.refresh(); }

  refresh(): void {
    forkJoin({ summary: this.nextrole.summary(), users: this.nextrole.searchUsers(this.userQuery), groups: this.nextrole.groups(), roles: this.nextrole.roles(), applications: this.nextrole.applications(), auditEvents: this.nextrole.auditEvents() })
      .subscribe(({ summary, users, groups, roles, applications, auditEvents }) => {
        this.summary.set(summary); this.users.set(users); this.groups.set(groups); this.roles.set(roles); this.applications.set(applications); this.auditEvents.set(auditEvents);
        if (!roles.some((role) => role.applicationCode === this.assignmentApplication)) {
          this.assignmentApplication = roles[0]?.applicationCode ?? applications[0]?.code ?? '';
        }
        this.syncAssignmentRole();
        this.assignmentTargetId ||= users[0]?.id ?? groups[0]?.id ?? '';
        if (!this.selectedUser() && users.length) this.selectUser(users[0]);
        if (!this.selectedGroup() && groups.length) this.selectGroup(groups[0]);
        this.loadAssignmentTarget();
      });
  }

  searchUsers(): void { this.nextrole.searchUsers(this.userQuery).subscribe((users) => { this.users.set(users); if (users.length) this.selectUser(users[0]); }); }

  selectTab(tab: Tab): void {
    this.tab.set(tab);
    const map = tab === 'groups' ? this.groupMap() : tab === 'users' ? this.userMap() : null;
    if (map) this.selectedApplication.set(map.applications.find((app) => app.status === 'ACTIVE') ?? map.applications[0] ?? null);
  }

  selectUser(user: NextRoleUserSummary): void {
    this.selectedUser.set(user);
    this.nextrole.userPermissionMap(user.id).subscribe((map) => { this.userMap.set(map); this.selectedApplication.set(map.applications.find((app) => app.status === 'ACTIVE') ?? map.applications[0] ?? null); if (this.assignmentTargetType === 'USER') this.assignmentTargetId = user.id; });
  }

  selectGroup(group: NextRoleGroupSummary): void {
    this.selectedGroup.set(group);
    this.nextrole.groupPermissionMap(group.id).subscribe((map) => {
      this.groupMap.set(map);
      if (this.tab() === 'groups') {
        this.selectedApplication.set(map.applications.find((app) => app.status === 'ACTIVE') ?? map.applications[0] ?? null);
      }
      if (this.assignmentTargetType === 'GROUP') this.assignmentTargetId = group.id;
    });
  }

  resetTarget(): void {
    this.assignmentTargetId = this.assignmentTargetType === 'USER' ? this.users()[0]?.id ?? '' : this.groups()[0]?.id ?? '';
    this.loadAssignmentTarget();
  }

  loadAssignmentTarget(): void {
    if (!this.assignmentTargetId) {
      this.assignmentMap.set(null);
      return;
    }
    const request = this.assignmentTargetType === 'USER'
      ? this.nextrole.userPermissionMap(this.assignmentTargetId)
      : this.nextrole.groupPermissionMap(this.assignmentTargetId);
    request.subscribe((map) => this.assignmentMap.set(map));
  }

  assign(): void {
    if (!this.assignmentReason.trim()) { this.notice.set('Gerekçe zorunlu. Yetki değişikliği gerekçesiz yapılamaz.'); return; }
    const request: NextRoleAssignmentRequest = { targetType: this.assignmentTargetType, targetId: this.assignmentTargetId, targetLabel: this.targetLabel(), applicationCode: this.assignmentApplication, roleCode: this.assignmentRoleCode, duration: this.assignmentDuration, reason: this.assignmentReason.trim() };
    this.nextrole.assign(request).subscribe((result) => {
      this.notice.set(`${result.auditEvent.description} NextLog audit kaydı için hazırlandı.`);
      this.assignmentReason = '';
      this.reloadAfterAssignment();
    });
  }

  revoke(role: NextRoleRoleAssignment): void {
    const reason = window.prompt(`${role.roleCode} rolünü kaldırma gerekçesi`);
    if (!reason?.trim()) {
      this.notice.set('Yetki kaldırma gerekçesi zorunludur.');
      return;
    }
    this.nextrole.revoke(role.id, reason.trim()).subscribe((result) => {
      this.notice.set(`${result.auditEvent.description} NextLog audit kaydı için hazırlandı.`);
      this.reloadAfterAssignment();
    });
  }

  targetLabel(): string {
    if (this.assignmentTargetType === 'USER') { const user = this.users().find((item) => item.id === this.assignmentTargetId); return user ? `${user.displayName} (${user.username})` : 'Kullanıcı seçilmedi'; }
    const group = this.groups().find((item) => item.id === this.assignmentTargetId); return group ? `${group.path} (${group.memberCount} üye)` : 'Grup seçilmedi';
  }

  initials(value: string): string { return value.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || 'NX'; }
  isRisky(role: NextRoleRoleAssignment): boolean { return role.riskLevel === 'HIGH' || role.riskLevel === 'CRITICAL'; }
  selectedRole(): NextRoleRole | undefined { return this.roles().find((item) => item.code === this.assignmentRoleCode); }
  assignmentApplicationOptions(): NextRoleApplication[] {
    return this.applications().filter((app) =>
      this.roles().some((role) => role.applicationCode === app.code)
    );
  }
  assignmentRoleOptions(): NextRoleRole[] {
    return this.roles().filter((role) => role.applicationCode === this.assignmentApplication);
  }
  syncAssignmentRole(): void {
    const options = this.assignmentRoleOptions();
    if (!options.some((role) => role.code === this.assignmentRoleCode)) this.assignmentRoleCode = options[0]?.code ?? '';
  }
  isSelectedRoleRisky(): boolean { const role = this.selectedRole(); return role ? role.riskLevel === 'HIGH' || role.riskLevel === 'CRITICAL' : false; }
  selectedAssignmentGroupMemberCount(): number { return this.groups().find((item) => item.id === this.assignmentTargetId)?.memberCount ?? 0; }
  sourceLabel(source: NextRoleRoleAssignment['source']): string {
    return { DIRECT: 'Doğrudan', GROUP: 'Grup üzerinden', CLIENT: 'Client rolü', SYSTEM: 'Sistem rolü' }[source];
  }

  private reloadAfterAssignment(): void {
    this.loadAssignmentTarget();
    const user = this.selectedUser();
    const group = this.selectedGroup();
    if (user) this.selectUser(user);
    if (group) this.selectGroup(group);
    this.nextrole.auditEvents().subscribe((events) => this.auditEvents.set(events));
    this.nextrole.summary().subscribe((summary) => this.summary.set(summary));
  }
}

