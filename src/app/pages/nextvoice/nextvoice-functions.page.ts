import { InfoNoteLabelComponent } from '@platform/shared/ui/info-note-label.component';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from '@platform/core/auth/auth.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';

type Text=readonly [tr:string,en:string];
type State='active'|'partial'|'planned';
type Link={route:string;label:Text;query?:Record<string,string>;permissions?:readonly string[]};
interface FunctionInfo {id:string;title:Text;state:State;description:Text;limit:Text;links?:readonly Link[];}
const owner=['Kayıt sahibi','Report owner'] as const;
const center=['Yetkili merkez görevlisi','Authorized center staff'] as const;
const representative=['Atanmış birimin temsilcisi','Assigned unit representative'] as const;
const track:Link={route:'/nextvoice',label:['Geri bildirimlerim','My feedback'],query:{view:'mine'}};
const send:Link={route:'/nextvoice',label:['Geri bildirim formunu aç','Open feedback form']};
const centerQueue:Link={route:'/nextvoicecenter',label:['Merkez kuyruğunu aç','Open center queue'],permissions:['nextvoice.center.view']};
const response:Link={route:'/nextvoiceresponse',label:['Birim yanıtlarını aç','Open unit responses']};

export const NEXTVOICE_FUNCTIONS: readonly {id:string;title:Text;role:Text;items:readonly FunctionInfo[]}[]=[
 {id:'kullanici',title:['Bildirim ve takip','Submit and track'],role:owner,items:[
  {id:'ozgun-soz',title:['Bildirim gönder','Send feedback'],state:'active',description:['Türü ve konuyu seçin, yaşadığınız durumu kendi sözlerinizle yazın. Gönderince takip numarası oluşur.','Choose a type and subject, describe what happened in your own words, and receive a tracking number when you submit.'],limit:['Kayıt hesabınıza bağlanır. Karekod kullanıldığında hazır alanlar görünür; gönderim kendiliğinden yapılmaz.','The report is linked to your account. QR presets are shown but never submitted automatically.'],links:[send]},
  {id:'siniflandirma',title:['Tür ve hedef seç','Choose type and destination'],state:'active',description:['Sorun, öneri veya talep gibi bir tür seçin. Doğru birimi biliyorsanız ilk hedef olarak belirleyin.','Choose a type, such as problem, suggestion or request. If you know the relevant unit, set it as the initial destination.'],limit:['Birim seçmek zorunlu değil; boş kalırsa kayıt merkez havuzuna gider. Birimler için NextOrg bağlantısı gerekir.','A unit is optional. If blank, the report goes to the central pool. Unit selection requires a working NextOrg connection.'],links:[send]},
  {id:'yanit-ve-yeniden-acma',title:['Yanıtı gör ve yeniden aç','View a response and reopen'],state:'active',description:['Kendi kaydınızda yanıtı ve geçmişi okuyun. Uygun kapanmış kaydı gerekçe yazarak yeniden açabilirsiniz.','Read the response and history in your report. Reopen an eligible closed report with a reason.'],limit:['Yeniden açma, bağımsız inceleme değildir. Kapanış değerlendirmesi açıksa ilgili yanıt düğmelerini kullanın.','Reopening is not independent review. If a closure assessment is pending, use its response actions.'],links:[track]},
  {id:'duzeltme-ve-geri-cekme',title:['Düzeltme ve geri çekme','Correct or withdraw'],state:'partial',description:['Mevcut kayda ek bilgi yazabilirsiniz; ilk gönderdiğiniz metin değişmez. Başvurunun tamamını geri çekme henüz yok.','You can add information to a report without changing the original statement. Withdrawal of the entire report is not yet available.'],limit:['Bir fayda değerlendirmesini geri çekmek, geri bildirimi geri çekmek değildir. Temsilci kişi adına bu işlemleri yapamaz.','Withdrawing an assessment does not withdraw the report. Representatives cannot do this on the owner’s behalf.'],links:[track]},
 ]},
 {id:'merkez',title:['Merkez işlemleri','Center operations'],role:center,items:[
  {id:'triyaj',title:['Kuyruğu incele ve yönlendir','Review and route the queue'],state:'active',description:['Gelen kaydı açın, sorumlu birimi seçin ve atama ya da devir gerekçesini kaydedin.','Open a report, choose the responsible unit, and record the reason for assignment or handoff.'],limit:['Birim seçimi ve atama, kurum kapsamı ve ilgili yetkiyle sınırlıdır.','Unit selection and assignment require the applicable institution scope and permission.'],links:[centerQueue]},
  {id:'resmi-yanit',title:['Resmî yanıt ve çözüm','Official response and resolution'],state:'active',description:['Başvuru sahibine gidecek yanıtı burada yazın. Çözüm bildirildiğinde kişinin geri bildirim ve değerlendirme hakkı korunur.','Write the response the report owner will see. Reporting a resolution does not remove their right to respond and assess.'],limit:['Birim temsilcisinin merkeze gönderdiği dahili not resmî yanıt değildir.','An internal note from the unit representative is not an official response.'],links:[centerQueue]},
  {id:'temsilci-atama',title:['Temsilci ata','Assign representatives'],state:'active',description:['Birimin bildirimlerine destek verecek aktif NextID kullanıcısını temsilci olarak atayın.','Assign an active NextID user to support reports for a unit.'],limit:['Temsilci yalnız atandığı birimin kayıtlarıyla çalışır. Kişi araması, NextID dizin bağlantısı gerektirir.','Representatives can work only on cases for their assigned unit. People search requires the NextID directory connection.'],links:[{route:'/nextvoicecenter/temsilci-atama',label:['Temsilci Atama’yı aç','Open Representative Assignment'],permissions:['nextvoice.center.view','nextvoice.center.representatives']}]},
  {id:'karekod',title:['Karekod hazırla ve PDF’yi indir','Design a QR code and download the PDF'],state:'active',description:['Hazır form alanlarını seçip karekod afişini kaydedin. Hazır Karekodlar listesinden PDF’yi önizleyin veya indirin.','Set the preset fields and save the QR poster. Preview or download the PDF from Ready QR Codes.'],limit:['Form bilgileri NextVoice’ta, PDF NextStorage’da saklanır; kayıt dosya yetkisi gerektirir.','Form settings are stored in NextVoice and the PDF in NextStorage; saving requires storage permissions.'],links:[{route:'/nextvoicecenter/otomatik-geri-bildirim',label:['Karekod Tasarımı’nı aç','Open QR Code Design'],permissions:['nextvoice.center.view']},{route:'/nextvoicecenter/hazir-karekodlar',label:['Hazır Karekodları aç','Open Ready QR Codes'],permissions:['nextvoice.center.view']}]},
  {id:'birim-ayarlari',title:['Birim yönlendirme ayarlarını incele','Inspect unit routing settings'],state:'active',description:['NextOrg’dan gelen seçilebilir birimleri ve programları kontrol edin.','Inspect selectable units and programmes from NextOrg.'],limit:['Bu ekran listeyi gösterir; birim düzenlemesi yetki varsa NextOrg’da yapılır.','This page displays the directory; authorized changes are made in NextOrg.'],links:[{route:'/nextvoicecenter/ayarlar',label:['Ayarlar’ı aç','Open Settings'],permissions:['nextvoice.center.view']}]},
  {id:'bagimsiz-inceleme',title:['Bağımsız inceleme','Independent review'],state:'planned',description:['Talep, NextVoiceCenter’da normal kuyruktan ayrı olarak incelenecek. İlk kararı veren kişi incelemeyi sonuçlandıramayacak.','Requests will go to a separate NextVoiceCenter queue. The initial decision-maker cannot conclude the independent review.'],limit:['Ayrı kuyruk ve atama henüz devrede değil. Eski birime otomatik dönüş olmayacak.','The separate queue and assignment are not active yet. Requests will not automatically return to the original unit.']},
 ]},
 {id:'temsilci',title:['Temsilci işlemleri','Representative operations'],role:representative,items:[
  {id:'temsilci-notu',title:['Merkeze temsilci notu gönder','Send a representative note to the center'],state:'active',description:['Birim yanıtlarında atanmış kayıt için merkeze çözüm önerisi veya açıklama gönderin.','Send a proposed resolution or clarification to the center for an assigned report.'],limit:['Not başvuru sahibine gönderilmez. Temsilci, kişi adına sonucu teyit etmez.','The note is not sent to the report owner. The representative cannot confirm the outcome on their behalf.'],links:[response]},
  {id:'proje-kaniti',title:['Projeye kanıt referansı bağla','Link an evidence reference to a project'],state:'active',description:['Açık kayda zaten bağlı olan yetkili projeyi seçin. NextProject, doğrulanan NextVoice kaynak sürümünü saklar.','Select an authorized project already linked to the open report. NextProject records the verified NextVoice source revision.'],limit:['Başvuru metni, ekler ve kişi bilgileri projeye kopyalanmaz. Referans tek başına projenin başarısını kanıtlamaz.','Report text, attachments and identity data are not copied. The reference is not proof that the project succeeded.'],links:[{...response,permissions:['nextvoice.center.view','nextvoice.center.projects','nextproject.view','nextproject.update']}]},
 ]},
];

@Component({
 standalone:true,imports:[RouterLink,InfoNoteLabelComponent],changeDetection:ChangeDetectionStrategy.OnPush,
 template:`
 <section class="function-page" id="nextvoice-function-surface">
  <header class="nd-card function-intro"><p class="eyebrow">NEXTVOICE</p><h1>{{tr()?'İşlevler':'Functions'}}</h1>
   <p>{{tr()?'Her menünün ne işe yaradığını ve işlemi nereden yapacağınızı görün.':'See what each menu does and where to take action.'}}</p>
   <nav [attr.aria-label]="tr()?'İşlev grupları':'Function groups'">
    @for(group of groups;track group.id){<a class="nd-btn nd-btn--soft" routerLink="/nextvoice/islevler" [queryParams]="{grup:group.id}" [attr.aria-current]="selected().id===group.id?'location':null">{{value(group.title)}}</a>}
   </nav>
  </header>
  <section class="function-group" aria-labelledby="function-group-title">
   <h2 id="function-group-title">{{value(selected().title)}}</h2>
   <div class="function-grid">@for(item of selected().items;track item.id){
    <article [id]="item.id" class="nd-card function-card" [class.is-target]="fragment()===item.id">
     <span class="state" [attr.data-state]="item.state">{{status(item.state)}}</span>
     <h3>{{value(item.title)}}</h3><p>{{value(item.description)}}</p>
     @if(detail.detailed()){<nd-info-note-label [label]="tr()?'Bilgilendirme':'Information'" /><p class="bounds"><strong>{{tr()?'Kim kullanır?':'Who uses it?'}} </strong>{{value(selected().role)}}</p><p class="bounds">{{value(item.limit)}}</p>}
     @for(link of item.links??[];track link.route){
      @if(canOpen(link)){<a class="nd-btn nd-btn--soft" [routerLink]="link.route" [queryParams]="link.query">{{value(link.label)}}</a>}
      @else{<p class="bounds">{{tr()?'Bu işlem için ilgili yetki gerekir.':'This action requires the applicable permission.'}}</p>}
     }
    </article>
   }</div>
  </section>
 </section>`,
 styles:[`
  .function-page{display:grid;gap:1rem}.function-page .nd-card{padding:clamp(1rem,3vw,1.65rem);min-width:0}
  .function-intro h1,.function-group h2,.function-card h3{margin:.4rem 0}.function-intro nav{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.75rem}
  .eyebrow{font-size:.75rem;font-weight:750;letter-spacing:.1em;color:var(--nd-accent,#176a67)}
  .function-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));gap:.75rem}
  .function-card{scroll-margin-top:var(--nd-workspace-sticky-top,10rem)}.function-card p{line-height:1.6;margin:.45rem 0}
  .function-card a{margin-top:.65rem}.bounds{font-size:.9rem;color:var(--nd-text-secondary,inherit)}
  .state{display:inline-block;border-radius:1rem;padding:.25rem .6rem;font-size:.75rem;font-weight:750;background:#e2eee6;color:#24523c}
  .state[data-state=partial]{background:#f7edcb;color:#684c19}.state[data-state=planned]{background:#edecef;color:#4c425d}
  [aria-current=location],.is-target{outline:2px solid var(--nd-accent,#176a67);outline-offset:2px}
 `],
})
export class NextVoiceFunctionsPage {
 private readonly auth=inject(AuthService);
 private readonly i18n=inject(I18nService);
 private readonly route=inject(ActivatedRoute);
 readonly detail=inject(WorkspaceDetailService);
 readonly tr=computed(()=>this.i18n.lang()==='tr');
 readonly groups=NEXTVOICE_FUNCTIONS;
 readonly fragment=toSignal(this.route.fragment,{initialValue:null});
 private readonly params=toSignal(this.route.queryParamMap);
 readonly selected=computed(()=>this.groups.find(group=>group.id===this.params()?.get('grup'))??this.groups[0]);
 value(value:Text){return this.tr()?value[0]:value[1];}
 status(state:State){return this.value(state==='active'?['Kullanılabilir','Available']:state==='partial'?['Kısmen hazır','Partly available']:['Tasarım aşamasında','Planned']);}
 canOpen(link:Link){return !link.permissions||link.permissions.every(permission=>this.auth.hasPermission(permission));}
}
