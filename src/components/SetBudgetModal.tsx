"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

interface SetBudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (budgets: { [key: string]: number }) => void;
  currentBudgets: { [key: string]: number };
}

export default function SetBudgetModal({
  isOpen,
  onClose,
  onSubmit,
  currentBudgets,
}: SetBudgetModalProps) {
  const [budgets, setBudgets] = useState(currentBudgets);

  const categories = ["Food", "Transport", "Bills", "Entertainment", "Other"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(budgets);
    onClose();
  };

  const handleBudgetChange = (category: string, value: string) => {
    setBudgets((prev) => ({
      ...prev,
      [category]: parseFloat(value) || 0,
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Set Monthly Budget
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {categories.map((category) => (
            <div key={category}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {category} Budget ($)
              </label>
              <input
                type="number"
                value={budgets[category] || ""}
                onChange={(e) => handleBudgetChange(category, e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Save Budget
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
