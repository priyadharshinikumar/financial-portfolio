import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InvestmentService {
  private investments = new BehaviorSubject<any[]>([]);
  investments$ = this.investments.asObservable();

  addInvestment(inv: any) {
    const current = this.investments.value;
    this.investments.next([...current, inv]);
  }
}
