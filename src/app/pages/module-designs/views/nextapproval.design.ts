import type { DesignView } from '../module-design.types';

export default {
  "name": "NextApproval",
  "kind": "catalog",
  "family": "ai-and-governance",
  "en": {
    "role": "Authorized human approval",
    "purpose": "Documents which revision an authorized person approved or rejected and why.",
    "functions": [
      "Review and decision owner",
      "Reasoned approval for the exact revision",
      "Revocation and renewed approval"
    ],
    "boundary": "Keeps the approval record. It is neither the decision maker nor the owner of the authorization policy.",
    "handoff": "Bind the decision maker to the exact revision. Request new approval when scope changes or permission is withdrawn.",
    "acceptance": "Let authorized people approve only the complete revision. A new revision does not inherit earlier approval."
  },
  "tr": {
    "role": "Yetkili insan onayı",
    "purpose": "Yetkili insanın hangi sürümü neden onayladığını veya reddettiğini belgeler.",
    "functions": [
      "İnceleme ve karar sahibi",
      "exact revizyona gerekçeli onay",
      "iptal ve yeniden onay."
    ],
    "boundary": "Onay kaydı; kararı veren kişi veya yetki politikasının sahibi değil.",
    "handoff": "Karar vereni ve exact revizyonu bağla; değişen kapsam ya da çekilen izin altında yeniden onay iste.",
    "acceptance": "Yetkili insan yalnız tam revizyonu onaylayabilsin; yeni revizyon önceki onayı devralmasın."
  },
  "layout": "record",
  "example": {
    "title": "See what you are deciding",
    "action": "Open the decision card",
    "sample": [
      {
        "label": "Approval subject",
        "value": "Draft study-space hours announcement"
      },
      {
        "label": "Revision under review",
        "value": "Draft 0.2"
      },
      {
        "label": "Decision status",
        "value": "Example only, no decision made"
      }
    ]
  },
  "exampleTr": {
    "title": "Ne hakkında karar verdiğinizi görün",
    "action": "Karar kartını aç",
    "sample": [
      {
        "label": "Onay konusu",
        "value": "Etüt saatleri duyuru taslağı"
      },
      {
        "label": "İncelenen sürüm",
        "value": "Taslak 0.2"
      },
      {
        "label": "Karar durumu",
        "value": "Örnek; karar verilmedi"
      }
    ]
  }
} as const satisfies DesignView;
