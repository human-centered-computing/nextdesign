import { HttpClient, HttpContext } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';
import { I18nService } from '../../nextdesign/services/i18n.service';

type Mode = 'normal' | 'strict';
type Job = {original: string; masked: string; receipt: string; mode: Mode};
const tokensIn = (value:string):string[] => value.match(/\[NS_PII_[A-F0-9]{32}_[0-9]{4}\]/g) ?? [];
export function hasSameMaskTokens(originalMasked:string, corrected:string):boolean {
  const expected=tokensIn(originalMasked).sort();
  const actual=tokensIn(corrected).sort();
  return expected.length>0 && actual.length===expected.length && expected.every((m,i)=>m===actual[i]);
}
export const SHIELD_SYNTHETIC = {
  mask: '/api/nextshield/test/mask',
  restore: '/api/nextshield/test/restore'
} as const;

@Component({
  selector:'nd-nextshield-synthetic', standalone:true, changeDetection:ChangeDetectionStrategy.OnPush,
  templateUrl:'./nextshield-synthetic.component.html',
  styles:[`
  :host{display:block}
  .flow{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,24rem),1fr));gap:.9rem;margin-block:1rem}
  fieldset{min-inline-size:0;border:1px solid var(--nd-border,#a8b1bb);border-radius:.65rem;margin:0;padding:.9rem}
  legend{font-weight:750;padding-inline:.35rem}
  label{display:block;margin:.5rem 0 .25rem}
  select,textarea{box-sizing:border-box;font:inherit;color:inherit;background:var(--nd-surface,#fff);border:1px solid var(--nd-border,#a8b1bb);border-radius:.5rem;padding:.65rem}
  textarea{display:block;width:100%;resize:vertical;margin-block:.2rem .75rem}
  .shield-edit-actions{display:flex;flex-wrap:wrap;gap:.45rem;margin-block:.2rem .7rem}
  .not-ready{border-inline-start:3px solid #b4751c;padding-inline-start:.65rem}
  `]
})
export class NextShieldSyntheticComponent {
  private readonly http=inject(HttpClient);
  private readonly i18n=inject(I18nService);
  readonly tr=computed(()=>this.i18n.lang()==='tr');
  readonly local=window.location.hostname==='nextlife.localhost';
  readonly mode=signal<Mode>('strict');
  readonly job=signal<Job|null>(null);
  readonly maskCopy=signal('');
  readonly processed=signal('');
  readonly running=signal(false);
  readonly restored=signal('');
  readonly notice=signal('');
  readonly sample='E-posta: fixture@example.invalid\nKurum üyeliği: Fixture Team';
  readonly originalInput=signal(this.sample);
  readonly masksValid=computed(()=>this.job() ? hasSameMaskTokens(this.job()!.masked,this.processed()) : false);

  private example(masked:string){
    const [email, organization]=tokensIn(masked);
    if(!email||!organization) return 'Rapor: '+masked;
    return this.tr()
      ? `Kullanıcının e-posta adresi ${email} olup ${organization} kurumuna üyeliği bulunmaktadır.`
      : `The email address is ${email} and the user is a member of ${organization}.`;
  }
  setProcessed(value:string){
    this.processed.set(value.slice(0,1000));
    this.restored.set('');this.notice.set('');
  }
  editOriginal(value:string){
    if(this.running())return;
    this.originalInput.set(value.slice(0,240));
    this.reset();
  }
  resetOriginal(){this.editOriginal(this.sample);}
  loadExample(){
    const job=this.job();if(job)this.setProcessed(this.example(job.masked));
  }
  useMaskCopy(){if(this.job())this.setProcessed(this.maskCopy());}
  private reset(){
    this.job.set(null);this.maskCopy.set('');this.processed.set('');this.restored.set('');this.notice.set('');
  }

  changeMode(value:string){
    if(value!=='normal'&&value!=='strict')return;
    this.mode.set(value);this.reset();
  }
  private options(){return {context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)};}
  async mask(){
    const text=this.originalInput().trim();
    if(!this.local||this.running()||!text)return;
    this.running.set(true);this.reset();
    const mode=this.mode();
    try {
      const result=await firstValueFrom(this.http.post<Job>(SHIELD_SYNTHETIC.mask,{fixtureId:'contact',mode,text},this.options()).pipe(timeout(8000)));
      if(result?.mode!==mode||result.original!==text||![result.original,result.masked,result.receipt].every(v=>typeof v==='string'&&v.length>0&&v.length<=8000))throw new Error('invalid_test_response');
      this.job.set(result);this.maskCopy.set(result.masked);this.processed.set(this.example(result.masked));
      this.notice.set(this.tr()?'Sentetik veri Java ile maskelendi.':'Java masked the synthetic data.');
    } catch(error) {this.notice.set(this.message(error));} finally{this.running.set(false);}
  }
  async restore(){
    const job=this.job();
    if(!this.local||!job||this.running()||!this.masksValid())return;
    this.running.set(true);this.restored.set('');this.notice.set('');
    try {
      const result=await firstValueFrom(this.http.post<{restored:string}>(SHIELD_SYNTHETIC.restore,{...job,processed:this.processed()},this.options()).pipe(timeout(8000)));
      if(typeof result?.restored!=='string'||!result.restored||result.restored.length>8000)throw new Error('invalid_test_response');
      this.restored.set(result.restored);
      this.notice.set(this.tr()?'Düzeltilmiş metin Java ile geri yüklendi.':'Java restored the corrected text.');
    } catch(error) {this.notice.set(this.message(error));} finally{this.running.set(false);}
  }
  private message(error:unknown){
    // Our HTTP interceptor rethrows a plain ApiProblem; raw HTTP errors also carry status.
    const status=typeof error==='object'&&error!==null&&'status' in error&&typeof error.status==='number'
      ?error.status:0;
    if(status===401||status===403)return this.tr()?'Bu test için yerel yönetici oturumu gerekir.':'This test requires a local administrator session.';
    if(status===422)return this.tr()?'Metin bu sentetik testin sözcük sınırına uymuyor veya maske etiketleri değişmiş.':'The text is outside this synthetic test’s vocabulary, or its mask tokens changed.';
    if(status===503||status===502||status===504)return this.tr()?'Yerel NextShield test API’si kullanılamıyor.':'The local NextShield test API is unavailable.';
    return this.tr()?'Yerel test yanıtı doğrulanamadı.':'The local test response could not be verified.';
  }
}
