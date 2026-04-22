import React, { useState } from 'react';
import type { TransactionType } from '../types';
import { getCategoriesByType } from '../data/categories';
import { useApp } from '../context/AppContext';

const AddTransaction: React.FC = () => {
  const { addTransaction } = useApp();
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [showSuccess, setShowSuccess] = useState(false);

  const categories = getCategoriesByType(type);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !categoryId) {
      alert('请填写金额和选择分类');
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      alert('请输入有效的金额');
      return;
    }

    addTransaction({
      type,
      amount: amountNum,
      categoryId,
      note: note || undefined,
      date,
    });

    setAmount('');
    setCategoryId('');
    setNote('');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategoryId('');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-text-primary mb-6">记一笔</h2>
      
      {showSuccess && (
        <div className="bg-success/10 text-success border border-success/30 rounded-lg p-3 mb-4 text-center">
          记账成功！
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="flex bg-bg-light rounded-lg p-1 mb-6">
          <button
            type="button"
            onClick={() => handleTypeChange('expense')}
            className={`flex-1 py-3 rounded-md font-medium transition-all ${type === 'expense' ? 'bg-danger text-white shadow-md' : 'text-text-secondary hover:text-text-primary'}`}
          >
            支出
          </button>
          <button
            type="button"
            onClick={() => handleTypeChange('income')}
            className={`flex-1 py-3 rounded-md font-medium transition-all ${type === 'income' ? 'bg-success text-white shadow-md' : 'text-text-secondary hover:text-text-primary'}`}
          >
            收入
          </button>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-text-secondary mb-2">
            金额
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-text-primary">¥</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0"
              className="w-full pl-10 pr-4 py-4 text-3xl font-bold text-text-primary bg-bg-light border-2 border-transparent rounded-xl focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-text-secondary mb-3">
            分类
          </label>
          <div className="grid grid-cols-4 gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setCategoryId(category.id)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${categoryId === category.id ? 'bg-primary/10 border-2 border-primary shadow-md' : 'bg-bg-light border-2 border-transparent hover:border-border'}`}
              >
                <span className="text-2xl mb-1">{category.icon}</span>
                <span className="text-sm text-text-primary font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-text-secondary mb-2">
            日期
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 bg-bg-light border-2 border-transparent rounded-xl focus:border-primary focus:outline-none transition-colors text-text-primary"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-text-secondary mb-2">
            备注（可选）
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="添加备注..."
            maxLength={50}
            className="w-full px-4 py-3 bg-bg-light border-2 border-transparent rounded-xl focus:border-primary focus:outline-none transition-colors text-text-primary"
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl shadow-lg transition-all active:scale-98"
        >
          保存
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;
