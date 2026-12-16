import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const ICONS: Readonly<Record<string,string>> = {
 nextlife:'M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5M9 21v-7h6v7',
 nextapi:'M8 4H6a2 2 0 0 0-2 2v3a3 3 0 0 1-2 3 3 3 0 0 1 2 3v3a2 2 0 0 0 2 2h2m8-16h2a2 2 0 0 1 2 2v3a3 3 0 0 0 2 3 3 3 0 0 0-2 3v3a2 2 0 0 1-2 2h-2M10 12h4',
 nextethics:'M12 3v18m-5 0h10M3 7h18M5 7l-3 7h6L5 7Zm14 0-3 7h6l-3-7Z',
 nextsetup:'M4 20l5-5m2-6a6 6 0 0 1 8-6l-4 4 2 2 4-4a6 6 0 0 1-7 8l-7 8a2 2 0 0 1-3-3l7-8',
 nextdesign:'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-3.7c-1-1 .1-2.3 1.5-2.3H18a3 3 0 0 0 3-3 9 9 0 0 0-9-9ZM7 12h.01M9 7.5h.01m5-1h.01m4 3h.01',
 nextsupport:'M4 13v-2a8 8 0 1 1 16 0v2M7 12H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2v-6Zm10 0h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2v-6Zm2 6c0 2-2 3-5 3h-2',
 nextnotify:'M18 9a6 6 0 0 0-12 0c0 6-2 7-2 7h16s-2-1-2-7m-8 10a2 2 0 0 0 4 0',
 nextid:'M3 5h18v14H3zM13 9h5m-5 4h5m-5 3h3M8 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm-3 7c.6-2 5.4-2 6 0',
 nextrole:'M14 3a5 5 0 1 1-3.5 8.6L4 18v3h3v-3h3v-3l2-2m3-6h.01',
 nextlog:'M6 3h12l2 2v16H4V5l2-2ZM8 8h8m-8 4h8m-8 4h4',
 nextorg:'M9 3h6v5H9zM3 16h6v5H3zm12 0h6v5h-6zM12 8v4M6 16v-4h12v4',
 nextvoice:'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-4 0h8',
 nextvote:'M7 8V4h9l3 3-5 5H9L7 8Zm-4 4h17l2 7H2l1-7Zm5 3h8',
 nextresult:'M4 3v17h16M8 16v-4m4 4V8m4 8V5m4 11V9',
 nextagora:'M3 5h13v10H9l-4 3v-3H3V5Zm13 4h5v10h-3v3l-4-3h-3',
 nextproject:'M4 7h7l2 2h7v12H4V7Zm0 0V4h7l2 3h7v2m-8 3v6m-3-3h6',
 nextdeveloper:'M4 4h16v16H4zM7 9l3 3-3 3m5 0h5',
 nextcontribution:'M12 4v8m-4-4h8M3 17l3-4 5 2h4a2 2 0 0 1 0 4h-4m6-3 3-2 2 2-5 5H8l-4-2',
 nexthuman:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21v-2c0-5 16-5 16 0v2',
 nextai:'M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2Zm7 15v5m-2.5-2.5h5',
 nextshield:'M12 3 4 6v6c0 4 3 7 8 10 5-3 8-6 8-10V6l-8-3Zm-4 9 3 3 5-6',
 nextstorage:'M4 6a8 3 0 1 0 16 0A8 3 0 1 0 4 6Zm0 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
 nextledger:'M5 4h14v16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm2 0v16m3-12h6m-6 4h6m-6 4h3',
 nextmonitor:'M2 4h20v14H2zM8 21h8m-4-3v3M4 12h4l2-4 3 6 2-3h5',
 nextroadmap:'M4 20h16M6 20V7m0 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 8h6l5-5h2m0 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
 nextdocs:'M5 3h10l4 4v14H5zM15 3v5h4M8 12h8m-8 4h6',
 nextcode:'M8 6l-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
 nextconfig:'M4 6h16M4 12h16M4 18h16M8 3v6m8 0v6m-5 0v6',
 nextmessage:'M3 5h18v14H3zM3 7l9 7 9-7',
 nextsearch:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 6 6',
 nextcollect:'M3 12l3-7h12l3 7v7H3v-7Zm0 0h5l2 3h4l2-3h5',
 nextperson:'M4 3h16v18H4zM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM7 18c1-5 9-5 10 0',
 nextform:'M6 3h12v18H6zM9 7h6m-6 4h6m-6 4h2m2 0h2',
 nextflow:'M3 3h6v6H3zm12 12h6v6h-6zM9 6h8a1 1 0 0 1 1 1v8m-3-3 3 3 3-3',
 nextapproval:'M12 2l8 4v7c0 4-4 7-8 9-4-2-8-5-8-9V6l8-4Zm-4 10 3 3 5-6',
 nexttask:'M5 4h14v17H5zM9 3h6v4H9zm0 11 2 2 4-4',
 nextcatalog:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
 nextevidence:'M4 3h11l4 4v11H4zM8 8h7m-7 4h4m7 5 3 4m-4-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
 nextvision:'M2 12s3-6 10-6 10 6 10 6-3 6-10 6-10-6-10-6Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
 nextteach:'M2 8l10-5 10 5-10 5L2 8Zm4 2v7c3 3 9 3 12 0v-7m4-2v9',
 nexthumanai:'M8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM2 20v-3c0-4 12-4 12 0v3m4-16 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z'
};
export function moduleIconPath(id:string):string{
 const key=id.toLowerCase();
 if(key==='nextidadmin')return ICONS['nextid'];
 if(key==='nextstorageconsole')return ICONS['nextstorage'];
 return Object.hasOwn(ICONS,key)?ICONS[key]:'m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5m-9 5L3 7m9 5v10';
}
@Component({
 selector:'nd-module-icon',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
 template:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true"><path [attr.d]="path()" /></svg>',
 styles:[':host{display:inline-grid;place-items:center;line-height:0}']
})
export class ModuleIconComponent {
 readonly module=input.required<string>();
 readonly path=computed(()=>moduleIconPath(this.module()));
}
