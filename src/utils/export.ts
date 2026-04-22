import type { Transaction } from '../types';
import { getCategoryById } from '../data/categories';

export const exportToCSV = (transactions: Transaction[]) => {
  if (transactions.length === 0) {
    alert('暂无数据可导出');
    return;
  }

  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const headers = ['日期', '类型', '分类', '金额', '备注'];
  
  const rows = sortedTransactions.map(t => {
    const category = getCategoryById(t.categoryId);
    return [
      t.date,
      t.type === 'income' ? '收入' : '支出',
      category?.name || '未知',
      t.amount.toFixed(2),
      t.note || '',
    ];
  });

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });

  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  const now = new Date();
  const dateStr = `${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}`;
  
  link.setAttribute('href', url);
  link.setAttribute('download', `记账记录_${dateStr}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
