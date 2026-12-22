import type { DesignView } from '../module-design.types';

export default {
  "name": "NextDevOps",
  "kind": "catalog",
  "family": "transformation-and-delivery",
  "en": {
    "role": "Deployment and rollback",
    "purpose": "Manages deployment, operational evidence, and rollback to a previous release.",
    "functions": [
      "Environment and deployment controls",
      "Version rollback",
      "Operational evidence"
    ],
    "boundary": "Tracks operational changes without taking ownership of code or projects.",
    "handoff": "Tie rollback to a version. If operational indicators fail to recover, return to a safe state and leave human impact assessment to NextResult.",
    "acceptance": "Rehearse installation and rollback using the same pinned versions. Keep deployment and impact statuses separate."
  },
  "tr": {
    "role": "Dağıtım ve geri alma",
    "purpose": "Dağıtımı, işletim kanıtlarını ve önceki sürüme dönme yolunu yönetir.",
    "functions": [
      "Ortam ve dağıtım kontrolü",
      "sürüm geri dönüşü",
      "işletim kanıtı."
    ],
    "boundary": "İşletim değişikliği izi; kod ve proje sahipliğini devralmaz.",
    "handoff": "Geri dönüşü sürümle bağla; işletim sinyali düzelmiyorsa güvenli duruma dön, kişi etkisini NextResult’a bırak.",
    "acceptance": "Kurulum ve geri dönüş aynı sabit sürümlerle prova edilsin; dağıtım ile etki durumu ayrı kalsın."
  },
  "layout": "timeline",
  "example": {
    "title": "Release and rollback",
    "action": "View deployment plan",
    "sample": [
      {
        "label": "Target environment",
        "value": "Isolated test environment"
      },
      {
        "label": "Release candidate",
        "value": "0.4.2-taslak"
      },
      {
        "label": "Rollback",
        "value": "Plan to restore test release 0.4.1"
      }
    ]
  },
  "exampleTr": {
    "title": "Sürüm ve geri dönüş",
    "action": "Dağıtım planını gör",
    "sample": [
      {
        "label": "Hedef ortam",
        "value": "Yalıtılmış test alanı"
      },
      {
        "label": "Sürüm adayı",
        "value": "0.4.2-taslak"
      },
      {
        "label": "Geri dönüş",
        "value": "0.4.1 test sürümü planı"
      }
    ]
  }
} as const satisfies DesignView;
