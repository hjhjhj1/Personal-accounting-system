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
      <h2 className="text-xl font-bold text-gray-900 mb-6">记一笔</h2>
      
      {showSuccess && (
        <div className="bg-green-50 text-green-600 border border-green-200 rounded-lg p-3 mb-4 text-center">
          记账成功！
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <button
            type="button"
            onClick={() => handleTypeChange('expense')}
            className={`flex-1 py-3 rounded-md font-medium transition-all ${type === 'expense' ? 'bg-red-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
          >
            支出
          </button>
          <button
            type="button"
            onClick={() => handleTypeChange('income')}
            className={`flex-1 py-3 rounded-md font-medium transition-all ${type === 'income' ? 'bg-green-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
          >
            收入
          </button>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-500 mb-2">
            金额
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-900">¥</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0"
              className="w-full pl-10 pr-4 py-4 text-3xl font-bold text-gray-900 bg-gray-100 border-2 border-transparent rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-500 mb-3">
            分类
          </label>
          <div className="grid grid-cols-4 gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setCategoryId(category.id)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${categoryId === category.id ? 'bg-blue-50 border-2 border-blue-500 shadow-md' : 'bg-gray-100 border-2 border-transparent hover:border-gray-200'}`}
              >
                <span className="text-2xl mb-1">{category.icon}</span>
                <span className="text-sm text-gray-900 font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-500 mb-2">
            日期
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 bg-gray-100 border-2 border-transparent rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-gray-900"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-500 mb-2">
            备注（可选）
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="添加备注..."
            maxLength={50}
            className="w-full px-4 py-3 bg-gray-100 border-2 border-transparent rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-gray-900"
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg transition-all active:scale-98"
        >
          保存
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;
