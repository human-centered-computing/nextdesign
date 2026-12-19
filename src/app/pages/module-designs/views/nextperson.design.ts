import type { DesignView } from '../module-design.types';

export default {
  "name": "NextPerson",
  "kind": "catalog",
  "family": "identity-and-control",
  "en": {
    "role": "Personal profiles and preferences",
    "purpose": "Manages personal profiles and preferences without granting access.",
    "functions": [
      "Profile and preferred form of address",
      "Self-service corrections",
      "Separate profile from permissions"
    ],
    "boundary": "Provides the person view and identity mapping. Primary records, such as education or feedback, stay in the relevant module.",
    "handoff": "Keep personal preferences separate from institutional roles. If the person cannot be matched, do not link the case to another identity.",
    "acceptance": "Let people correct their profile without granting new roles or changing someone else's record."
  },
  "tr": {
    "role": "Kişisel profil ve tercihler",
    "purpose": "Kişinin profilini ve tercihlerini yönetir; erişim yetkisi vermez.",
    "functions": [
      "Profil ve hitap tercihi",
      "kişinin kendi düzeltmesi",
      "profil–yetki ayrımı."
    ],
    "boundary": "Kişi görünümü ve eşleme; eğitim/geri bildirim gibi asıl kayıt alan modülünde kalır.",
    "handoff": "Kişinin tercihleri ile kurum rolünü ayır; kişi eşleştirilemiyorsa vakayı başka kimliğe bağlama.",
    "acceptance": "Kişi profilini düzeltebilsin; değişiklik rol yetkisi vermesin ve yanlış kişinin kaydına yansımasın."
  },
  "layout": "record",
  "example": {
    "title": "Your profile and preferences",
    "action": "Preview preferences",
    "sample": [
      {
        "label": "Profile",
        "value": "Demo profile 03"
      },
      {
        "label": "Reading preference",
        "value": "Wide view"
      },
      {
        "label": "Notification preference",
        "value": "Daily summary"
      }
    ]
  },
  "exampleTr": {
    "title": "Profiliniz ve tercihleriniz",
    "action": "Tercihleri önizle",
    "sample": [
      {
        "label": "Profil",
        "value": "Deneme profili 03"
      },
      {
        "label": "Okuma tercihi",
        "value": "Geniş görünüm"
      },
      {
        "label": "Bildirim tercihi",
        "value": "Günlük özet"
      }
    ]
  }
} as const satisfies DesignView;
