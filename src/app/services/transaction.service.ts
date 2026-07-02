import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Transaction } from '../models/transaction';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  transactions: Transaction[] = [];
  balance: number = 0;
  totalIncomes: number = 0;
  totalExpenses: number = 0;
  storageKey: string = 'transactions_data';

  constructor() {
    this.loadFromStorage();
  }

  private addTransactionSource = new Subject<{
    transactions: Transaction[],
    balance: number,
    totalIncomes: number,
    totalExpenses: number
  }>();
  addTransaction$ = this.addTransactionSource.asObservable();
  addTransaction(transaction: Transaction) {
    if (transaction.type==='income'){
      this.balance += transaction.amount;
      this.totalIncomes += transaction.amount;
    } else {
      this.balance -= transaction.amount;
      this.totalExpenses += transaction.amount;
    }
    this.transactions = [...this.transactions, transaction];

    this.saveToStorage();
    
    this.addTransactionSource.next({
      transactions: this.transactions,
      balance: this.balance,
      totalIncomes: this.totalIncomes,
      totalExpenses: this.totalExpenses
    });
  }

  private selectCategorySource = new Subject<string>();
  selectCategory$ = this.selectCategorySource.asObservable();
  selectCategory(category: string){
    this.selectCategorySource.next(category);
  }

  private loadFromStorage() {
    const data = localStorage.getItem(this.storageKey);

    if (!data) return;

    const parsed = JSON.parse(data);

    this.transactions = parsed.transactions || [];
    this.balance = parsed.balance || 0;
    this.totalIncomes = parsed.totalIncomes || 0;
    this.totalExpenses = parsed.totalExpenses || 0;
  }

  private saveToStorage() {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify({
        transactions: this.transactions,
        balance: this.balance,
        totalIncomes: this.totalIncomes,
        totalExpenses: this.totalExpenses
      })
    );
  }
}
