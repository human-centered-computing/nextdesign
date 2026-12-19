import type { DesignView } from '../module-design.types';

export default {
  "name": "NextHuman",
  "kind": "catalog",
  "family": "ai-and-governance",
  "en": {
    "role": "Human impact review",
    "purpose": "Examines who benefits from a solution and who bears additional burdens.",
    "functions": [
      "Assess human impact",
      "Identify who bears the burden",
      "Reopen for review"
    ],
    "boundary": "Records human-centered checks and assessments. It does not run models or grant approvals.",
    "handoff": "Review human impact and access to appeals. This does not substitute for authorized project execution or model recommendations.",
    "acceptance": "Tie human decisions to explicit records. Block access to others' assessments and prevent automatic approval."
  },
  "tr": {
    "role": "İnsan etkisini inceleme",
    "purpose": "Çözümün kime yarar sağladığını, kime ek yük getirdiğini inceler.",
    "functions": [
      "İnsan etkisi incelemesi",
      "kimin yük taşıdığını sorma",
      "tekrar inceleme."
    ],
    "boundary": "İnsan merkezli kontrol ve değerlendirme izi; model çalıştırmaz veya onay vermez.",
    "handoff": "İnsan etkisi ve itiraz erişimini incele; yetkili proje yürütümü veya model önerisi yerine geçmez.",
    "acceptance": "İnsan kararı açıkça kayda bağlansın; başka kullanıcıya ait değerlendirme ve otomatik onay engellensin."
  },
  "layout": "compare",
  "example": {
    "title": "Human impact",
    "action": "Review impact card",
    "sample": [
      {
        "label": "Change",
        "value": "Replacing a paper form with a digital application"
      },
      {
        "label": "Potential burden",
        "value": "An extra step for people with limited access"
      },
      {
        "label": "Reassessment",
        "value": "Compare a phone support option"
      }
    ]
  },
  "exampleTr": {
    "title": "İnsan üzerindeki etki",
    "action": "Etki kartını incele",
    "sample": [
      {
        "label": "Değişiklik",
        "value": "Basılı formun dijital başvuruya dönüşümü"
      },
      {
        "label": "Olası yük",
        "value": "Erişimi sınırlı olanlar için ek adım"
      },
      {
        "label": "Yeniden inceleme",
        "value": "Telefonla destek seçeneğini karşılaştır"
      }
    ]
  }
} as const satisfies DesignView;
