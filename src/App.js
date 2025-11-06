import React from 'react';
import { AppProvider } from './context/AppContext';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import BalanceCard from './components/BalanceCard';

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col items-center p-8">
        <h1 className="text-3xl font-bold mb-6 text-blue-700">💰 Expense Tracker</h1>
        <BalanceCard />
        <TransactionForm />
        <TransactionList />
      </div>
    </AppProvider>
  );
}
