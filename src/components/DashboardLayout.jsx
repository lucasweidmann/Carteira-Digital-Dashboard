import React, { useState } from 'react';
import { Wallet, TrendingUp, TrendingDown, CreditCard } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { SummaryCard } from './SummaryCard';
import { CreditCardWidget } from './CreditCardWidget';
import { LineChartCard } from './LineChartCard';
import { BarChartCard, CategoriesCard } from './ChartCards';
import { TransactionsList } from './TransactionsList';
import { SendMoneyCard } from './SendMoneyCard';
import { mockUserData } from '../data/mockData';
import './styles/DashboardLayout.css';

export const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="dashboard">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="dashboard__wrapper">
        <Header toggleSidebar={toggleSidebar} />

        <main className="dashboard__main">
          {/* Summary Cards Row */}
          <section className="dashboard__summary-grid">
            <SummaryCard
              icon={Wallet}
              title="Total Balance"
              amount={mockUserData.totalBalance}
              trend="up"
              trendPercent={12.5}
              variant="primary"
            />
            <SummaryCard
              icon={TrendingUp}
              title="Monthly Income"
              amount={mockUserData.monthlyIncome}
              trend="up"
              trendPercent={8.2}
              variant="success"
            />
            <SummaryCard
              icon={TrendingDown}
              title="Monthly Expense"
              amount={mockUserData.monthlyExpense}
              trend="down"
              trendPercent={3.1}
              variant="warning"
            />
            <SummaryCard
              icon={CreditCard}
              title="Available Credit"
              amount={8500}
              variant="info"
            />
          </section>

          {/* Cards Section */}
          <section className="dashboard__cards-section">
            <CreditCardWidget />
          </section>

          {/* Charts Grid */}
          <section className="dashboard__charts-grid">
            <LineChartCard />
            <BarChartCard />
          </section>

          {/* Categories and Transactions */}
          <section className="dashboard__content-grid">
            <div className="dashboard__left-column">
              <CategoriesCard />
              <TransactionsList />
            </div>

            <div className="dashboard__right-column">
              <SendMoneyCard />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};
