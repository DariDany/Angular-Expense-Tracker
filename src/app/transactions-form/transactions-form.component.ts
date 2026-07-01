import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../services/transaction.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validator, Validators } from '@angular/forms';
import { HighlightButtonDirective } from '../directives/highlight-button.directive';

@Component({
  selector: 'app-transactions-form',
  imports: [ReactiveFormsModule, HighlightButtonDirective, CommonModule],
  templateUrl: './transactions-form.component.html',
  styleUrl: './transactions-form.component.css'
})
export class TransactionsFormComponent {
  constructor(private transactionService: TransactionService){};
  @Output() closeFormEvent = new EventEmitter<void>();
  @Input() transactionType!: 'expense' | 'income';
  @Input() categories!: string[];

  transactionsForm = new FormGroup({
    title: new FormControl('', {
      validators: [Validators.required],
      nonNullable: true
    }),
    category: new FormControl('', {
      validators: [Validators.required],
      nonNullable: true
    }),
    amount: new FormControl(0, {
      validators: [Validators.required],
      nonNullable: true
    }),
    date: new FormControl(new Date(), {
      validators: [Validators.required],
      nonNullable: true
    })
  });

  onSubmit(): void{
    if (this.transactionsForm.invalid) {
      this.transactionsForm.markAllAsTouched();
      return;
    }
    const formValue = this.transactionsForm.getRawValue();
    this.transactionService.addTransaction({
      id: Date.now(),
      title: formValue.title,
      category: formValue.category,
      amount: formValue.amount,
      date: formValue.date,
      type: this.transactionType
    });

    this.closeFormEvent.emit();
  }

  closeForm(){
    this.closeFormEvent.emit();
  }
}
