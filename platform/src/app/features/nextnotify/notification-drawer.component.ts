import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NextNotifyService } from './nextnotify.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { NOTIFY_TEXT } from './notify-text';
@Component({selector:'nl-notification-drawer',standalone:true,imports:[DatePipe],template:`
  <section class="notify-dock-list" [attr.dir]="i18n.language()==='ar'?'rtl':'ltr'" aria-live="polite">
    @if(notify.failed()){<p role="alert">{{ t().error }}</p><button type="button" (click)="notify.refresh()">{{t().retry}}</button>}
    @else if(notify.loading() && notify.unread()===null){<p>{{t().loading}}</p>}
    @else {
      <p class="notify-summary"><span>{{t().unread}}</span><strong>{{notify.unread() ?? '—'}}</strong></p>
      <ul>@for(n of notify.recent();track n.id){<li>
        <small>{{n.source}} · {{t()[n.priority]}}</small>
        @if(notify.link(n);as url){<a [href]="url">{{n.title}}</a>}@else{<strong>{{n.title}}</strong><p>{{t().unavailable}}</p>}
        <p>{{n.preview}}</p><time>{{n.created_at|date:'short'}}</time>
      </li>}@empty{<li>{{t().empty}}</li>}</ul>
    }
    <a class="nd-btn nd-btn--ghost notify-all" [href]="notify.centerUrl()">{{t().viewAll}} <span aria-hidden="true">↗</span></a>
  </section>`,styles:[`
  section{color:var(--nd-text);display:grid;gap:.75rem}
  ul{list-style:none;margin:0;padding:0;display:grid;gap:.55rem}
  li,.notify-summary{padding:.65rem .75rem;border:1px solid var(--nd-border);border-radius:var(--nd-radius-md);background:var(--nd-surface-elevated,var(--nd-surface))}
  li{display:grid;gap:.35rem;overflow-wrap:anywhere}
  .notify-summary{display:flex;align-items:center;justify-content:space-between;gap:.5rem;background:var(--nd-bg-subtle)}
  .notify-summary strong{background:var(--nd-primary);color:var(--nd-primary-contrast);border-radius:var(--nd-radius-pill);min-width:1.9rem;text-align:center}
  a{color:var(--nd-primary);font-weight:700}p{margin:0}
  small,time{color:var(--nd-text-muted)}
  .notify-all{justify-self:start;gap:.45rem;min-height:44px;border:1px solid var(--nd-border)}
  button:focus-visible,a:focus-visible{outline:2px solid var(--nd-primary);outline-offset:3px}
`]})
export class NotificationDrawerComponent {readonly notify=inject(NextNotifyService);readonly i18n=inject(I18nService);t(){return NOTIFY_TEXT[this.i18n.legacyLanguage()];}}
