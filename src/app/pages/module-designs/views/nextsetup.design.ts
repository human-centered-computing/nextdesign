import type { DesignView } from '../module-design.types';

export default {
  "name": "NextSetup",
  "kind": "catalog",
  "family": "identity-and-control",
  "en": {
    "role": "Installation and module readiness",
    "purpose": "Manages installation, health checks, and rollback plans.",
    "functions": [
      "Installation inventory",
      "Pinned plans and health checks",
      "Rollbacks"
    ],
    "boundary": "Installation tasks and module lifecycle. NextConfig owns institution settings; NextMonitor owns monitoring.",
    "handoff": "Do not enable a module without installation approval, a pinned version, and a rollback plan. A green status does not grant permission to work.",
    "acceptance": "Show installed, visible in menu, and healthy as separate states. Do not activate without user approval."
  },
  "tr": {
    "role": "Kurulum ve modül hazırlığı",
    "purpose": "Modüllerin kurulumunu, sağlık kontrolünü ve geri alma planını yönetir.",
    "functions": [
      "Kurulum envanteri",
      "pinli plan ve sağlık kontrolü",
      "geri alma."
    ],
    "boundary": "Kurulum görevi ve yaşam döngüsü; kurum ayarı NextConfig, gözlem NextMonitor.",
    "handoff": "Kurulum onayı, pin ve geri dönüş planı olmadan modül açma; yeşil durum iş yetkisi vermez.",
    "acceptance": "Kurulu, menüde ve sağlıklı durumları ayrı doğru gösterilsin; kullanıcı onayı olmadan etkinleşmesin."
  },
  "layout": "steps",
  "example": {
    "title": "Installation plan and health",
    "action": "Review installation plan",
    "sample": [
      {
        "label": "Installation candidate",
        "value": "NextCatalog preview package"
      },
      {
        "label": "Pinned version",
        "value": "0.3.0-taslak"
      },
      {
        "label": "Rollback",
        "value": "Plan to restore the previous test profile"
      }
    ]
  },
  "exampleTr": {
    "title": "Kurulum planı ve sağlık",
    "action": "Kurulum planını incele",
    "sample": [
      {
        "label": "Kurulum adayı",
        "value": "NextCatalog önizleme paketi"
      },
      {
        "label": "Sürüm kilidi",
        "value": "0.3.0-taslak"
      },
      {
        "label": "Geri alma",
        "value": "Önceki test profiline dönüş planı"
      }
    ]
  }
} as const satisfies DesignView;
