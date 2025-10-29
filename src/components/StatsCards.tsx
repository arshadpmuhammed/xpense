"use client";

interface StatsCardsProps {
  totalExpenses: number;
  remainingBudget: number;
  mostExpensedCategory: string;
  leastExpensedCategory: string;
}

export default function StatsCards({
  totalExpenses,
  remainingBudget,
  mostExpensedCategory,
  leastExpensedCategory,
}: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-sm font-medium text-gray-500 mb-2">
          Total Expenses
        </h3>
        <p className="text-2xl font-bold text-gray-900">
          ${totalExpenses.toLocaleString()}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-sm font-medium text-gray-500 mb-2">
          Remaining Budget
        </h3>
        <p className="text-2xl font-bold text-gray-900">
          ${remainingBudget.toLocaleString()}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-sm font-medium text-gray-500 mb-2">
          Most Expensed Category
        </h3>
        <p className="text-2xl font-bold text-gray-900">
          {mostExpensedCategory}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-sm font-medium text-gray-500 mb-2">
          Least Expensed Category
        </h3>
        <p className="text-2xl font-bold text-gray-900">
          {leastExpensedCategory}
        </p>
      </div>
    </div>
  );
}
