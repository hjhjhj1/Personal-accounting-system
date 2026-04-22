import type { Transaction } from '../types';

const STORAGE_KEY = 'personal-accounting-transactions';

export const loadTransactions = (): Transaction[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading transactions:', error);
    return [];
  }
};

export const saveTransactions = (transactions: Transaction[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error('Error saving transactions:', error);
  }
};

export const addTransaction = (transaction: Transaction): Transaction[] => {
  const transactions = loadTransactions();
  const newTransactions = [...transactions, transaction];
  saveTransactions(newTransactions);
  return newTransactions;
};

export const updateTransaction = (id: string, updates: Partial<Transaction>): Transaction[] => {
  const transactions = loadTransactions();
  const updatedTransactions = transactions.map(t => 
    t.id === id ? { ...t, ...updates } : t
  );
  saveTransactions(updatedTransactions);
  return updatedTransactions;
};

export const deleteTransaction = (id: string): Transaction[] => {
  const transactions = loadTransactions();
  const filteredTransactions = transactions.filter(t => t.id !== id);
  saveTransactions(filteredTransactions);
  return filteredTransactions;
};

export const clearAllTransactions = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
