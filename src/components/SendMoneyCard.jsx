import React, { useState } from 'react';
import { ArrowRight, User, CreditCard } from 'lucide-react';
import './styles/SendMoneyCard.css';

export const SendMoneyCard = () => {
  const [amount, setAmount] = useState('');
  const [selectedRecipient, setSelectedRecipient] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const recipients = [
    { id: 1, name: 'João Silva', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=joao' },
    { id: 2, name: 'Maria Santos', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria' },
    { id: 3, name: 'Pedro Costa', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pedro' },
  ];

  const paymentMethods = [
    { id: 1, name: 'My Debit Card', type: 'Debit', last4: '7421' },
    { id: 2, name: 'Bank Transfer', type: 'Bank', last4: '1234' },
    { id: 3, name: 'Credit Card', type: 'Credit', last4: '4829' },
  ];

  const handleNumericInput = (digit) => {
    if (amount.length < 10) {
      setAmount(amount + digit);
    }
  };

  const handleBackspace = () => {
    setAmount(amount.slice(0, -1));
  };

  const handleClear = () => {
    setAmount('');
  };

  const numericKeypad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

  return (
    <div className="send-money-card">
      <h2 className="send-money-card__title">Send Money</h2>

      {/* Amount Input */}
      <div className="send-money-card__section">
        <label className="send-money-card__label">Amount</label>
        <div className="send-money-card__amount-display">
          <span className="send-money-card__currency">$</span>
          <input
            type="text"
            value={amount}
            readOnly
            placeholder="0.00"
            className="send-money-card__input"
          />
        </div>

        {/* Numeric Keypad */}
        <div className="send-money-card__keypad">
          {numericKeypad.map((digit) => (
            <button
              key={digit}
              className="send-money-card__key"
              onClick={() => handleNumericInput(digit)}
            >
              {digit}
            </button>
          ))}
          <button
            className="send-money-card__key send-money-card__key--action"
            onClick={handleBackspace}
          >
            ←
          </button>
          <button
            className="send-money-card__key send-money-card__key--action"
            onClick={handleClear}
          >
            C
          </button>
          <button
            className="send-money-card__key send-money-card__key--decimal"
            onClick={() => !amount.includes('.') && setAmount(amount + '.')}
          >
            .
          </button>
        </div>
      </div>

      {/* Recipient Selection */}
      <div className="send-money-card__section">
        <label className="send-money-card__label">To</label>
        <div className="send-money-card__recipients">
          {recipients.map((recipient) => (
            <button
              key={recipient.id}
              className={`send-money-card__recipient ${
                selectedRecipient === recipient.id ? 'send-money-card__recipient--selected' : ''
              }`}
              onClick={() => setSelectedRecipient(recipient.id)}
            >
              <img src={recipient.avatar} alt={recipient.name} className="send-money-card__recipient-avatar" />
              <span>{recipient.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Payment Method Selection */}
      <div className="send-money-card__section">
        <label className="send-money-card__label">Payment Method</label>
        <div className="send-money-card__methods">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              className={`send-money-card__method ${
                selectedPayment === method.id ? 'send-money-card__method--selected' : ''
              }`}
              onClick={() => setSelectedPayment(method.id)}
            >
              <CreditCard size={20} />
              <div className="send-money-card__method-info">
                <span className="send-money-card__method-name">{method.name}</span>
                <span className="send-money-card__method-last4">•••• {method.last4}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Send Button */}
      <button className="send-money-card__send-btn" disabled={!amount || !selectedRecipient || !selectedPayment}>
        <span>Send Money</span>
        <ArrowRight size={20} />
      </button>

      <p className="send-money-card__disclaimer">
        Transfer will be processed within 2-3 business days
      </p>
    </div>
  );
};
