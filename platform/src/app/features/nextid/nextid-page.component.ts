import { RouterLink } from '@angular/router';
import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { APP_CONFIG, nextIdAccountUrl } from '../../core/config/app-config';
import { I18nService } from '../../core/i18n/i18n.service';
import { IDENTITY_TEXT } from './nextid.translations';
@Component({selector:'app-nextid-page',standalone:true,imports:[RouterLink],template:`
 <section class="nd-application identity"><span>NextID</span><h1>{{t('title')}}</h1><p>{{t('subtitle')}}</p>
 <div class="card"><h2>{{auth.user()?.displayName}}</h2><dl><dt>{{t('username')}}</dt><dd>{{auth.user()?.username}}</dd><dt>{{t('email')}}</dt><dd>{{auth.user()?.email||'—'}}</dd></dl>
 <div class="actions">
   @if(canOpenAccount()){
    <a [href]="accountUrl" target="_blank" rel="noopener noreferrer">{{t('account')}}</a>
   } @else {
    <span class="unavailable">{{t('account')}} · {{t('accountUnavailable')}}</span>
   }
   @if(localPreview && auth.hasPermission('nextrole.view')){
    <a routerLink="/nextrole">{{t('roleDirectory')}}</a>
   } @else if(!localPreview && auth.hasPermission('nextlife.admin')){
    <a [href]="adminUrl" target="_blank" rel="noopener noreferrer">{{t('admin')}}</a>
   }
 </div>
 <p class="note">{{t(localPreview?(canOpenAccount()?'localNote':'localAccountUnavailable'):'note')}}</p></div></section>`,changeDetection: ChangeDetectionStrategy.Eager,
styles:[`
 .identity{max-width:850px;color:var(--nl-text,#192638)}.identity>span{font-size:12px;color:var(--nl-primary,#7a1020);font-weight:700}h1{font-size:29px;margin:10px 0}p{line-height:1.7;color:var(--nl-muted,#657080)}.card{margin-top:28px;padding:28px;border:1px solid var(--nl-border,#dce0e6);background:var(--nl-surface,#fff);border-radius:14px}h2{font-size:20px;margin-top:0}dl{display:grid;grid-template-columns:130px 1fr;gap:15px;font-size:14px;margin:24px 0}dd{margin:0;overflow-wrap:anywhere}dt{color:var(--nl-muted,#657080)}.actions{display:flex;gap:12px;flex-wrap:wrap}a{display:inline-block;padding:12px 16px;border:1px solid var(--nl-border,#dce0e6);border-radius:8px;color:var(--nl-primary,#7a1020);text-decoration:none;font-size:14px}.unavailable{display:inline-block;padding:12px 16px;border:1px solid var(--nl-border,#dce0e6);border-radius:8px;color:var(--nl-muted,#657080);font-size:14px}a:focus-visible{outline:2px solid currentColor;outline-offset:3px}.note{font-size:12px;margin-bottom:0}@media(max-width:500px){.card{padding:18px}dl{grid-template-columns:1fr;gap:8px}}
 `]})
export class NextIdPageComponent {
 readonly auth=inject(AuthService);private readonly config=inject(APP_CONFIG);private readonly i18n=inject(I18nService);
 readonly accountUrl=nextIdAccountUrl(this.config.auth.url,this.config.auth.realm);
 readonly localPreview=this.config.auth.realm==='nextlife' && new URL(this.config.auth.url,document.baseURI).origin==='http://nextlife.localhost';
 readonly adminUrl=this.config.serviceLinks?.['nextidAdmin']??this.config.auth.url.replace(/\/$/,'')+'/admin/'+encodeURIComponent(this.config.auth.realm)+'/console/';
 canOpenAccount(){
  return !this.localPreview || Boolean(this.auth.user()?.roles?.some(role=>
   role==='account.view-profile'||role==='account.manage-account'));
 }
 t(key:keyof typeof IDENTITY_TEXT.en){return IDENTITY_TEXT[this.i18n.legacyLanguage()][key];}
}

