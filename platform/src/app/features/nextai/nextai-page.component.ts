import { WorkspaceDetailService } from '../../../../../src/app/nextdesign/services/workspace-detail.service';
import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { I18nService } from '../../core/i18n/i18n.service';
import { AiChatComponent } from './ai-chat.component';
import { AiManagementComponent } from './ai-management.component';
import { VoiceAIComponent } from './voice-ai.component';
@Component({selector:'app-nextai',standalone:true,imports:[FormsModule,VoiceAIComponent,AiManagementComponent,AiChatComponent],changeDetection: ChangeDetectionStrategy.Eager,
template:`<section class="nd-application"><h1>NextAI</h1><app-ai-chat [detailed]="detail.detailed()" (configureConnection)="management.openConnection($event)"/><app-ai-management [detailed]="detail.detailed()" #management id="nextai-connection-settings"/><details style="margin-top:2rem"><summary>{{i18n.translate('ai.management.legacy')}}</summary><label>{{t('context')}}<textarea [(ngModel)]="text" (ngModelChange)="result=''" maxlength="10000" rows="6" style="display:block;width:100%"></textarea></label><app-voice-ai [text]="text" (draft)="result=$event"/>@if(result){<h2>{{t('reviewedDraft')}}</h2><p style="white-space:pre-wrap">{{result}}</p>}</details></section>`})
export class NextAIPageComponent {readonly detail=inject(WorkspaceDetailService);readonly i18n=inject(I18nService);text='';result='';t(key:string){return this.i18n.translate('ai.'+key);}}

