import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { pieChartData, chartData } from '../data/mockData';
import './styles/ChartCard.css';

export const BarChartCard = () => {
  return (
    <div className="chart-card">
      <div className="chart-card__header">
        <h3>Income vs Expenses</h3>
        <div className="chart-card__legend">
          <div className="chart-card__legend-item">
            <span className="chart-card__legend-color" style={{ background: '#0EA5E9' }}></span>
            Revenue
          </div>
          <div className="chart-card__legend-item">
            <span className="chart-card__legend-color" style={{ background: '#00D9A3' }}></span>
            Expenses
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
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
          <Bar dataKey="revenue" fill="#0EA5E9" radius={[8, 8, 0, 0]} />
          <Bar dataKey="expenses" fill="#00D9A3" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CategoriesCard = () => {
  return (
    <div className="categories-card">
      <h3>Spending by Category</h3>

      <div className="categories-card__list">
        {pieChartData.map((category) => (
          <div key={category.name} className="category-item">
            <div className="category-item__header">
              <div className="category-item__info">
                <span
                  className="category-item__color"
                  style={{ background: category.color }}
                ></span>
                <span className="category-item__name">{category.name}</span>
              </div>
              <span className="category-item__percentage">{category.value}%</span>
            </div>
            <div className="category-item__bar">
              <div
                className="category-item__progress"
                style={{
                  width: `${category.value}%`,
                  background: category.color,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
