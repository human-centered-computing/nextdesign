import { Component, inject, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { NextIdActionsComponent } from './nextid-actions.component';
import { I18nService } from '../../core/i18n/i18n.service';
import { IDENTITY_TEXT } from './nextid.translations';
@Component({selector:'app-nextid-page',standalone:true,imports:[NextIdActionsComponent],template:`
 <section class="nd-application identity"><span>NextID</span><h1>{{t('title')}}</h1><p>{{t('subtitle')}}</p>
 <div class="card"><h2>{{auth.user()?.displayName}}</h2><dl><dt>{{t('username')}}</dt><dd>{{auth.user()?.username}}</dd><dt>{{t('email')}}</dt><dd>{{auth.user()?.email||'—'}}</dd></dl>
 <nl-nextid-actions />
 <p class="note">{{t(actions()?.localPreview ? 'localNote' : 'note')}}</p></div></section>`,changeDetection: ChangeDetectionStrategy.Eager,
styles:[`
 .identity{max-width:850px;color:var(--nl-text,#192638)}.identity>span{font-size:12px;color:var(--nl-primary,#7a1020);font-weight:700}h1{font-size:29px;margin:10px 0}p{line-height:1.7;color:var(--nl-muted,#657080)}.card{margin-top:28px;padding:28px;border:1px solid var(--nl-border,#dce0e6);background:var(--nl-surface,#fff);border-radius:14px}h2{font-size:20px;margin-top:0}dl{display:grid;grid-template-columns:130px 1fr;gap:15px;font-size:14px;margin:24px 0}dd{margin:0;overflow-wrap:anywhere}dt{color:var(--nl-muted,#657080)}.actions{display:flex;gap:12px;flex-wrap:wrap}a{display:inline-block;padding:12px 16px;border:1px solid var(--nl-border,#dce0e6);border-radius:8px;color:var(--nl-primary,#7a1020);text-decoration:none;font-size:14px}a:focus-visible{outline:2px solid currentColor;outline-offset:3px}.note{font-size:12px;margin-bottom:0}@media(max-width:500px){.card{padding:18px}dl{grid-template-columns:1fr;gap:8px}}
 `]})
export class NextIdPageComponent {
 readonly actions=viewChild(NextIdActionsComponent);
 readonly auth=inject(AuthService);private readonly i18n=inject(I18nService);
 t(key:keyof typeof IDENTITY_TEXT.en){return IDENTITY_TEXT[this.i18n.legacyLanguage()][key];}
}

