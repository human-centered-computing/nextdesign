import type { DesignView } from '../module-design.types';

export default {
  "name": "NextVoice",
  "kind": "catalog",
  "family": "human-entry-and-participation",
  "en": {
    "role": "Needs and feedback",
    "purpose": "Records a need or feedback in the person’s own words without opening a project automatically.",
    "functions": [
      "Keep the person's original words",
      "Classify information, work, and needs",
      "Respond and reopen"
    ],
    "boundary": "Keeps original feedback, its status, and authorized follow-up. Tasks belong to NextTask, projects to NextProject, and impact measurement to NextResult.",
    "handoff": "Keep the person's words intact. Do not start a project automatically before verifying whether the issue concerns information, operations, or a structural need.",
    "acceptance": "Preserve the person's original wording and correction history. Direct help must not require creating a project."
  },
  "tr": {
    "role": "İhtiyaç ve geri bildirim",
    "purpose": "İhtiyacı veya geri bildirimi kişinin kendi sözleriyle kaydeder; otomatik proje açmaz.",
    "functions": [
      "Kişinin özgün sözü",
      "bilgi/iş/ihtiyaç sınıflandırması",
      "yanıt ve yeniden açma."
    ],
    "boundary": "Özgün geri bildirim, izleme ve yetkili takip; görev NextTask, proje NextProject, fayda ölçümü NextResult.",
    "handoff": "Kişinin sözü saklanır; bilgi, operasyon ya da yapısal ihtiyaç doğrulanmadan otomatik proje yok.",
    "acceptance": "Kişinin özgün ifadesi ve düzeltme geçmişi korunsun; doğrudan yardım proje açmayı gerektirmesin."
  },
  "layout": "record",
  "example": {
    "title": "Describe your need in your own words",
    "action": "Preview the feedback",
    "sample": [
      {
        "label": "Need",
        "value": "Announce study-space hours"
      },
      {
        "label": "Affected process",
        "value": "Library access"
      },
      {
        "label": "Record type",
        "value": "Feedback containing no personal data"
      }
    ]
  },
  "exampleTr": {
    "title": "İhtiyacınızı kendi sözlerinizle anlatın",
    "action": "Bildirimi önizle",
    "sample": [
      {
        "label": "İhtiyaç",
        "value": "Etüt alanı saatlerinin duyurulması"
      },
      {
        "label": "Etkilenen süreç",
        "value": "Kütüphaneye erişim"
      },
      {
        "label": "Kayıt türü",
        "value": "Kişisel veri içermeyen görüş"
      }
    ]
  }
} as const satisfies DesignView;
