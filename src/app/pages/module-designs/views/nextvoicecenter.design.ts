import type { DesignView } from '../module-design.types';

export default {
  "name": "NextVoiceCenter",
  "kind": "catalog",
  "family": "human-entry-and-participation",
  "en": {
    "role": "Report review and routing",
    "purpose": "Reviews reports and routes them to the right department with a reason.",
    "functions": [
      "Department triage queue",
      "Reasoned assignment or handoff",
      "Escalate exceptions to an authorized person"
    ],
    "boundary": "The central NextVoice case workspace. It does not create a separate product or primary record.",
    "handoff": "Explain department assignments and make them reversible. Return unauthorized assignments to the center owner.",
    "acceptance": "Center staff can see only requests in their assigned scope. Acceptance or return must not change the original wording."
  },
  "tr": {
    "role": "Bildirimleri inceleme ve yönlendirme",
    "purpose": "Bildirimleri inceler ve gerekçesiyle doğru birime yönlendirir.",
    "functions": [
      "Birim triyaj kuyruğu",
      "gerekçeli atama veya devir",
      "istisnaları yetkili insana çıkarma."
    ],
    "boundary": "NextVoice’un merkezi vaka çalışma alanı; ayrı ürün veya ana kayıt yaratmaz.",
    "handoff": "Birim ataması gerekçeli ve geri alınabilir; yetkisiz atama merkez sahibine geri döner.",
    "acceptance": "Merkez görevlisi yalnız kendi kapsamındaki başvuruyu görsün; kabul/iadede özgün ifade değişmesin."
  },
  "layout": "queue",
  "example": {
    "title": "Review and route feedback",
    "action": "Open the review card",
    "sample": [
      {
        "label": "Topic",
        "value": "Announcing study-space hours"
      },
      {
        "label": "Suggested department",
        "value": "Library services"
      },
      {
        "label": "Stage",
        "value": "Awaiting human review"
      }
    ]
  },
  "exampleTr": {
    "title": "Bildirimi değerlendirin ve yönlendirin",
    "action": "İnceleme kartını aç",
    "sample": [
      {
        "label": "Konu",
        "value": "Etüt saatlerinin duyurulması"
      },
      {
        "label": "Önerilen birim",
        "value": "Kütüphane hizmetleri"
      },
      {
        "label": "Aşama",
        "value": "İnsan incelemesi bekliyor"
      }
    ]
  }
} as const satisfies DesignView;
