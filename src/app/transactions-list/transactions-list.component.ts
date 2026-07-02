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
  filteredTransactions: Transaction[] = [];
  selectedCategory: string = 'All';
  constructor(private transactionService: TransactionService) {};

  ngOnInit(): void {
    this.transactions = this.transactionService.transactions;
    this.applyFilter();
    
    this.transactionService.addTransaction$.subscribe(transactionState => {
      this.transactions = transactionState.transactions;
      this.applyFilter();
    })

    this.transactionService.selectCategory$.subscribe(category => {
      this.selectedCategory = category;
      this.applyFilter();
    })
  }

  applyFilter() {
    if (this.selectedCategory === 'All') {
      this.filteredTransactions = this.transactions;
    } else {
      this.filteredTransactions = this.transactions.filter(t => t.category === this.selectedCategory);
    }
  }
}
