import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { validPracticeAmount, WalletPracticeComponent } from './wallet-practice.component';

describe('NextTeach cüzdan alıştırması', () => {
  it('tarayıcıda dış sayfa açmadan tahsis, önizleme ve aktarımı çalıştırır', () => {
    const fixture = TestBed.createComponent(WalletPracticeComponent);
    const host: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();
    const click = (label: string) => {
      const button = [...host.querySelectorAll('button')].find(b => b.textContent?.trim() === label);
      expect(button, label).toBeTruthy();
      button!.click();
      fixture.detectChanges();
    };
    click('Cüzdan dersini aç');
    expect(host.querySelector('iframe')).toBeNull();
    click('İki deneme cüzdanı oluştur');
    click('100 deneme birimi tahsis et');
    click('Gönderimi incele');
    const input = host.querySelector('input')!;
    input.value = '30';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(host.textContent).not.toContain('Deneme aktarımını onayla');
    input.value = '25';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    click('Gönderimi incele');
    click('Deneme aktarımını onayla');
    expect(host.querySelector('[data-testid=first-balance]')?.textContent).toBe('75');
    expect(host.querySelector('[data-testid=second-balance]')?.textContent).toBe('25');
    expect(fixture.componentInstance.total()).toBe(100);
    fixture.componentInstance.send();
    expect(fixture.componentInstance.first()).toBe(75);
    click('Alıştırmayı sıfırla');
    expect(fixture.componentInstance.total()).toBe(0);
  });

  it('geçersiz ve yetersiz bakiyeli miktarları reddeder', () => {
    for (const amount of ['', '0', '-5', '1.5', '1e1', '101', 'NaN']) {
      expect(validPracticeAmount(amount, 100)).toBeNull();
    }
    expect(validPracticeAmount('25', 100)).toBe(25);
  });
});
