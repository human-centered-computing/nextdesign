import type { DesignView } from '../module-design.types';

export default {
  "name": "NextVoiceResponse",
  "kind": "catalog",
  "family": "human-entry-and-participation",
  "en": {
    "role": "Responses and reconsideration",
    "purpose": "Lets people see the response, request a correction, or reopen their report.",
    "functions": [
      "Staff response",
      "Correction or withdrawal by the person",
      "Independent review referral"
    ],
    "boundary": "The NextVoice staff workspace. It does not alter the person's original statement.",
    "handoff": "The recipient can correct or reopen a response. Staff cannot confirm the outcome on the person's behalf.",
    "acceptance": "Show the applicant the response and its revision in the same record. A response must not close off their right to appeal."
  },
  "tr": {
    "role": "Yanıt ve yeniden inceleme",
    "purpose": "Kişinin yanıtı görmesini, düzeltme istemesini veya kaydı yeniden açmasını sağlar.",
    "functions": [
      "Temsilci yanıtı",
      "kişi düzeltmesi/geri çekmesi",
      "bağımsız incelemeye yönlendirme."
    ],
    "boundary": "NextVoice’un temsilci çalışma alanı; özgün ifadeyi değiştirmez.",
    "handoff": "Yanıtı alan kişi düzeltebilir ve yeniden açabilir; personel kişi adına sonucu teyit edemez.",
    "acceptance": "Başvuran yanıtı aynı kayıtta revizyonuyla görsün; yanıt, kişinin itiraz hakkını kapatmasın."
  },
  "layout": "record",
  "example": {
    "title": "See the response and the right to reopen",
    "action": "Open the draft response",
    "sample": [
      {
        "label": "Topic",
        "value": "Feedback on study-space hours"
      },
      {
        "label": "Draft response",
        "value": "Combine the hours in one announcement"
      },
      {
        "label": "Next option",
        "value": "Request a review and explain why"
      }
    ]
  },
  "exampleTr": {
    "title": "Yanıtı ve yeniden açma hakkını görün",
    "action": "Yanıt taslağını aç",
    "sample": [
      {
        "label": "Konu",
        "value": "Etüt saatleri bildirimi"
      },
      {
        "label": "Taslak yanıt",
        "value": "Saatlerin tek bir duyuruda toplanması önerildi"
      },
      {
        "label": "Sonraki seçenek",
        "value": "Gerekçeyle yeniden inceleme isteği"
      }
    ]
  }
} as const satisfies DesignView;
