import type { DesignView } from '../module-design.types';

export default {
  "name": "NextArchitecture",
  "kind": "catalog",
  "family": "ai-and-governance",
  "en": {
    "role": "Architecture decisions and dependencies",
    "purpose": "Evaluates architecture options, dependencies, and safe rollout plans.",
    "functions": [
      "Dependencies and alternatives",
      "Compatibility decisions",
      "Safe change planning"
    ],
    "boundary": "Architecture decisions and contracts. Product code and approvals remain with their respective owners.",
    "handoff": "Revisit the alternatives when a solution exceeds scale or dependency limits. An architecture diagram does not authorize work.",
    "acceptance": "List affected contracts and rollback plans when dependencies change, and link them to the task owner."
  },
  "tr": {
    "role": "Mimari kararlar ve bağımlılıklar",
    "purpose": "Mimari seçenekleri, bağımlılıkları ve güvenli geçiş planlarını değerlendirir.",
    "functions": [
      "Bağımlılık ve seçenek",
      "uyumluluk kararı",
      "güvenli değişim planı."
    ],
    "boundary": "Mimari karar/kontrat; ürün kodu ve onaylar ilgili sahiplerde.",
    "handoff": "Çözüm ölçek veya bağımlılık sınırını aşıyorsa seçenek kaydı döner; mimari çizim çalışma izni değildir.",
    "acceptance": "Bağımlılık değişiminde etkilenen sözleşmeler ve geri dönüş planı listelensin; görev sahibine bağlansın."
  },
  "layout": "compare",
  "example": {
    "title": "Architecture decision options",
    "action": "Compare options",
    "sample": [
      {
        "label": "Dependency",
        "value": "NextID authentication"
      },
      {
        "label": "Options",
        "value": "Live lookup or authorized caching"
      },
      {
        "label": "Migration rule",
        "value": "Keep the old path open until compatibility is confirmed"
      }
    ]
  },
  "exampleTr": {
    "title": "Mimari karar seçenekleri",
    "action": "Seçenekleri karşılaştır",
    "sample": [
      {
        "label": "Bağımlılık",
        "value": "NextID kimlik doğrulama"
      },
      {
        "label": "Seçenek",
        "value": "Anlık sorgu veya izinli önbellek"
      },
      {
        "label": "Geçiş kuralı",
        "value": "Uyumluluk beklenmeden eski yol kapatılmaz"
      }
    ]
  }
} as const satisfies DesignView;
