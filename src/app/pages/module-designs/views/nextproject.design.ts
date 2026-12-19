import type { DesignView } from '../module-design.types';

export default {
  "name": "NextProject",
  "kind": "catalog",
  "family": "transformation-and-delivery",
  "en": {
    "role": "Project scope and delivery",
    "purpose": "Manages project scope, ownership, stages, and delivery plans.",
    "functions": [
      "Owner, scope, and stage",
      "Delivery and rollback plan",
      "Authorized revision changes"
    ],
    "boundary": "Manages the project lifecycle and stages. NextDeveloper handles technical trials, and NextResult measures human outcomes.",
    "handoff": "Carry out only the authorized scope. Do not close a case on delivery alone when the impact is unmeasured.",
    "acceptance": "Create a project only from the correct revision of an authorized decision. A retry must not create another project."
  },
  "tr": {
    "role": "Proje kapsamı ve yürütme",
    "purpose": "Projenin kapsamını, sorumlusunu, aşamalarını ve teslim planını yönetir.",
    "functions": [
      "Sorumlu, kapsam ve aşama",
      "teslim ve geri dönüş planı",
      "yetkili revizyon değişikliği."
    ],
    "boundary": "Proje yaşam döngüsü ve aşama; teknik deneme NextDeveloper, insandaki sonuç NextResult.",
    "handoff": "Yalnız yetkilendirilmiş kapsamı yürüt; etki ölçülmediyse tamamlanan teslimi vaka kapanışı yapma.",
    "acceptance": "Yalnız yetkili kararın doğru revizyonundan proje açılsın; yeniden iletim ikinci proje üretmesin."
  },
  "layout": "steps",
  "example": {
    "title": "Manage scope and delivery",
    "action": "Open the project draft",
    "sample": [
      {
        "label": "Scope",
        "value": "Announcement prototype"
      },
      {
        "label": "Delivery criterion",
        "value": "Hours can be read on one screen"
      },
      {
        "label": "Out of scope",
        "value": "Measuring effects in real use"
      }
    ]
  },
  "exampleTr": {
    "title": "Kapsamı ve teslimatı yönetin",
    "action": "Proje taslağını aç",
    "sample": [
      {
        "label": "Kapsam",
        "value": "Duyuru prototipi"
      },
      {
        "label": "Teslim ölçütü",
        "value": "Saatler tek ekranda okunabilir"
      },
      {
        "label": "Kapsam dışı",
        "value": "Gerçek kullanım etkisinin ölçülmesi"
      }
    ]
  }
} as const satisfies DesignView;
