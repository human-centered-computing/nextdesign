import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgTemplateOutlet } from '@angular/common';
import { NextGithubHealthService } from './nextgithub-health.service';
import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { NextLifePortalApiService } from '../../nextdesign/services/nextlife-portal-api.service';

const COPY = {
  en: {
    summary: 'Start with Docker, find a module, review its plan and verify the result.',
    steps: ['Prepare Docker', 'Choose a module', 'Review and run in the authorized installer', 'Verify service status'],
    dockerHelp: 'Docker is not installed or running?',
    dockerCheck: 'After installation, start Docker and check the engine and Compose. Run these commands on the target computer:',
    dockerTrust: 'This page cannot inspect Docker without the installer. A successful command is not a NextLife installation.',
    assistantTitle: 'Use your own AI assistant', assistantCopy: 'Copy setup instructions', copied: 'Copied', copyManual: 'Text selected. Use your copy shortcut.',
    active: 'Service Status', stopped: 'Stopped Docker services', startService: 'Start', stopService: 'Stop',
    controlHint: 'Confirm the operation in the authorized local installer. Nothing starts or stops by opening the installer.',
    serviceSignal: 'Only services confirmed to be running are listed. A missing service may still be installed.',
    healthy: 'Healthy', installedVersion:'Installed version', publishedVersion:'Latest published release', noVersion:'Not verified', otherCategory:'Other',
    repositories: 'Module Directory',
    inventoryTitle: 'Installation inventory', planTitle: 'Installation plan', rollbackTitle: 'Rollbacks',
    pickPlan: 'Select a module and review its operation from Overview.',
    rollbackIntro: 'Before an update, record the installed image, the last known healthy image, and the data backup location.',
    rollbackBoundary: 'No rollback is available from this screen. Use the authorized installer; do not delete the data volume.',
    overview: 'Back to Overview',
    loadRepositories: 'Load repository list',
    repositoryHint: 'This directory is maintained in NextCatalog. A repository is not an installable package; install, update and remove require a verified release and the authorized installer.',
    repositoryError: 'The NextCatalog module directory could not be loaded.',
    designOnly: 'Catalog entry without a verified public repository link.',
    repositoryEmpty: 'No matching public repositories were returned.',
    coreTitle: 'Core components', coreHint: 'Required for this installation. These components are not removable independently.',
    corePortal: 'Portal and application services', coreDesign: 'Web interface', coreIdentity: 'Sign-in and identity',
    coreDatabase: 'Required identity database',
    coreLabel: 'Core', recommendedLabel: 'Recommended', shellLabel: 'Shell', shellHint: 'Required for NextLife to provide its full functionality.',
    find: 'Find module', state: 'Package status', repo: 'Repository', actions: 'Review plan',
    install: 'Install', update: 'Update', remove: 'Remove', core: 'Core bundle',
    noImage: 'This profile has no verified image for the module.',
    runner: 'No authorized installer is connected for this operation.',
    coreProtected: 'Core services cannot be removed independently.',
    preserve: 'The plan does not delete persisted data.',
    planError: 'The Java setup plan could not be verified.',
    readOnly: 'Preview only. No services or data have changed.',
    developing: 'In development',
    pilotImage: 'Personal pilot image verified',
    empty: 'No running services were reported.',
    unknown: 'Service status could not be verified. This does not mean the services are stopped.',
    refresh: 'Refresh status',
    refreshing: 'Checking status…',
    checked: 'Registry check (UTC):',
    guide: 'Open the institutional installation guide',
    shield: 'NextShield management',
    operations: 'Manage the local preview',
    prepare: 'Open NextSetup-GitHub.command in your development folder. Use the private URL shown in Terminal.',
    privateUrl: 'Private NextSetup URL',
    open: 'Open local installer',
    invalid: 'Use the complete local address from Terminal. Do not use a website link.',
    unavailable: 'This page cannot install or update Docker services. Use the authorized installer on the Docker host.'
  },
  tr: {
    summary: 'Docker’ı hazırlayın, modülü bulun, planı inceleyin ve sonucu doğrulayın.',
    steps: ['Docker’ı hazırla', 'Modülü seç', 'Planı incele ve yetkili kurucuda uygula', 'Servis durumunu doğrula'],
    dockerHelp: 'Docker kurulu değil veya çalışmıyor mu?',
    dockerCheck: 'Kurulumdan sonra Docker’ı açın. Hedef bilgisayarda motoru ve Compose’u şu komutlarla kontrol edin:',
    dockerTrust: 'Bu sayfa yetkili kurucu olmadan Docker’ı göremez. Komutların başarılı olması NextLife’ın kurulduğu anlamına gelmez.',
    assistantTitle: 'Kendi yapay zekânla devam et', assistantCopy: 'Kurulum metnini kopyala', copied: 'Kopyalandı', copyManual: 'Metin seçildi. Kopyalama kısayolunu kullanın.',
    active: 'Servislerin Durumu', stopped: 'Duran Docker Servisleri', startService: 'Çalıştır', stopService: 'Durdur',
    controlHint: 'İşlemi yetkili yerel kurucuda onaylayın. Kurucuyu açmak tek başına servis çalıştırmaz veya durdurmaz.',
    serviceSignal: 'Yalnız çalıştığı doğrulanan servisler listelenir. Listede görünmeyen bir servis kurulu olabilir.',
    healthy: 'Sağlıklı', installedVersion:'Kurulu sürüm', publishedVersion:'Son yayımlanan sürüm', noVersion:'Doğrulanmadı', otherCategory:'Diğer',
    repositories: 'Modül Dizini',
    inventoryTitle: 'Kurulum envanteri', planTitle: 'Kurulum planı', rollbackTitle: 'Geri alma',
    pickPlan: 'Genel Bakış’ta bir modül seçip işlem planını inceleyin.',
    rollbackIntro: 'Güncellemeden önce kurulu imajı, çalıştığı son doğrulanan imajı ve veri yedeğinin yerini kaydedin.',
    rollbackBoundary: 'Bu ekran geri alma işlemi çalıştırmaz. Yetkili kurucuyu kullanın; veri birimini silmeyin.',
    overview: 'Genel Bakış’a dön',
    loadRepositories: 'Depo listesini getir',
    repositoryHint: 'Bu dizinin kaynağı NextCatalog modül kataloğudur. Depo bulunması kurulabilir paket anlamına gelmez; kurma, güncelleme ve kaldırma için doğrulanmış sürüm ve yetkili kurucu gerekir.',
    repositoryError: 'NextCatalog modül dizini alınamadı.',
    designOnly: 'Katalog kaydı; açık depo bağlantısı doğrulanmadı.',
    repositoryEmpty: 'Eşleşen herkese açık depo dönmedi.',
    coreTitle: 'Çekirdek bileşenler', coreHint: 'Bu kurulumun zorunlu bileşenleri. Tek başlarına kaldırılamazlar.',
    corePortal: 'Portal ve uygulama servisleri', coreDesign: 'Web arayüzü', coreIdentity: 'Kimlik ve oturum',
    coreDatabase: 'Zorunlu kimlik veritabanı',
    coreLabel: 'Çekirdek', recommendedLabel: 'Tavsiye Edilen', shellLabel: 'Kabuk', shellHint: 'NextLife’ın tam işlevi için gerekli servis.',
    find: 'Modül ara', state: 'Paket durumu', repo: 'Depo', actions: 'Planı incele',
    install: 'Kur', update: 'Güncelle', remove: 'Kaldır', core: 'Çekirdek paket',
    noImage: 'Bu profil için modülün doğrulanmış imajı yok.',
    runner: 'Bu işlem için bağlı yetkili kurucu yok.',
    coreProtected: 'Çekirdek servisler tek başına kaldırılamaz.',
    preserve: 'Bu plan kalıcı veriyi silmez.',
    planError: 'Java kurulum planı doğrulanamadı.',
    readOnly: 'Yalnız önizleme. Hiçbir servis veya veri değiştirilmedi.',
    developing: 'Geliştiriliyor',
    pilotImage: 'Kişisel pilot imajı doğrulandı',
    empty: 'Çalışan servis bildirilmedi.',
    unknown: 'Servis durumu doğrulanamadı. Bu, servislerin durduğu anlamına gelmez.',
    refresh: 'Durumu yenile',
    refreshing: 'Durum kontrol ediliyor…',
    checked: 'Son servis kontrolü (UTC):',
    guide: 'Kurum kurulum kılavuzunu aç',
    shield: 'NextShield yönetimi',
    operations: 'Yerel kurulumu yönet',
    prepare: 'Geliştirme klasöründeki NextSetup-GitHub.command dosyasını açın ve Terminal’in gösterdiği özel adresi kullanın.',
    privateUrl: 'Özel NextSetup adresi',
    open: 'Yerel kurucuyu aç',
    invalid: 'Terminal’deki yerel adresin tamamını kullanın. Bir internet sitesi adresi girmeyin.',
    unavailable: 'Bu ekran Docker servisi kurmaz veya güncellemez. Docker’ın çalıştığı bilgisayarda yetkili kurucuyu kullanın.'
  }
} as const;

type DockerServiceAction = 'start' | 'stop';
const DOCKER_STOP_UI = new Set(['nextsupport', 'nextdeveloper', 'nextcontribution']);
const DOCKER_START_UI = new Set([
  'nextai', 'nextcontribution', 'nextdeveloper', 'nextlog', 'nextnotify', 'nextorg',
  'nextproject', 'nextresult', 'nextrole', 'nextsupport', 'nextvoice',
]);
export function localSetupHandoff(value: string, target?: {id:string; action:DockerServiceAction}): URL | null {
  // Exact loopback origin and pairing fragment only. Never navigate to a
  // caller-supplied website, path, query, credentials, or arbitrary scheme.
  if (!/^http:\/\/127\.0\.0\.1:[1-9][0-9]{3,4}\/#[-_A-Za-z0-9]{43}$/.test(value)) return null;
  try {
    const url = new URL(value);
    if (target) {
      if (!/^next[a-z0-9-]{1,40}$/.test(target.id) || !['start','stop'].includes(target.action)) return null;
      url.hash += '&service=' + target.id + '&action=' + target.action;
    }
    return url;
  } catch { return null; }
}

const ASSISTANT_GUIDE = {
  tr: `NextSetup ile NextLife kurulumunu benim adıma baştan sona yürüt.
1. Hedefi (kendi bilgisayarım veya uzak sunucu), işletim sistemini ve işlemci mimarisini belirle. Docker motoru ve Docker Compose’u doğrula. Eksikse işletim sistemime uygun resmî Docker kılavuzunu göster; iznim olmadan sistem ayarlarını değiştirme.
2. Modül adaylarını https://github.com/orgs/human-centered-computing/repositories adresinden, adı next ile başlayan depolardan belirle. NextSetup yalnız doğrulanmış, sürümü sabitlenmiş GHCR imajlarını kullansın. İmajı doğrulanmamışsa “Geliştiriliyor” de; kaynak kod derlemeye geçme.
3. İlk kurulum, ekleme, güncelleme veya kaldırma için hedefi, sürümleri, bağımlılıkları, veri etkisini ve geri dönüşü tek planda göster. Bir toplu onay al, sonra yalnız yetkili NextSetup kurucusuyla bu planı benim adıma uygula. Onaylanan kapsam değişmedikçe her komut veya geri alınabilir adım için tekrar sorma. Yeni yetki, başka hedef, veri silme ya da kapsam dışı işlem gerekirse dur ve yalnız o değişikliği sor. Kaldırmada verileri varsayılan olarak koru.
4. Kurulumun tamamlandığını söylemeden önce servis sağlığını, NextID girişini ve istenen modüldeki gerçek işlemi doğrula. Takıldığımız adımı ve sıradaki eylemi açık yaz. Parola, token veya özel eşleme adresi isteme ve paylaşma.`,
  en: `Carry out my NextLife installation with NextSetup from start to finish.
1. Identify the target (my computer or a remote server), operating system and CPU architecture. Verify the Docker engine and Compose. If missing, show official Docker instructions for my OS; do not change system settings without permission.
2. Discover repositories starting with next at https://github.com/orgs/human-centered-computing/repositories. Use only verified, pinned GHCR images in NextSetup. Mark unverified images “In development”; do not fall back to source builds.
3. Show the target, versions, dependencies, data impact and rollback in one plan for installation, addition, update or removal. Get one approval for that plan, then carry it out on my behalf using the authorized NextSetup installer. Do not ask again for each command or reversible step within scope. Stop and ask only about new privileges, a changed target, data deletion or another material change to scope. Preserve data by default.
4. Verify service health, NextID sign-in and a real operation in the requested module before declaring success. State the current blocker and next action. Do not request or share passwords, tokens or private pairing URLs.`
} as const;
type SetupAction = 'install' | 'update' | 'remove';
type SetupStatus = {module:string; presence:'INSTALLED'|'ABSENT'|'UNKNOWN'; imageVerified:boolean; updateAvailable:boolean; protectedCore:boolean; installedVersion?:string|null};
export function visibleSetupActions(status?: SetupStatus): SetupAction[] {
  if (!status) return [];
  if (status.presence === 'ABSENT') return status.imageVerified ? ['install'] : [];
  if (status.presence !== 'INSTALLED') return [];
  const operations: SetupAction[] = [];
  if (status.imageVerified && status.updateAvailable) operations.push('update');
  if (!status.protectedCore) operations.push('remove');
  return operations;
}
type SetupPlan = {module:string; action:SetupAction; mode:'PREVIEW'; reason:'IMAGE_UNVERIFIED'|'RUNNER_NOT_CONNECTED'|'CORE_PROTECTED'; preserveData:true};
const ORG = 'human-centered-computing';
// Match only the three product images actually pulled in the current
// NextSetup Personal core pilot. Repository discovery is not package discovery.
const PERSONAL_PILOT_IMAGES = new Set(['nextlife', 'nextdesign', 'nextid']);
export const hasPersonalPilotImage = (name: string) => PERSONAL_PILOT_IMAGES.has(name.toLowerCase());
const GITHUB_CATALOG = 'https://raw.githubusercontent.com/human-centered-computing/NextCatalog/main/module-catalog.json?schema=menu-role-snapshot-2';
// GitHub CDN nodes can briefly return an older directory after publication.
// Use the verified NextCatalog revision when the role metadata is missing.
const GITHUB_CATALOG_FALLBACK =
  'https://raw.githubusercontent.com/human-centered-computing/NextCatalog/8fd040083a17bc373dd6404ae3a56c3e143a83da/module-catalog.json';

type CatalogCategory = {id:string;tr:string;en:string};
type CatalogRow = {id:string; name:string; repository?:string; category?:string; latestRelease?:string; installationRole?:'core'|'recommended'|'shell'};
export async function nextCatalog(request: typeof fetch = fetch): Promise<{modules:CatalogRow[];categories:CatalogCategory[]}> {
  async function read(url: string) {
    const reply = await request(url,{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(6500)});
    if (!reply.ok) throw new Error('NextCatalog unavailable');
    return reply.json();
  }
  // Continue using NextCatalog as the only directory origin, including during
  // a transient main-branch fetch failure. Never fall back to runtime menus.
  let catalog;
  try {
    catalog = await read(GITHUB_CATALOG);
  } catch {
    catalog = null;
  }
  if (!Array.isArray(catalog?.categories) || !catalog.categories.length ||
      catalog.installationRolesVersion !== 2) {
    catalog = await read(GITHUB_CATALOG_FALLBACK);
  }
  if (catalog?.schemaVersion !== 1 || catalog.scope !== 'module-directory' || catalog.installationRolesVersion !== 2 ||
      !Array.isArray(catalog.modules) || !catalog.modules.length || catalog.modules.length > 500) throw new Error('Invalid catalog');
  const categories: CatalogCategory[] = [];
  if (Array.isArray(catalog.categories) && catalog.categories.length <= 24) {
    for (const item of catalog.categories) {
      if (typeof item?.id === 'string' && /^[a-z][a-z0-9-]{0,63}$/.test(item.id)
          && typeof item.tr === 'string' && item.tr.trim().length > 0 && item.tr.length <= 80
          && typeof item.en === 'string' && item.en.trim().length > 0 && item.en.length <= 80
          && !categories.some(entry=>entry.id===item.id)) categories.push({id:item.id,tr:item.tr,en:item.en});
    }
  }
  if (!categories.length) throw new Error('No module categories');
  const names = new Map<string,CatalogRow>();
  for (const row of catalog.modules) {
    if (typeof row?.name !== 'string' || !/^next[a-z0-9._-]{0,95}$/i.test(row.name) ||
        row.id !== row.name.toLowerCase() || names.has(row.id)) throw new Error('Invalid catalog entry');
    const repository = typeof row.repository === 'string' && row.repository.toLowerCase() === row.id
      && /^next[a-z0-9._-]{0,95}$/i.test(row.repository) ? row.repository : undefined;
    const category = categories.some(group=>group.id===row.category) ? row.category as string : undefined;
    const latestRelease = typeof row.latestRelease === 'string' && /^[a-z0-9][a-z0-9._+~-]{0,63}$/i.test(row.latestRelease)
      ? row.latestRelease : undefined;
    names.set(row.id,{id:row.id,name:row.name,...(repository ? {repository} : {}),...(category ? {category} : {}),
      ...(latestRelease ? {latestRelease} : {}),
      ...(row.installationRole === 'core' || row.installationRole === 'recommended' || row.installationRole === 'shell'
        ? {installationRole:row.installationRole} : {})});
  }
  return {modules:[...names.values()],categories};
}

@Component({
  standalone: true,
  imports: [RouterLink, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    .setup-screen-reader-only{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    .setup-health-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(11rem,1fr));gap:.45rem;padding:0;list-style:none}.setup-health-list li{display:flex;min-inline-size:0;align-items:center;gap:.5rem;padding:.35rem .5rem;border:1px solid var(--nd-border,#ccd);border-radius:.45rem}.setup-health-list strong{overflow-wrap:anywhere}.setup-health-dot{flex:none;inline-size:.6rem;block-size:.6rem;border-radius:50%;background:var(--nd-success,#14804b)}.setup-core-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:.35rem 1rem;padding-inline-start:1.4rem}.setup-guide{display:block;width:100%;box-sizing:border-box;margin-bottom:.5rem;resize:vertical;font:inherit;color:inherit;background:transparent;border:1px solid var(--nd-border,#aab);border-radius:.45rem;padding:.55rem}.setup-steps{display:flex;flex-wrap:wrap;column-gap:2rem;row-gap:.5rem;padding-inline-start:1.4rem}.setup-search{display:grid;gap:.35rem;margin:1rem 0;max-width:24rem}
    .setup-search input{font:inherit;padding:.55rem;border:1px solid var(--nd-border,#aab);border-radius:.45rem;color:inherit;background:transparent}
    .setup-table{overflow-x:auto}table{width:100%;border-collapse:collapse;text-align:start}th,td{padding:.55rem .6rem;border-bottom:1px solid var(--nd-border,#ccd);text-align:start}
    .setup-category th{background:var(--nd-surface-hover,#eee6d4);font-size:.88rem;letter-spacing:.025em}.setup-category-count{margin-inline-start:.45rem;font-weight:400}.setup-actions{display:flex;gap:.35rem;flex-wrap:wrap}.setup-tag{display:inline-block;padding:.15rem .5rem;border:1px solid var(--nd-border,#aab);border-radius:1rem;font-size:.85rem}.setup-repo{display:flex;align-items:center;flex-wrap:wrap;gap:.3rem .5rem}.setup-tag.role{font-size:.75rem;font-weight:650}.setup-tag.role-core{background:#e8eefc;color:#233e77;border-color:#7289bd}.setup-tag.role-shell{background:#f1e8fb;color:#532871;border-color:#9b74b9}.setup-tag.role-recommended{background:#e6f3f2;color:#145451;border-color:#58918c}.setup-tag.core{background:#e2f6e8;color:#124a2a;border-color:#45955d;font-weight:650}.setup-tag.developing{background:#fff2b8;color:#593600;border-color:#c09100;font-weight:650}
    .setup-plan{margin-top:1rem;padding:.8rem 1rem;border:1px solid var(--nd-border,#aab);border-radius:.6rem}.setup-plan p{margin:.35rem 0}
  `],
  template: `
    <section id="nextsetup-surface" class="nd-application">
      <ng-template #serviceHealth>
      <section class="nd-card" aria-labelledby="nextsetup-health-title">
        <h2 id="nextsetup-health-title">{{ copy().active }}</h2>
        <p>{{ copy().serviceSignal }}</p>
        <button type="button" (click)="refresh()" [disabled]="refreshing()">
          {{ refreshing() ? copy().refreshing : copy().refresh }}
        </button>
        <div role="status" [attr.aria-busy]="refreshing()">
          @if (portal.healthSnapshot(); as snapshot) {
            <p [hidden]="!detail.detailed()">{{ copy().checked }} <time [attr.datetime]="snapshot.checkedAt">{{ snapshot.checkedAt }}</time></p>
            @if (activeIds().length) {
              <ul class="setup-health-list">@for (id of activeIds(); track id) { <li><span class="setup-health-dot" role="img" [attr.aria-label]="copy().healthy" [attr.title]="copy().healthy"></span><strong>{{ id === 'nextgithub' ? 'NextGithub' : id }}</strong>
                @if (canOfferStop(id)) {
                  <button type="button" [attr.aria-label]="id + ' · ' + copy().stopService" (click)="chooseDockerAction(id, 'stop')">{{ copy().stopService }}</button>
                }
              </li> }</ul>
            } @else {
              <p>{{ copy().empty }}</p>
            }
          } @else {
            <p>{{ copy().unknown }}</p>
          }
        </div>
        @if (allowLocalControls && stoppedDockerIds().length) {
          <h3>{{ copy().stopped }}</h3>
          <ul class="setup-health-list">
            @for (id of stoppedDockerIds(); track id) {
              <li><strong>{{ id }}</strong>
                <button type="button" [attr.aria-label]="id + ' · ' + copy().startService" (click)="chooseDockerAction(id, 'start')">{{ copy().startService }}</button>
              </li>
            }
          </ul>
        }
        @if (dockerChoice(); as choice) {
          <div class="setup-plan">
            <h3>{{ choice.id }} · {{ choice.action === 'start' ? copy().startService : copy().stopService }}</h3>
            <p>{{ copy().controlHint }}</p>
            <form (submit)="openPreview($event, localRunner, choice)">
              <label for="setup-docker-runner">{{ copy().privateUrl }}</label>
              <input #localRunner id="setup-docker-runner" type="password" autocomplete="off" spellcheck="false" required>
              <button type="submit">{{ copy().open }}</button>
              @if (invalidPreview()) { <p role="alert">{{ copy().invalid }}</p> }
            </form>
          </div>
        }
      </section>
      </ng-template>
      @switch (section) {
        @case ('inventory') {
          <h1>{{ copy().inventoryTitle }}</h1>
      <section class="nd-card" aria-labelledby="nextsetup-core-title">
        <h2 id="nextsetup-core-title">{{ copy().coreTitle }}</h2>
        <p>{{ copy().coreHint }}</p>
        <ul class="setup-core-list">
          <li><strong>NextLife</strong> · {{ copy().corePortal }}</li>
          <li><strong>NextDesign</strong> · {{ copy().coreDesign }}</li>
          <li><strong>NextID</strong> · {{ copy().coreIdentity }}</li>
          <li><strong>PostgreSQL</strong> · {{ copy().coreDatabase }}</li>
        </ul>
      </section>
      <ng-container *ngTemplateOutlet="serviceHealth"></ng-container>

        }
        @case ('plan') {
          <h1>{{ copy().planTitle }}</h1>
          <p><a routerLink="/nextsetup">{{ copy().overview }}</a></p>
          @if (!plan() && !planFailed() && !planning()) { <p>{{ copy().pickPlan }}</p> }
          @if (plan(); as record) {
            <aside class="setup-plan" role="status">
              <strong>{{ record.module }} · {{ copy()[record.action] }}</strong>
              <p>{{ reasonText(record.reason) }}</p><p>{{ copy().preserve }} {{ copy().readOnly }}</p>
            </aside>
          }
          @if (planFailed()) { <p role="alert">{{ copy().planError }}</p> }
      <p>{{ copy().summary }}</p>
      <nav class="nd-card" aria-label="NextSetup">
        <ol class="setup-steps">@for (step of copy().steps; track $index) { <li>{{ step }}</li> }</ol>
        <details>
          <summary>{{ copy().dockerHelp }}</summary>
          <p><a href="https://docs.docker.com/desktop/setup/install/mac-install/" target="_blank" rel="noopener noreferrer">macOS</a>
            · <a href="https://docs.docker.com/desktop/setup/install/windows-install/" target="_blank" rel="noopener noreferrer">Windows</a>
            · <a href="https://docs.docker.com/engine/install/" target="_blank" rel="noopener noreferrer">Linux</a></p>
          <p>{{ copy().dockerCheck }}</p>
          <pre>docker info
docker compose version</pre>
          <p>{{ copy().dockerTrust }}</p>
        </details>
      </nav>
      <div class="nd-card">
        <h2>{{ copy().assistantTitle }}</h2>
        <textarea #guide readonly rows="5" class="setup-guide" [attr.aria-label]="copy().assistantTitle" [value]="assistantGuide()"></textarea>
        <button type="button" class="setup-copy-guide" (click)="copyGuide(guide)">{{ copy().assistantCopy }}</button>
        @if (guideNotice()) { <span role="status">{{ guideNotice() === 'copied' ? copy().copied : copy().copyManual }}</span> }
      </div>
      @if (isLocal) {
        <details class="nd-card">
          <summary>{{ copy().operations }}</summary>
          <p>{{ copy().prepare }}</p>
          <form (submit)="openPreview($event, pairing)">
            <label for="nextsetup-pairing">{{ copy().privateUrl }}</label>
            <input #pairing id="nextsetup-pairing" type="password" autocomplete="off" spellcheck="false" required>
            <button type="submit">{{ copy().open }}</button>
            @if (invalidPreview()) { <p role="alert">{{ copy().invalid }}</p> }
          </form>
        </details>
      }
      <div class="nd-card">
        @if (isLocal && auth.hasPermission('nextlife.admin')) { <p><a routerLink="/nextshield/manage">{{ copy().shield }}</a></p> }
        <p>{{ copy().unavailable }}</p>
        <a href="https://github.com/human-centered-computing/NextSetup/blob/main/docs/installer/institution-ghcr.tr.md"
          target="_blank" rel="noopener noreferrer">{{ copy().guide }}</a>
      </div>
        }
        @case ('rollback') {
          <h1>{{ copy().rollbackTitle }}</h1>
          <div class="nd-card"><p>{{ copy().rollbackIntro }}</p><p>{{ copy().rollbackBoundary }}</p></div>
          <p><a routerLink="/nextsetup/bilesen2">{{ copy().planTitle }}</a></p>
        }
        @default {
      <h1 class="setup-screen-reader-only">NextSetup</h1>
      <ng-container *ngTemplateOutlet="serviceHealth"></ng-container>
      <div class="nd-card" aria-labelledby="nextsetup-directory-title">
        <h2 id="nextsetup-directory-title">{{ copy().repositories }}</h2>
        <p [hidden]="!detail.detailed()">{{ copy().repositoryHint }}</p>
        <button type="button" (click)="loadRepositories()" [disabled]="repositoriesLoading()">
          {{ repositoriesLoading() ? copy().refreshing : copy().loadRepositories }}
        </button>
        @if (repositoriesError()) { <p role="alert">{{ copy().repositoryError }}</p> }
        @if (repositories(); as list) {
          @if (!list.length) { <p>{{ copy().repositoryEmpty }}</p> }
          <label class="setup-search">{{ copy().find }}
            <input type="search" [value]="query()" (input)="query.set($any($event.target).value)">
          </label>
          <div class="setup-table"><table>
            <thead><tr><th scope="col">{{ copy().repo }}</th><th scope="col">{{ copy().state }}</th><th scope="col" [hidden]="!detail.detailed()">{{ copy().installedVersion }}</th><th scope="col" [hidden]="!detail.detailed()">{{ copy().publishedVersion }}</th><th scope="col">{{ copy().actions }}</th></tr></thead>
            @for (group of directoryGroups(); track group.id) {
            <tbody><tr class="setup-category"><th scope="rowgroup" [attr.colspan]="detail.detailed() ? 5 : 3">{{ group.label }} <small class="setup-category-count">{{ group.rows.length }}</small></th></tr>
            @for (entry of group.rows; track entry.id) {
              @let repo = entry.name;
              <tr><td><div class="setup-repo">@if (repoLinks()[repo.toLowerCase()]; as publicRepo) {
                <a [href]="'https://github.com/human-centered-computing/' + publicRepo" target="_blank" rel="noopener noreferrer">{{ repo }}</a>
              } @else { <span [attr.title]="copy().designOnly">{{ repo }}</span> }
                @if (isProtected(repo)) {
                  <span class="setup-tag role role-core">{{ copy().coreLabel }}</span>
                } @else if (entry.installationRole === 'shell') {
                  <span class="setup-tag role role-shell" [attr.title]="copy().shellHint">{{ copy().shellLabel }}</span>
                } @else if (entry.installationRole === 'recommended') {
                  <span class="setup-tag role role-recommended">{{ copy().recommendedLabel }}</span>
                }
              </div></td>
              <td><span class="setup-tag" [class.core]="hasImage(repo)" [class.developing]="!hasImage(repo)">{{ hasImage(repo) ? copy().pilotImage : copy().developing }}</span></td>
              <td [hidden]="!detail.detailed()">{{ installedVersion(repo) ?? copy().noVersion }}</td>
              <td [hidden]="!detail.detailed()">{{ entry.latestRelease ?? copy().noVersion }}</td>
              <td><div class="setup-actions">
                @for (action of actionsFor(repo); track action) {
                  <button type="button" [disabled]="planning()" (click)="openPlan(repo, action)">{{ copy()[action] }}</button>
                }
                @if (isProtected(repo)) {
                  <small>{{ copy().coreProtected }}</small>
                } @else if (!actionsFor(repo).length) {
                  <button type="button" [disabled]="planning()" (click)="openPlan(repo, 'install')">{{ copy().actions }}</button>
                }
              </div></td></tr>
            }</tbody>
            }
          </table></div>

        }
      </div>

        }
      }
    </section>
  `
})
export class NextSetupPageComponent {
  private readonly i18n = inject(I18nService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly section = this.route.snapshot.data['setupSection'] ?? 'directory';

  ngOnInit(): void {
    void this.githubHealth.refresh();
    if (this.section === 'directory') void this.loadRepositories();
    if (this.section === 'plan') {
      const repo = this.route.snapshot.queryParamMap.get('module') ?? '';
      const action = this.route.snapshot.queryParamMap.get('action');
      if (action === 'install' || action === 'update' || action === 'remove') void this.review(repo, action);
    }
  }

  openPlan(repo: string, action: SetupAction): void {
    void this.router.navigate(['/nextsetup/bilesen2'], {queryParams: {module: repo.toLowerCase(), action}});
  }

  readonly portal = inject(NextLifePortalApiService);
  readonly detail = inject(WorkspaceDetailService);
  readonly auth = inject(AuthSessionService);
  readonly copy = computed(() => this.i18n.lang() === 'tr' ? COPY.tr : COPY.en);
  private readonly githubHealth = inject(NextGithubHealthService);
  readonly activeIds = computed(() => {
    const ids = new Set(this.portal.healthSnapshot()?.ids ?? []);
    ids.delete('nextgithub');
    if (this.githubHealth.active()) ids.add('nextgithub');
    return [...ids].sort();
  });
  readonly refreshing = signal(false);
  readonly invalidPreview = signal(false);
  readonly dockerChoice = signal<{id:string; action:DockerServiceAction} | null>(null);
  readonly stoppedDockerIds = computed(() => Object.entries(this.portal.healthSnapshot()?.verifiedDocker ?? {})
    .filter(([id, state]) => state === 'stopped' && DOCKER_START_UI.has(id))
    .map(([id]) => id).sort());
  get allowLocalControls(): boolean { return this.isLocal && this.auth.hasPermission('nextlife.admin'); }
  canOfferStop(id: string): boolean {
    return this.allowLocalControls && DOCKER_STOP_UI.has(id) && this.portal.healthSnapshot()?.verifiedDocker?.[id] === 'running';
  }
  chooseDockerAction(id: string, action: DockerServiceAction): void {
    if (!this.allowLocalControls || (action === 'stop' ? !this.canOfferStop(id) : !this.stoppedDockerIds().includes(id))) return;
    this.invalidPreview.set(false);
    this.dockerChoice.set({id, action});
  }
  readonly assistantGuide = computed(() => ASSISTANT_GUIDE[this.i18n.lang() === 'tr' ? 'tr' : 'en']);
  readonly guideNotice = signal<'copied'|'manual'|null>(null);

  async copyGuide(field: HTMLTextAreaElement): Promise<void> {
    this.guideNotice.set(null);
    try {
      await navigator.clipboard.writeText(this.assistantGuide());
      this.guideNotice.set('copied');
    } catch {
      field.focus();
      field.select();
      this.guideNotice.set('manual');
    }
  }

  readonly hasImage = hasPersonalPilotImage;
  readonly repositories = signal<string[] | null>(null);
  readonly repositoriesLoading = signal(false);
  readonly repositoriesError = signal(false);
  readonly repoLinks = signal<Record<string,string>>({});
  readonly query = signal('');
  readonly planning = signal(false);
  readonly planFailed = signal(false);
  readonly plan = signal<SetupPlan | null>(null);
  private readonly packageStatus = signal<Record<string, SetupStatus>>({});
  private readonly liveIds = computed(() => this.portal.healthSnapshot()?.ids ?? new Set<string>());
  actionsFor(repo: string): SetupAction[] {
    const id = repo.toLowerCase();
    const status = this.packageStatus()[id];
    if (this.liveIds().has(id) && (!status || status.presence !== 'INSTALLED')) {
      return visibleSetupActions({module:id, presence:'INSTALLED', imageVerified:this.hasImage(id), updateAvailable:false, protectedCore:this.hasImage(id)});
    }
    return visibleSetupActions(status);
  }
  isProtected(repo: string): boolean {
    return this.packageStatus()[repo.toLowerCase()]?.protectedCore ?? this.hasImage(repo);
  }
  private async refreshPackageStatus(): Promise<void> {
    const entries = await Promise.all([...PERSONAL_PILOT_IMAGES].map(async module => {
      try {
        const reply = await fetch(`/api/nextlife/setup/status/${module}`, {cache:'no-store', signal:AbortSignal.timeout(5000)});
        if (!reply.ok) return null;
        const s = await reply.json() as SetupStatus;
        if (s.module !== module || !['ABSENT','UNKNOWN','INSTALLED'].includes(s.presence) ||
            typeof s.imageVerified !== 'boolean' || typeof s.updateAvailable !== 'boolean' ||
            typeof s.protectedCore !== 'boolean') return null;
        if (module === 'nextdesign' && s.presence === 'INSTALLED' && !s.installedVersion) {
          // The browser bundle reports the actual served local build. This is
          // evidence of the installed build, not a comparable release version.
          try {
            const frontend = await fetch('/assets/frontend-version.json', {cache:'no-store', signal:AbortSignal.timeout(3000)});
            const build = frontend.ok ? await frontend.json() : null;
            if (build?.provider === 'nextdesign' && typeof build.revision === 'string' &&
                /^local-nextsetup-[a-f0-9]{14}$/.test(build.revision)) s.installedVersion = build.revision;
          } catch { /* leave unknown */ }
        }
        return [module,s] as const;
      } catch { return null; }
    }));
    this.packageStatus.set(Object.fromEntries(entries.filter(x => x !== null)));
  }
  private readonly catalogRows = signal<CatalogRow[]>([]);
  private readonly catalogCategories = signal<CatalogCategory[]>([]);
  readonly directoryGroups = computed(() => {
    const q = this.query().trim().toLocaleLowerCase();
    const lang = this.i18n.lang() === 'tr' ? 'tr' : 'en';
    const fallback = {id:'other',tr:this.copy().otherCategory,en:this.copy().otherCategory};
    return [...this.catalogCategories(),fallback].map(group => ({
      id:group.id, label:group[lang], rows:this.catalogRows()
        .filter(row => (row.category ?? 'other') === group.id &&
          (!q || row.name.toLocaleLowerCase().includes(q) || group[lang].toLocaleLowerCase().includes(q)))
        .sort((a,b)=>a.name.localeCompare(b.name,lang)),
    })).filter(group=>group.rows.length>0);
  });
  installedVersion(repo:string): string | null {
    const status = this.packageStatus()[repo.toLowerCase()];
    const version = status?.installedVersion;
    return status?.presence === 'INSTALLED' && typeof version === 'string' && /^[a-z0-9][a-z0-9._+~-]{0,63}$/i.test(version) ? version : null;
  }
  reasonText(reason: SetupPlan['reason']): string {
    return this.copy()[{IMAGE_UNVERIFIED:'noImage', RUNNER_NOT_CONNECTED:'runner', CORE_PROTECTED:'coreProtected'}[reason] as 'noImage'|'runner'|'coreProtected'];
  }
  async review(repo: string, action: SetupAction): Promise<void> {
    if (this.planning() || !/^next[a-z0-9._-]{0,95}$/i.test(repo)) return;
    this.plan.set(null);
    this.planFailed.set(false);
    this.planning.set(true);
    try {
      const module = repo.toLowerCase();
      const reply = await fetch(`/api/nextlife/setup/plan/${module}/${action}`, {cache:'no-store', signal:AbortSignal.timeout(5000)});
      if (!reply.ok) throw new Error('unavailable');
      const row = await reply.json() as SetupPlan;
      if (row.module !== module || row.action !== action || row.mode !== 'PREVIEW' || row.preserveData !== true ||
          !['IMAGE_UNVERIFIED','RUNNER_NOT_CONNECTED','CORE_PROTECTED'].includes(row.reason)) throw new Error('invalid plan');
      this.plan.set(row);
    } catch { this.planFailed.set(true); }
    finally { this.planning.set(false); }
  }


  async loadRepositories(): Promise<void> {
    if (this.repositoriesLoading()) return;
    this.repositoriesLoading.set(true);
    this.repositoriesError.set(false);
    try {
      const catalog = await nextCatalog();
      this.catalogRows.set(catalog.modules);
      this.catalogCategories.set(catalog.categories);
      this.repoLinks.set(Object.fromEntries(catalog.modules.flatMap(row => row.repository ? [[row.id,row.repository]] : [])));
      this.repositories.set(catalog.modules.map(row=>row.name));
      await this.refreshPackageStatus();
    } catch { this.repositoriesError.set(true); }
    finally { this.repositoriesLoading.set(false); }
  }

  readonly isLocal = ['nextlife.localhost', 'localhost', '127.0.0.1'].includes(window.location.hostname);

  openPreview(event: Event, input: HTMLInputElement, target?: {id:string; action:DockerServiceAction}): void {
    event.preventDefault();
    const url = this.isLocal && (!target || this.allowLocalControls) ? localSetupHandoff(input.value.trim(), target) : null;
    input.value = '';
    this.invalidPreview.set(!url);
    if (url) window.open(url.href, '_blank', 'noopener,noreferrer');
  }

  async refresh(): Promise<void> {
    if (this.refreshing()) return;
    this.refreshing.set(true);
    try {
      await Promise.all([this.portal.refreshLiveModuleRegistry(), this.githubHealth.refresh()]);
      if (this.repositories()) await this.refreshPackageStatus();
    } finally {
      this.refreshing.set(false);
    }
  }
}
