import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActiveCategoryDirective } from '../directives/active-category.directive';
import { TransactionService } from '../services/transaction.service';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, ActiveCategoryDirective],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css'
})
export class CategoryListComponent {
  @Input() categoriesExpenses!: string[];
  @Input() categoriesIncome!: string[];

  selectedCategory: string | null = 'All';

  constructor(private transactionService: TransactionService){};

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.transactionService.selectCategory(category);
  }
}
