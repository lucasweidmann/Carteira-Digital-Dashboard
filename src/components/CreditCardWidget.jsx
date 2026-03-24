import React from 'react';
import { ChevronRight } from 'lucide-react';
import { cards } from '../data/mockData';
import './styles/CreditCardWidget.css';

export const CreditCardWidget = () => {
  const [activeCard, setActiveCard] = React.useState(0);

  return (
    <div className="credit-card-widget">
      <div className="credit-card-widget__header">
        <h2>My Cards</h2>
        <a href="#" className="credit-card-widget__link">
          View All <ChevronRight size={16} />
        </a>
      </div>

      <div className="credit-card-widget__container">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`credit-card ${activeCard === index ? 'credit-card--active' : ''} ${card.color}`}
            onClick={() => setActiveCard(index)}
          >
            <div className="credit-card__header">
              <span className="credit-card__type">{card.type.toUpperCase()}</span>
              <div className="credit-card__logo">Visa</div>
            </div>

            <div className="credit-card__chip"></div>

            <div className="credit-card__body">
              <p className="credit-card__number">{card.cardNumber}</p>
              <div className="credit-card__footer">
                <div>
                  <span className="credit-card__label">CARDHOLDER NAME</span>
                  <p className="credit-card__holder">{card.cardHolder}</p>
                </div>
                <div>
                  <span className="credit-card__label">EXPIRES</span>
                  <p className="credit-card__expiry">{card.expiryDate}</p>
                </div>
              </div>
            </div>

            <div className="credit-card__balance">
              <p>Balance</p>
              <p className="credit-card__balance-amount">${card.balance.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="credit-card-widget__dots">
        {cards.map((_, index) => (
          <button
            key={index}
            className={`credit-card-widget__dot ${activeCard === index ? 'active' : ''}`}
            onClick={() => setActiveCard(index)}
          ></button>
        ))}
      </div>
    </div>
  );
};
