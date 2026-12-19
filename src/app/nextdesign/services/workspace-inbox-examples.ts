export interface WorkspaceInboxExample {
  id: 'notification' | 'message';
  title: string;
  unread: true;
}

const DB = 'nextlife-workspace-examples-v1';
const examples: readonly WorkspaceInboxExample[] = [
  { id: 'notification', title: 'Örnek bildirim · Atölye başvurusu güncellendi', unread: true },
  { id: 'message', title: 'Örnek mesaj · Toplantı notu hazır', unread: true }
];

/** Opt-in localhost demonstration; never reads or writes a service inbox. */
export function loadWorkspaceInboxExamples(): Promise<WorkspaceInboxExample[]> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') { reject(new Error('Browser storage unavailable')); return; }
    const req=indexedDB.open(DB,1);
    req.onupgradeneeded=()=>req.result.createObjectStore('inbox',{keyPath:'id'});
    req.onerror=()=>reject(req.error);
    req.onblocked=()=>reject(new Error('Example storage is blocked'));
    req.onsuccess=()=>{
      const db=req.result;
      const tx=db.transaction('inbox','readwrite');
      const store=tx.objectStore('inbox');
      for (const sample of examples) store.put(sample);
      const rows=store.getAll();
      tx.oncomplete=()=>{db.close();resolve(rows.result as WorkspaceInboxExample[]);};
      tx.onabort=()=>{db.close();reject(tx.error);};
    };
  });
}
