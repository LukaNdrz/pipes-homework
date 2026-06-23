import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, TitleCasePipe, UpperCasePipe, NgFor } from '@angular/common';
import { ReversePipe } from './pipes/reverse-pipe';
import { RemoveVowelsPipe } from './pipes/remove-vowels-pipe';
import { GradePipe } from './pipes/grade-pipe';
import { PhoneFormatPipe } from './pipes/phone-format-pipe';
import { TruncatePipe } from './pipes/truncate-pipe';
import { FirstLastCapPipe } from './pipes/first-last-cap-pipe';
import { TaskStatusPipe } from './pipes/task-status-pipe';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,
  imports: [
    NgFor,
    TitleCasePipe, CurrencyPipe, DatePipe, UpperCasePipe,
    ReversePipe, RemoveVowelsPipe, GradePipe,
    PhoneFormatPipe, TruncatePipe, FirstLastCapPipe, TaskStatusPipe
  ]
})
export class App {
  // Task 1
  fullName = 'luka nadiradze';

  // Task 2
  products = [
    { name: 'MacBook Pro', price: 7499 },
    { name: 'Sony WH-1000XM5', price: 1250 },
    { name: 'Samsung Galaxy S24', price: 3200 }
  ];

  // Task 3
  dates = [
    new Date('2026-01-15'),
    new Date('2025-06-22'),
    new Date('2024-12-31')
  ];

  // Task 4 & 5
  testWord = 'Angular';

  // Task 6
  students = [
    { name: 'Ana', score: 95 },
    { name: 'Giorgi', score: 78 },
    { name: 'Nino', score: 62 },
    { name: 'Sandro', score: 41 }
  ];

  // Task 7
  phones = [599123456, 577654321];

  // Task 8
  shopProducts = [
    { name: 'MacBook Pro M4', price: 7499, description: 'Apple silicon chip with incredible performance' },
    { name: 'Sony WH-1000XM5', price: 1250, description: 'Industry-leading noise cancellation headphones' }
  ];

  // Task 9
  testPhrase = 'hello world';

  // Task 10
  todos = [
    { title: 'Angular pipes შესწავლა', completed: true },
    { title: 'Custom pipe-ების დაწერა', completed: true },
    { title: 'Project-ის დასრულება', completed: false },
    { title: 'Exam მომზადება', completed: false }
  ];
}