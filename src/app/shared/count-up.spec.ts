import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CountUp } from './count-up';

@Component({
  selector: 'app-count-up-host',
  imports: [CountUp],
  template: `<span
    class="counter"
    [appCountUp]="total"
    countSuffix="+"
    [countDuration]="30"
  ></span>`,
})
class CountUpHost {
  protected readonly total = 42;
}

describe('CountUp', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('data-motion');
  });

  it('should start at zero and end on the target value', async () => {
    const fixture = TestBed.createComponent(CountUpHost);
    fixture.detectChanges();

    const node = fixture.nativeElement.querySelector('.counter') as HTMLElement;
    expect(node.textContent).toBe('0+');

    await new Promise((resolve) => setTimeout(resolve, 300));

    expect(node.textContent).toBe('42+');
  });

  it('should skip the animation when the animations are disabled', () => {
    document.documentElement.setAttribute('data-motion', 'reduced');

    const fixture = TestBed.createComponent(CountUpHost);
    fixture.detectChanges();

    const node = fixture.nativeElement.querySelector('.counter') as HTMLElement;
    expect(node.textContent).toBe('42+');
  });
});
