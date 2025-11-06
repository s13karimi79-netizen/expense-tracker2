import React from 'react'
import { AppProvider } from './context/AppContext'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import Summary from './components/Summary'

export default function App() {
  return (
    <AppProvider>
      <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl">
        <h1 className="text-2xl font-bold text-center mb-6">💰 Expense Tracker</h1>
        <TransactionForm />
        <Summary />
        <TransactionList />
      </div>
    </AppProvider>
  )
}
