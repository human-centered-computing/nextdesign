import type { DesignView } from '../module-design.types';

export default {
  "name": "NextEthics",
  "kind": "catalog",
  "family": "ai-and-governance",
  "en": {
    "role": "Ethical rules and limits",
    "purpose": "Sets ethical principles and the limits of exceptions; core safeguards cannot be bypassed.",
    "functions": [
      "Ethical principles and effective versions",
      "Review exceptions",
      "Maintain baseline safeguards"
    ],
    "boundary": "Links ethical cases and decisions. Formal authority remains with authorized people or councils.",
    "handoff": "Turn ambiguous norms into explicit ethical questions. Do not exceed case-specific permissions before the rule takes effect.",
    "acceptance": "Show the policy version and reasons for exceptions. Institutional settings cannot weaken baseline protections."
  },
  "tr": {
    "role": "Etik kurallar ve sınırlar",
    "purpose": "Etik ilkeleri ve istisna sınırlarını tanımlar; temel korumaların aşılmasını önler.",
    "functions": [
      "Etik ilke ve yürürlük izi",
      "istisna sorusu",
      "taban korumayı zayıflatmama."
    ],
    "boundary": "Etik vaka ve karar bağlantısı; resmi karar yetkili insanda/kurulda.",
    "handoff": "Belirsiz normu açık etik soruya çevir; yürürlüğe bağlanmadan özel vaka iznini aşma.",
    "acceptance": "Politika sürümü ve istisna gerekçesi görülsün; kurum ayarı temel korumaları zayıflatamasın."
  },
  "layout": "record",
  "example": {
    "title": "Ethical rules and exceptions",
    "action": "Open draft rule",
    "sample": [
      {
        "label": "Rule",
        "value": "AI does not make decisions"
      },
      {
        "label": "Version history",
        "value": "Draft proposal ET-01"
      },
      {
        "label": "Limit on exceptions",
        "value": "Baseline safeguards cannot be weakened"
      }
    ]
  },
  "exampleTr": {
    "title": "Etik kural ve istisnalar",
    "action": "Kural taslağını aç",
    "sample": [
      {
        "label": "Kural",
        "value": "Yapay zekâ karar vermez"
      },
      {
        "label": "Sürüm izi",
        "value": "Öneri taslağı ET-01"
      },
      {
        "label": "İstisna sınırı",
        "value": "Temel koruma azaltılamaz"
      }
    ]
  }
} as const satisfies DesignView;
