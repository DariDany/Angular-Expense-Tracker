import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionComponent } from '../transaction/transaction.component';
import { TransactionService } from '../services/transaction.service';
import { Transaction } from '../models/transaction';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-transactions-list',
  imports: [TransactionComponent, CommonModule],
  standalone: true,
  templateUrl: './transactions-list.component.html',
  styleUrl: './transactions-list.component.css'
})
export class TransactionsListComponent implements OnInit{
  transactions: Transaction[] = [];
  constructor(private transactionService: TransactionService) {};

  ngOnInit(): void {
    this.transactionService.addTransaction$.subscribe(transactionState => {
      this.transactions = transactionState.transactions;
      this.transactions = this.transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    })
  }
}
