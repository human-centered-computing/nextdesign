import type { DesignView } from '../module-design.types';

export default {
  "name": "NextHumanCenteredTransformationArchitect",
  "kind": "catalog",
  "family": "transformation-and-delivery",
  "en": {
    "role": "Turning human needs into benefits",
    "purpose": "Defines the human need, facilitates comparison of alternatives, and examines the resulting benefit.",
    "functions": [
      "Frame human needs",
      "Facilitate comparison of alternatives",
      "Ask how people benefit"
    ],
    "boundary": "Expert analysis and methods, not binding authority, licensed professional status, or a personal profile.",
    "handoff": "This is a human role. It considers alternatives and impact together without granting automatic privileges or creating separate data records.",
    "acceptance": "People without software expertise must be able to describe the need and its human impact. Do not require a project or code."
  },
  "tr": {
    "role": "İhtiyacı insan faydasına dönüştürme",
    "purpose": "İnsan ihtiyacını tanımlar, seçenekleri tartıştırır ve elde edilen faydayı sorgular.",
    "functions": [
      "İnsan ihtiyacını çerçeveleme",
      "alternatifleri kolaylaştırma",
      "insan faydasını sorgulama."
    ],
    "boundary": "Uzmanlık analizi ve yöntem; bağlayıcı yetki, lisanslı mesleki statü ya da kişisel profil değil.",
    "handoff": "Bu bir insan rolü: seçenekler ve kişi etkisini birlikte değerlendirir; otomatik imtiyaz/ayrı veri kaydı yaratmaz.",
    "acceptance": "Yazılım uzmanı olmayan kişi ihtiyacı ve insan etkisini tarif edebilsin; proje ya da kod zorunlu olmasın."
  },
  "layout": "steps",
  "example": {
    "title": "From a need to a human benefit",
    "action": "View possible solutions",
    "sample": [
      {
        "label": "Need",
        "value": "Avoid entering the same information in three forms"
      },
      {
        "label": "Alternative",
        "value": "Use one form or simplify the workflow"
      },
      {
        "label": "Benefit metric",
        "value": "Number of fields re-entered per application"
      }
    ]
  },
  "exampleTr": {
    "title": "İhtiyaçtan insan faydasına",
    "action": "Çözüm yollarını gör",
    "sample": [
      {
        "label": "İhtiyaç",
        "value": "Aynı bilgiyi üç forma girmemek"
      },
      {
        "label": "Alternatif",
        "value": "Tek form veya iş akışını sadeleştirme"
      },
      {
        "label": "Fayda ölçütü",
        "value": "Başvuru başına tekrar girilen alan sayısı"
      }
    ]
  }
} as const satisfies DesignView;
