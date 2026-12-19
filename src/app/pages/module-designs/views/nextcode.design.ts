import type { DesignView } from '../module-design.types';

export default {
  "name": "NextCode",
  "kind": "catalog",
  "family": "transformation-and-delivery",
  "en": {
    "role": "Code and release management",
    "purpose": "Manages code changes, reviews, and release rollback when needed.",
    "functions": [
      "Code, repositories, and hosting",
      "Change review",
      "Reversible releases"
    ],
    "boundary": "Keeps source code, delivery history, and local Git work. Institution configuration and approval gates are separate.",
    "handoff": "Record the release, review, and hosting. Do not open a coding task if software is unnecessary; without production authorization, keep it as a candidate.",
    "acceptance": "Do not create a repository for a no-code path. When code is needed, show reviewable changes, tests, and authorized handoff separately."
  },
  "tr": {
    "role": "Kod ve sürüm yönetimi",
    "purpose": "Kod değişikliğini, incelemeyi ve gerektiğinde geri alınabilir sürümü yönetir.",
    "functions": [
      "Kod/depo ve barındırma",
      "değişiklik incelemesi",
      "geri dönebilir sürüm."
    ],
    "boundary": "Kaynak kod/teslim izi ve yerel Git işlemi; kurum yapılandırması ve Gates ayrı.",
    "handoff": "Sürüm/inceleme/barındırma kaydı; kod gerekli değilse hiç açma, üretim izni yoksa adayda kal.",
    "acceptance": "Kod gerekmeyen yol depo açmasın; gereken yolda incelenebilir fark, test ve yetkili teslim ayrı gösterilsin."
  },
  "layout": "steps",
  "example": {
    "title": "Review the change and rollback plan",
    "action": "Preview the change",
    "sample": [
      {
        "label": "Component",
        "value": "Schedule card"
      },
      {
        "label": "Check",
        "value": "Display an empty schedule correctly"
      },
      {
        "label": "Rollback",
        "value": "Return to the previous card version"
      }
    ]
  },
  "exampleTr": {
    "title": "Değişikliği ve geri alma yolunu inceleyin",
    "action": "Değişiklik önizlemesini aç",
    "sample": [
      {
        "label": "Bileşen",
        "value": "Saat bilgisi kartı"
      },
      {
        "label": "Kontrol",
        "value": "Boş saat listesini doğru gösterme"
      },
      {
        "label": "Geri alma",
        "value": "Önceki kart sürümüne dönüş"
      }
    ]
  }
} as const satisfies DesignView;
