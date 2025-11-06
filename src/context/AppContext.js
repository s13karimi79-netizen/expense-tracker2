import React, { createContext, useContext, useEffect, useState } from 'react'
import { loadStorage, saveStorage } from '../utils/storage'

const AppContext = createContext()

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => loadStorage('transactions') || [])

  useEffect(() => {
    saveStorage('transactions', transactions)
  }, [transactions])

  const addTransaction = (t) => setTransactions([t, ...transactions])

  return (
    <AppContext.Provider value={{ transactions, addTransaction }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
