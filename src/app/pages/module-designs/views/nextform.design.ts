import type { DesignView } from '../module-design.types';

export default {
  "name": "NextForm",
  "kind": "catalog",
  "family": "human-entry-and-participation",
  "en": {
    "role": "Accessible digital forms",
    "purpose": "Provides accessible forms and preserves the author’s draft during validation.",
    "functions": [
      "Accessible forms and previews",
      "Validation and draft preservation",
      "Alternative submission"
    ],
    "boundary": "Owns the form schema and submission record. It does not decide the institution's outcome on an application.",
    "handoff": "If a person cannot complete a field, offer another submission channel without blocking the process. A form submission is not a project.",
    "acceptance": "Reject submissions from outdated forms, retain valid fields in the draft, and never turn sample data into a real submission."
  },
  "tr": {
    "role": "Erişilebilir dijital formlar",
    "purpose": "Erişilebilir formlar sunar ve doğrulama sırasında kişinin taslağını korur.",
    "functions": [
      "Erişilebilir form ve önizleme",
      "doğrulama ve taslak koruma",
      "alternatif başvuru."
    ],
    "boundary": "Form şeması ve gönderim kaydı; başvurunun kurumsal hükmünü vermez.",
    "handoff": "İnsan alanı dolduramadıysa süreci durdurmadan alternatif kanal ver; form gönderimi proje değil.",
    "acceptance": "Eski form sürümüyle iletim reddedilsin; geçerli alanlar taslakta korunsun ve örnek veri gerçek gönderime dönüşmesin."
  },
  "layout": "steps",
  "example": {
    "title": "Accessible form preview",
    "action": "Preview form",
    "sample": [
      {
        "label": "Form",
        "value": "Demo room request"
      },
      {
        "label": "Field preferences",
        "value": "Room and time slot"
      },
      {
        "label": "Alternative support",
        "value": "Apply through the simulated help desk"
      }
    ]
  },
  "exampleTr": {
    "title": "Erişilebilir form önizlemesi",
    "action": "Formu önizle",
    "sample": [
      {
        "label": "Form",
        "value": "Deneme salon ihtiyacı"
      },
      {
        "label": "Alan tercihleri",
        "value": "Salon ve zaman dilimi"
      },
      {
        "label": "Alternatif destek",
        "value": "Kurgusal destek masası üzerinden başvuru"
      }
    ]
  }
} as const satisfies DesignView;
