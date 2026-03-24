import React from 'react';
import {
  ArrowUpRight,
  ArrowDownLeft,
  Send,
  Zap,
  ShoppingBag,
  Music,
} from 'lucide-react';
import { transactions } from '../data/mockData';
import './styles/TransactionsList.css';

const getTransactionIcon = (type) => {
  const iconClass = 'transaction__icon';

  switch (type) {
    case 'income':
      return <ArrowDownLeft className={iconClass} />;
    case 'expense':
      return <ShoppingBag className={iconClass} />;
    case 'transfer':
      return <Send className={iconClass} />;
    case 'subscription':
      return <Music className={iconClass} />;
    default:
      return <Zap className={iconClass} />;
  }
};

export const TransactionsList = () => {
  return (
    <div className="transactions-list">
      <div className="transactions-list__header">
        <h3>Recent Transactions</h3>
        <a href="#" className="transactions-list__link">View All</a>
      </div>

      <div className="transactions-list__items">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="transaction-item">
            <div className={`transaction transaction--${transaction.type}`}>
              {getTransactionIcon(transaction.type)}
            </div>

            <div className="transaction-item__info">
              <p className="transaction-item__name">{transaction.name}</p>
              <p className="transaction-item__date">{transaction.date}</p>
            </div>

            <div className="transaction-item__amount">
              <p className={`transaction-item__value transaction-item__value--${transaction.amount < 0 ? 'negative' : 'positive'}`}>
                {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
