import type { DesignView } from '../module-design.types';

export default {
  "name": "NextID",
  "kind": "catalog",
  "family": "identity-and-control",
  "en": {
    "role": "Multiple accounts, one sign-in",
    "purpose": "Manages sessions and lets people switch between authorized accounts with one sign-in.",
    "functions": [
      "Authentication",
      "Institutional context",
      "Session renewal or revocation"
    ],
    "boundary": "Manages credentials, sessions, and account references, not a person's entire life record.",
    "handoff": "If identity cannot be verified, do not open case data. If anonymous access is allowed, return to the start without assuming new permissions.",
    "acceptance": "After revoking a session or switching institutions, the old session must not be able to read protected records."
  },
  "tr": {
    "role": "Çok hesap, tek giriş",
    "purpose": "Tek girişle yetkili hesaplar arasında geçişi ve oturumu yönetir.",
    "functions": [
      "Kimlik doğrulama",
      "kurum bağlamı",
      "oturum yenileme veya iptal."
    ],
    "boundary": "Kimlik bilgileri, oturum ve hesap referansları; kişinin tüm yaşam kayıtları değil.",
    "handoff": "Kimlik doğrulanamazsa vaka verisi açılmaz; anonim kanal izinliyse yeni bir yetki varsaymadan girişe dön.",
    "acceptance": "Oturum iptali ve kurum değişiminden sonra eski oturumla korunan kayıt okunamasın."
  },
  "layout": "record",
  "example": {
    "title": "Identity and sessions",
    "action": "Review session details",
    "sample": [
      {
        "label": "Identity source",
        "value": "Demo University identity realm"
      },
      {
        "label": "Session type",
        "value": "Simulated browser session"
      },
      {
        "label": "Verification method",
        "value": "Password and second step"
      }
    ]
  },
  "exampleTr": {
    "title": "Kimlik ve oturumlar",
    "action": "Oturum ayrıntısını incele",
    "sample": [
      {
        "label": "Kimlik kaynağı",
        "value": "Deneme Üniversitesi kimlik alanı"
      },
      {
        "label": "Oturum türü",
        "value": "Kurgusal tarayıcı oturumu"
      },
      {
        "label": "Doğrulama yöntemi",
        "value": "Parola ve ikinci adım"
      }
    ]
  }
} as const satisfies DesignView;
