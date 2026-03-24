import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { chartData } from '../data/mockData';
import './styles/ChartCard.css';

export const LineChartCard = () => {
  return (
    <div className="chart-card">
      <div className="chart-card__header">
        <h3>Monthly Overview</h3>
        <select className="chart-card__select">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 3 months</option>
        </select>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="0" stroke="#E5E7EB" vertical={false} />
          <XAxis dataKey="month" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{
              background: '#FFF',
              border: 'none',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#0EA5E9"
            strokeWidth={3}
            dot={false}
            isAnimationActive={true}
          />
          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#00D9A3"
            strokeWidth={3}
            dot={false}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
