import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionsListComponent } from '../transactions-list/transactions-list.component';
import { TransactionsFormComponent } from '../transactions-form/transactions-form.component';
import { TransactionService } from '../services/transaction.service';
import { HighlightButtonDirective } from '../directives/highlight-button.directive';
import { CategoryListComponent } from '../category-list/category-list.component';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard-transactions',
  imports: [TransactionsListComponent, TransactionsFormComponent, CommonModule, HighlightButtonDirective, CurrencyPipe, CategoryListComponent],
  standalone: true,
  templateUrl: './dashboard-transactions.component.html',
  styleUrl: './dashboard-transactions.component.css'
})
export class DashboardTransactionsComponent implements OnInit{
  isFormOpen: boolean = false;
  transactionType!: 'expense' | 'income';
  balance: number = 0;
  totalIncomes: number = 0;
  totalExpenses: number = 0;
  categoriesExpenses: string[] = ['Food', 'Transport', 'Bills', 'Clothes', 'Other'];
  categoriesIncome: string[] =['Salary', 'Business', 'Freelance', 'Gifts', 'Other'];
  categories: string[] = [];

  constructor(private transactionService: TransactionService){};

  ngOnInit(): void {
    this.transactionService.addTransaction$.subscribe(state => {
      Object.assign(this, state);
    });
  }

  openForm(type: 'expense' | 'income') {
    this.isFormOpen = true;
    this.transactionType = type;
    if(type==='expense') {
      this.categories = this.categoriesExpenses;
    } else {
      this.categories = this.categoriesIncome;
    }
  }
  closeForm() {
    this.isFormOpen = false
  }
}
