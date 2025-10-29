"use client";

import { Expense } from "@/lib/data";
import { Plus } from "lucide-react";

interface RecentExpensesProps {
  expenses: Expense[];
  onAddExpense: () => void;
  onAddCategory: () => void;
}

export default function RecentExpenses({
  expenses,
  onAddExpense,
  onAddCategory,
}: RecentExpensesProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Expenses</h3>
        <div className="flex space-x-3">
          <button
            onClick={onAddExpense}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Expense</span>
          </button>
          <button
            onClick={onAddCategory}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">
                Date
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">
                Category
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">
                Description
              </th>
              <th className="text-right py-3 px-4 font-medium text-gray-500 text-sm">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {expenses.slice(0, 5).map((expense) => (
              <tr
                key={expense.id}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="py-3 px-4 text-sm text-gray-900">
                  {formatDate(expense.date)}
                </td>
                <td className="py-3 px-4 text-sm text-gray-900">
                  {expense.category}
                </td>
                <td className="py-3 px-4 text-sm text-gray-900">
                  {expense.description}
                </td>
                <td className="py-3 px-4 text-sm text-gray-900 text-right font-medium">
                  ${expense.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {expenses.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No expenses recorded yet.
          </div>
        )}
      </div>
    </div>
  );
}
