export interface Transaction {
    id: number,
    title: string,
    category: string,
    amount: number,
    date: Date,
    type: 'income' | 'expense'
};