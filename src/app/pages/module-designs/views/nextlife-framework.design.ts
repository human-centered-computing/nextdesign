import type { DesignView } from '../module-design.types';

export default {
  "name": "NextLife-Framework",
  "kind": "additional",
  "family": "workspace",
  "en": {
    "role": "Shared framework and module contracts",
    "purpose": "Defines shared module contracts and version compatibility.",
    "functions": [
      "Track module contracts",
      "Compatibility review",
      "Migration planning"
    ],
    "boundary": "Framework contracts, not a runnable product service.",
    "handoff": "If versions are incompatible, first identify the owner and rollback path.",
    "acceptance": "When a contract changes, show the affected module and rollback path separately."
  },
  "tr": {
    "role": "Ortak çatı ve modül sözleşmeleri",
    "purpose": "Modüllerin ortak sözleşmelerini ve sürümler arası uyumluluğu tanımlar.",
    "functions": [
      "Modül sözleşmelerini izleme",
      "Uyumluluk incelemesi",
      "Geçiş planı."
    ],
    "boundary": "Çatı sözleşmeleri; ürünün çalıştırılabilir servisi değildir.",
    "handoff": "Sürüm uyumsuzsa önce sahip ve geri dönüş yolu belirlenir.",
    "acceptance": "Sözleşme değişince etkilenen modül ve geri dönüş yolu ayrı görünsün."
  },
  "layout": "compare",
  "example": {
    "title": "Contracts and compatibility",
    "action": "Preview compatibility",
    "sample": [
      {
        "label": "Contract",
        "value": "Module health response v2"
      },
      {
        "label": "Change",
        "value": "New status field"
      },
      {
        "label": "Migration",
        "value": "Read both v1 and v2"
      }
    ]
  },
  "exampleTr": {
    "title": "Sözleşme ve uyumluluk",
    "action": "Uyumluluk önizlemesi",
    "sample": [
      {
        "label": "Sözleşme",
        "value": "Modül sağlık cevabı v2"
      },
      {
        "label": "Değişiklik",
        "value": "Yeni durum alanı"
      },
      {
        "label": "Geçiş",
        "value": "v1 ve v2 birlikte okunur"
      }
    ]
  }
} as const satisfies DesignView;
