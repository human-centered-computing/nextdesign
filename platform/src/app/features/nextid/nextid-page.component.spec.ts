import { TestBed } from '@angular/core/testing';
import { afterEach,describe,expect,it } from 'vitest';
import { AuthService } from '../../core/auth/auth.service';
import { APP_CONFIG } from '../../core/config/app-config';
import { I18nService } from '../../core/i18n/i18n.service';
import { NextIdPageComponent } from './nextid-page.component';
describe('NextID canonical workspace',()=>{
 afterEach(()=>{TestBed.resetTestingModule();localStorage.clear();document.documentElement.dir='ltr';});
 function create(admin=false,local=false,roles:string[]=local?['account.manage-account']:[]){
  TestBed.configureTestingModule({imports:[NextIdPageComponent],providers:[{provide:AuthService,useValue:{user:()=>({username:'synthetic',displayName:'Synthetic user',email:'test@example.invalid',roles}),hasPermission:()=>admin}},{provide:APP_CONFIG,useValue:{auth:{url:local?'http://nextlife.localhost/id':'https://identity.example.invalid',realm:local?'nextlife':'institution'},serviceLinks:local?{}:{nextidAdmin:'https://identity.example.invalid/admin/master/console/'}}}]});
  const fixture=TestBed.createComponent(NextIdPageComponent);fixture.detectChanges();return fixture;
 }
 it('retains the module page and offers account security without an automatic redirect',()=>{
  const fixture=create();expect(fixture.nativeElement.textContent).toContain('Synthetic user');
  const links=fixture.nativeElement.querySelectorAll('a');expect(links.length).toBe(1);expect(links[0].href).toBe('https://identity.example.invalid/realms/institution/account/');expect(links[0].rel).toContain('noopener');
 });
 it('shows the configured advanced console only for administrators',()=>{
  const fixture=create(true);expect(fixture.nativeElement.querySelectorAll('a').length).toBe(2);
 });
 it('keeps local administration inside NextID without routing to the console or NextRole',()=>{
  const fixture=create(true,true);
  const links=Array.from(fixture.nativeElement.querySelectorAll('a'),(el:unknown)=>(el as HTMLAnchorElement).getAttribute('href'));
  expect(links).toEqual(['http://nextlife.localhost/id/realms/nextlife/account/','/nextid/yonetim']);
 });
 it('keeps only the personal NextID link for a local non-admin',()=>{
  const fixture=create(false,true);
  const links=Array.from(fixture.nativeElement.querySelectorAll('a'),(el:unknown)=>(el as HTMLAnchorElement).getAttribute('href'));
  expect(links).toEqual(['http://nextlife.localhost/id/realms/nextlife/account/']);
 });
 it('does not offer an unavailable personal account link or expose infrastructure administration',()=>{
  const fixture=create(true,true,[]);
  const host: HTMLElement=fixture.nativeElement;
  expect(host.querySelector('.unavailable')).toBeTruthy();
  expect([...host.querySelectorAll('a')].map(a=>a.getAttribute('href'))).toEqual(['/nextid/yonetim']);
 });
 it('localizes the identity workspace in four languages',()=>{
  const fixture=create();for(const language of ['en','tr','de','ar'] as const){TestBed.inject(I18nService).setLanguage(language);fixture.detectChanges();expect(fixture.nativeElement.querySelector('h1').textContent.length).toBeGreaterThan(3);}
  expect(document.documentElement.dir).toBe('rtl');
 });
});
