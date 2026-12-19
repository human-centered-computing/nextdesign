import type { DesignView } from '../module-design.types';

export default {
  "name": "NextLifeCoin",
  "kind": "catalog",
  "family": "evidence-impact-and-publication",
  "en": {
    "role": "Symbolic contribution recognition",
    "purpose": "Symbolically recognizes human contributions without conferring payment or access rights.",
    "functions": [
      "Symbolic recognition and consent",
      "Appeals and visibility",
      "Clarify that recognition confers no payments or rights"
    ],
    "boundary": "Pilot concept. NextContribution holds contribution records; NextLedger holds receipts.",
    "handoff": "Base symbolic recognition on assessment, not on hours worked. It does not imply payment or transfer of economic value.",
    "acceptance": "Do not present contribution recognition as money, a transferable asset, or a benefit owed. Keep appeals and human approval available."
  },
  "tr": {
    "role": "Sembolik katkı takdiri",
    "purpose": "İnsan katkısını sembolik olarak tanır; ödeme veya erişim yetkisi sağlamaz.",
    "functions": [
      "Sembolik takdir ve rıza",
      "itiraz ve görünürlük",
      "ödeme veya yetki olmadığını işaretleme."
    ],
    "boundary": "Pilot kavram; asıl katkı NextContribution, makbuz NextLedger.",
    "handoff": "Sembolik tanıma değerlendirmeye bağlı; gerçek ekonomik ödeme/transfer veya katkıyı saatle ölçme anlamı yükleme.",
    "acceptance": "Katkı tanıması para, transfer edilebilir varlık veya hak ediş olarak gösterilmesin; itiraz ve insan onayı açık olsun."
  },
  "layout": "record",
  "example": {
    "title": "Symbolic contribution recognition",
    "action": "Review recognition proposal",
    "sample": [
      {
        "label": "Contribution proposal",
        "value": "Suggested accessible language for applications"
      },
      {
        "label": "Consent and visibility",
        "value": "Proposed internal display; appeals remain open"
      },
      {
        "label": "Scope",
        "value": "Symbolic pilot, with no payments, transfers, or authority"
      }
    ]
  },
  "exampleTr": {
    "title": "Sembolik katkı takdiri",
    "action": "Takdir önerisini incele",
    "sample": [
      {
        "label": "Katkı önerisi",
        "value": "Erişilebilir başvuru dili önerisi"
      },
      {
        "label": "Rıza ve görünürlük",
        "value": "Kurum içinde gösterim önerisi; itiraz açık"
      },
      {
        "label": "Kapsam",
        "value": "Sembolik pilot; ödeme, transfer ve yetki yok"
      }
    ]
  }
} as const satisfies DesignView;
