// Distinguish an exact institution-local save from any external publication.
export function localHandoffOf(value) {
  try {
    const result = typeof value === 'string' ? JSON.parse(value) : value;
    const record = result?.nextCodeHandoff;
    if (result?.storageBackend !== 'LOCAL_NEXTCODE' || result.githubSyncPending !== true
      || result.pullRequestUrl || result.comparePrUrl
      || record?.schema !== 'nextdeveloper-nextcode-handoff-v1'
      || record?.status !== 'AWAITING_GITHUB_APPROVAL'
      || record.repositoryRef !== 'human-centered-computing/nextcode'
      || !/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(record.workspacePath || '')
      || !/^nd\/[A-Za-z0-9._/-]+$/.test(record.localBranch || '')
      || !/^[a-f0-9]{40}$/.test(record.finalCommitSha || '')
      || record.finalCommitSha !== result.pushedCommitSha
      || !/^[a-f0-9]{64}$/.test(record.materialDigest || '')) return null;
    return record;
  } catch {
    return null;
  }
}

export function nextCodeSaveState(repository, delivery, taskState) {
  const project = String(repository || '').toLowerCase() === 'human-centered-computing/nextcode';
  const supported = project && delivery?.managed === true && delivery.nextCodeLocalSave === true;
  const canSave = supported && delivery?.canSaveNextCode === true;
  return { project, supported, canSave, enabled: canSave && ['HUMAN_APPROVED', 'DELIVERED'].includes(taskState),
    receipt: supported ? localHandoffOf(delivery.publication_json) : null };
}
