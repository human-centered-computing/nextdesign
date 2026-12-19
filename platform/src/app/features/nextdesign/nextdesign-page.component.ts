import { PanelResetIcon } from '../../../../../src/app/nextdesign/components/panel-reset-icon.component';
import { WorkspaceDetailService } from '../../../../../src/app/nextdesign/services/workspace-detail.service';
import { designPanelPatch, designResetLabel } from '../../../../../src/app/nextdesign/services/design-panel-reset';
import { MODULE_DESIGN_ROUTE, ModuleDesignAccess } from '../../../../../src/app/pages/module-designs/module-design-access';
import { WorkspacePanelLauncher } from '../../../../../src/app/nextdesign/services/workspace-panel-launcher.service';
import { WORKSPACE_CONSOLE_COPY, WORKSPACE_FOLLOW_COPY, WORKSPACE_OPERATION_COPY, WORKSPACE_TODAY_COPY, WORKSPACE_NAMES } from '../../../../../src/app/pages/home/workspace.copy';
import { ChangeDetectionStrategy, Component, computed, inject, signal, DestroyRef } from '@angular/core';
import { NdBrandPreset, NdColorMode, NdPanelSide, NdWorkspaceLayout, NdWorkspacePanelId, ThemeService, TWILIGHT_LABEL, WORKSPACE_LAYOUTS, WORKSPACE_PANEL_IDS } from '../../../../../src/app/nextdesign/services/theme.service';
import { makeDesignPrompt, parseDesignPatch, suggestDesignPatch } from './design-exchange';
import { Router, RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';

import { AuthService } from '../../core/auth/auth.service';
import { NextAIService } from '../nextai/nextai.service';
import { switchMap, take, timeout } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
const AI_ACTIONS = {
 tr:['Next AI ile tasarla','Kopyala-yapıştır seçeneği','Next AI çalışıyor…','Yerel Next AI kullanılamıyor. Kopyala-yapıştır seçeneğini kullanabilirsiniz.','Next AI geçerli bir tasarım önerisi vermedi.'],
 en:['Design with Next AI','Copy and paste instead','Asking Next AI…','Local Next AI is unavailable. You can use copy and paste.','Next AI did not return a supported design.'],
 de:['Mit Next AI gestalten','Stattdessen kopieren und einfügen','Next AI arbeitet…','Lokale Next AI ist nicht verfügbar. Kopieren und Einfügen ist möglich.','Next AI lieferte kein gültiges Design.'],
 ar:['صمّم باستخدام Next AI','خيار النسخ واللصق','يعمل Next AI…','Next AI المحلي غير متاح. استخدم النسخ واللصق.','لم يقترح Next AI تصميماً صالحاً.'],
 ku:['Bi Next AI bisêwirîne','Kopî bike û bizeliqîne','Next AI dixebite…','Next AI ya herêmî amade nîne. Kopî bike û bizeliqîne.','Next AI sêwirek derbasdar neda.'],
 es:['Diseñar con Next AI','Usar copiar y pegar','Consultando a Next AI…','Next AI local no está disponible. Puedes copiar y pegar.','Next AI no devolvió un diseño válido.'],
 ja:['Next AIでデザイン','コピーと貼り付け','Next AIに問い合わせ中…','ローカルNext AIは利用できません。コピーと貼り付けを使えます。','Next AIから有効なデザインが返りませんでした。'],
 'zh-CN':['用 Next AI 设计','改用复制和粘贴','正在询问 Next AI…','本地 Next AI 不可用。你可以使用复制和粘贴。','Next AI 未返回有效的设计。'],
};
const MANUAL_HINT = {
 tr:'Hazırlanan metni kendi yapay zekânıza yapıştırın. Aldığınız yanıtı buraya getirin.',
 en:'Copy the prompt into your preferred AI. Paste its reply back here.',
 de:'Kopiere den Prompt in deine bevorzugte KI. Füge die Antwort hier ein.',
 ar:'انسخ النص إلى مساعدك المفضل، ثم ألصق الرد هنا.',
 ku:'Nivîsê li AI ya xwe bizeliqîne. Bersivê vegerîne vir.',
 es:'Copia las instrucciones en tu IA preferida. Pega aquí su respuesta.',
 ja:'プロンプトを お使いの AI に貼り付け、回答をここに戻してください。',
 'zh-CN':'将提示词复制到 常用的 AI，再将回复粘贴到这里。',
};
const APPLY = {
  tr: ['Çalışma alanıma uygula', 'Çalışma alanına uygulandı.'],
  en: ['Apply to my workspace', 'Applied to your workspace.'],
  de: ['Auf meinen Arbeitsbereich anwenden', 'Auf den Arbeitsbereich angewendet.'],
  ar: ['تطبيق على مساحة عملي', 'تم التطبيق على مساحة عملك.'],
  ku: ['Li qada karê min bisepîne', 'Li qada karê te hat sepandin.'],
  es: ['Aplicar a mi espacio de trabajo', 'Aplicado a tu espacio de trabajo.'],
  'zh-CN': ['应用到我的工作区', '已应用到你的工作区。'],
  ja: ['ワークスペースに適用', 'ワークスペースに適用しました。'],
};
const HOME_PREVIEW_PINNED = {tr:'Sabitlenen Hızlı Erişim', en:'Pinned shortcuts', de:'Angeheftete Kurzbefehle', ar:'اختصارات مثبتة', ku:'Kurteriyên sabîtkirî', es:'Accesos fijados', ja:'固定済みショートカット', 'zh-CN':'固定快捷方式'} as const;
const HOME_PREVIEW_DIRECTORY = {tr:'Modül Dizini', en:'Module directory', de:'Modulverzeichnis', ar:'دليل الوحدات', ku:'Peldanka modulan', es:'Directorio de módulos', ja:'モジュール一覧', 'zh-CN':'模块目录'} as const;
const DESCRIPTION_PREVIEW = {
 tr:['Yazdığımı önizle','Ne değiştireceğimi anlayamadım. Örneğin “tek sütun, menü sağda, loş görünüm” yazabilirsin.'],
 en:['Preview my description','No clear match. Try “one column, right sidebar, twilight”.'],
 de:['Beschreibung in der Vorschau zeigen','Versuche „eine Spalte, Menü rechts, Dämmerung“.'],
 ar:['عاين وصفي','جرّب «عمود واحد، القائمة على اليمين، الشفق».'],
 ku:['Danasîna min biceribîne','Mînak: «yek stûn, panel li rastê, şeveq».'],
 es:['Previsualizar mi descripción','Prueba «una columna, menú a la derecha, crepúsculo».'],
 ja:['説明をプレビュー','例：「一列、メニューを右、薄暮」。'],
 'zh-CN':['预览我的描述','试试「单栏，菜单在右侧，暮光」。'],
};
const OPEN_HOME = {tr:'Çalışma Alanım’ı aç',en:'Open My Workspace',de:'Meinen Arbeitsbereich öffnen',ar:'افتح مساحة عملي',ku:'Qada Karê Min veke',es:'Abrir Mi espacio de trabajo',ja:'マイワークスペースを開く','zh-CN':'打开我的工作区'} as const;
const COMMON_PANEL = {
  tr:['Ortak panel konumu','Ayrı konum seçilmeyen paneller bu tarafı kullanır.','Panel bazında konum','Varsayılan','Araçlar','NextHumanAI','Bildirimler','Mesajlar','Önizlenecek panel'],
  en:['Shared panel position','Panels without an override use this side.','Individual panel positions','Default','Tools','NextHumanAI','Notifications','Messages','Preview panel'],
  de:['Gemeinsame Panelposition','Panels ohne eigene Einstellung verwenden diese Seite.','Einzelne Panelpositionen','Standard','Werkzeuge','NextHumanAI','Benachrichtigungen','Nachrichten','Vorschau'],
  ar:['موضع اللوحات الافتراضي','تستخدم هذه الجهة اللوحات التي لا تملك إعداداً خاصاً.','موضع كل لوحة','الافتراضي','الأدوات','NextHumanAI','الإشعارات','الرسائل','معاينة لوحة'],
  ku:['Cihê panela hevpar','Panelên bê mîhengên taybet vê aliyê bi kar tînin.','Cihê her panelê','Berêxwe','Amûr','NextHumanAI','Agahdarî','Peyam','Pêşdîtina panelê'],
  es:['Posición común','Los paneles sin ajuste propio usan este lado.','Posición de cada panel','Predeterminado','Herramientas','NextHumanAI','Notificaciones','Mensajes','Vista previa del panel'],
  ja:['共通パネルの位置','個別設定のないパネルにはこの位置が適用されます。','パネルごとの位置','既定','ツール','NextHumanAI','通知','メッセージ','プレビューするパネル'],
  'zh-CN':['共享面板位置','未单独设置的面板使用这一侧。','各面板位置','默认','工具','NextHumanAI','通知','消息','预览面板'],
} as const;
const COPY = {
  tr: ['Çalışma alanın, senin düzenin.', 'Paneli ve görünümü dene. Bir yerleşim seçtiğinde Çalışma Alanım hemen güncellenir.', 'Çalışma alanına dön', 'Canlı önizleme', 'Menü konumu', 'Sol', 'Sağ', 'Görünüm', 'Gündüz', 'Gece', 'Çalışma alanı', 'Panel'],
  en: ['Your workspace, your way.', 'Try the panel and appearance. Choosing a layout updates My Workspace immediately.', 'Back to workspace', 'Live preview', 'Menu position', 'Left', 'Right', 'Appearance', 'Light', 'Dark', 'Workspace', 'Panel'],
  de: ['Dein Arbeitsbereich, dein Layout.', 'Teste Panel und Darstellung. Das Layout wird sofort auf deinen Arbeitsbereich angewendet.', 'Zum Arbeitsbereich', 'Live-Vorschau', 'Menüposition', 'Links', 'Rechts', 'Darstellung', 'Hell', 'Dunkel', 'Arbeitsbereich', 'Panel'],
  ar: ['مساحة عملك، بتنسيقك.', 'جرّب اللوحة والمظهر. يطبّق اختيار التنسيق فورًا على مساحة عملك.', 'العودة إلى مساحة العمل', 'معاينة مباشرة', 'موضع القائمة', 'يسار', 'يمين', 'المظهر', 'فاتح', 'داكن', 'مساحة العمل', 'اللوحة'],
  ku: ['Qada te ya kar, li gorî te.', 'Panel û xuyangê biceribîne. Rêkûpêka hilbijartî tavilê di qada karê te de tê sepandin.', 'Vegere qada kar', 'Pêşdîtina zindî', 'Cihê menuyê', 'Çep', 'Rast', 'Xuyang', 'Ronî', 'Tarî', 'Qada kar', 'Panel'],
  es: ['Tu espacio de trabajo, a tu manera.', 'Prueba el panel y la apariencia. El diseño elegido cambia tu espacio de trabajo al instante.', 'Volver al espacio de trabajo', 'Vista previa en directo', 'Posición del menú', 'Izquierda', 'Derecha', 'Aspecto', 'Claro', 'Oscuro', 'Espacio de trabajo', 'Panel'],
  'zh-CN': ['你的工作区，由你决定。', '试试面板和外观。选择布局后，工作区会立即更新。', '返回工作区', '实时预览', '菜单位置', '左侧', '右侧', '外观', '浅色', '深色', '工作区', '面板'],
  ja: ['自分らしいワークスペース。', 'パネルと外観を試せます。レイアウトを選ぶとワークスペースにすぐ反映されます。', 'ワークスペースに戻る', 'ライブプレビュー', 'メニューの位置', '左', '右', '外観', 'ライト', 'ダーク', 'ワークスペース', 'パネル'],
};
const GALLERY = {
  tr: ['Çalışma alanı tasarımları', 'Yerleşim, seçtiğin anda Çalışma Alanım’a uygulanır. Renk ve görünüm ayrı ayarlanır.', 'Ufuk', 'Açık ve dengeli', 'Atölye', 'İki kanatlı, geniş çalışma alanı', 'Okuma Odası', 'Tek sütun, sakin odak', 'Kontrol Masası', 'Bilgi önde, sıkı düzen', 'Meydan', 'Ortak merkez, kartlardan oluşan çevre'],
  en: ['Workspace designs', 'Layout choices apply to My Workspace immediately, independently of color and appearance.', 'Horizon', 'Open and balanced', 'Atelier', 'A spacious two-wing workspace', 'Reading Room', 'One column, quiet focus', 'Control Desk', 'Information first, compact layout', 'Forum', 'A shared center surrounded by cards'],
  de: ['Arbeitsbereich-Designs', 'Das Layout wird sofort auf deinen Arbeitsbereich angewendet, unabhängig von Farbe und Darstellung.', 'Horizont', 'Offen und ausgewogen', 'Atelier', 'Großzügiger Arbeitsbereich mit zwei Flügeln', 'Leseraum', 'Eine Spalte, ruhiger Fokus', 'Leitstand', 'Information zuerst, kompaktes Layout', 'Forum', 'Gemeinsame Mitte, umgeben von Karten'],
  ar: ['تصاميم مساحة العمل', 'يطبّق التنسيق فورًا على مساحة عملك، بمعزل عن اللون والمظهر.', 'الأفق', 'مفتوح ومتوازن', 'المرسم', 'مساحة واسعة بجناحين', 'غرفة القراءة', 'عمود واحد وتركيز هادئ', 'لوحة التحكم', 'المعلومات أولاً، بتنسيق مضغوط', 'الميدان', 'مركز مشترك تحيط به البطاقات'],
  ku: ['Sêwiranên qada kar', 'Rêkûpêk tavilê li qada karê te tê sepandin, ji reng û xuyangê cuda.', 'Aso', 'Vekirî û hevseng', 'Atolye', 'Qada kar a fireh bi du beşan', 'Odeya Xwendinê', 'Stûnek, baldarî û aramî', 'Maseya Kontrolê', 'Agahî li pêş, rêkûpêka teng', 'Meydan', 'Navendek hevpar bi kartan li derdorê'],
  es: ['Diseños del espacio de trabajo', 'El diseño se aplica a tu espacio de trabajo al instante, con independencia del color y la apariencia.', 'Horizonte', 'Abierto y equilibrado', 'Taller', 'Espacio amplio en dos alas', 'Sala de lectura', 'Una columna para concentrarte', 'Mesa de control', 'Información primero, diseño compacto', 'Plaza', 'Un centro compartido rodeado de tarjetas'],
  'zh-CN': ['工作区布局', '布局立即应用到工作区，不影响配色和外观设置。', '地平线', '开阔而均衡', '工作室', '宽敞的双栏工作区', '阅览室', '单栏，安静专注', '控制台', '信息优先，布局紧凑', '广场', '卡片围绕共享中心'],
  ja: ['ワークスペースのデザイン', 'レイアウトは配色や外観とは別に、ワークスペースにすぐ適用されます。', '地平線', '開放的でバランスの良い構成', 'アトリエ', 'ゆとりのある二列構成', '読書室', '一列で落ち着いて集中', 'コントロールデスク', '情報を先に、コンパクトな構成', '広場', 'カードが囲む共有の中心'],
};

const DESIGN_ASSISTANT = {
 tr:['Tasarım Yardımcısı','Nasıl bir çalışma alanı istersiniz?','Örneğin “tek sütun, menü sağda, loş görünüm” yaz ve önizle. Özel bilgi yazma.','Metni hazırla','Metni kopyala','Kendi yapay zekânızdan aldığınız yanıtı yapıştırın','Yanıtı önizle','Tasarım önizlemeye alındı. Kontrol edip uygulayabilirsiniz.','Yanıt geçerli değil. İstenen JSON yanıtını olduğu gibi yapıştırın.','Metin panoya kopyalandı. Yapay zekânıza yapıştırabilirsiniz.','Otomatik kopyalanamadı. Metni seçip elle kopyalayabilirsiniz.'],
 en:['Design Assistant','What kind of workspace would you like?','For example: muted appearance, right panel and one column. Do not enter private information.','Prepare prompt','Copy prompt','Paste the reply from your own AI','Preview reply','Design preview loaded. Review it before applying.','Invalid reply. Paste the requested JSON response as-is.','Copied to clipboard. Paste it into your preferred AI.','Could not copy automatically. Select the prompt and copy it manually.'],
 de:['Design-Assistent','Wie soll dein Arbeitsbereich aussehen?','Beispiel: gedämpft, Panel rechts, eine Spalte. Keine privaten Daten eingeben.','Prompt erstellen','Prompt kopieren','Antwort deiner KI einfügen','Antwort ansehen','Vorschau bereit. Vor dem Anwenden prüfen.','Ungültige Antwort. Füge das angeforderte JSON unverändert ein.','Kopiert.','Kopiere den Text manuell.'],
 ar:['مساعد التصميم','كيف تريد مساحة عملك؟','مثال: ألوان هادئة ولوحة على اليمين وعمود واحد. لا تكتب معلومات خاصة.','إعداد النص','نسخ النص','ألصق رد مساعدك','معاينة الرد','المعاينة جاهزة. راجعها قبل التطبيق.','الرد غير صالح. ألصق JSON المطلوب كما هو.','تم النسخ.','انسخ النص يدوياً.'],
 ku:['Alîkarê Sêwiranê','Tu çi cure qada kar dixwazî?','Mînak: rengên nerm, panel li rastê û stûnek. Agahiyên taybet nenivîse.','Nivîsê amade bike','Nivîsê kopî bike','Bersiva AI ya xwe li vir bizeliqîne','Bersivê biceribîne','Pêşdîtin amade ye. Berî sepandinê kontrol bike.','Bersiv nederbasdar e. JSON wekî xwe bizeliqîne.','Hat kopîkirin.','Nivîsê bi destê xwe kopî bike.'],
 es:['Asistente de diseño','¿Cómo quieres tu espacio de trabajo?','Por ejemplo: tonos suaves, panel derecho y una columna. No escribas información privada.','Preparar instrucciones','Copiar instrucciones','Pega la respuesta de tu IA','Previsualizar respuesta','Vista previa lista. Revísala antes de aplicar.','Respuesta no válida. Pega el JSON solicitado sin cambios.','Copiado.','Copia el texto manualmente.'],
 ja:['デザインアシスタント','どんなワークスペースにしたいですか？','例：落ち着いた配色、右側のパネル、1列。個人情報は入力しないでください。','プロンプトを作成','プロンプトをコピー','お使いのAIの回答を貼り付ける','回答をプレビュー','プレビューを読み込みました。適用前に確認してください。','無効な回答です。要求されたJSONをそのまま貼り付けてください。','コピーしました。','テキストを手動でコピーしてください。'],
 'zh-CN':['设计助手','你希望工作区是什么样的？','例如：柔和的配色、右侧面板和单栏。请勿填写隐私信息。','生成提示词','复制提示词','粘贴你自己的 AI 回复','预览回复','预览已加载，请确认后再应用。','回复无效。请原样粘贴所需 JSON。','已复制。','请手动复制文本。'],
};
@Component({
  selector: 'nl-nextdesign-page', standalone: true, imports: [RouterLink, PanelResetIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './nextdesign-page.component.scss',
  template: `
    <section class="studio" [class.studio-detailed]="reading.detailed()" [class.studio-night]="mode() === 'dark'" [class.studio-twilight]="mode() === 'twilight'" [class.studio-contrast]="mode() === 'high-contrast'" [attr.data-palette]="previewBrand()" [style.--preview-hue]="paletteHue()" aria-labelledby="studio-title">
      <header class="intro">
        <div>
          <p class="eyebrow"><span aria-hidden="true"></span>{{ languageIsTurkish() ? 'Tasarım stüdyosu' : 'Design studio' }}</p>
          <h1 id="studio-title">{{ languageIsTurkish() ? 'Çalışma alanını tasarla.' : 'Design your workspace.' }}</h1>
        </div>
        <div class="intro-actions">
          @if (canOpenDesignDirectory()) {
            <a class="nd-btn nd-btn--secondary" [routerLink]="moduleDesignDirectory">
              {{ languageIsTurkish() ? 'Modül tasarımları' : 'Module designs' }} <span aria-hidden="true">↗</span>
            </a>
          } @else if (showLocalModuleDesigns && reading.detailed()) {
            <a class="nd-btn nd-btn--secondary" href="/assets/nextdesign/r18-workspaces/index.html#NextDeveloper">
              {{ languageIsTurkish() ? 'R18 tasarım referansı' : 'R18 design reference' }}
            </a>
          }
          <a class="nd-btn nd-btn--ghost" routerLink="/home">{{ openHomeCopy() }} <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <section class="bench" aria-labelledby="preview-title">
        <div class="stage" data-design-page="preview">
          <div class="stage-heading">
            <div class="stage-meta">
              <h2 id="preview-title" tabindex="-1"><span aria-hidden="true"></span>{{ copy()[3] }}</h2>
              <span class="specimen-tag">{{ workspaceName() }}</span>
            </div>
            <button type="button" class="nd-btn nd-btn--ghost panel-reset"
              [hidden]="!reading.detailed() && !layoutPanelChanged()"
              [attr.aria-label]="layoutResetLabel()" [attr.title]="layoutResetLabel()"
              (click)="resetLayoutPanel()"><nd-panel-reset-icon /></button>
          </div>
          <div class="panel-preview-cards" [class.design-detail-hidden]="!reading.detailed()" role="group" [attr.aria-label]="commonPanelCopy()[8]">
            @for (id of panelIds; track id) {
              <button type="button" class="panel-preview-card" [attr.data-panel-card]="id" [attr.aria-pressed]="previewPanel() === id"
                aria-controls="workspace-panel-preview" (click)="previewPanel.set(id)">
                <span class="panel-preview-symbol" aria-hidden="true">{{ panelSamples()[id][0] }}</span>
                <strong>{{ panelName(id) }}</strong>
                <small>{{ panelPositionLabel(id) }}</small>
              </button>
            }
          </div>
          <label class="panel-placement-option panel-preview-picker" [class.design-detail-hidden]="!reading.detailed()" for="preview-panel-choice">
            <span>{{ commonPanelCopy()[8] }}</span>
            <select id="preview-panel-choice" [value]="previewPanel()" (change)="selectPanelPreview($event)" aria-controls="workspace-panel-preview">
              @for (id of panelIds; track id) { <option [value]="id">{{ panelName(id) }}</option> }
            </select>
          </label>
          <div class="panel-preview-status" [class.design-detail-hidden]="!reading.detailed()">
            <p class="preview-panel-position" role="status">{{ panelName(previewPanel()) }} · {{ previewPositionLabel() }} · {{ languageIsTurkish() ? 'Örnek görünüm' : 'Sample preview' }}</p>
            @if (previewPanel() !== 'tools') {
              <button type="button" class="nd-btn nd-btn--soft panel-open-live" [disabled]="!canOpenSelectedPanel()" (click)="openSelectedPanel($event)">
                {{ languageIsTurkish() ? 'Gerçek paneli aç' : 'Open actual panel' }}
              </button>
              @if (!canOpenSelectedPanel()) { <small>{{ languageIsTurkish() ? 'Açmak için ilgili erişim izni gerekir.' : 'Opening this panel requires the corresponding access permission.' }}</small> }
            }
          </div>
          <div id="workspace-panel-preview" class="mock home-preview placement-preview" [attr.data-preview-side]="previewSide()" [attr.data-preview-panel]="reading.detailed() ? previewPanel() : 'workspace'" [attr.data-home-layout]="layout()" [class.panel-right]="side() === 'right'" [class.dock-right]="previewSide() === 'right'">
            <div class="mock-top"><strong>NextLife <span aria-hidden="true">/</span> {{ workspaceName() }}</strong></div>
            @if (previewPanel() === 'tools' && reading.detailed()) { <div class="mock-module-row">{{ languageIsTurkish() ? 'Modül menüsü' : 'Module menu' }}</div> }
            @if (previewPanel() === 'tools' && reading.detailed()) { <div class="mock-tools-top">{{ panelName('tools') }} · {{ toolsPlacementLabel() }}</div> }
            <div class="mock-body">
              <div class="mock-panel" dir="auto"><strong>{{ copy()[4] }}</strong><i aria-hidden="true"></i><i aria-hidden="true"></i></div>
              @if (previewPanel() !== 'tools' && reading.detailed()) {
                <div class="mock-dock" dir="auto" [attr.data-mock-panel]="previewPanel()">
                  <strong>{{ panelName(previewPanel()) }}</strong>
                  <span class="mock-dock__sample">{{ panelSamples()[previewPanel()][1] }}</span>
                  <span class="mock-dock__detail">{{ panelSamples()[previewPanel()][2] }}</span>
                </div>
              }
              <div class="mock-work" dir="auto">
                <p class="mock-entry">{{ homeLabels()[0] }}</p>
                <div class="mock-personal nd-home-layout-work">
                  <div class="mock-section"><b aria-hidden="true">01</b><strong>{{ homeLabels()[1] }}</strong><small>{{ homeLabels()[5] }}</small></div>
                  <div class="mock-section"><b aria-hidden="true">02</b><strong>{{ homeLabels()[2] }}</strong><small>{{ homeLabels()[6] }}</small></div>
                  <div class="mock-section nd-home-layout-pins"><b aria-hidden="true">03</b><strong>{{ homeLabels()[3] }}</strong><span class="mock-shortcut">NextVoice</span></div>
                </div>
                <div class="mock-directory">
                  <strong>{{ homeLabels()[4] }}</strong>
                  <span class="mock-search">⌕ {{ homeLabels()[7] }}</span>
                  <div class="nd-home-layout-cards" aria-label="NextLife">
                    <span class="mock-module">NextVoice</span><span class="mock-module">NextOrg</span><span class="mock-module">NextDeveloper</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="controls">
          <fieldset class="sidebar-position-settings"><legend>{{ copy()[4] }}</legend>
            <div class="choices">
              <label><input type="radio" name="sidebar-position" value="left" [checked]="side() === 'left'" (change)="chooseSide('left')"><span aria-hidden="true">◧</span>{{ copy()[5] }}</label>
              <label><input type="radio" name="sidebar-position" value="right" [checked]="side() === 'right'" (change)="chooseSide('right')"><span aria-hidden="true">◨</span>{{ copy()[6] }}</label>
            </div>
          </fieldset>
          <fieldset [hidden]="!reading.detailed()" aria-describedby="shared-panel-hint"><legend>{{ commonPanelCopy()[0] }}</legend>
            <p class="panel-pick-hint" id="shared-panel-hint">{{ commonPanelCopy()[1] }}</p>
            <div class="choices">
              <label><input type="radio" name="shared-panel-side" value="left" [checked]="sharedPanelSide() === 'left'" (click)="showSharedPanelPreview()" (change)="choosePanelSide('left')"><span aria-hidden="true">◧</span>{{ copy()[5] }}</label>
              <label><input type="radio" name="shared-panel-side" value="right" [checked]="sharedPanelSide() === 'right'" (click)="showSharedPanelPreview()" (change)="choosePanelSide('right')"><span aria-hidden="true">◨</span>{{ copy()[6] }}</label>
            </div>
          </fieldset>
          <fieldset class="panel-placement-settings" [class.design-detail-hidden]="!reading.detailed()">
            <legend>{{ commonPanelCopy()[2] }}</legend>
            @for (id of panelIds; track id) {
              @if (id === 'tools') {
                <div class="panel-position-group">
                  <strong>{{ panelName(id) }}</strong>
                  <p id="position-tools" class="panel-position-fixed">{{ toolsPlacementLabel() }}</p>
                </div>
              } @else {
                <fieldset class="panel-position-group">
                  <legend>{{ panelName(id) }}</legend>
                  <div class="choices panel-position-tiles">
                    <label><input type="radio" [name]="'position-' + id" value="default" [checked]="panelOverride(id) === 'default'" (click)="previewPanel.set(id)" (change)="setPanelOverride(id,$event)"><span aria-hidden="true">◫</span>{{ commonPanelCopy()[3] }}</label>
                    <label><input type="radio" [name]="'position-' + id" value="left" [checked]="panelOverride(id) === 'left'" (click)="previewPanel.set(id)" (change)="setPanelOverride(id,$event)"><span aria-hidden="true">◧</span>{{ copy()[5] }}</label>
                    <label><input type="radio" [name]="'position-' + id" value="right" [checked]="panelOverride(id) === 'right'" (click)="previewPanel.set(id)" (change)="setPanelOverride(id,$event)"><span aria-hidden="true">◨</span>{{ copy()[6] }}</label>
                  </div>
                </fieldset>
              }
            }
          </fieldset>
          <fieldset><legend>{{ copy()[7] }}</legend>
            <div class="choices">
              <label><input type="radio" name="preview-theme" [checked]="mode() === 'light'" (change)="tryMode('light')"><span aria-hidden="true">☼</span>{{ copy()[8] }}</label>
              <label><input type="radio" name="preview-theme" [checked]="mode() === 'twilight'" (change)="tryMode('twilight')"><span aria-hidden="true">◒</span>{{ twilightLabel() }}</label>
              <label><input type="radio" name="preview-theme" [checked]="mode() === 'dark'" (change)="tryMode('dark')"><span aria-hidden="true">☾</span>{{ copy()[9] }}</label>
            </div>
          </fieldset>
          <fieldset class="gallery">
            <legend>{{ gallery()[0] }}</legend>
            <p id="gallery-hint" [hidden]="!reading.detailed()">{{ gallery()[1] }}</p>
            <div class="gallery-grid" aria-describedby="gallery-hint">
              @for (style of layouts; track style; let i = $index) {
                <label class="gallery-card" [attr.data-layout]="style">
                  <input type="radio" name="workspace-design" [checked]="layout() === style" (change)="chooseLayout(style)">
                  <span class="gallery-art" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                  <strong>{{ gallery()[i * 2 + 2] }}</strong>
                  <small [hidden]="!reading.detailed()">{{ gallery()[i * 2 + 3] }}</small>
                </label>
              }
            </div>
            <span class="layout-feedback" role="status">{{ layoutApplied() ? applyCopy()[1] : '' }}</span>
          </fieldset>
          <div class="apply-row">
            <button type="button" (click)="applyAndOpen()">{{ hasChanges() ? applyCopy()[0] : openHomeCopy() }}</button>
            <span role="status">{{ applied() ? applyCopy()[1] : '' }}</span>
          </div>
        </div>
      </section>
    </section>
    <aside class="design-assistant" aria-labelledby="design-assistant-title">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
      <div class="assistant-workflow">
        <div class="assistant-panel-heading">
          <h2 id="design-assistant-title">{{ assistantCopy()[0] }}</h2>
          <button type="button" class="nd-btn nd-btn--ghost panel-reset" (click)="resetAssistant(request, reply)"
            [attr.aria-label]="resetPanelLabel() + ': ' + assistantCopy()[0]"
            [attr.title]="resetPanelLabel() + ': ' + assistantCopy()[0]"><nd-panel-reset-icon /></button>
        </div>
        <label for="design-request">{{ assistantCopy()[1] }}</label>
        <p id="design-request-hint">{{ reading.detailed() ? assistantCopy()[2] : (languageIsTurkish() ? 'Kişisel bilgi yazma.' : 'Do not enter personal information.') }}</p>
        <textarea #request id="design-request" maxlength="600" rows="3" aria-describedby="design-request-hint" (input)="setRequest(request.value)"></textarea>
        <div class="assistant-actions">
          <button type="button" [disabled]="!requestValue().trim() || aiBusy()" (click)="previewDescription()">{{ descriptionCopy()[0] }}</button>
          @if (hasChanges()) {
            <button type="button" (click)="applyAndOpen()">{{ applyCopy()[0] }}</button>
          }
        </div>
        @if (descriptionUnmatched()) { <p role="status">{{ descriptionCopy()[1] }}</p> }
        @if (auth.hasPermission('nextai.create')) {
          <button type="button" [disabled]="!requestValue().trim() || aiBusy()" (click)="proposeWithAI()">{{ aiBusy() ? aiCopy()[2] : aiCopy()[0] }}</button>
        }
        @if (aiError() !== null) { <p role="alert">{{ aiCopy()[aiError()!] }}</p> }
        <details class="assistant-manual" [open]="reading.detailed()">
          <summary>{{ aiCopy()[1] }}</summary>
          <p>{{ manualHint() }}</p>
        <button type="button" [disabled]="!requestValue().trim()" (click)="preparePrompt(request.value)">{{ assistantCopy()[3] }}</button>
        @if (prompt() && assistantMessage() === 10) {
          <textarea #fallback readonly rows="5" [attr.aria-label]="assistantCopy()[4]" [value]="prompt()" (focus)="fallback.select()"></textarea>
        }
        <label for="design-reply">{{ assistantCopy()[5] }}</label>
        <textarea #reply id="design-reply" spellcheck="false" maxlength="2000" rows="4"></textarea>
        <div class="assistant-actions">
          <button type="button" (click)="previewReply(reply.value)">{{ assistantCopy()[6] }}</button>
          <button type="button" (click)="applyAndOpen()">{{ hasChanges() ? applyCopy()[0] : openHomeCopy() }}</button>
        </div>
        </details>
        <p role="status">{{ assistantMessage() === null ? '' : assistantCopy()[assistantMessage()!] }} {{ applied() ? applyCopy()[1] : '' }}</p>
      </div>
    </aside>
  `
})
export class NextDesignPageComponent {
  private readonly i18n = inject(I18nService);
  private readonly router = inject(Router);
  readonly openHomeCopy = computed(() => OPEN_HOME[this.i18n.language()]);
  readonly workspaceName = computed(() => WORKSPACE_NAMES[this.i18n.language()]);
  readonly auth = inject(AuthService);
  private readonly nextAI = inject(NextAIService);
  private readonly destroy = inject(DestroyRef);
  readonly manualHint = computed(() => MANUAL_HINT[this.i18n.language()]);
  readonly aiCopy = computed(() => AI_ACTIONS[this.i18n.language()]);
  readonly requestValue = signal('');
  readonly resetPanelLabel = computed(() => designResetLabel(this.i18n.language()));

  resetAssistant(request: HTMLTextAreaElement, reply: HTMLTextAreaElement): void {
    request.value = '';
    reply.value = '';
    this.setRequest('');
    this.assistantMessage.set(null);
    this.draftSide.set(null);
    this.draftMode.set(null);
    this.draftBrand.set(null);
    this.draftLayout.set(null);
  }
  readonly descriptionCopy = computed(() => DESCRIPTION_PREVIEW[this.i18n.language()]);
  readonly descriptionUnmatched = signal(false);
  readonly aiBusy = signal(false);
  readonly aiError = signal<number | null>(null);
  private requestRevision = 0;
  setRequest(value: string): void {
    this.requestValue.set(value);
    this.requestRevision++;
    this.aiError.set(null);
    this.descriptionUnmatched.set(false);
    this.prompt.set('');
  }
  previewDescription(): void {
    const patch = suggestDesignPatch(this.requestValue());
    this.descriptionUnmatched.set(!patch);
    if (patch) this.previewReply(JSON.stringify({version: 1, ...patch}));
  }
  proposeWithAI(): void {
    const input = this.requestValue().trim();
    if (!input || this.aiBusy() || !this.auth.hasPermission('nextai.create')) return;
    const revision = this.requestRevision;
    this.aiBusy.set(true);
    this.aiError.set(null);
    this.nextAI.providers().pipe(take(1), switchMap(providers => {
      const provider = providers.find(p => p.enabled === true && p.local === true && typeof p.id === 'string' && /^[a-z0-9_-]{1,80}$/i.test(p.id));
      if (!provider || revision !== this.requestRevision) throw new Error('unavailable');
      return this.nextAI.designDraft(makeDesignPrompt(input), provider.id);
    }), timeout(40000), takeUntilDestroyed(this.destroy)).subscribe({
      next: result => {
        this.aiBusy.set(false);
        if (revision !== this.requestRevision) return;
        if (result?.requiresHumanReview !== true || result.verified !== false || !Array.isArray(result.executedActions) || result.executedActions.length || typeof result.text !== 'string' || !parseDesignPatch(result.text)) {
          this.aiError.set(4);
          return;
        }
        this.previewReply(result.text);
      },
      error: () => {
        this.aiBusy.set(false);
        if (revision === this.requestRevision) this.aiError.set(3);
      }
    });
  }
  readonly layouts = WORKSPACE_LAYOUTS;
  readonly gallery = computed(() => GALLERY[this.i18n.language()]);
  readonly twilightLabel = computed(() => TWILIGHT_LABEL[this.i18n.language()]);
  readonly assistantCopy = computed(() => DESIGN_ASSISTANT[this.i18n.language()]);
  readonly copy = computed(() => COPY[this.i18n.language()]);
  readonly reading = inject(WorkspaceDetailService);
  readonly design = inject(ThemeService);
  private readonly entryTheme = this.design.snapshot();

  readonly layoutResetLabel = computed(() => this.resetPanelLabel() + ': ' +
    (this.languageIsTurkish() ? 'Yerleşim ve önizleme' : 'Layout and preview'));
  readonly layoutPanelChanged = computed(() => this.draftSide() !== null ||
    this.design.sidebarPosition() !== this.entryTheme.sidebarPosition ||
    this.mode() !== this.entryTheme.mode ||
    this.layout() !== this.entryTheme.workspaceLayout ||
    this.design.sharedPanelSide() !== this.entryTheme.sharedPanelSide ||
    WORKSPACE_PANEL_IDS.some(id => this.design.panelSides()[id] !== this.entryTheme.panelSides[id]));
  resetLayoutPanel(): void {
    this.draftSide.set(null);
    this.draftMode.set(null);
    this.draftLayout.set(null);
    this.design.applyConfig(designPanelPatch(this.entryTheme,
      ['sidebarPosition','sharedPanelSide','panelSides','mode','workspaceLayout']));
    this.design.saveCurrentPreferences();
    this.layoutApplied.set(false);
    this.applied.set(false);
  }
  private readonly draftLayout = signal<NdWorkspaceLayout | null>(null);
  readonly layout = computed(() => this.draftLayout() ?? this.design.workspaceLayout());
  readonly layoutApplied = signal(false);
  readonly homeLabels = computed(() => {
    const lang = this.i18n.language();
    return [WORKSPACE_CONSOLE_COPY[lang][4], WORKSPACE_OPERATION_COPY[lang][0], WORKSPACE_FOLLOW_COPY[lang][0],
      HOME_PREVIEW_PINNED[lang], HOME_PREVIEW_DIRECTORY[lang], WORKSPACE_OPERATION_COPY[lang][1],
      WORKSPACE_FOLLOW_COPY[lang][5], WORKSPACE_TODAY_COPY[lang][5]];
  });
  private readonly draftSide = signal<'left' | 'right' | null>(null);
  private readonly draftMode = signal<NdColorMode | null>(null);
  private readonly draftBrand = signal<NdBrandPreset | null>(null);
  readonly previewBrand = computed(() => this.draftBrand() ?? this.design.brand());
  readonly prompt = signal('');
  readonly assistantMessage = signal<number | null>(null);
  readonly showLocalModuleDesigns = window.location.hostname === 'nextlife.localhost';
  readonly moduleDesignDirectory = MODULE_DESIGN_ROUTE;
  readonly canOpenDesignDirectory = inject(ModuleDesignAccess).allowed;
  readonly applied = signal(false);
  readonly paletteHue = computed(() => this.previewBrand() === 'custom' ? this.design.customPrimary() : this.design.brandPresets.find(preset => preset.id === this.previewBrand())?.swatchPrimary ?? '#087f86');
  readonly applyCopy = computed(() => APPLY[this.i18n.language()]);
  readonly toolsPlacementLabel = computed(() => ( {tr:'Çalışma menüsünün altında',en:'Below the workspace menu',de:'Unter dem Arbeitsbereichsmenü',ar:'أسفل قائمة مساحة العمل',ku:'Li binê menuya qada xebatê',es:'Debajo del menú de trabajo',ja:'作業メニューの下', 'zh-CN':'工作区菜单下方',fr:'Sous le menu de travail',ru:'Под меню рабочей области'} as Record<string,string> )[this.i18n.language()] ?? 'Below the workspace menu');
  readonly panelIds = WORKSPACE_PANEL_IDS;
  private readonly livePanels = inject(WorkspacePanelLauncher);
  readonly languageIsTurkish = computed(() => this.i18n.language() === 'tr');
  readonly previewPanel = signal<NdWorkspacePanelId>('tools');
  readonly panelSamples = computed(() => this.languageIsTurkish() ? {
    tools: ['⋮', 'Çalışma araçları', 'Çalışma menüsünün altında'],
    humanAi: ['✧', 'Bir soru yaz', 'Buradan otomatik mesaj gönderilmez.'],
    notifications: ['◉', 'Yeni bildirimler', 'Örnek: İnceleme bekliyor'],
    messages: ['▤', 'Konuşmalar', 'Örnek: Proje ekibi'],
  } : {
    tools: ['⋮', 'Workspace tools', 'Below the workspace menu'],
    humanAi: ['✧', 'Write a question', 'No message is sent from this preview.'],
    notifications: ['◉', 'New notifications', 'Example: Review requested'],
    messages: ['▤', 'Conversations', 'Example: Project team'],
  });
  readonly canOpenSelectedPanel = computed(() => {
    if (!this.auth.isAuthenticated?.()) return false;
    const panel = this.previewPanel();
    return panel === 'notifications' || (panel === 'messages' && this.auth.hasPermission('nextmessage.view')) ||
      (panel === 'humanAi' && (this.auth.hasPermission('nextai.view') || this.auth.hasPermission('nextai.create')));
  });
  openSelectedPanel(event: Event): void {
    const selected = this.previewPanel();
    if (selected !== 'tools' && this.canOpenSelectedPanel()) this.livePanels.open(selected, event);
  }
  panelPositionLabel(id: NdWorkspacePanelId): string {
    if (id === 'tools') return this.languageIsTurkish() ? 'Üstte' : 'Top';
    return this.copy()[this.design.panelSide(id) === 'left' ? 5 : 6];
  }
  readonly previewSide = computed(() => this.previewPanel() === 'tools' ? 'top' : this.design.panelSide(this.previewPanel()));
  readonly previewPositionLabel = computed(() => {
    const side = this.previewSide();
    return side === 'top' ? this.toolsPlacementLabel() : this.copy()[side === 'left' ? 5 : 6];
  });

  panelName(id: NdWorkspacePanelId): string {
    return this.commonPanelCopy()[4 + WORKSPACE_PANEL_IDS.indexOf(id)];
  }

  panelOverride(id: NdWorkspacePanelId): NdPanelSide | 'default' {
    return this.design.panelSides()[id] ?? 'default';
  }

  selectPanelPreview(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    const id = WORKSPACE_PANEL_IDS.find((candidate) => candidate === value);
    if (id) this.previewPanel.set(id);
  }

  setPanelOverride(id: NdWorkspacePanelId, event: Event): void {
    if (id === 'tools') return;
    const value = (event.target as HTMLInputElement).value;
    if (value !== 'default' && value !== 'left' && value !== 'right') return;
    this.design.setPanelSide(id, value);
    this.design.saveCurrentPreferences();
    this.previewPanel.set(id);
    this.applied.set(true);
  }

  readonly commonPanelCopy = computed(() => COMMON_PANEL[this.i18n.language()]);
  readonly sharedPanelSide = computed(() => this.design.sharedPanelSide());

  showSharedPanelPreview(): void {
    const selected = this.previewPanel();
    if (selected !== 'tools' && this.panelOverride(selected) === 'default') return;
    const inherited = WORKSPACE_PANEL_IDS.find(id => id !== 'tools' && this.panelOverride(id) === 'default');
    if (inherited) this.previewPanel.set(inherited);
  }

  choosePanelSide(side: NdPanelSide): void {
    this.design.setSharedPanelSide(side);
    this.showSharedPanelPreview();
    this.design.saveCurrentPreferences();
    this.applied.set(true);
  }

  private readonly rtl = computed(() => this.i18n.language() === 'ar');
  private readonly currentSide = computed(() => (this.design.sidebarPosition() === 'end') !== this.rtl() ? 'right' : 'left');
  readonly side = computed(() => this.draftSide() ?? this.currentSide());
  readonly mode = computed(() => this.draftMode() ?? this.design.mode());
  readonly hasChanges = computed(() => this.side() !== this.currentSide() || this.mode() !== this.design.mode() || this.layout() !== this.design.workspaceLayout() || this.previewBrand() !== this.design.brand());

  chooseLayout(layout: NdWorkspaceLayout): void {
    this.draftLayout.set(null);
    this.design.setWorkspaceLayout(layout);
    this.design.saveCurrentPreferences();
    this.layoutApplied.set(true);
  }
  chooseSide(side: 'left' | 'right'): void {
    this.draftSide.set(null);
    this.applyMenuSide(side);
    this.design.saveCurrentPreferences();
    this.applied.set(true);
  }
  private applyMenuSide(side: 'left' | 'right'): void {
    this.design.setSidebarPosition((side === 'right') !== this.rtl() ? 'end' : 'start');
  }
  tryMode(mode: NdColorMode): void { this.applied.set(false); this.draftMode.set(mode === this.design.mode() ? null : mode); }

  async preparePrompt(value: string): Promise<void> {
    if (!value.trim()) return;
    const revision = this.requestRevision;
    const prompt = makeDesignPrompt(value);
    this.applied.set(false);
    this.assistantMessage.set(null);
    this.prompt.set(prompt);
    try {
      await navigator.clipboard.writeText(prompt);
      if (revision === this.requestRevision) this.assistantMessage.set(9);
    } catch {
      if (revision === this.requestRevision) this.assistantMessage.set(10);
    }
  }

  previewReply(value: string): void {
    const patch = parseDesignPatch(value);
    if (!patch) { this.assistantMessage.set(8); return; }
    this.descriptionUnmatched.set(false);
    this.applied.set(false);
    this.layoutApplied.set(false);
    this.draftLayout.set(patch.layout ?? null);
    this.draftSide.set(patch.side ?? null);
    this.draftMode.set(patch.mode ?? null);
    this.draftBrand.set(patch.palette ?? null);
    this.assistantMessage.set(7);
    const preview = document.getElementById('preview-title');
    preview?.focus({preventScroll: true});
    preview?.scrollIntoView?.({block: 'start'});
  }

  async applyAndOpen(): Promise<void> {
    this.apply();
    await this.router.navigateByUrl('/home');
  }

  apply(): void {
    if (!this.hasChanges()) return;
    const side = this.draftSide();
    const mode = this.draftMode();
    if (this.draftLayout()) this.design.setWorkspaceLayout(this.layout());
    if (side) this.applyMenuSide(side);
    if (mode) this.design.setMode(mode);
    const brand = this.draftBrand();
    if (brand) this.design.setBrand(brand);
    this.design.saveCurrentPreferences();
    this.draftBrand.set(null);
    this.assistantMessage.set(null);
    this.draftLayout.set(null);
    this.draftSide.set(null);
    this.draftMode.set(null);
    this.applied.set(true);
  }
}
