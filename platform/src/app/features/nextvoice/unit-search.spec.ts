import { describe, expect, it } from 'vitest';
import { filterRoutingTargets } from './unit-search';
import type { RoutingUnit } from './nextvoice.service';
const unit=(id:string,name:string,properties:Partial<RoutingUnit>={}):RoutingUnit=>({
 id,name,active:true,selectable:true,kind:'UNIT',category:'ACADEMIC',parentId:null,...properties,
});
describe('preloaded unit search',()=>{
 const units=[
   unit('faculty','Sağlık Fakültesi',{selectable:false,kind:'CATEGORY'}),
   unit('pt','Fizik Tedavi',{parentId:'faculty'}),
   unit('work','Teknik İşler'),
   unit('hidden','Pasif Birim',{active:false}),
 ];
 it('shows every selectable unit, then matches accents and parent names while retaining the current choice',()=>{
   expect(filterRoutingTargets(units,'').map(row=>row.id)).toEqual(['pt','work']);
   expect(filterRoutingTargets(units,'saglik fizik').map(row=>row.id)).toEqual(['pt']);
   expect(filterRoutingTargets(units,'saglik fizik','work').map(row=>row.id)).toEqual(['pt','work']);
   expect(filterRoutingTargets(units,'pasif','hidden')).toEqual([]);
 });
});
