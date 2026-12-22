import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DestroyRef } from '@angular/core';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { NextVoiceService, RoutingUnit } from '../nextvoice/nextvoice.service';
import { routingPath } from '../nextvoice/unit-search';
import { RepresentativeManagerComponent } from '../nextvoiceresponse/representative-manager.component';

const COPY = {
  tr: {
    representatives:'Temsilci Atama', settings:'Ayarlar', center:'Kayıt kuyruğuna dön',
    routing:'Birim yönlendirmesi', readOnly:'Yönlendirme birimleri NextOrg’dan gelir. Bu ekran salt okunur.',
    org:'Birimleri NextOrg’da yönet', available:'Seçilebilir birim ve programlar',
  },
  en: {
    representatives:'Representative Assignment', settings:'Settings', center:'Back to feedback queue',
    routing:'Unit routing', readOnly:'Routing units come from NextOrg. This screen is read-only.',
    org:'Manage units in NextOrg', available:'Selectable units and programs',
  },
} as const;

const styles = [`
  :host{display:block}.center-admin{max-width:56rem;margin:0 auto;padding:1rem 0 2rem}
  header{margin-bottom:1.15rem}.eyebrow{color:var(--nd-accent,#176a67);font-weight:700;font-size:.82rem}
  h1{margin:.25rem 0 .65rem}.settings-card{padding:clamp(1rem,3vw,1.6rem);border:1px solid var(--nd-border,#d7dfec);border-radius:1rem;background:var(--nd-surface,#fffdf7)}
  h2{margin-top:0}.actions{display:flex;flex-wrap:wrap;gap:.65rem;margin:1rem 0}
  .unit-list{max-block-size:24rem;overflow:auto;padding-inline-start:1.35rem}.unit-list li{padding:.22rem 0;overflow-wrap:anywhere}
`];

@Component({
  standalone:true,
  imports:[RouterLink,RepresentativeManagerComponent],
  changeDetection:ChangeDetectionStrategy.OnPush,
  styles,
  template:`
    <section class="nd-application center-admin">
      <header><span class="eyebrow">NextVoiceCenter</span><h1>{{ copy().representatives }}</h1>
        <a routerLink="/nextvoicecenter">{{ copy().center }}</a></header>
      <app-representative-manager />
    </section>
  `,
})
export class NextVoiceCenterRepresentativesPage {
  private readonly i18n=inject(I18nService);
  readonly copy=computed(()=>this.i18n.language()==='tr'?COPY.tr:COPY.en);
}

@Component({
  standalone:true,
  imports:[RouterLink],
  changeDetection:ChangeDetectionStrategy.OnPush,
  styles,
  template:`
    <section class="nd-application center-admin">
      <header><span class="eyebrow">NextVoiceCenter</span><h1>{{ copy().settings }}</h1>
        <a routerLink="/nextvoicecenter">{{ copy().center }}</a></header>
      <section class="settings-card" [attr.aria-busy]="loading()" aria-labelledby="voice-settings-routing">
        <h2 id="voice-settings-routing">{{ copy().routing }}</h2>
        <p>{{ copy().readOnly }}</p>
        <div class="actions">
          <button class="nd-btn nd-btn--ghost" type="button" (click)="load()" [disabled]="loading()">{{ i18n.translate('voice.refresh') }}</button>
          @if(auth.hasPermission('nextorg.view') && auth.hasPermission('nextorg.update')) {
            <a class="nd-btn nd-btn--ghost" routerLink="/nextorg">{{ copy().org }}</a>
          }
        </div>
        @if(loading()) {
          <p role="status">{{ i18n.translate('voice.unitsLoading') }}</p>
        } @else if(error()) {
          <p role="alert">{{ i18n.translate('voice.unitsError') }}</p>
        } @else {
          <h3>{{ copy().available }} ({{ targets().length }})</h3>
          @if(targets().length) {
            <ul class="unit-list">@for(unit of targets();track unit.id) {<li>{{ unit.label }}</li>}</ul>
          } @else { <p>{{ i18n.translate('voice.unitsEmpty') }}</p> }
        }
      </section>
    </section>
  `,
})
export class NextVoiceCenterSettingsPage {
  readonly i18n=inject(I18nService);
  readonly auth=inject(AuthService);
  private readonly voice=inject(NextVoiceService);
  private readonly destroyRef=inject(DestroyRef);
  readonly copy=computed(()=>this.i18n.language()==='tr'?COPY.tr:COPY.en);
  readonly loading=signal(false);
  readonly error=signal(false);
  private readonly units=signal<RoutingUnit[]>([]);
  readonly targets=computed(()=>{
    const units=this.units();
    return units.filter(unit=>unit.active&&unit.selectable&&['UNIT','PROGRAM'].includes(unit.kind))
      .map(unit=>({id:unit.id,label:routingPath(unit,units)}))
      .sort((a,b)=>a.label.localeCompare(b.label,this.i18n.locale()));
  });
  constructor(){this.load();}
  load(){
    if(this.loading()) return;
    this.loading.set(true);
    this.error.set(false);
    this.voice.units().pipe(takeUntilDestroyed(this.destroyRef),finalize(()=>this.loading.set(false)))
      .subscribe({next:directory=>this.units.set(directory.units),error:()=>{this.units.set([]);this.error.set(true);}});
  }
}

