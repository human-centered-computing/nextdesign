import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { I18nService } from '../../core/i18n/i18n.service';
import { NextProjectService, ProjectDraft } from './nextproject.service';
import { ProjectDevelopmentDraftComponent } from './project-development-draft.component';

describe('NextProject optional development draft', () => {
  let capability: unknown;
  let failure: boolean;
  let requests: {body:ProjectDraft;key:string}[];
  const supported={developmentDraftVersion:1,supportedDevelopmentPaths:['NEXTDEVELOPER']};
  beforeEach(()=>{
    capability=supported;failure=false;requests=[];
    TestBed.configureTestingModule({imports:[ProjectDevelopmentDraftComponent],providers:[
      {provide:I18nService,useValue:{language:()=> 'tr',translate:(k:string)=>k}},
      {provide:NextProjectService,useValue:{
        capabilities:()=>of(capability),
        create:(body:ProjectDraft,key:string)=>{
          requests.push({body,key});
          return failure?throwError(()=>new Error('temporary')):of({id:'draft-fixture',...body});
        }
      }}
    ]});
  });
  function fill(form:ProjectDevelopmentDraftComponent){
    form.title='A project';form.problem='A repeated issue';form.baseline='Baseline';
    form.benefit='Better access';form.reason='Fix the underlying issue';
    form.path='NEXTDEVELOPER';form.moduleName='NextExample';
  }
  it('sends only the selected route and module as draft metadata',()=>{
    const f=TestBed.createComponent(ProjectDevelopmentDraftComponent);
    const form=f.componentInstance;fill(form);
    const ids:string[]=[];form.created.subscribe(id=>ids.push(id));form.save();
    expect(requests.length).toBe(1);
    expect(requests[0].body.development).toEqual({path:'NEXTDEVELOPER',moduleName:'NextExample'});
    expect(ids).toEqual(['draft-fixture']);
    expect(requests[0].body).not.toHaveProperty('repositoryRef');
  });
  it('never writes an unsupported format or a non-module target',()=>{
    capability={developmentDraftVersion:0,supportedDevelopmentPaths:[]};
    const older=TestBed.createComponent(ProjectDevelopmentDraftComponent).componentInstance;
    fill(older);older.save();expect(requests.length).toBe(0);
    capability=supported;
    const ready=TestBed.createComponent(ProjectDevelopmentDraftComponent).componentInstance;
    fill(ready);ready.moduleName='https://example.invalid';ready.save();expect(requests.length).toBe(0);
  });
  it('uses the same idempotency key for a failed request and an identical retry',()=>{
    const form=TestBed.createComponent(ProjectDevelopmentDraftComponent).componentInstance;
    fill(form);failure=true;form.save();failure=false;form.save();
    expect(requests.length).toBe(2);
    expect(requests[0].key).toBe(requests[1].key);
    expect(form.error()).toBe(false);
  });

  it('submits social and writing candidates without a module or repository',()=>{
    capability={...supported,projectKindsVersion:1,supportedProjectKinds:['SOCIAL','WRITING','SOFTWARE']};
    const form=TestBed.createComponent(ProjectDevelopmentDraftComponent).componentInstance;
    for(const kind of ['SOCIAL','WRITING'] as const){
      fill(form);form.chooseKind(kind);
      expect(form.canChooseDevelopment()).toBe(false);expect(form.path).toBe('');
      form.save();
      expect(requests.at(-1)?.body).toMatchObject({kind});
      expect(requests.at(-1)?.body).not.toHaveProperty('development');
      expect(requests.at(-1)?.body).not.toHaveProperty('feedbackId');
    }
    expect(requests.length).toBe(2);
  });
  it('keeps the old request shape when the server does not advertise project kinds',()=>{
    const form=TestBed.createComponent(ProjectDevelopmentDraftComponent).componentInstance;
    fill(form);form.chooseKind('SOCIAL');form.save();
    expect(form.supportsKinds()).toBe(false);
    expect(requests[0].body).not.toHaveProperty('kind');
  });
  it('does not send a manually forced software route for a writing candidate',()=>{
    capability={...supported,projectKindsVersion:1,supportedProjectKinds:['SOCIAL','WRITING','SOFTWARE']};
    const form=TestBed.createComponent(ProjectDevelopmentDraftComponent).componentInstance;
    fill(form);form.chooseKind('WRITING');form.path='NEXTDEVELOPER';form.moduleName='NextExample';form.save();
    expect(requests.length).toBe(0);
  });
});
