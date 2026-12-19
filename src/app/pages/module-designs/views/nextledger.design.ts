import type { DesignView } from '../module-design.types';

export default {
  "name": "NextLedger",
  "kind": "catalog",
  "family": "evidence-impact-and-publication",
  "en": {
    "role": "Verifiable record trail",
    "purpose": "Lets people verify record digests later without including personal content.",
    "functions": [
      "Digest commitment",
      "Verification records",
      "Exclude personal content"
    ],
    "boundary": "Keeps a shared integrity trail. The source module retains the document and the assessment of its contribution.",
    "handoff": "If needed, keep only the verification digest or reference. A ledger does not legitimize personal content or a flawed decision.",
    "acceptance": "Verify that the local reference returns the same digest. Do not write sensitive records to the ledger or assume write access."
  },
  "tr": {
    "role": "Doğrulanabilir kayıt izi",
    "purpose": "Kişisel içeriği eklemeden kayıt özetinin sonradan doğrulanabilmesini sağlar.",
    "functions": [
      "Özet taahhüdü",
      "doğrulama kaydı",
      "kişisel içerik dışlama."
    ],
    "boundary": "Paylaşılan bütünlük izi; asıl belge ve katkı değeri kaynak modülde.",
    "handoff": "Gerekli ise yalnız ispat özeti/bağ kaydet; kişisel içerik veya hatalı karar zincirle meşru olmaz.",
    "acceptance": "Yerelde doğrulama referansı aynı özeti versin; hassas kayıtlar deftere yazılmasın; yazma yetkisi varsayılmasın."
  },
  "layout": "record",
  "example": {
    "title": "Review the verification summary",
    "action": "Open the verification summary",
    "sample": [
      {
        "label": "Record subject",
        "value": "Announcement draft revision"
      },
      {
        "label": "Evidence summary",
        "value": "Illustrative digest, not a real transaction"
      },
      {
        "label": "Content boundary",
        "value": "No personal data or document content"
      }
    ]
  },
  "exampleTr": {
    "title": "Doğrulama özetini inceleyin",
    "action": "Doğrulama özetini aç",
    "sample": [
      {
        "label": "Kayıt konusu",
        "value": "Duyuru taslağı sürümü"
      },
      {
        "label": "Kanıt özeti",
        "value": "Temsili özet; gerçek işlem kaydı değil"
      },
      {
        "label": "İçerik sınırı",
        "value": "Kişisel veri ve belge içeriği yok"
      }
    ]
  }
} as const satisfies DesignView;
