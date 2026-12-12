/** Public adoption evidence. Never populate this list from the NextCatalog installer profiles. */
export interface VerifiedInstitution {
  readonly countryCode: string;
  readonly name: string;
  readonly publicEvidenceUrl: `https://${string}`;
  readonly verifiedOn: string;
}

// Add only current institutional deployments with public evidence and authorization
// to name the institution. A setup profile, local pilot, or demo does not qualify.
export const VERIFIED_INSTITUTIONS: readonly VerifiedInstitution[] = [];

export function groupVerifiedInstitutions(institutions: readonly VerifiedInstitution[], locale: string) {
  const displayNames = new Intl.DisplayNames([locale, 'en'], { type: 'region' });
  const collator = new Intl.Collator([locale, 'en']);
  const grouped = new Map<string, VerifiedInstitution[]>();
  for (const institution of institutions) {
    const group = grouped.get(institution.countryCode) ?? [];
    group.push(institution);
    grouped.set(institution.countryCode, group);
  }
  return [...grouped].map(([countryCode, members]) => ({
    countryCode,
    country: displayNames.of(countryCode) ?? countryCode,
    institutions: members.sort((a, b) => collator.compare(a.name, b.name))
  })).sort((a, b) => collator.compare(a.country, b.country));
}

export const INSTITUTION_COPY = {
  en: {
    nav: 'Institutions',
    title: 'Institutions using NextLife',
    description: 'Verified institutional deployments, grouped by country. Setup profiles and local trials are not listed.',
    empty: 'There are no verified institutional deployments to list yet.'
  },
  tr: {
    nav: 'Kurumlar',
    title: 'NextLife kullanan kurumlar',
    description: 'Kurumlarda kullanımı doğrulanmış kurulumlar ülkeye göre listelenir. Kurulum profilleri ve yerel denemeler listeye alınmaz.',
    empty: 'Henüz listelenecek doğrulanmış bir kurum kurulumu yok.'
  },
  de: {
    nav: 'Einrichtungen',
    title: 'Einrichtungen, die NextLife nutzen',
    description: 'Bestätigte Installationen in Einrichtungen, nach Land gruppiert. Einrichtungsprofile und lokale Tests werden nicht aufgeführt.',
    empty: 'Derzeit sind keine bestätigten Installationen in Einrichtungen gelistet.'
  },
  ar: {
    nav: 'المؤسسات',
    title: 'المؤسسات التي تستخدم NextLife',
    description: 'عمليات النشر المؤسسية المتحقق منها، مرتبة حسب البلد. لا تُدرج ملفات الإعداد أو الاختبارات المحلية.',
    empty: 'لا توجد حتى الآن عمليات نشر مؤسسية متحقق منها لعرضها.'
  },
  es: {
    nav: 'Instituciones',
    title: 'Instituciones que usan NextLife',
    description: 'Implementaciones institucionales verificadas, agrupadas por país. No se incluyen perfiles de instalación ni pruebas locales.',
    empty: 'Aún no hay implementaciones institucionales verificadas que mostrar.'
  },
  ja: {
    nav: '利用機関',
    title: 'NextLife を利用する機関',
    description: '導入が確認された機関を国別に掲載します。セットアップ用プロファイルやローカルでの試用は対象外です。',
    empty: '現在、掲載できる導入確認済みの機関はありません。'
  },
  ku: {
    nav: 'Sazî',
    title: 'Saziyên ku NextLife bi kar tînin',
    description: 'Sazkirinên saziyan ên pejirandî li gorî welatan têne rêzkirin. Profîlên sazkirinê û ceribandinên herêmî di lîsteyê de nînin.',
    empty: 'Hêj sazkirineke pejirandî ya saziyan ji bo nîşandanê tune.'
  },
  'zh-CN': {
    nav: '机构',
    title: '使用 NextLife 的机构',
    description: '按国家列出经验证的机构部署。不包含安装配置或本地试用。',
    empty: '目前没有可列出的已验证机构部署。'
  }
} as const;
