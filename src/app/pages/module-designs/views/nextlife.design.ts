import type { DesignView } from '../module-design.types';

export default {
  "name": "NextLife",
  "kind": "catalog",
  "family": "workspace",
  "en": {
    "role": "Core platform",
    "purpose": "Opens authorized modules in one workspace while work records remain with their respective modules.",
    "functions": [
      "Select a session and institution",
      "Open an authorized workspace",
      "Sign in safely during a module outage"
    ],
    "boundary": "NextLife owns the workspace shell; each module owns its own work records.",
    "handoff": "Route the session to the module. If the institution or role does not match, return to the start without inferring work ownership or granting access.",
    "acceptance": "List only authorized work areas when signed in under another institution. Show an alternate entry point during outages without losing the case."
  },
  "tr": {
    "role": "Çekirdek",
    "purpose": "Yetkili modülleri tek çalışma alanında açar; iş kayıtları kendi modüllerinde kalır.",
    "functions": [
      "Oturum–kurum seçimi",
      "yetkili iş alanını açma",
      "modül kesintisinde güvenli giriş."
    ],
    "boundary": "Çalışma alanı kabuğu NextLife ürününde; iş kayıtları kendi modüllerinde.",
    "handoff": "Oturum modüle yönlendirir; iş sahibi veya erişim hakkı çıkarmadan önce kurum ve rol uyuşmazlığında başlangıca döner.",
    "acceptance": "Farklı kurum oturumuyla açıldığında yalnız yetkili alanlar listelensin; servis kesildiğinde alternatif giriş görünsün, vaka kaybolmasın."
  },
  "layout": "queue",
  "example": {
    "title": "Work in your workspace",
    "action": "Open work",
    "sample": [
      {
        "label": "Open work",
        "value": "Spring Workshop room layout"
      },
      {
        "label": "Institution",
        "value": "Demo University"
      },
      {
        "label": "Resume at",
        "value": "Draft review"
      }
    ]
  },
  "exampleTr": {
    "title": "Çalışma alanınızdaki işler",
    "action": "Çalışmayı aç",
    "sample": [
      {
        "label": "Açık çalışma",
        "value": "Bahar Atölyesi salon düzeni"
      },
      {
        "label": "Kurum bağlamı",
        "value": "Deneme Üniversitesi"
      },
      {
        "label": "Devam noktası",
        "value": "Taslak incelemesi"
      }
    ]
  }
} as const satisfies DesignView;
