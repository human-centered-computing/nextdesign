import { afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, input, output, signal, viewChild } from '@angular/core';
import { DocumentReferenceDrag } from '../documents/document-reference-drag.directive';
import { StoredDocumentRef } from '../documents/document-reference-drag';

export type SearchPage<T>={items:T[];nextOffset?:number};
let pickerSequence=0;

@Component({
  selector:'nd-search-picker',standalone:true,imports:[DocumentReferenceDrag],changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
      <div class="document-picker" (focusout)="leavePicker($event)" (keydown.escape)="closeOptions()">
        <label [attr.for]="fieldId()">{{label()}}</label>
        <div class="search-controls">
          <input type="text" #query [id]="fieldId()" role="combobox" aria-autocomplete="list"
            [attr.aria-controls]="optionsId()" [attr.aria-expanded]="optionsOpen()"
            [attr.aria-activedescendant]="activeOption()>=0 ? optionId(activeOption()) : null"
            autocomplete="off" maxlength="150" [placeholder]="placeholder()" [value]="term()"
            (input)="edit($event)" (keydown)="navigateOptions($event)">
          <button type="button" [attr.aria-label]="toggleLabel()" [attr.aria-controls]="optionsId()"
            [attr.aria-expanded]="optionsOpen()" (click)="toggleOptions()"><span aria-hidden="true">▾</span></button>
          <button type="button" [disabled]="!term().trim()" (click)="search()">Ara</button>
        </div>
        <div class="picker-options" [hidden]="!optionsOpen()">
          @if(searching()){<p role="status">Aranıyor…</p>}
          @if(searchError()){<p role="alert">{{searchError()}}</p>}
          <ul [id]="optionsId()" role="listbox" [attr.aria-label]="resultsLabel()">
            @if(searched()){
              @for(file of results();track itemKey()(file);let i=$index){
                <li role="presentation"><button type="button" role="option" tabindex="-1" [id]="optionId(i)"
                  [attr.aria-selected]="activeOption()===i" [ndDocumentDrag]="dragRef()(file)"
                  (click)="choose(file)">{{itemLabel()(file)}}</button></li>
              }
            }
          </ul>
          @if(searched()&&!results().length){<p role="status">{{emptyMessage()}}</p>}
          @if(nextOffset()!==null){<button type="button" class="more-results" [disabled]="searching()" (click)="more()">Daha fazla göster</button>}
        </div>
      </div>
  `,
  styles:[`
    :host{display:block;min-inline-size:0}
    .document-picker{display:grid;gap:.35rem;min-inline-size:0}
    .search-controls{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:stretch;gap:.45rem}
    .picker-options{border:1px solid var(--nd-border,currentColor);border-radius:.45rem;padding:.35rem}
    .picker-options[hidden]{display:none}.picker-options p{padding:.35rem .5rem;margin:0}
    input,button{font:inherit;padding:.5rem .7rem;color:inherit;background:transparent;border:1px solid var(--nd-border,currentColor);border-radius:.45rem}
    input{min-inline-size:0;inline-size:100%;box-sizing:border-box}
    button{cursor:pointer;text-align:start}button:disabled{cursor:default;opacity:.5}
    input:focus-visible,button:focus-visible{outline:2px solid var(--nd-primary,currentColor);outline-offset:2px}
    ul{display:grid;gap:.25rem;list-style:none;margin:0;padding:0;max-block-size:13rem;overflow:auto}
    li button{display:block;inline-size:100%;overflow-wrap:anywhere;border-color:transparent}
    li button[aria-selected=true],li button:hover{border-color:var(--nd-primary,currentColor);background:var(--nd-primary-soft,transparent)}
    .more-results{margin-block-start:.35rem}
    [draggable=true]{cursor:grab}
  `]
})
export class SearchPicker<T> {
  readonly fieldId=input('search-picker-'+(++pickerSequence));
  readonly label=input('Ara');
  readonly placeholder=input('Ara veya listeden seç');
  readonly toggleLabel=input('Sonuç listesini aç veya kapat');
  readonly resultsLabel=input('Arama sonuçları');
  readonly emptyMessage=input('Eşleşen sonuç yok.');
  readonly errorMessage=input('Arama sonuçları alınamadı.');
  readonly initialOpen=input(false);
  readonly clearOnSelect=input(false);
  readonly itemKey=input.required<(row:T)=>string>();
  readonly itemLabel=input.required<(row:T)=>string>();
  readonly dragRef=input<(row:T)=>StoredDocumentRef|null>(()=>null);
  readonly load=input.required<(query:string,offset:number,signal:AbortSignal)=>Promise<SearchPage<T>>>();
  readonly autofocus=input(false);
  readonly selected=output<T>();
  readonly optionsId=computed(()=>this.fieldId()+'-options');
  private readonly query=viewChild.required<ElementRef<HTMLInputElement>>('query');
  readonly term=signal('');
  readonly results=signal<T[]>([]);
  readonly nextOffset=signal<number|null>(null);
  readonly searching=signal(false);
  readonly searched=signal(false);
  readonly optionsOpen=signal(false);
  readonly activeOption=signal(-1);
  readonly searchError=signal('');
  private searchAbort?:AbortController;
  private timer?:ReturnType<typeof setTimeout>;
  private destroyed=false;

  constructor(){
    afterNextRender(()=>{
      if(this.autofocus())this.query().nativeElement.focus();
      if(this.initialOpen())void this.search(true);
    });
    inject(DestroyRef).onDestroy(()=>{this.destroyed=true;clearTimeout(this.timer);this.searchAbort?.abort();});
  }
  optionId(index:number):string{return this.optionsId()+'-'+index;}
  edit(event:Event){
    this.term.set((event.target as HTMLInputElement).value);
    this.closeOptions();
    if(this.term().trim()||this.initialOpen()){
      this.optionsOpen.set(true);this.searching.set(true);
      this.timer=setTimeout(()=>void this.search(this.initialOpen()),220);
    }
  }
  private submitSearch(event:Event){
    event.preventDefault();
    if(this.optionsOpen()&&this.activeOption()>=0){
      const file=this.results()[this.activeOption()];if(file){this.choose(file);return;}
    }
    if(!this.term().trim())return;
    void this.search();
  }
  toggleOptions(){
    if(this.optionsOpen()){this.closeOptions();return;}
    this.query().nativeElement.focus();
    void this.search(true);
  }
  closeOptions(){
    clearTimeout(this.timer);this.searchAbort?.abort();
    this.optionsOpen.set(false);this.resetSearch();
  }
  leavePicker(event:FocusEvent){
    if(event.relatedTarget instanceof Node&&!(event.currentTarget as HTMLElement).contains(event.relatedTarget))this.closeOptions();
  }
  navigateOptions(event:KeyboardEvent){
    if(event.key==='Enter'){this.submitSearch(event);return;}
    if(event.key!=='ArrowDown'&&event.key!=='ArrowUp')return;
    event.preventDefault();
    if(!this.optionsOpen()){void this.search(true);return;}
    const count=this.results().length;
    if(!count)return;
    const delta=event.key==='ArrowDown'?1:-1;
    const active=this.activeOption();
    const next=active<0?(delta===1?0:count-1):(active+delta+count)%count;
    this.activeOption.set(next);
    this.query().nativeElement.ownerDocument.getElementById(this.optionId(next))?.scrollIntoView?.({block:'nearest'});
  }
  choose(file:T){
    this.term.set(this.clearOnSelect()?'':this.itemLabel()(file));this.closeOptions();this.query().nativeElement.focus();
    this.selected.emit(file);
  }
  private resetSearch(){
    this.searching.set(false);this.searched.set(false);this.results.set([]);this.activeOption.set(-1);
    this.nextOffset.set(null);this.searchError.set('');
  }
  async search(allowEmpty=false){
    if(this.destroyed)return;
    clearTimeout(this.timer);this.searchAbort?.abort();
    const query=this.term().trim();
    this.resetSearch();
    if(!query&&!allowEmpty)return;
    this.optionsOpen.set(true);
    await this.loadPage(query,0);
  }
  more(){
    const offset=this.nextOffset();
    if(offset!==null&&!this.searching())void this.loadPage(this.term().trim(),offset);
  }
  private async loadPage(query:string,offset:number){
    const ctrl=this.searchAbort=new AbortController();
    this.searching.set(true);this.searchError.set('');
    try{
      const page=await this.load()(query,offset,ctrl.signal);
      if(ctrl.signal.aborted||this.destroyed)return;
      const unique=new Map((offset?this.results():[]).map(row=>[this.itemKey()(row),row]));
      for(const row of page.items)unique.set(this.itemKey()(row),row);
      this.results.set([...unique.values()]);this.searched.set(true);
      this.nextOffset.set(Number.isSafeInteger(page.nextOffset)&&page.nextOffset!>offset?page.nextOffset!:null);
    }catch{
      if(!ctrl.signal.aborted&&!this.destroyed)this.searchError.set(this.errorMessage());
    }finally{if(!ctrl.signal.aborted&&!this.destroyed)this.searching.set(false);}
  }
}
