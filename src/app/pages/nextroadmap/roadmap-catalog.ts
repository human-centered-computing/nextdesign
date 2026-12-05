// Verified against HCC repository root trees and NextRoadmap main on 2026-12-03.
// Only documented paths are linked. New modules require metadata review, not guessed URLs.
export type RoadmapLanguage = 'tr' | 'en' | 'de' | 'ar';
export type RoadmapStage = 'active-pilot' | 'prepared' | 'workspace' | 'planned';
export interface RoadmapModule {
  id: string;
  name: string;
  maturity: RoadmapStage;
}
interface ModuleDocuments {
  repository: string;
  analysis: Partial<Record<RoadmapLanguage, string>>;
  review?: string;
}
export interface DocumentLink {
  url: string;
  language: RoadmapLanguage;
}
const ORG_URL = 'https://github.com/human-centered-computing';
const DOCUMENTS: Readonly<Partial<Record<string, ModuleDocuments>>> = {
  nextethics: { repository: 'nextethics', analysis: { en: 'NextEthics/ANALYSIS.md', tr: 'NextEthics/ANALYSIS.tr.md' } },
  nextshield: { repository: 'nextshield', analysis: { en: 'NextShield/ANALYSIS.md', tr: 'NextShield/ANALYSIS.tr.md' } },
  nextai: { repository: 'nextai', analysis: { en: 'NextAI/ANALYSIS.md', tr: 'NextAI/ANALYSIS.tr.md' } },
  nextagora: { repository: 'nextagora', analysis: { en: 'NextAgora/ANALYSIS.md' } },
  nextapproval: { repository: 'nextapproval', analysis: { en: 'NextApproval/ANALYSIS.md', tr: 'NextApproval/ANALYSIS.tr.md' } },
  nextarchive: { repository: 'nextarchive', analysis: { en: 'NextArchive/ANALYSIS.md' } },
  nextaudit: { repository: 'nextaudit', analysis: { en: 'NextAudit/ANALYSIS.md' } },
  nextcode: { repository: 'nextcode', analysis: { en: 'NextCode/ANALYSIS.md' } },
  nextcontribution: { repository: 'nextcontribution', analysis: { en: 'NextContribution/ANALYSIS.md' } },
  nextdata: { repository: 'nextdata', analysis: { en: 'NextData/ANALYSIS.md' } },
  nextdeveloper: { repository: 'nextdeveloper', analysis: { en: 'NextDeveloper/ANALYSIS.md' } },
  nextdocs: { repository: 'nextdocs', analysis: { en: 'NextDocs/ANALYSIS.md' } },
  nextflow: { repository: 'nextflow', analysis: { en: 'NextFlow/ANALYSIS.md', tr: 'NextFlow/ANALYSIS.tr.md' } },
  nextform: { repository: 'nextform', analysis: { en: 'NextForm/ANALYSIS.md' } },
  nextid: { repository: 'nextid', analysis: { en: 'NextID/ANALYSIS.md', tr: 'NextID/ANALYSIS.tr.md' } },
  nextintegration: { repository: 'nextintegration', analysis: { en: 'NextIntegration/ANALYSIS.md', tr: 'NextIntegration/ANALYSIS.tr.md' } },
  nextknowledge: { repository: 'nextknowledge', analysis: { en: 'NextKnowledge/ANALYSIS.md' } },
  nextlog: { repository: 'nextlog', analysis: { en: 'NextLog/ANALYSIS.md', tr: 'NextLog/ANALYSIS.tr.md' } },
  nextmessage: { repository: 'nextmessage', analysis: { en: 'NextMessage/ANALYSIS.md' } },
  nextmonitor: { repository: 'nextmonitor', analysis: { en: 'NextMonitor/ANALYSIS.md', tr: 'NextMonitor/ANALYSIS.tr.md' } },
  nextnotify: { repository: 'nextnotify', analysis: { en: 'NextNotify/ANALYSIS.md' } },
  nextorg: { repository: 'nextorg', analysis: { en: 'NextOrg/ANALYSIS.md' } },
  nextperson: { repository: 'nextperson', analysis: { en: 'NextPerson/ANALYSIS.md' } },
  nextproject: { repository: 'nextproject', analysis: { en: 'NextProject/ANALYSIS.md', tr: 'NextProject/ANALYSIS.tr.md' } },
  nextreport: { repository: 'nextreport', analysis: { en: 'NextReport/ANALYSIS.md' } },
  nextresult: { repository: 'nextresult', analysis: { en: 'NextResult/ANALYSIS.md', tr: 'NextResult/ANALYSIS.tr.md' } },
  nextrole: { repository: 'nextrole', analysis: { en: 'NextRole/ANALYSIS.md', tr: 'NextRole/ANALYSIS.tr.md' } },
  nextsearch: { repository: 'nextsearch', analysis: { en: 'NextSearch/ANALYSIS.md' } },
  nextstorage: { repository: 'nextstorage', analysis: { en: 'NextStorage/ANALYSIS.md', tr: 'NextStorage/ANALYSIS.tr.md' } },
  nextsupport: { repository: 'nextsupport', analysis: {  }, review: 'https://github.com/human-centered-computing/nextroadmap/pull/56' },
  nexttask: { repository: 'nexttask', analysis: { en: 'NextTask/ANALYSIS.md', tr: 'NextTask/ANALYSIS.tr.md' } },
  nextview: { repository: 'nextview', analysis: { en: 'NextView/ANALYSIS.md' } },
  nextvoice: { repository: 'nextvoice', analysis: { en: 'NextVoice/ANALYSIS.md', tr: 'NextVoice/ANALYSIS.tr.md' } },
  nextvote: { repository: 'nextvote', analysis: { en: 'NextVote/ANALYSIS.md', tr: 'NextVote/ANALYSIS.tr.md' } },
  nextarchitecture: { repository: 'nextarchitecture', analysis: { en: 'NextArchitecture/ANALYSIS.md' } },
  nextcollect: { repository: 'nextcollect', analysis: { en: 'NextCollect/ANALYSIS.md', tr: 'NextCollect/ANALYSIS.tr.md' } },
  nextconfig: { repository: 'nextconfig', analysis: { en: 'NextConfig/ANALYSIS.md', tr: 'NextConfig/ANALYSIS.tr.md' } },
  nextcouncil: { repository: 'nextcouncil', analysis: { en: 'NextCouncil/ANALYSIS.md' } },
  nextdesign: { repository: 'nextdesign', analysis: { en: 'NextDesign/ANALYSIS.md' } },
  nextdevops: { repository: 'nextdevops', analysis: { en: 'NextDevOps/ANALYSIS.md' } },
  nexthuman: { repository: 'nexthuman', analysis: { en: 'NextHuman/ANALYSIS.md', tr: 'NextHuman/ANALYSIS.tr.md' } },
  nexthumancenteredtransformationarchitect: { repository: 'nexthumancenteredtransformationarchitect', analysis: { en: 'NextHumanCenteredTransformationArchitect/ANALYSIS.md' } },
  nextledger: { repository: 'nextledger', analysis: { en: 'NextLedger/ANALYSIS.md', tr: 'NextLedger/ANALYSIS.tr.md' } },
  nextopensource: { repository: 'nextopensource', analysis: { en: 'NextOpenSource/ANALYSIS.md' } },
  nextroadmap: { repository: 'nextroadmap', analysis: { en: 'NextRoadmap/ANALYSIS.md' } },
  nextsecurity: { repository: 'nextsecurity', analysis: { en: 'NextSecurity/ANALYSIS.md' } },
  nextvoicecenter: { repository: 'nextvoice', analysis: { en: 'NextVoice/ANALYSIS.md', tr: 'NextVoice/ANALYSIS.tr.md' } },
  nextvoiceresponse: { repository: 'nextvoice', analysis: { en: 'NextVoice/RESPONSE.md' } },
};

export const ROADMAP_STAGES: readonly RoadmapStage[] = ['active-pilot', 'prepared', 'workspace', 'planned'];

export function groupRoadmap<T extends RoadmapModule>(modules: readonly T[]) {
  return ROADMAP_STAGES.map(stage => ({
    stage,
    modules: modules.filter(module => module.maturity === stage)
      .sort((a, b) => a.name.localeCompare(b.name))
  }));
}

export function roadmapLinks(id: string, language: RoadmapLanguage) {
  const docs = Object.hasOwn(DOCUMENTS, id) ? DOCUMENTS[id] : undefined;
  if (!docs) return { repository: null, readme: null, analysis: null, review: null };
  const repository = `${ORG_URL}/${docs.repository}`;
  const readme: DocumentLink = {
    url: `${repository}/blob/main/README${language === 'en' ? '' : '.' + language}.md`,
    language
  };
  const analysisLanguage = docs.analysis[language] ? language : 'en';
  const analysisPath = docs.analysis[analysisLanguage];
  const analysis: DocumentLink | null = analysisPath ? {
    url: `${ORG_URL}/nextroadmap/blob/main/${analysisPath}`,
    language: analysisLanguage
  } : null;
  return { repository, readme, analysis, review: analysis ? null : docs.review ?? null };
}
