export const PROVIDER_CATALOG = '/api/nextai/gateway/v1/providers';
export const SUPPORT_GUIDES = '/api/nextsupport/online/nextdeveloper/guides';
export const PROJECTS_API = '/api/nextproject/projects';
type TestClassification='PUBLIC'|'INTERNAL'|'CONFIDENTIAL';
export type StudioRow = {title:string; detail?:string; enabled?:boolean; local?:boolean; routeId?:string;
  connectionId?:string; testClassification?:TestClassification};
function studioTestClassification(item:Record<string,unknown>):TestClassification|undefined {
 const level=item['classification']===undefined||item['classification']===''?'PUBLIC':item['classification'];
 if(level!=='PUBLIC'&&level!=='INTERNAL'&&level!=='CONFIDENTIAL')return undefined;
 if((item['publicOnly']===true&&level!=='PUBLIC')||(level==='CONFIDENTIAL'&&item['local']!==true))return undefined;
 return level;
}
const object = (v:unknown):v is Record<string,unknown> => typeof v==='object'&&v!==null&&!Array.isArray(v);
const short = (v:unknown,max=160) => typeof v==='string' ? v.trim().slice(0,max) : '';
export function studioRows(kind:string,data:unknown):StudioRow[]|null {
 if(kind==='nextshield'||kind==='nextdeveloper'||kind==='nextdesign'){
  if(!object(data))return null;
  if(kind==='nextdesign')return [{title:short(data['name']||data['theme'])||'NextDesign'}];
  const state=short(data['status']||data['state']);
  if(!/^(ok|up|healthy|ready|available|running)$/i.test(state))return null;
  return [{title:state}];
 }
 if(!Array.isArray(data))return null;
 const rows:StudioRow[]=[];
 for(const item of data.slice(0,50)){
  if(!object(item))return null;
  const title=short(kind==='nextai'?item['name']:kind==='nextroadmap'?item['module']:item['title']);
  if(!title)return null;
  if(kind==='nextai'&&(typeof item['enabled']!=='boolean'||!short(item['modelId'])))return null;
  rows.push({title,detail:short(kind==='nextai'?item['modelId']:kind==='nextsupport'?item['excerpt']:kind==='nextroadmap'?item['decidedAt']:item['stage'],400),
   ...(kind==='nextai'?{enabled:item['enabled']===true,local:item['local']===true,connectionId:short(item['connectionId'])||undefined,testClassification:studioTestClassification(item),routeId:typeof item['id']==='string'&&/^[a-z0-9][a-z0-9_-]{0,79}$/.test(item['id'])?item['id']:undefined}:{})});
 }
 return rows;
}
