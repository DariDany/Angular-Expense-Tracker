# Angular Expense Tracker

Angular Expense Tracker is a personal learning project built to practice developing a real-world Angular application with a focus on state management, reactive forms, data persistence, and reusable UI components.

The goal of this project was to simulate a simple personal finance tracker while exploring Angular features beyond basic component development.

---

## About the Project

This application allows users to manage personal income and expenses, monitor their balance, and organize transactions by category.

Unlike a simple CRUD application, the project focuses on handling application state, form validation, filtering, and data persistence using Angular's built-in tools.

---

## Project Goals

- Practice building a larger Angular application
- Work with Reactive Forms and validation
- Manage shared application state through services
- Persist application data using Local Storage
- Implement transaction filtering
- Improve component reusability
- Practice Angular directives and pipes

---

## Features

- Add income and expense transactions
- Balance calculation
- Total income and expense statistics
- Category-based filtering
- Persistent data using Local Storage
- Form validation with Reactive Forms
- Responsive and reusable UI components
- Custom hover directives
- Category icons and visual styling

---

## Technologies Used

- Angular
- TypeScript
- RxJS
- Reactive Forms
- Local Storage API
- HTML5
- CSS3

---

## Application Structure

The project is organized into independent UI components responsible for different parts of the application:

- Dashboard
- Transaction List
- Transaction Card
- Transaction Form
- Category Filter

Business logic is separated into a dedicated `TransactionService`, responsible for:

- transaction management
- balance calculation
- category selection
- Local Storage persistence
- application state updates

---

## State Management

Application state is managed through Angular services and RxJS Subjects.

The service broadcasts changes when:

- a transaction is added
- the selected category changes

Components subscribe to these events and update their UI accordingly.

---

## Data Persistence

All transactions are automatically stored in **Local Storage**, allowing application data to remain available after refreshing the page.

Stored information includes:

- transactions
- current balance
- total income
- total expenses

---

## What I Learned

Through this project I improved my understanding of:

- Reactive Forms
- Form validation
- RxJS Subjects and Observables
- Angular services
- State synchronization between components
- Local Storage integration
- Data filtering
- Angular built-in pipes
- Reusable component design

---

## Future Improvements

Possible future enhancements include:

- Edit and delete transactions
- Charts and analytics
- Monthly reports
- Backend API integration
- Authentication
- Dark mode
- Unit testing
- Angular Signals or NgRx

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/DariDany/Angular-Expense-Tracker.git
cd Angular-Expense-Tracker
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
ng serve
```

Open your browser at:

```
http://localhost:4200
```

---


## Notes

This project was created as a personal learning project to deepen my knowledge of Angular by building a practical finance tracking application. The primary focus was on state management, Reactive Forms, and data persistence using Angular's core features rather than external libraries.

## Screenshots
<img width="1544" height="536" alt="image" src="https://github.com/user-attachments/assets/aa5835fa-d9e0-45f9-88b9-0e6a4e23a706" />
<img width="1546" height="584" alt="image" src="https://github.com/user-attachments/assets/ff2c38ee-59fc-48e8-8158-7774665166ba" />
<img width="1520" height="649" alt="image" src="https://github.com/user-attachments/assets/6ca8ff7e-0981-4778-86b2-a140ea95ad7f" />
<img width="1524" height="520" alt="image" src="https://github.com/user-attachments/assets/3c3a4377-d92c-4222-b08c-dd8f578ee21d" />
