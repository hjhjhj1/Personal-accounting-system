import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Transaction, TransactionType, MonthlyStats, CategoryStats } from '../types';
import { loadTransactions, saveTransactions } from '../utils/storage';
import { getCategoryById } from '../data/categories';

interface AppContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt'>) => void;
  deleteTransaction: (id: string) => void;
  getMonthlyStats: (year: number, month: number) => MonthlyStats;
  getCategoryStats: (year: number, month: number, type: TransactionType) => CategoryStats[];
  getTopCategories: (year: number, month: number, limit: number) => CategoryStats[];
  getTransactionsByMonth: (year: number, month: number) => Transaction[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const saved = loadTransactions();
    setTransactions(saved);
  }, []);

  useEffect(() => {
    if (transactions.length > 0 || localStorage.getItem('personal-accounting-transactions')) {
      saveTransactions(transactions);
    }
  }, [transactions]);

  const addTransactionHandler = (transaction: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const deleteTransactionHandler = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const getTransactionsByMonth = (year: number, month: number) => {
    return transactions.filter(t => {
      const date = new Date(t.date);
      return date.getFullYear() === year && date.getMonth() === month;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const getMonthlyStats = (year: number, month: number): MonthlyStats => {
    const monthlyTransactions = getTransactionsByMonth(year, month);
    const income = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return { income, expense, balance: income - expense };
  };

  const getCategoryStats = (year: number, month: number, type: TransactionType): CategoryStats[] => {
    const monthlyTransactions = getTransactionsByMonth(year, month).filter(t => t.type === type);
    const categoryMap = new Map<string, number>();

    monthlyTransactions.forEach(t => {
      const current = categoryMap.get(t.categoryId) || 0;
      categoryMap.set(t.categoryId, current + t.amount);
    });

    const total = Array.from(categoryMap.values()).reduce((sum, v) => sum + v, 0);

    const stats: CategoryStats[] = [];
    categoryMap.forEach((amount, categoryId) => {
      const category = getCategoryById(categoryId);
      if (category) {
        stats.push({
          categoryId,
          categoryName: category.name,
          amount,
          percentage: total > 0 ? (amount / total) * 100 : 0,
          color: category.color,
          icon: category.icon,
        });
      }
    });

    return stats.sort((a, b) => b.amount - a.amount);
  };

  const getTopCategories = (year: number, month: number, limit: number): CategoryStats[] => {
    const stats = getCategoryStats(year, month, 'expense');
    return stats.slice(0, limit);
  };

  const value: AppContextType = {
    transactions,
    addTransaction: addTransactionHandler,
    deleteTransaction: deleteTransactionHandler,
    getMonthlyStats,
    getCategoryStats,
    getTopCategories,
    getTransactionsByMonth,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
