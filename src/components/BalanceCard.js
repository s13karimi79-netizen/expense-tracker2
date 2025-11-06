import React from "react";

const BalanceCard = ({ balance, totalIncome, totalExpense }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-5 flex flex-col items-center">
      <h2 className="text-xl font-semibold text-gray-700 mb-3">موجودی کل</h2>
      <p
        className={`text-3xl font-bold ${
          balance >= 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {balance.toLocaleString()} تومان
      </p>
      <div className="flex justify-between w-full mt-4 text-gray-600">
        <span>درآمد: +{totalIncome.toLocaleString()} تومان</span>
        <span>هزینه: -{totalExpense.toLocaleString()} تومان</span>
      </div>
    </div>
  );
};

export default BalanceCard;
