export interface Expense {
  id: string;
  date: string;
  category: string;
  amount: number;
  description: string;
}

export interface BudgetData {
  category: string;
  budget: number;
  spent: number;
}

export interface MonthlyExpense {
  month: string;
  amount: number;
}

export interface CategoryExpense {
  category: string;
  amount: number;
  color: string;
}

// Sample data
export const sampleExpenses: Expense[] = [
  {
    id: "1",
    date: "2025-10-01",
    category: "Food",
    amount: 50,
    description: "Grocery shopping",
  },
  {
    id: "2",
    date: "2025-10-02",
    category: "Transport",
    amount: 25,
    description: "Uber ride",
  },
  {
    id: "3",
    date: "2025-10-03",
    category: "Bills",
    amount: 120,
    description: "Electricity bill",
  },
  {
    id: "4",
    date: "2025-10-04",
    category: "Entertainment",
    amount: 35,
    description: "Movie tickets",
  },
  {
    id: "5",
    date: "2025-10-05",
    category: "Food",
    amount: 80,
    description: "Restaurant dinner",
  },
];

export const monthlyExpensesData: MonthlyExpense[] = [
  { month: "Jan", amount: 1000 },
  { month: "Feb", amount: 1200 },
  { month: "Mar", amount: 1400 },
  { month: "Apr", amount: 1300 },
  { month: "May", amount: 1800 },
  { month: "Jun", amount: 2000 },
  { month: "Jul", amount: 1900 },
  { month: "Aug", amount: 2200 },
  { month: "Sep", amount: 2100 },
];

export const categoryExpensesData: CategoryExpense[] = [
  { category: "Food", amount: 450, color: "#3B82F6" },
  { category: "Transport", amount: 200, color: "#06B6D4" },
  { category: "Bills", amount: 400, color: "#F59E0B" },
  { category: "Entertainment", amount: 150, color: "#EF4444" },
];

export const budgetData: BudgetData[] = [
  { category: "Food", budget: 500, spent: 450 },
  { category: "Transport", budget: 300, spent: 200 },
  { category: "Bills", budget: 400, spent: 400 },
  { category: "Entertainment", budget: 200, spent: 150 },
];

export const stats = {
  totalExpenses: 1200,
  remainingBudget: 800,
  totalBudget: 2000,
  mostExpensedCategory: "Bills",
  leastExpensedCategory: "Entertainment",
};
