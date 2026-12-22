import type { DesignView } from '../module-design.types';

export default {
  "name": "NextSupport",
  "kind": "catalog",
  "family": "human-entry-and-participation",
  "en": {
    "role": "Technical help and issue tracking",
    "purpose": "Helps people use the application and tracks software problems in separate support records.",
    "functions": [
      "Help with product use",
      "Technical issue reproduction and tracking",
      "Link a separate institutional need"
    ],
    "boundary": "Keeps software support records. NextVoice is the entry point for general institutional needs.",
    "handoff": "Track application errors in a technical ticket. If the underlying need persists, link it to NextVoice with the person's permission.",
    "acceptance": "Send application failures to separate support tickets. Do not close institutional issues as if they were support tickets."
  },
  "tr": {
    "role": "Teknik yardım ve hata takibi",
    "purpose": "Uygulama kullanımına yardım eder; yazılım hatalarını ayrı destek kaydında izler.",
    "functions": [
      "Ürün kullanımı yardımı",
      "teknik sorunu tekrar üretme ve izleme",
      "kurumsal ihtiyacı ayrı bağlama."
    ],
    "boundary": "Yazılım destek kaydı; genel kurumsal ihtiyaç girişi NextVoice’dur.",
    "handoff": "Uygulama hatasını teknik biletle takip et; ihtiyaç sürüyorsa kullanıcı izniyle NextVoice bağlantısı oluştur.",
    "acceptance": "Uygulama arızası ayrı destek kaydına gitsin; kurum sorunu yanlışlıkla destek kaydında kapatılmasın."
  },
  "layout": "queue",
  "example": {
    "title": "Track a technical support request",
    "action": "Open the support record",
    "sample": [
      {
        "label": "Issue",
        "value": "The sample PDF preview does not open"
      },
      {
        "label": "Affected area",
        "value": "Document viewer"
      },
      {
        "label": "Classification",
        "value": "Technical support"
      }
    ]
  },
  "exampleTr": {
    "title": "Teknik destek talebini izleyin",
    "action": "Destek kaydını aç",
    "sample": [
      {
        "label": "Sorun",
        "value": "Örnek PDF önizlemesi açılmıyor"
      },
      {
        "label": "Etkilenen bölüm",
        "value": "Belge görüntüleyici"
      },
      {
        "label": "Sınıflandırma",
        "value": "Teknik destek"
      }
    ]
  }
} as const satisfies DesignView;
