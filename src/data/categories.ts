import type { Category } from '../types';

export const defaultCategories: Category[] = [
  { id: 'food', name: '餐饮', type: 'expense', icon: '🍔', color: '#ef4444' },
  { id: 'transport', name: '交通', type: 'expense', icon: '🚗', color: '#f59e0b' },
  { id: 'shopping', name: '购物', type: 'expense', icon: '🛒', color: '#8b5cf6' },
  { id: 'entertainment', name: '娱乐', type: 'expense', icon: '🎮', color: '#ec4899' },
  { id: 'housing', name: '住房', type: 'expense', icon: '🏠', color: '#06b6d4' },
  { id: 'health', name: '医疗', type: 'expense', icon: '💊', color: '#22c55e' },
  { id: 'education', name: '教育', type: 'expense', icon: '📚', color: '#3b82f6' },
  { id: 'other_expense', name: '其他', type: 'expense', icon: '📝', color: '#64748b' },
  { id: 'salary', name: '工资', type: 'income', icon: '💰', color: '#22c55e' },
  { id: 'bonus', name: '奖金', type: 'income', icon: '🎁', color: '#3b82f6' },
  { id: 'investment', name: '投资', type: 'income', icon: '📈', color: '#f59e0b' },
  { id: 'other_income', name: '其他', type: 'income', icon: '📝', color: '#64748b' },
];

export const getCategoriesByType = (type: 'income' | 'expense') => {
  return defaultCategories.filter(cat => cat.type === type);
};

export const getCategoryById = (id: string) => {
  return defaultCategories.find(cat => cat.id === id);
};
