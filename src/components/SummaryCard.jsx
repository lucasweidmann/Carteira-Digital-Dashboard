import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './styles/SummaryCard.css';

export const SummaryCard = ({ 
  icon: Icon, 
  title, 
  amount, 
  trend, 
  trendPercent, 
  variant = 'default' 
}) => {
  return (
    <div className={`summary-card summary-card--${variant}`}>
      <div className="summary-card__header">
        <span className="summary-card__icon">
          {Icon && <Icon size={24} />}
        </span>
        <h3 className="summary-card__title">{title}</h3>
      </div>

      <div className="summary-card__content">
        <p className="summary-card__amount">${amount.toLocaleString()}</p>
        {trend && (
          <div className={`summary-card__trend summary-card__trend--${trend}`}>
            {trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span>{trendPercent}%</span>
          </div>
        )}
      </div>
    </div>
  );
};
