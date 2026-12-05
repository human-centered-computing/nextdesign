import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { DeveloperDocsPage, readModuleDocumentation } from './developer-docs.page';
import { I18nService } from '../../nextdesign/services/i18n.service';
const revision='a'.repeat(40),id='b'.repeat(16);
const doc={id,title:'API guide',path:'docs/API-USAGE.md',repository:'nextai',revision,language:'en',kind:'api',sourceUrl:`https://github.com/human-centered-computing/nextai/blob/${revision}/docs/API-USAGE.md`,rawUrl:`/assets/developer-docs/nextai/${id}.md`,content:'# API guide\n\n<img src=x onerror=alert(1)>\n```sh\necho synthetic\n```'};
const payload={schemaVersion:1,id:'nextai',name:'NextAI',status:'pilot',sourceRevision:revision,documents:[doc]};
describe('Developer module documentation',()=>{
 it('rejects cross-module files and executable source URLs',()=>{expect(readModuleDocumentation(payload,'nextai')).not.toBeNull();expect(readModuleDocumentation({...payload,documents:[{...doc,sourceUrl:'javascript:alert(1)'}]},'nextai')).toBeNull();expect(readModuleDocumentation({...payload,documents:[{...doc,rawUrl:'/assets/developer-docs/nextid/'+id+'.md'}]},'nextai')).toBeNull();expect(readModuleDocumentation(payload,'nextid')).toBeNull();});
 it('renders document source as text and exposes exact revision and local download links',()=>{
  TestBed.configureTestingModule({imports:[DeveloperDocsPage],providers:[provideRouter([]),provideHttpClient(),provideHttpClientTesting(),{provide:ActivatedRoute,useValue:{paramMap:of(convertToParamMap({moduleId:'nextai'}))}},{provide:I18nService,useValue:{lang:signal('en'),t:(key:string)=>key}}]});
  const fixture=TestBed.createComponent(DeveloperDocsPage);fixture.detectChanges();const http=TestBed.inject(HttpTestingController);
  http.expectOne('/assets/developer-docs/index.json').flush({schemaVersion:1,modules:[{id:'nextai',name:'NextAI',documentCount:1,apiPublished:true}]});http.expectOne('/assets/developer-docs/nextai.json').flush(payload);fixture.detectChanges();const root:HTMLElement=fixture.nativeElement;
  expect(root.querySelector('img')).toBeNull();expect(root.textContent).toContain('<img src=x onerror=alert(1)>');expect(root.querySelector('a[download]')?.getAttribute('href')).toBe(doc.rawUrl);expect(root.querySelector(`a[href="${doc.sourceUrl}"]`)).toBeTruthy();http.verify();fixture.destroy();
 });
});
