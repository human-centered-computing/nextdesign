import type { DesignView } from '../module-design.types';

export default {
  "name": "NextOrg",
  "kind": "catalog",
  "family": "identity-and-control",
  "en": {
    "role": "Institutions and departments",
    "purpose": "Lists departments and routes work to the responsible team.",
    "functions": [
      "Unit directory",
      "Assign the responsible unit",
      "Correct a handover"
    ],
    "boundary": "Owns the record of the institutional structure, not authentication or full personal profiles.",
    "handoff": "If no authorized unit can be found, do not transfer the case. The center lead identifies the correct unit.",
    "acceptance": "Do not hand off the case if no authorized unit is found. After correction, both parties must see the same handoff ID."
  },
  "tr": {
    "role": "Kurum ve birim yönetimi",
    "purpose": "Kurumun birimlerini listeler ve işi doğru sorumlu birime yönlendirir.",
    "functions": [
      "Birim dizini",
      "sorumlu birim atama",
      "devir düzeltilmesi."
    ],
    "boundary": "Kurumsal yapının alan kaydı; kimlik doğrulama veya tüm kişisel profil değil.",
    "handoff": "Yetkili birim bulunamazsa aktarım yapma; merkez sorumlusu doğru birimi belirlesin.",
    "acceptance": "Yetkili birim bulunamadığında devir gerçekleşmesin; düzeltmeden sonra gönderen ve alıcı aynı devir kimliğini görsün."
  },
  "layout": "steps",
  "example": {
    "title": "Units and handovers",
    "action": "Preview handover",
    "sample": [
      {
        "label": "Source unit",
        "value": "Spring Workshops"
      },
      {
        "label": "Destination unit",
        "value": "North Campus Support"
      },
      {
        "label": "Handover status",
        "value": "Awaiting authorized review"
      }
    ]
  },
  "exampleTr": {
    "title": "Birimler ve devirler",
    "action": "Devir önizlemesini aç",
    "sample": [
      {
        "label": "Kaynak birim",
        "value": "Bahar Atölyeleri"
      },
      {
        "label": "Hedef birim",
        "value": "Kuzey Yerleşke Destek"
      },
      {
        "label": "Devir durumu",
        "value": "Yetkili incelemesi bekliyor"
      }
    ]
  }
} as const satisfies DesignView;
