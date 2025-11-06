import React from 'react'
import { useApp } from '../context/AppContext'

export default function TransactionList() {
  const { transactions } = useApp()

  return (
    <div>
      <h2 className="font-semibold mb-2">Transactions</h2>
      <ul className="space-y-2">
        {transactions.map((t) => (
          <li
            key={t.id}
            className={`flex justify-between p-2 rounded border ${
              t.type === 'income' ? 'border-green-400' : 'border-red-400'
            }`}
          >
            <span>{t.title}</span>
            <span>{t.type === 'income' ? '+' : '-'}{t.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
