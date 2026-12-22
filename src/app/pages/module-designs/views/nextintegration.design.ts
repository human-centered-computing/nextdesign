import type { DesignView } from '../module-design.types';

export default {
  "name": "NextIntegration",
  "kind": "catalog",
  "family": "data-and-knowledge",
  "en": {
    "role": "System integration",
    "purpose": "Maps fields between systems and tracks whether the recipient accepts a transfer.",
    "functions": [
      "Map fields and identities",
      "Confirm acceptance by recipient",
      "Retry and error queue"
    ],
    "boundary": "Owns the connection and transfer contract, not the source record or business decision.",
    "handoff": "Do not mark delivery complete until the recipient accepts the same event and revision. Retry without processing it twice.",
    "acceptance": "A repeated event must yield just one result. Show the recipient's rejection at the source."
  },
  "tr": {
    "role": "Sistemleri birbirine bağlama",
    "purpose": "Sistemlerin alanlarını eşler ve aktarımın alıcı tarafından kabulünü izler.",
    "functions": [
      "Alan ve kimlik eşleme",
      "alıcı kabulü",
      "tekrar ve hata kuyruğu."
    ],
    "boundary": "Bağlantı ve aktarım sözleşmesi; kaynak kaydını veya iş kararını sahiplenmez.",
    "handoff": "Alıcı aynı olay ve revizyonu kabul etmeden teslim kaydı düşme; çift işlem yerine idempotent tekrar.",
    "acceptance": "Aynı olay yinelendiğinde tek sonuç oluşsun; alıcının reddi kaynakta açık bir durum üretsin."
  },
  "layout": "steps",
  "example": {
    "title": "Connections and field mapping",
    "action": "Preview mapping",
    "sample": [
      {
        "label": "Connection",
        "value": "Demo room inventory"
      },
      {
        "label": "Field mapping",
        "value": "oda_kodu → salon_kodu"
      },
      {
        "label": "Delivery status",
        "value": "Awaiting simulated receipt confirmation"
      }
    ]
  },
  "exampleTr": {
    "title": "Bağlantı ve alan eşleme",
    "action": "Eşlemeyi önizle",
    "sample": [
      {
        "label": "Bağlantı",
        "value": "Deneme salon envanteri"
      },
      {
        "label": "Alan eşleme",
        "value": "oda_kodu → salon_kodu"
      },
      {
        "label": "Teslim durumu",
        "value": "Alındı teyidi simülasyonu bekliyor"
      }
    ]
  }
} as const satisfies DesignView;
