'use client';

import React, { useState } from 'react';
import Header from './Header';
import StatsCards from './StatsCards';
import ExpenseCharts from './ExpenseCharts';
import BudgetChart from './BudgetChart';
import RecentExpenses from './RecentExpenses';
import AddExpenseModal from './AddExpenseModal';
import SetBudgetModal from './SetBudgetModal';
import {
  sampleExpenses,
  monthlyExpensesData,
  categoryExpensesData,
  budgetData,
  stats,
  Expense,
} from '@/lib/data';

export default function Dashboard() {
  const [expenses, setExpenses] = useState(sampleExpenses);
  const [isAddExpenseModalOpen, setIsAddExpenseModalOpen] = useState(false);
  const [isSetBudgetModalOpen, setIsSetBudgetModalOpen] = useState(false);
  const [currentBudgets, setCurrentBudgets] = useState<{ [key: string]: number }>({
    Food: 500,
    Transport: 300,
    Bills: 400,
    Entertainment: 200,
    Other: 100,
  });

  const handleAddExpense = (newExpense: {
    category: string;
    amount: number;
    description: string;
    date: string;
  }) => {
    const expense: Expense = {
      id: Date.now().toString(),
      ...newExpense,
    };
    setExpenses(prev => [expense, ...prev]);
  };

  const handleSetBudget = (budgets: { [key: string]: number }) => {
    setCurrentBudgets(budgets);
  };

  const handleOpenAddExpenseModal = () => {
    setIsAddExpenseModalOpen(true);
  };

  const handleOpenSetBudgetModal = () => {
    setIsSetBudgetModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsCards
          totalExpenses={stats.totalExpenses}
          remainingBudget={stats.remainingBudget}
          mostExpensedCategory={stats.mostExpensedCategory}
          leastExpensedCategory={stats.leastExpensedCategory}
        />
        
        <ExpenseCharts
          monthlyExpenses={monthlyExpensesData}
          categoryExpenses={categoryExpensesData}
        />
        
        <BudgetChart budgetData={budgetData} />
        
        <RecentExpenses
          expenses={expenses}
          onAddExpense={handleOpenAddExpenseModal}
          onAddCategory={handleOpenSetBudgetModal}
        />
      </main>

      <AddExpenseModal
        isOpen={isAddExpenseModalOpen}
        onClose={() => setIsAddExpenseModalOpen(false)}
        onSubmit={handleAddExpense}
      />

      <SetBudgetModal
        isOpen={isSetBudgetModalOpen}
        onClose={() => setIsSetBudgetModalOpen(false)}
        onSubmit={handleSetBudget}
        currentBudgets={currentBudgets}
      />
    </div>
  );
}