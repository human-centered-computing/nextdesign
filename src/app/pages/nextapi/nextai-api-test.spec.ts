import { describe, expect, it } from 'vitest';
import { allowsNextAiAgent, validNextAiId, validNextAiResult } from './nextai-api-test.component';

describe('NextAI API live form',()=>{
 const route={id:'llama-confidential',name:'Qwen',enabled:true,local:true,modelId:'qwen',connectionId:'strict',classification:'CONFIDENTIAL'};
 const response={text:'12',modelId:'qwen',connectionId:'strict',fallbackUsed:false,
  requiresHumanReview:true,verified:false,executedActions:[]};
 it('proves the exact selected model and not a fallback',()=>{
  expect(validNextAiResult(response,route)).toBe(true);
  expect(validNextAiResult({...response,connectionId:'other'},route)).toBe(false);
  expect(validNextAiResult({...response,fallbackUsed:true},route)).toBe(false);
  expect(validNextAiResult({...response,text:'not 12'},route)).toBe(false);
  expect(validNextAiId('../anything')).toBe(false);
 });
 it('enforces the more restrictive agent classification and explicit local eligibility',()=>{
  expect(allowsNextAiAgent(route,'CONFIDENTIAL','PUBLIC')).toBe(true);
  expect(allowsNextAiAgent({...route,local:false},'CONFIDENTIAL','PUBLIC')).toBe(false);
  expect(allowsNextAiAgent({...route,classification:'PUBLIC',publicOnly:true},'PUBLIC','CONFIDENTIAL')).toBe(false);
  expect(allowsNextAiAgent(route,'RESTRICTED','CONFIDENTIAL')).toBe(false);
 });
 it('renders agent output only as a draft with no executed actions',()=>{
  expect(validNextAiResult({...response,text:'A draft'},route,true)).toBe(true);
  expect(validNextAiResult({...response,executedActions:['unexpected']},route,true)).toBe(false);
 });
});
