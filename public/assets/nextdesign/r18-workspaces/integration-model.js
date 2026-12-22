/* Read-only, synthetic design contracts. No service calls or record writes. */
(function (root, create) {
  'use strict';
  const model = Object.freeze(create());
  if (typeof module === 'object' && module.exports) module.exports = model;
  else Object.defineProperty(root, 'NextDesignIntegration', { value: model });
})(typeof window === 'undefined' ? globalThis : window, () => {
  const explicit = [
    ['NextVoice','NextDeveloper','İnsan ihtiyacını incelemeye al; otomatik proje açma.'],
    ['NextSupport','NextDeveloper','Destek konusu, izinli inceleme için ayrıca seçilir.'],
    ['NextProject','NextDeveloper','Proje bağlamı ve açık adım referansla taşınır.'],
    ['NextWater','NextData','Yetkili, kişisel olmayan su ölçümünün kaynağı ve revizyonu korunur.'],
    ['NextData','NextEvidence','Seçilen veri ve kaynağı kanıta bağlanır.'],
    ['NextEvidence','NextApproval','İnsan, yalnız kanıtın bağlı olduğu tam revizyonu onaylar.'],
    ['NextEvidence','NextVote','Bağlayıcı topluluk kararı için aynı revizyon oylamaya açılır.'],
    ['NextVote','NextProject','Yetkili topluluğun bağlayıcı sonucu adım onayı olabilir; anket olamaz.'],
    ['NextApproval','NextProject','Yalnız yetkili tek kişinin verdiği güncel onay aktarılır.'],
    ['NextProject','NextResult','Teslim ve insandaki etki ayrı ölçülür.'],
    ['NextAI','NextShield','Korunan veri için filtre yoksa gönderim durur.'],
    ['NextRole','NextAI','Etkin ajanın kişi veya grup yetkisi çalıştırma anında yeniden kontrol edilir.'],
    ['NextID','NextRole','İmzalı kurum ve kimlik bilgisi gevşetilmeden denetlenir.']
  ];
  const canonical = (value) => value.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g, '');
  function connections(items) {
    const byKey = new Map(items.map(m => [canonical(m.name),m.name]));
    const resolve = name => byKey.get(canonical(name));
    const edges = new Map();
    function add(from,to,rule,source){
      if (!from || !to || from === to) return;
      edges.set(from+'→'+to,Object.freeze({from,to,rule,source}));
    }
    for (const item of items) {
      const contacts = item.contacts.replace(/NextID\s*\/\s*Role/g,'NextID, NextRole');
      for (const c of contacts.matchAll(/\bNext[A-Z][A-Za-z0-9]*(?:-Framework)?\b/g)) {
        add(item.name,resolve(c[0]),item.handoff,'katalog');
      }
    }
    for (const [from,to,rule] of explicit) add(resolve(from),resolve(to),rule,'karar');
    return [...edges.values()];
  }
  function preview(edge, input) {
    if (!edge || !input || typeof input.caseId !== 'string' || !input.caseId.startsWith('ÖR-')) return {state:'invalid'};
    if (input.fromInstitution !== input.toInstitution || !input.permitted) return {state:'denied'};
    if (input.currentRevision !== input.requestedRevision) return {state:'stale'};
    if (input.personal && !input.specialPermission) return {state:'private'};
    if (edge.from === 'NextAI' && edge.to === 'NextShield' && input.protected && !input.shieldAvailable) return {state:'blocked'};
    if (edge.from === 'NextVote' && edge.to === 'NextProject' && input.decisionType !== 'binding-group') return {state:'not-approval'};
    if (!input.receiverAccepted) return {state:'pending'};
    return {state:'preview',reference:input.caseId+' / '+input.currentRevision,from:edge.from,to:edge.to};
  }
  return {connections,preview};
});
