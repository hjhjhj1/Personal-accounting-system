import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getCategoryById } from '../data/categories';
import type { Transaction } from '../types';

const TransactionList: React.FC = () => {
  const { getTransactionsByMonth, getMonthlyStats, deleteTransaction } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const stats = getMonthlyStats(year, month);
  const transactions = getTransactionsByMonth(year, month);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    const now = new Date();
    if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth())) {
      setCurrentDate(new Date(year, month + 1, 1));
    }
  };

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      deleteTransaction(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  };

  const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];

  const groupTransactionsByDate = (trans: Transaction[]) => {
    const groups: { [key: string]: Transaction[] } = {};
    trans.forEach(t => {
      const date = t.date;
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(t);
    });
    return Object.entries(groups).sort((a, b) => new Date(b[0]).getTime() - new Date(a[0]).getTime());
  };

  const groupedTransactions = groupTransactionsByDate(transactions);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handlePrevMonth}
            className="p-2 hover:bg-bg-light rounded-lg transition-colors"
          >
            <svg className="w-6 h-6 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 className="text-xl font-bold text-text-primary">
            {year}年 {monthNames[month]}
          </h2>
          <button
            onClick={handleNextMonth}
            className="p-2 hover:bg-bg-light rounded-lg transition-colors"
          >
            <svg className="w-6 h-6 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-success/10 rounded-xl p-4 text-center">
            <p className="text-sm text-text-secondary mb-1">收入</p>
            <p className="text-xl font-bold text-success">+¥{stats.income.toFixed(2)}</p>
          </div>
          <div className="bg-danger/10 rounded-xl p-4 text-center">
            <p className="text-sm text-text-secondary mb-1">支出</p>
            <p className="text-xl font-bold text-danger">-¥{stats.expense.toFixed(2)}</p>
          </div>
          <div className={`rounded-xl p-4 text-center ${stats.balance >= 0 ? 'bg-primary/10' : 'bg-warning/10'}`}>
            <p className="text-sm text-text-secondary mb-1">结余</p>
            <p className={`text-xl font-bold ${stats.balance >= 0 ? 'text-primary' : 'text-warning'}`}>
              {stats.balance >= 0 ? '+' : ''}¥{stats.balance.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-text-primary mb-4">交易记录</h3>
        
        {groupedTransactions.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <p className="text-text-secondary">暂无交易记录</p>
            <p className="text-sm text-text-secondary mt-2">去记一笔吧！</p>
          </div>
        ) : (
          <div className="space-y-4">
            {groupedTransactions.map(([date, dayTransactions]) => {
              const dayIncome = dayTransactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
              const dayExpense = dayTransactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
              
              return (
                <div key={date}>
                  <div className="flex items-center justify-between mb-2 px-2">
                    <span className="text-sm font-medium text-text-secondary">{formatDate(date)}</span>
                    <div className="flex gap-4 text-sm">
                      {dayIncome > 0 && <span className="text-success">收入 +¥{dayIncome.toFixed(2)}</span>}
                      {dayExpense > 0 && <span className="text-danger">支出 -¥{dayExpense.toFixed(2)}</span>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    {dayTransactions.map((transaction) => {
                      const category = getCategoryById(transaction.categoryId);
                      return (
                        <div
                          key={transaction.id}
                          className={`flex items-center justify-between p-4 rounded-xl transition-all ${deleteConfirm === transaction.id ? 'bg-danger/10 border border-danger/30' : 'bg-bg-light hover:bg-bg-light/80'}`}
                        >
                          <div className="flex items-center gap-4">
                            <div 
                              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                              style={{ backgroundColor: `${category?.color}20` }}
                            >
                              {category?.icon}
                            </div>
                            <div>
                              <p className="font-medium text-text-primary">{category?.name}</p>
                              {transaction.note && (
                                <p className="text-sm text-text-secondary">{transaction.note}</p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`font-bold text-lg ${transaction.type === 'income' ? 'text-success' : 'text-danger'}`}>
                              {transaction.type === 'income' ? '+' : '-'}¥{transaction.amount.toFixed(2)}
                            </span>
                            <button
                              onClick={() => handleDelete(transaction.id)}
                              className={`p-2 rounded-lg transition-colors ${deleteConfirm === transaction.id ? 'bg-danger text-white' : 'text-text-secondary hover:text-danger hover:bg-danger/10'}`}
                            >
                              {deleteConfirm === transaction.id ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionList;
