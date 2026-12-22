import type { DesignView } from '../module-design.types';

export default {
  "name": "NextEvidence",
  "kind": "catalog",
  "family": "evidence-impact-and-publication",
  "en": {
    "role": "Evidence and version tracking",
    "purpose": "Records evidence type, provenance, and versions and limits sharing by permission.",
    "functions": [
      "Evidence IDs and revisions",
      "Distinguish findings, plans, and references",
      "Restrict sharing"
    ],
    "boundary": "Evidence references and access controls. The owner retains the raw source when needed.",
    "handoff": "Distinguish evidence from plans. Return unsupported claims for further analysis and do not expose raw content to everyone.",
    "acceptance": "Check evidence provenance and revision. Do not expose previews or sharing links without permission."
  },
  "tr": {
    "role": "Kanıt ve sürüm takibi",
    "purpose": "Kanıtın türünü, kaynağını ve sürümünü kaydeder; paylaşımı izinle sınırlar.",
    "functions": [
      "Kanıt kimliği ve revizyon",
      "bulgu/plan/referans ayrımı",
      "kısıtlı paylaşım."
    ],
    "boundary": "Kanıt kaydı refs/erişim; ham kaynak gerekli olduğunda sahibinde.",
    "handoff": "Kanıt ve planı ayır; dayanaksız iddia yeniden analize döner, ham içerik herkese açılmaz.",
    "acceptance": "Kanıt kaynağı ve revizyonu kontrol edilsin; erişim izni olmayan kişiye önizleme veya paylaşım bağlantısı açılmasın."
  },
  "layout": "record",
  "example": {
    "title": "Evidence type and revision",
    "action": "Review evidence record",
    "sample": [
      {
        "label": "Evidence ID",
        "value": "EV-017 · r2"
      },
      {
        "label": "Type",
        "value": "Measurement plan, not a verified finding"
      },
      {
        "label": "Sharing scope",
        "value": "Project review team"
      }
    ]
  },
  "exampleTr": {
    "title": "Kanıt türü ve revizyon",
    "action": "Kanıt kaydını incele",
    "sample": [
      {
        "label": "Kanıt kimliği",
        "value": "EV-017 · r2"
      },
      {
        "label": "Tür",
        "value": "Ölçüm planı; doğrulanmış bulgu değil"
      },
      {
        "label": "Paylaşım kapsamı",
        "value": "Proje inceleme ekibi"
      }
    ]
  }
} as const satisfies DesignView;
