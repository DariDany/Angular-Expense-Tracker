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
    this.addTransactionSource.next({
      transactions: this.transactions,
      balance: this.balance,
      totalIncomes: this.totalIncomes,
      totalExpenses: this.totalExpenses
    });
  }
}
