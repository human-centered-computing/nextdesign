import type { DesignView } from '../module-design.types';

export default {
  "name": "NextSecurity",
  "kind": "catalog",
  "family": "ai-and-governance",
  "en": {
    "role": "Security risk management",
    "purpose": "Tracks defensive security risks, authorized fixes, and remaining risk.",
    "functions": [
      "Record defensive risks",
      "Authorized fixes and safeguards",
      "Track residual risk"
    ],
    "boundary": "Security assessment records. They do not grant permission to act on production systems.",
    "handoff": "Send defensive findings to the authorized owner. Risk acceptance is not proof of safety or user benefit.",
    "acceptance": "Show scope boundaries and escalation status. Do not expose sensitive operational details in the findings view."
  },
  "tr": {
    "role": "Güvenlik risklerini yönetme",
    "purpose": "Savunma risklerini, yetkili düzeltmeleri ve kalan riski izler.",
    "functions": [
      "Savunma riski kaydı",
      "yetkili düzeltme ve tedbir",
      "artık riski izleme."
    ],
    "boundary": "Güvenlik değerlendirme kaydı; gerçek üretim sisteminde işlem yetkisi vermez.",
    "handoff": "Savunma bulgusu izinli sorumluya gider; risk kabulü güvenliğin veya kullanıcı faydasının kanıtı değildir.",
    "acceptance": "Kapsam sınırları ve olay yükseltmesi izlenebilsin; bulgu ekranı hassas operasyon ayrıntısı sızdırmasın."
  },
  "layout": "table",
  "example": {
    "title": "Defensive risks",
    "action": "Review proposed safeguard",
    "sample": [
      {
        "label": "Risk",
        "value": "Maintenance panel permissions are too broad"
      },
      {
        "label": "Safeguard",
        "value": "Proposed read-only monitoring role"
      },
      {
        "label": "Residual risk",
        "value": "Role change requires human review"
      }
    ]
  },
  "exampleTr": {
    "title": "Savunma riskleri",
    "action": "Tedbir taslağını incele",
    "sample": [
      {
        "label": "Risk",
        "value": "Bakım paneli için gereğinden geniş yetki"
      },
      {
        "label": "Tedbir",
        "value": "Salt okunur izleme rolü önerisi"
      },
      {
        "label": "Artık risk",
        "value": "Rol değişikliği insan incelemesine bağlı"
      }
    ]
  }
} as const satisfies DesignView;
