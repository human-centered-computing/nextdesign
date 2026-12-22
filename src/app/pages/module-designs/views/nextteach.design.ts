import type { DesignView } from '../module-design.types';

export default {
  "name": "NextTeach",
  "kind": "catalog",
  "family": "domain-applications",
  "en": {
    "role": "Personalized learning",
    "purpose": "Offers a learning path based on knowledge gaps and checks what the person learned.",
    "functions": [
      "Personalized topics",
      "Examples and exercises",
      "Verify learning separately"
    ],
    "boundary": "Learning content and methods, not an official competency or achievement record.",
    "handoff": "Offer learning support without making it a prerequisite for accessible help or appeals.",
    "acceptance": "Let each person proceed according to their goal and pace. Do not report sample output as a learning outcome."
  },
  "tr": {
    "role": "Kişiye göre öğrenme",
    "purpose": "Kişinin bilgi açığına göre öğrenme yolu sunar ve öğrenilenleri teyit eder.",
    "functions": [
      "Kişiye uygun konu",
      "örnek ve alıştırma",
      "öğrendiğini ayrı teyit."
    ],
    "boundary": "Eğitim içeriği ve öğrenme yöntemi; resmi yetkinlik/başarı kaydı değil.",
    "handoff": "Kişiye öğrenme desteği teklif et; erişilebilir yardım ve itiraz için bunu önkoşul yapma.",
    "acceptance": "Kişi hedefi ve öğrenme hızına göre ilerlesin; örnek çıktı öğrenme kazanımıymış gibi raporlanmasın."
  },
  "layout": "steps",
  "example": {
    "title": "Personalized learning",
    "action": "View exercise",
    "sample": [
      {
        "label": "Topic",
        "value": "Map a workflow"
      },
      {
        "label": "Exercise",
        "value": "Mark repeated steps in a three-step application"
      },
      {
        "label": "Learning verification",
        "value": "Apply the skill independently to a new example"
      }
    ]
  },
  "exampleTr": {
    "title": "Kişiye uygun öğrenme",
    "action": "Alıştırmayı gör",
    "sample": [
      {
        "label": "Konu",
        "value": "Bir iş akışını haritalandırma"
      },
      {
        "label": "Alıştırma",
        "value": "Üç adımlı başvuruda tekrarları işaretle"
      },
      {
        "label": "Öğrenme teyidi",
        "value": "Yeni örnekte bağımsız uygulama"
      }
    ]
  }
} as const satisfies DesignView;
