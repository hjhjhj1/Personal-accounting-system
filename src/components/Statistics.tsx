import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useApp } from '../context/AppContext';

const Statistics: React.FC = () => {
  const { getCategoryStats, getTopCategories, getMonthlyStats } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const stats = getMonthlyStats(year, month);
  const expenseStats = getCategoryStats(year, month, 'expense');
  const topCategories = getTopCategories(year, month, 5);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    const now = new Date();
    if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth())) {
      setCurrentDate(new Date(year, month + 1, 1));
    }
  };

  const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-border">
          <p className="font-medium text-text-primary">{payload[0].name}</p>
          <p className="text-danger font-bold">¥{payload[0].value.toFixed(2)}</p>
          <p className="text-text-secondary text-sm">{payload[0].payload.percentage.toFixed(1)}%</p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }: any) => {
    if (payload && payload.length) {
      return (
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {payload.map((entry: any, index: number) => (
            <div key={`legend-${index}`} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-sm text-text-secondary">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const pieData = expenseStats.map((item) => ({
    name: item.categoryName,
    value: item.amount,
    percentage: item.percentage,
    color: item.color,
  }));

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
            {year}年 {monthNames[month]} 统计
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
            <p className="text-sm text-text-secondary mb-1">总收入</p>
            <p className="text-2xl font-bold text-success">¥{stats.income.toFixed(2)}</p>
          </div>
          <div className="bg-danger/10 rounded-xl p-4 text-center">
            <p className="text-sm text-text-secondary mb-1">总支出</p>
            <p className="text-2xl font-bold text-danger">¥{stats.expense.toFixed(2)}</p>
          </div>
          <div className={`rounded-xl p-4 text-center ${stats.balance >= 0 ? 'bg-primary/10' : 'bg-warning/10'}`}>
            <p className="text-sm text-text-secondary mb-1">结余</p>
            <p className={`text-2xl font-bold ${stats.balance >= 0 ? 'text-primary' : 'text-warning'}`}>
              ¥{stats.balance.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-text-primary mb-4">支出分类占比</h3>
        
        {pieData.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📊</div>
            <p className="text-text-secondary">暂无支出数据</p>
          </div>
        ) : (
          <div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    onMouseEnter={(_, index) => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        stroke="white"
                        strokeWidth={2}
                        opacity={activeIndex === null || activeIndex === index ? 1 : 0.6}
                        style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend content={<CustomLegend />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 space-y-3">
              {pieData.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    {expenseStats[index]?.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium text-text-primary">{item.name}</span>
                      <span className="text-danger font-bold">¥{item.value.toFixed(2)}</span>
                    </div>
                    <div className="w-full bg-bg-light rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all"
                        style={{ 
                          width: `${item.percentage}%`,
                          backgroundColor: item.color
                        }}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-text-secondary">{item.percentage.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-text-primary mb-4">🏆 消费排行榜 Top 5</h3>
        
        {topCategories.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-text-secondary">暂无消费数据</p>
          </div>
        ) : (
          <div className="space-y-4">
            {topCategories.map((item, index) => {
              const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
              const maxAmount = topCategories[0]?.amount || 1;
              const barWidth = (item.amount / maxAmount) * 100;

              return (
                <div key={item.categoryId} className="relative">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl w-8 text-center">{medals[index]}</span>
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                      style={{ backgroundColor: `${item.color}20` }}
                    >
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="font-medium text-text-primary">{item.categoryName}</span>
                        <span className="text-danger font-bold">¥{item.amount.toFixed(2)}</span>
                      </div>
                      <div className="w-full bg-bg-light rounded-full h-2">
                        <div 
                          className="h-2 rounded-full transition-all"
                          style={{ 
                            width: `${barWidth}%`,
                            backgroundColor: item.color
                          }}
                        />
                      </div>
                      <div className="flex justify-between mt-1">
                        <span className="text-xs text-text-secondary">占支出 {item.percentage.toFixed(1)}%</span>
                      </div>
                    </div>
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

export default Statistics;
