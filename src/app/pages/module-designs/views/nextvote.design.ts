import type { DesignView } from '../module-design.types';

export default {
  "name": "NextVote",
  "kind": "catalog",
  "family": "human-entry-and-participation",
  "en": {
    "role": "Group approval, elections, and surveys",
    "purpose": "Distinguishes binding group approval, elections, and opinion surveys.",
    "functions": [
      "Questions and choices",
      "Eligible participants",
      "Separate minority views from the result"
    ],
    "boundary": "Records and aggregates votes or survey responses. Separate authorization determines whether the result is binding.",
    "handoff": "The distribution of views informs analysis. A majority vote does not extinguish a minority appeal or individual right.",
    "acceptance": "Distinguish an eligible unique vote from a retry. Do not reveal voters' identities through results."
  },
  "tr": {
    "role": "Toplu onay, seçim ve anket",
    "purpose": "Yetkili topluluk onayını, seçimi ve görüş toplama amaçlı anketi birbirinden ayırır.",
    "functions": [
      "Soru ve seçenekler",
      "katılımcı kapsamı",
      "azınlık ve sonuç ayrımı."
    ],
    "boundary": "Oy/anket kaydı ve toplulaştırma; kuralın bağlayıcılığı ayrı yetkide.",
    "handoff": "Görüş dağılımı analiz için sinyal; azınlık itirazı veya bireysel hak çoğunluk oyuyla kapanmaz.",
    "acceptance": "Tekil uygun oy ile tekrar denemesi ayrışsın; sonuç görünümünden oy veren kimliği çıkarılamasın."
  },
  "layout": "compare",
  "example": {
    "title": "See the options and opposing views",
    "action": "Open the sample vote",
    "sample": [
      {
        "label": "Option A",
        "value": "Weekly announcement"
      },
      {
        "label": "Option B",
        "value": "Immediate announcement"
      },
      {
        "label": "Minority view",
        "value": "Keep a printed announcement too"
      }
    ]
  },
  "exampleTr": {
    "title": "Seçenekleri ve karşı görüşleri görün",
    "action": "Oylama örneğini aç",
    "sample": [
      {
        "label": "Seçenek A",
        "value": "Haftalık duyuru"
      },
      {
        "label": "Seçenek B",
        "value": "Anlık duyuru"
      },
      {
        "label": "Azınlık görüşü",
        "value": "Basılı duyuru da kalmalı"
      }
    ]
  }
} as const satisfies DesignView;
