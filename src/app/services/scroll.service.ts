import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private scrollTopSubject = new BehaviorSubject<number>(0);
  scrollTop$ = this.scrollTopSubject.asObservable();

  setScrollTop(value: number) {
    this.scrollTopSubject.next(value);
  }
}
