import { Component } from '@angular/core';
import { Transaction } from '../models/transaction';
import { Input } from '@angular/core';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-transaction',
  imports: [DatePipe, CurrencyPipe, NgClass],
  standalone: true,
  templateUrl: './transaction.component.html',
  styleUrl: './transaction.component.css'
})
export class TransactionComponent {
  @Input() transaction!: Transaction;

  categoriesConfig: Record<string, { class: string; icon: string }> = {
    Food: {
      class: 'food',
      icon: 'icons/food.svg'
    },
    Transport: {
      class: 'transport',
      icon: 'icons/transport.svg'
    },
    Bills: {
      class: 'bills',
      icon: 'icons/bills.svg'
    },
    Clothes: {
      class: 'clothes',
      icon: 'icons/clothes.svg'
    },
    Salary: {
      class: 'salary',
      icon: 'icons/salary.svg'
    },
    Business: {
      class: 'business',
      icon: 'icons/business.svg'
    },
    Freelance: {
      class: 'freelance',
      icon: 'icons/freelance.svg'
    },
    Gifts: {
      class: 'gifts',
      icon: 'icons/gift.svg'
    },
    Other: {
      class: 'other',
      icon: 'icons/other.svg'
    }
  };
}
