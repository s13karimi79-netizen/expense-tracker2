import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function TransactionForm() {
  const { addTransaction } = useApp()
  const [form, setForm] = useState({ title: '', amount: '', type: 'expense' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title || !form.amount) return
    addTransaction({ ...form, id: Date.now() })
    setForm({ title: '', amount: '', type: 'expense' })
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-y-3">
      <input
        type="text"
        placeholder="Title"
        className="w-full border p-2 rounded"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <input
        type="number"
        placeholder="Amount"
        className="w-full border p-2 rounded"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />
      <select
        className="w-full border p-2 rounded"
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
      <button className="w-full bg-blue-600 text-white p-2 rounded">Add</button>
    </form>
  )
}
