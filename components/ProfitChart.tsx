import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';

interface ProfitChartProps {
  weeklyProfit: number;
}

export const ProfitChart: React.FC<ProfitChartProps> = ({ weeklyProfit }) => {
  const annualProfit = weeklyProfit * 52;
  const bankProfit = (weeklyProfit / 0.016) * 0.04; // Assuming 4% bank APY vs 1.6% weekly (~130% APY)

  const data = [
    {
      name: 'Традиционный Банк (4%)',
      profit: bankProfit,
      color: '#64748b' // slate-500
    },
    {
      name: 'WingsNode Стратегия (~130%)',
      profit: annualProfit,
      color: '#8b5cf6' // violet-500
    }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded shadow-lg">
          <p className="text-white font-bold">{`${payload[0].payload.name}`}</p>
          <p className="text-wings-400">{`Годовая прибыль: $${payload[0].value.toFixed(2)}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-64 mt-6 glass-panel p-4 rounded-xl">
      <h3 className="text-lg font-display font-bold mb-4 text-center">Сравнение годовой доходности ($)</h3>
      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" width={150} tick={{fill: '#cbd5e1', fontSize: 12}} />
          <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
          <Bar dataKey="profit" radius={[0, 4, 4, 0]} barSize={40}>
             {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};