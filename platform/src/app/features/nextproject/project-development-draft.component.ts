import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { finalize, timeout } from 'rxjs';
import { I18nService } from '../../core/i18n/i18n.service';
import { NextProjectService, ProjectDraft, ProjectKind } from './nextproject.service';

const kinds:readonly ProjectKind[]=['SOCIAL','WRITING','SOFTWARE'];
const kindCopy={
  en:['Project type','Software','Social','Writing or editorial'],
  tr:['Proje türü','Yazılım','Sosyal','Yazınsal veya editoryal'],
  de:['Projekttyp','Software','Sozial','Schreib- oder Redaktionsprojekt'],
  ar:['نوع المشروع','برمجيات','اجتماعي','كتابي أو تحريري'],
  es:['Tipo de proyecto','Software','Social','Escritura o edición'],
  ku:['Cureyê projeyê','Nermalav','Civakî','Nivîsandin an edîtorî'],
  'zh-CN':['项目类型','软件','社会','写作或编辑'],
  ja:['プロジェクトの種類','ソフトウェア','社会','執筆・編集']
};
const namePattern = /^Next[A-Za-z0-9]{1,72}$/;
const copy = {
  en: {route:'Development path',moduleName:'Module name',none:'Not selected',note:'This saves a draft. It does not start development or approve publication.',unavailable:'Draft creation is not ready in this installation.'},
  tr: {route:'Geliştirme yolu',moduleName:'Modül adı',none:'Seçilmedi',note:'Bu işlem taslak kaydeder. Geliştirmeyi başlatmaz veya yayıma onay vermez.',unavailable:'Bu kurulumda taslak oluşturma henüz hazır değil.'},
  de: {route:'Entwicklungsweg',moduleName:'Modulname',none:'Nicht ausgewählt',note:'Speichert einen Entwurf. Startet keine Entwicklung und genehmigt keine Veröffentlichung.',unavailable:'Entwürfe können in dieser Installation noch nicht angelegt werden.'},
  ar: {route:'مسار التطوير',moduleName:'اسم الوحدة',none:'غير محدد',note:'يُحفظ مسوّدة فقط، ولا يبدأ التطوير أو يوافق على النشر.',unavailable:'إنشاء المسودة غير متاح في هذا التثبيت.'},
  es: {route:'Ruta de desarrollo',moduleName:'Nombre del módulo',none:'Sin seleccionar',note:'Guarda un borrador. No inicia el desarrollo ni autoriza la publicación.',unavailable:'La creación de borradores aún no está disponible en esta instalación.'},
  ku: {route:'Rêya pêşvebirinê',moduleName:'Navê modulê',none:'Nehatiye hilbijartin',note:'Tenê pêşnivîs tê tomarkirin. Pêşvebirin an weşandin dest pê nake.',unavailable:'Di vê sazkirinê de çêkirina pêşnivîsê hîn amade nîne.'},
  'zh-CN': {route:'开发路径',moduleName:'模块名称',none:'未选择',note:'此操作仅保存草稿，不会开始开发或批准发布。',unavailable:'此安装尚不支持创建该草稿。'},
  ja: {route:'開発経路',moduleName:'モジュール名',none:'未選択',note:'下書きのみを保存します。開発の開始や公開の承認は行いません。',unavailable:'この環境ではまだ下書きを作成できません。'}
};
function supportsDraft(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as {developmentDraftVersion?:unknown;supportedDevelopmentPaths?:unknown};
  return candidate.developmentDraftVersion === 1 && Array.isArray(candidate.supportedDevelopmentPaths)
    && candidate.supportedDevelopmentPaths.includes('NEXTDEVELOPER');
}

@Component({
  selector:'app-project-development-draft',standalone:true,imports:[FormsModule],
  changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
    <details>
      <summary>{{ t('new') }}</summary>
      <p>{{ words().note }}</p>
      @if (capability() === 'unavailable') { <p role="status">{{ words().unavailable }}</p> }
      @if (capability() === 'ready') {
        <form (ngSubmit)="save()" #draft="ngForm">
          <fieldset [disabled]="pending()">
            <label>{{ t('title') }} <input name="title" [(ngModel)]="title" maxlength="160" required></label>
            <label>{{ t('problem') }} <textarea name="problem" [(ngModel)]="problem" minlength="10" maxlength="5000" required></textarea></label>
            <label>{{ t('baseline') }} <textarea name="baseline" [(ngModel)]="baseline" maxlength="2000" required></textarea></label>
            <label>{{ t('benefit') }} <textarea name="benefit" [(ngModel)]="benefit" maxlength="2000" required></textarea></label>
            <label>{{ t('reason') }} <textarea name="reason" [(ngModel)]="reason" minlength="10" maxlength="2000" required></textarea></label>
            @if (supportsKinds()) {
              <label>{{ kindWords()[0] }}
                <select name="kind" [ngModel]="kind" (ngModelChange)="chooseKind($event)">
                  <option value="">{{ words().none }}</option>
                  <option value="SOCIAL">{{ kindWords()[2] }}</option>
                  <option value="WRITING">{{ kindWords()[3] }}</option>
                  <option value="SOFTWARE">{{ kindWords()[1] }}</option>
                </select>
              </label>
            }
            @if (canChooseDevelopment()) {
            <label>{{ words().route }}
              <select name="path" [(ngModel)]="path">
                <option value="">{{ words().none }}</option><option value="NEXTDEVELOPER">NextDeveloper</option>
              </select>
            </label>
            @if (path === 'NEXTDEVELOPER') {
              <label>{{ words().moduleName }} <input name="moduleName" [(ngModel)]="moduleName"
                placeholder="NextExample" maxlength="76" pattern="Next[A-Za-z0-9]{1,72}" required></label>
            }
            }
            <button type="submit" [disabled]="!draft.valid || pending()">{{ t('create') }}</button>
          </fieldset>
        </form>
      }
      @if (error()) { <p role="alert">{{ t('error') }}</p> }
    </details>
  `,
  styles:[`
    details{padding:1rem;margin-block:1rem;border:1px solid var(--nl-border);border-radius:.75rem}
    summary{font-weight:600;cursor:pointer}
    fieldset{padding:0;border:0;display:grid;gap:.7rem;max-inline-size:45rem}
    label{display:grid;gap:.25rem}
    input,textarea,select,button{font:inherit;color:inherit;background:var(--nl-surface);border:1px solid var(--nl-border);border-radius:.5rem;padding:.55rem}
    textarea{min-block-size:3.5rem}
    button{justify-self:start}
  `]
})
export class ProjectDevelopmentDraftComponent {
  private readonly api=inject(NextProjectService);
  private readonly destroy=inject(DestroyRef);
  private readonly i18n=inject(I18nService);
  readonly created=output<string>();
  readonly capability=signal<'loading'|'ready'|'unavailable'>('loading');
  readonly pending=signal(false);
  readonly error=signal(false);
  readonly words=computed(()=>copy[this.i18n.language()] ?? copy.en);
  readonly supportsKinds=signal(false);
  readonly kindWords=computed(()=>kindCopy[this.i18n.language()] ?? kindCopy.en);
  kind:ProjectKind|''='';
  canChooseDevelopment(){return !this.kind||this.kind==='SOFTWARE';}
  chooseKind(kind:ProjectKind|''){
    if(!this.supportsKinds()|| (kind!==''&&!kinds.includes(kind)))return;
    this.kind=kind;
    if(!this.canChooseDevelopment()){this.path='';this.moduleName='';}
  }
  private requestKey='';
  private submitted='';
  title='';problem='';baseline='';benefit='';reason='';moduleName='';
  path:''|'NEXTDEVELOPER'='';

  constructor(){
    this.api.capabilities().pipe(timeout(5000),takeUntilDestroyed(this.destroy)).subscribe({
      next:value=>{
        const versions=value as {projectKindsVersion?:unknown;supportedProjectKinds?:unknown}|null;
        const supported=versions?.supportedProjectKinds;
        this.supportsKinds.set(versions?.projectKindsVersion===1&&Array.isArray(supported)&&kinds.every(kind=>supported.includes(kind)));
        this.capability.set(supportsDraft(value)?'ready':'unavailable');
      },
      error:()=>this.capability.set('unavailable')
    });
  }
  t(key:string){return this.i18n.translate('project.'+key);}
  save(){
    if(this.capability()!=='ready'||this.pending())return;
    const body:ProjectDraft={title:this.title.trim(),problem:this.problem.trim(),baseline:this.baseline.trim(),
      expectedBenefit:this.benefit.trim(),reason:this.reason.trim()};
    if(!body.title||body.title.length>160||body.problem.length<10||body.problem.length>5000||
      !body.baseline||body.baseline.length>2000||!body.expectedBenefit||body.expectedBenefit.length>2000||
      body.reason.length<10||body.reason.length>2000)return;
    if(this.kind){
      if(!this.supportsKinds()||!kinds.includes(this.kind))return;
      body.kind=this.kind;
    }
    if(this.path==='NEXTDEVELOPER'){
      if(!this.canChooseDevelopment())return;
      if(!namePattern.test(this.moduleName.trim()))return;
      body.development={path:this.path,moduleName:this.moduleName.trim()};
    }else if(this.path!=='')return;
    const fingerprint=JSON.stringify(body);
    if(fingerprint!==this.submitted){this.requestKey=crypto.randomUUID();this.submitted=fingerprint;}
    this.pending.set(true);this.error.set(false);
    this.api.create(body,this.requestKey).pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.pending.set(false))).subscribe({
      next:project=>{
        if(!project?.id || (body.kind&&project.kind!==body.kind) || (body.development &&
          (project.development?.path!==body.development.path||project.development?.moduleName!==body.development.moduleName))){
          this.error.set(true);return;
        }
        this.title='';this.problem='';this.baseline='';this.benefit='';this.reason='';this.moduleName='';this.path='';this.kind='';
        this.requestKey='';this.submitted='';this.created.emit(project.id);
      },
      error:()=>this.error.set(true)
    });
  }
}
