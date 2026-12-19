import type { DesignView } from '../module-design.types';

export default {
  "name": "NextRole",
  "kind": "catalog",
  "family": "identity-and-control",
  "en": {
    "role": "Roles and permissions",
    "purpose": "Determines who can perform each action within an institution.",
    "functions": [
      "Map roles to actions",
      "Check scope and revision",
      "Explain why access was denied"
    ],
    "boundary": "Owns role and permission assignments and policy. NextID owns identity, and NextOrg owns institutional membership.",
    "handoff": "The server verifies the role at the point of handoff. If the role is lost, preserve the draft and block submission.",
    "acceptance": "Reject submissions from a stale screen after permission is revoked. Keep the personal draft and explain the rejection."
  },
  "tr": {
    "role": "Rol ve yetki yönetimi",
    "purpose": "Kimin, hangi kurumda, hangi işlemi yapabileceğini belirler.",
    "functions": [
      "Rol–eylem eşleme",
      "kapsam ve revizyon kontrolü",
      "izin reddi gerekçesi."
    ],
    "boundary": "Rol/izin ataması ve politika; kimlik NextID, kurumsal üyelik NextOrg.",
    "handoff": "Sunucu geçiş anındaki rolü doğrular; rol kaybında taslağı koru ama gönderimi durdur.",
    "acceptance": "İzin kaldırıldığında eski ekrandan gönderim reddedilsin; kişisel taslak korunup ret gerekçesi gösterilsin."
  },
  "layout": "table",
  "example": {
    "title": "View the scope of access",
    "action": "View access rationale",
    "sample": [
      {
        "label": "Scope",
        "value": "Spring Workshop drafts"
      },
      {
        "label": "Access",
        "value": "Read allowed; write suspended"
      },
      {
        "label": "Reason",
        "value": "Unit assignment ended"
      }
    ]
  },
  "exampleTr": {
    "title": "Yetkinin kapsamını görün",
    "action": "Yetki gerekçesini aç",
    "sample": [
      {
        "label": "Kapsam",
        "value": "Bahar Atölyesi taslakları"
      },
      {
        "label": "Yetki",
        "value": "Okuma var; yazma askıda"
      },
      {
        "label": "Gerekçe",
        "value": "Birim görevlendirmesi sona erdi"
      }
    ]
  }
} as const satisfies DesignView;
