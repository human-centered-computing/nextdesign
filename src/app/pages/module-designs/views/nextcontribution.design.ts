import type { DesignView } from '../module-design.types';

export default {
  "name": "NextContribution",
  "kind": "catalog",
  "family": "evidence-impact-and-publication",
  "en": {
    "role": "Contribution claims and attribution",
    "purpose": "Lets people claim and attribute their contributions and control visibility.",
    "functions": [
      "Declare a contribution",
      "Attribution and consent",
      "Withdrawal and appeal"
    ],
    "boundary": "Keeps contribution and visibility history. It does not automatically judge the worth of the work or the person.",
    "handoff": "People confirm their own contribution. Visibility changes do not prove effectiveness or ownership.",
    "acceptance": "Let people confirm their own contributions. Enforce revocation of visibility or sharing, and do not bypass human approval."
  },
  "tr": {
    "role": "Katkı beyanı ve atıf",
    "purpose": "Kişinin katkısını beyan etmesini, atfını ve görünürlük tercihini yönetmesini sağlar.",
    "functions": [
      "Katkı beyanı",
      "atıf ve rıza",
      "geri çekme ve itiraz."
    ],
    "boundary": "Katkı ve görünürlük geçmişi; işin veya insanın değeri hakkında otomatik hüküm değil.",
    "handoff": "Kişi kendi katkısını doğrular; görünürlüğü değiştirmek katkının etkinlik veya mülkiyet kanıtı değildir.",
    "acceptance": "Kişi kendi katkısını doğrulasın; görünürlük veya paylaşım iptali uygulansın ve insan onayı atlanmasın."
  },
  "layout": "record",
  "example": {
    "title": "Declare your contribution and visibility",
    "action": "Open the contribution statement",
    "sample": [
      {
        "label": "Contribution",
        "value": "Suggest a printed announcement option"
      },
      {
        "label": "Declaration status",
        "value": "Not confirmed by the contributor"
      },
      {
        "label": "Visibility",
        "value": "Sharing permission pending"
      }
    ]
  },
  "exampleTr": {
    "title": "Katkınızı ve görünürlüğünü belirleyin",
    "action": "Katkı beyanını aç",
    "sample": [
      {
        "label": "Katkı",
        "value": "Basılı duyuru seçeneği önerisi"
      },
      {
        "label": "Beyan durumu",
        "value": "Katkı sahibi doğrulamadı"
      },
      {
        "label": "Görünürlük",
        "value": "Paylaşım izni bekleniyor"
      }
    ]
  }
} as const satisfies DesignView;
