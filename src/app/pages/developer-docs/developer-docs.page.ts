import { Component, ChangeDetectionStrategy, computed, inject, signal, DestroyRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, map, of, switchMap } from 'rxjs';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
export interface ModuleDocument {id:string;title:string;path:string;repository:string;revision:string;language:string;kind:string;sourceUrl:string;rawUrl:string;content:string;}
export interface ModuleDocumentation {schemaVersion:number;id:string;name:string;status:string;sourceRevision:string|null;documents:ModuleDocument[];}
interface Entry {id:string;name:string;documentCount:number;apiPublished:boolean;}
export function readModuleDocumentation(value:unknown,id:string):ModuleDocumentation|null {
 const d=value as ModuleDocumentation;
 if(!d||d.schemaVersion!==1||d.id!==id||typeof d.name!=='string'||!Array.isArray(d.documents)||d.documents.length>60)return null;
 const ids=new Set<string>();
 for(const x of d.documents){
  if(!x||!['id','title','path','repository','revision','language','kind','sourceUrl','rawUrl','content'].every(k=>typeof (x as unknown as Record<string,unknown>)[k]==='string'))return null;
  if(!/^[0-9a-f]{16}$/.test(x.id)||ids.has(x.id)||!/^next[a-z0-9-]+$/.test(x.repository)||!/^[0-9a-f]{40}$/.test(x.revision)||!['en','tr','de','ar'].includes(x.language)||!['api','guide','analysis'].includes(x.kind)||x.content.length>180000)return null;
  if(x.path.includes('..')||!/^[-A-Za-z0-9_./]+$/.test(x.path)||x.sourceUrl!==`https://github.com/human-centered-computing/${x.repository}/blob/${x.revision}/${x.path}`||x.rawUrl!==`/assets/developer-docs/${id}/${x.id}.${x.path.endsWith('.json')?'json':'md'}`)return null;
  ids.add(x.id);
 }
 return d;
}
export function documentBlocks(content:string,json=false):Array<{code:boolean;heading:boolean;text:string}>{
 if(json)return[{code:true,heading:false,text:content}];
 const result:Array<{code:boolean;heading:boolean;text:string}>=[];let code=false;let lines:string[]=[];
 const flush=()=>{if(lines.length){result.push({code,heading:false,text:lines.join('\n')});lines=[];}};
 for(const line of content.split('\n')){if(line.startsWith('```')){flush();code=!code;}else if(!code&&/^#{1,6} /.test(line)){flush();result.push({code:false,heading:true,text:line.replace(/^#{1,6} /,'')});}else{lines.push(line);}}flush();return result;
}
@Component({standalone:true,imports:[RouterLink,FormsModule,TranslatePipe],changeDetection:ChangeDetectionStrategy.Eager,
styles:[`:host{display:block}.docs-layout{display:grid;grid-template-columns:minmax(14rem,20rem) minmax(0,1fr);gap:1rem}.docs-nav{display:flex;flex-direction:column;gap:.5rem}.docs-nav button{text-align:start;padding:.8rem;border:1px solid var(--nd-border,#ccd);background:var(--nd-surface,#fff);color:inherit;border-radius:.5rem;cursor:pointer}.docs-nav button[aria-pressed=true]{border-color:var(--nd-primary,#357)}.docs-nav small{display:block}.docs-text{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.7}.docs-code{white-space:pre-wrap;overflow-wrap:anywhere;padding:1rem;border-radius:.5rem;background:var(--nd-surface-subtle,#eef2f5);font-size:.85rem;direction:ltr;text-align:left}.docs-links{display:flex;gap:.75rem;flex-wrap:wrap;margin:1rem 0}input{max-width:100%;box-sizing:border-box;padding:.6rem} .module-directory{display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem 0} @media(max-width:800px){.docs-layout{grid-template-columns:1fr}}`],
template:`
 <section class="nd-card"><h1>NextDeveloper · {{ 'developerDocs.title' | t }}</h1><p>{{ 'developerDocs.intro' | t }}</p>
 <nav class="docs-links"><a class="nd-btn nd-btn--soft" routerLink="/nextroadmap">NextRoadmap</a><a class="nd-btn nd-btn--soft" href="/nextdeveloper/">NextDeveloper</a><a class="nd-btn nd-btn--soft" routerLink="/nextdeveloper/docs">{{ 'developerDocs.allModules' | t }}</a></nav>
 <label for="docs-search">{{ 'developerDocs.search' | t }}</label><input id="docs-search" [(ngModel)]="query" type="search">
 @if(directoryError()){<p role="status">{{ 'developerDocs.unavailable' | t }}</p>}
 <nav class="module-directory" [attr.aria-label]="'developerDocs.allModules' | t">@for(m of filteredModules();track m.id){<a class="nd-btn nd-btn--soft nd-btn--sm" [routerLink]="['/nextdeveloper',m.id]" [attr.aria-current]="moduleId()===m.id?'page':null">{{m.name}}</a>}</nav></section>
 @if(loading()){<p role="status">{{ 'developerDocs.loading' | t }}</p>}
 @else if(module();as m){
 <section class="nd-card"><h2>{{m.name}}</h2><p>{{ 'developerDocs.snapshot' | t }} <code>{{m.sourceRevision?.slice(0,12) || '—'}}</code></p><p>{{ 'developerDocs.scope' | t }}</p>
 @if(!m.documents.some(isApi)){<p role="status">{{ 'developerDocs.noApi' | t }}</p>}</section>
 <div class="docs-layout"><aside class="nd-card docs-nav" [attr.aria-label]="'developerDocs.documents' | t">
 @for(doc of orderedDocuments();track doc.id){<button type="button" [attr.aria-pressed]="selected()?.id===doc.id" (click)="selectedId.set(doc.id)">{{doc.title}}<small>{{doc.language.toUpperCase()}} · {{('developerDocs.'+doc.kind)|t}}</small></button>}@empty{<p>{{ 'developerDocs.empty' | t }}</p>}
 </aside><article class="nd-card">@if(selected();as doc){<h2>{{doc.title}}</h2><p>{{doc.path}} · {{doc.language.toUpperCase()}}</p><nav class="docs-links"><a class="nd-btn nd-btn--soft" [href]="doc.sourceUrl" target="_blank" rel="noopener noreferrer">{{ 'developerDocs.source' | t }}</a><a class="nd-btn nd-btn--soft" [href]="doc.rawUrl" [attr.download]="doc.path.split('/').pop()">{{ 'developerDocs.download' | t }}</a></nav>
 @if(doc.language!==i18n.lang()){<p>{{ 'developerDocs.languageFallback' | t }}</p>}
 @for(block of blocks();track $index){@if(block.code){<pre class="docs-code"><code>{{block.text}}</code></pre>}@else if(block.heading){<h3>{{block.text}}</h3>}@else{<div class="docs-text">{{block.text}}</div>}}
 }</article></div>
 }@else if(moduleId()&&moduleId()!=='docs'){<section class="nd-card" role="status"><p>{{ 'developerDocs.unavailable' | t }}</p></section>}
`})
export class DeveloperDocsPage {
 private readonly http=inject(HttpClient);private readonly route=inject(ActivatedRoute);private readonly destroy=inject(DestroyRef);readonly i18n=inject(I18nService);
 readonly modules=signal<Entry[]>([]);readonly directoryError=signal(false);readonly moduleId=signal('docs');readonly module=signal<ModuleDocumentation|null>(null);readonly loading=signal(false);readonly selectedId=signal('');query='';
 readonly isApi=(doc:ModuleDocument)=>doc.kind==='api';
 readonly orderedDocuments=computed(()=>[...(this.module()?.documents??[])].sort((a,b)=>(a.language===this.i18n.lang()?0:1)-(b.language===this.i18n.lang()?0:1)||(a.kind==='api'?0:1)-(b.kind==='api'?0:1)));
 readonly selected=computed(()=>this.orderedDocuments().find(d=>d.id===this.selectedId())??this.orderedDocuments()[0]??null);
 readonly blocks=computed(()=>{const d=this.selected();return d?documentBlocks(d.content,d.path.endsWith('.json')):[];});
 filteredModules(){const q=this.query.trim().toLocaleLowerCase();return this.modules().filter(m=>m.name.toLocaleLowerCase().includes(q));}
 constructor(){
  this.http.get<{schemaVersion:number;modules:Entry[]}>('/assets/developer-docs/index.json',{headers:{'Cache-Control':'no-cache'}}).pipe(takeUntilDestroyed(this.destroy)).subscribe({next:d=>{if(d?.schemaVersion!==1||!Array.isArray(d.modules)||!d.modules.every(m=>(/^next[a-z0-9]+$/.test(m.id)||['standards','technology-upgrade'].includes(m.id))&&typeof m.name==='string')){this.directoryError.set(true);return;}this.modules.set(d.modules);},error:()=>this.directoryError.set(true)});
  this.route.paramMap.pipe(map(p=>p.get('moduleId')??'docs'),switchMap(id=>{this.moduleId.set(id);this.module.set(null);this.selectedId.set('');if(!(/^next[a-z0-9]+$/.test(id)||['standards','technology-upgrade'].includes(id))){this.loading.set(false);return of(null);}this.loading.set(true);return this.http.get<unknown>('/assets/developer-docs/'+id+'.json',{headers:{'Cache-Control':'no-cache'}}).pipe(map(d=>readModuleDocumentation(d,id)),catchError(()=>of(null)));}),takeUntilDestroyed(this.destroy)).subscribe(d=>{this.module.set(d);this.loading.set(false);});
 }
}
