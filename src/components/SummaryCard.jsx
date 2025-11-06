import React from "react";
import { useApp } from "../context/AppContext";

const SummaryCard = () => {
  const { transactions } = useApp();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="bg-white p-4 rounded-2xl shadow-md flex justify-between items-center">
      <div>
        <p className="text-gray-500 text-sm">درآمد</p>
        <p className="text-green-600 font-bold">{income.toLocaleString()} تومان</p>
      </div>
      <div>
        <p className="text-gray-500 text-sm">هزینه</p>
        <p className="text-red-600 font-bold">{expense.toLocaleString()} تومان</p>
      </div>
      <div>
        <p className="text-gray-500 text-sm">مانده</p>
        <p className="text-blue-600 font-bold">{balance.toLocaleString()} تومان</p>
      </div>
    </div>
  );
};

export default SummaryCard;
