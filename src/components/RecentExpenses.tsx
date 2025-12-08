"use client";

import { useState } from "react";
import { Expense } from "@/lib/data";
import { Trash2, Plus } from "lucide-react";

interface RecentExpensesProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
  onAddExpense: () => void;
  hasMore?: boolean;
  isLoading?: boolean;
  onLoadMore?: () => void;
}

export default function RecentExpenses({
  expenses,
  onDeleteExpense,
  onAddExpense,
  hasMore = false,
  isLoading = false,
  onLoadMore,
}: RecentExpensesProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    isOpen: boolean;
    expenseId: string;
    expenseName: string;
  }>({ isOpen: false, expenseId: "", expenseName: "" });

  const handleDeleteClick = (expense: Expense) => {
    setDeleteConfirmation({
      isOpen: true,
      expenseId: expense.id,
      expenseName: expense.description,
    });
  };

  const handleConfirmDelete = () => {
    onDeleteExpense(deleteConfirmation.expenseId);
    setDeleteConfirmation({ isOpen: false, expenseId: "", expenseName: "" });
  };

  const handleCancelDelete = () => {
    setDeleteConfirmation({ isOpen: false, expenseId: "", expenseName: "" });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Expenses</h3>
        <button
          onClick={onAddExpense}
          className="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
          title="Add Expense"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="max-h-96 overflow-y-auto space-y-3">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="bg-gray-50 rounded-lg p-4 flex items-center justify-between hover:bg-gray-100 transition-colors"
          >
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">{expense.category}</h4>
              <p className="text-sm text-gray-600">{expense.description}</p>
              <p className="text-sm text-gray-500">
                {formatDate(expense.date)}
              </p>
            </div>
            <div className="flex flex-col items-end space-y-1">
              <span className="text-lg font-semibold text-gray-900">
                ${expense.amount}
              </span>
              <button
                onClick={() => handleDeleteClick(expense)}
                className="text-red-600 hover:text-red-800 hover:bg-red-50 p-1 rounded transition-colors"
                title="Delete expense"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {expenses.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No expenses recorded yet.
          </div>
        )}

        {hasMore && (
          <div className="pt-4 mt-4 border-t border-gray-200">
            <button
              onClick={onLoadMore}
              disabled={isLoading}
              className="w-full py-2 text-sm text-blue-600 hover:text-blue-700 font-medium disabled:text-gray-400 transition-colors"
            >
              {isLoading ? "Loading more expenses..." : "Load More Expenses"}
            </button>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmation.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Confirm Delete
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete the expense &ldquo;
              {deleteConfirmation.expenseName}&rdquo;? This action cannot be
              undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={handleCancelDelete}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
