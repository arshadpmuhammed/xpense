"use client";

import React, { useState, useEffect, useCallback } from "react";
import Header from "./Header";
import StatsCards from "./StatsCards";
import ExpenseCharts from "./ExpenseCharts";
import RecentExpenses from "./RecentExpenses";
import AddExpenseModal from "./AddExpenseModal";
import PhoneOtpDrawer from "./PhoneOtpDrawer";
import UserList from "./UserList";
import { useGetDashboardQuery } from "@/lib/api/analyticsApi";
import { useCreateExpenseMutation } from "@/lib/api/expenseApi";
import { useLogoutMutation } from "@/lib/api/authApi";

interface User {
  id: string;
  username: string;
  phoneNumber: string;
  isAdmin: boolean;
  joinedDate: string;
}

export default function Dashboard() {
  const [isAddExpenseModalOpen, setIsAddExpenseModalOpen] = useState(false);
  const [isLoginDrawerOpen, setIsLoginDrawerOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [expenseLoadMore, setExpenseLoadMore] = useState({
    hasMore: true,
    isLoading: false,
    displayCount: 5,
  });
  const [userLoadMore, setUserLoadMore] = useState({
    hasMore: true,
    isLoading: false,
    displayCount: 5,
  });
  const [dateRange, setDateRange] = useState({
    year: new Date().getFullYear().toString(),
    month: "",
  });

  // Fetch dashboard data from API
  const { data: dashboardData } = useGetDashboardQuery();
  const [createExpense] = useCreateExpenseMutation();
  const [logout] = useLogoutMutation();

  // Generate year options (current year and 5 years back)
  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 6 }, (_, i) => currentYear - i);

  // Month options
  const monthOptions = [
    { value: "", label: "All Months" },
    { value: "01", label: "January" },
    { value: "02", label: "February" },
    { value: "03", label: "March" },
    { value: "04", label: "April" },
    { value: "05", label: "May" },
    { value: "06", label: "June" },
    { value: "07", label: "July" },
    { value: "08", label: "August" },
    { value: "09", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
  ];

  // Dummy data fallback
  const dummyDashboardData = {
    totalExpenses: 1200,
    mostExpensedCategory: "Bills",
    leastExpensedCategory: "Entertainment",
    monthlyExpenses: [
      { month: "Jan", amount: 900 },
      { month: "Feb", amount: 1100 },
      { month: "Mar", amount: 1300 },
      { month: "Apr", amount: 1200 },
      { month: "May", amount: 1500 },
      { month: "Jun", amount: 1700 },
      { month: "Jul", amount: 1600 },
      { month: "Aug", amount: 2000 },
      { month: "Sep", amount: 1800 },
    ],
    monthlyCategoryExpenses: {
      Jan: [
        { category: "Food", amount: 300 },
        { category: "Transport", amount: 150 },
        { category: "Bills", amount: 250 },
        { category: "Other", amount: 200 },
      ],
      Feb: [
        { category: "Food", amount: 400 },
        { category: "Transport", amount: 200 },
        { category: "Bills", amount: 300 },
        { category: "Other", amount: 200 },
      ],
      Mar: [
        { category: "Food", amount: 450 },
        { category: "Transport", amount: 250 },
        { category: "Bills", amount: 350 },
        { category: "Other", amount: 250 },
      ],
      Apr: [
        { category: "Food", amount: 400 },
        { category: "Transport", amount: 200 },
        { category: "Bills", amount: 300 },
        { category: "Other", amount: 300 },
      ],
      May: [
        { category: "Food", amount: 500 },
        { category: "Transport", amount: 300 },
        { category: "Bills", amount: 400 },
        { category: "Other", amount: 300 },
      ],
      Jun: [
        { category: "Food", amount: 600 },
        { category: "Transport", amount: 350 },
        { category: "Bills", amount: 450 },
        { category: "Other", amount: 300 },
      ],
      Jul: [
        { category: "Food", amount: 550 },
        { category: "Transport", amount: 300 },
        { category: "Bills", amount: 400 },
        { category: "Other", amount: 350 },
      ],
      Aug: [
        { category: "Food", amount: 700 },
        { category: "Transport", amount: 400 },
        { category: "Bills", amount: 500 },
        { category: "Other", amount: 400 },
      ],
      Sep: [
        { category: "Food", amount: 650 },
        { category: "Transport", amount: 350 },
        { category: "Bills", amount: 450 },
        { category: "Other", amount: 350 },
      ],
    },
    budgetByCategory: [
      { category: "Food", budget: 1000, spent: 500 },
      { category: "Transport", budget: 600, spent: 300 },
      { category: "Bills", budget: 800, spent: 250 },
      { category: "Other", budget: 400, spent: 150 },
    ],
    recentExpenses: [
      {
        id: "1",
        date: "2025-10-01",
        category: "Food",
        amount: 50,
        description: "Lunch",
      },
      {
        id: "2",
        date: "2025-10-02",
        category: "Transport",
        amount: 30,
        description: "Bus fare",
      },
      {
        id: "3",
        date: "2025-10-03",
        category: "Bills",
        amount: 100,
        description: "Electricity",
      },
      {
        id: "4",
        date: "2025-10-04",
        category: "Other",
        amount: 20,
        description: "Snacks",
      },
      {
        id: "5",
        date: "2025-10-05",
        category: "Food",
        amount: 75,
        description: "Dinner",
      },
      {
        id: "6",
        date: "2025-10-06",
        category: "Transport",
        amount: 45,
        description: "Taxi",
      },
      {
        id: "7",
        date: "2025-10-07",
        category: "Bills",
        amount: 80,
        description: "Internet",
      },
      {
        id: "8",
        date: "2025-10-08",
        category: "Food",
        amount: 35,
        description: "Coffee",
      },
      {
        id: "9",
        date: "2025-10-09",
        category: "Other",
        amount: 60,
        description: "Shopping",
      },
      {
        id: "10",
        date: "2025-10-10",
        category: "Transport",
        amount: 25,
        description: "Metro",
      },
    ],
  };

  // Dummy users data for admin view
  const dummyUsers = [
    {
      id: "1",
      username: "John Doe",
      phoneNumber: "+1 (555) 123-4567",
      joinedDate: "2024-01-15",
    },
    {
      id: "2",
      username: "Jane Smith",
      phoneNumber: "+1 (555) 234-5678",
      joinedDate: "2024-02-20",
    },
    {
      id: "3",
      username: "Mike Johnson",
      phoneNumber: "+1 (555) 345-6789",
      joinedDate: "2024-03-10",
    },
    {
      id: "4",
      username: "Sarah Wilson",
      phoneNumber: "+1 (555) 456-7890",
      joinedDate: "2024-04-05",
    },
    {
      id: "5",
      username: "David Brown",
      phoneNumber: "+1 (555) 567-8901",
      joinedDate: "2024-05-12",
    },
    {
      id: "6",
      username: "Emma Wilson",
      phoneNumber: "+1 (555) 678-9012",
      joinedDate: "2024-06-15",
    },
    {
      id: "7",
      username: "Alex Johnson",
      phoneNumber: "+1 (555) 789-0123",
      joinedDate: "2024-07-20",
    },
    {
      id: "8",
      username: "Lisa Garcia",
      phoneNumber: "+1 (555) 890-1234",
      joinedDate: "2024-08-10",
    },
    {
      id: "9",
      username: "Chris Martinez",
      phoneNumber: "+1 (555) 901-2345",
      joinedDate: "2024-09-05",
    },
    {
      id: "10",
      username: "Amy Taylor",
      phoneNumber: "+1 (555) 012-3456",
      joinedDate: "2024-10-18",
    },
  ];

  const dataToUse = dashboardData || dummyDashboardData;

  const handleAddExpense = async (newExpense: {
    category: string;
    amount: number;
    description: string;
    date: string;
  }) => {
    try {
      if (editingExpense) {
        console.log("Updating expense:", {
          id: editingExpense.id,
          ...newExpense,
        });
        // In a real app, you would call update API here
      } else {
        console.log("Adding expense:", newExpense);
        // In a real app, you would call create API here
        await createExpense(newExpense).unwrap();
      }
      setIsAddExpenseModalOpen(false);
      setEditingExpense(null);
    } catch (error) {
      console.error("Failed to save expense:", error);
    }
  };

  const handleOpenAddExpenseModal = () => {
    setIsAddExpenseModalOpen(true);
  };

  const handleDateRangeChange = (field: "year" | "month", value: string) => {
    setDateRange((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Check authentication status on component mount
  const checkAuthStatus = () => {
    // Check for authentication token (localStorage, sessionStorage, or API call)
    const token = localStorage.getItem("authToken");
    const isTokenValid = token && token !== "expired";

    // If no valid token, show login drawer
    if (!isTokenValid) {
      setIsLoginDrawerOpen(true);
    }
  };

  const handleLogin = useCallback((userData: User) => {
    setUser(userData);
    setIsAdmin(userData.isAdmin);
    setIsLoginDrawerOpen(false);
  }, []);

  const handleSignOut = useCallback(async () => {
    try {
      await logout().unwrap();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      ["authToken", "userName", "userPhone", "userId", "isAdmin"].forEach(
        (key) => localStorage.removeItem(key)
      );
      setUser(null);
      setIsAdmin(false);
      setIsLoginDrawerOpen(true);
    }
  }, [logout]);

  const handleToggleAdmin = useCallback(() => {
    setIsAdmin(!isAdmin);
  }, [isAdmin]);

  const handleLoadMoreExpenses = () => {
    setExpenseLoadMore((prev) => ({ ...prev, isLoading: true }));

    // Simulate API call
    setTimeout(() => {
      setExpenseLoadMore((prev) => ({
        displayCount: prev.displayCount + 5,
        isLoading: false,
        hasMore: prev.displayCount + 5 < dataToUse.recentExpenses.length,
      }));
    }, 1000);
  };

  const handleLoadMoreUsers = () => {
    setUserLoadMore((prev) => ({ ...prev, isLoading: true }));

    // Simulate API call
    setTimeout(() => {
      setUserLoadMore((prev) => ({
        displayCount: prev.displayCount + 5,
        isLoading: false,
        hasMore: prev.displayCount + 5 < dummyUsers.length,
      }));
    }, 1000);
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const handleDeleteExpense = async (expenseId: string) => {
    try {
      // For now, just log the delete action since we're using dummy data
      console.log("Deleting expense with ID:", expenseId);
      // In a real app, you would call a delete API here
    } catch (error) {
      console.error("Failed to delete expense:", error);
    }
  };

  const handleOpenLoginDrawer = () => {
    setIsLoginDrawerOpen(true);
  };

  const handlePhoneLogin = async (
    phone: string,
    otp: string,
    username: string
  ) => {
    try {
      console.log("Phone login:", { phone, otp, username });
      // In a real app, you would verify OTP and authenticate user
      // For now, simulate successful login by storing a token, phone, and username
      localStorage.setItem("authToken", "demo_token_" + Date.now());
      localStorage.setItem("userPhone", phone);
      localStorage.setItem("userName", username);

      setIsLoginDrawerOpen(false);
    } catch (error) {
      console.error("Failed to login:", error);
    }
  };

  const stats = {
    totalExpenses: dataToUse.totalExpenses,
    mostExpensedCategory: dataToUse.mostExpensedCategory,
    leastExpensedCategory: dataToUse.leastExpensedCategory,
  };

  const monthlyExpenses = dataToUse.monthlyExpenses.map((item) => ({
    month: item.month,
    amount: item.amount,
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        user={user}
        isAdmin={isAdmin}
        onToggleAdmin={handleToggleAdmin}
        onSignOut={handleSignOut}
        onOpenLoginDrawer={() => setIsLoginDrawerOpen(true)}
      />{" "}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Year/Month Filter - Top Left */}
        <div className="flex justify-between items-center mb-6">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-sm border border-blue-100 px-4 py-3 flex items-center space-x-4">
            <div className="text-sm font-medium text-gray-700 flex items-center">
              <svg
                className="w-4 h-4 mr-2 text-blue-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Filter
            </div>

            <div className="flex items-center space-x-3">
              <select
                value={dateRange.year}
                onChange={(e) => handleDateRangeChange("year", e.target.value)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent shadow-sm"
              >
                {yearOptions.map((year) => (
                  <option key={year} value={year.toString()}>
                    {year}
                  </option>
                ))}
              </select>

              <select
                value={dateRange.month}
                onChange={(e) => handleDateRangeChange("month", e.target.value)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent shadow-sm"
              >
                {monthOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              {dateRange.month && (
                <button
                  onClick={() =>
                    setDateRange((prev) => ({ ...prev, month: "" }))
                  }
                  className="ml-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-full p-1 transition-all"
                  title="Clear month filter"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div className="text-right">
            <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
            <p className="text-sm text-gray-600">Track your expenses</p>
          </div>
        </div>
        <StatsCards
          totalExpenses={stats.totalExpenses}
          mostExpensedCategory={stats.mostExpensedCategory}
          leastExpensedCategory={stats.leastExpensedCategory}
          totalUsers={dummyUsers.length}
          isAdmin={isAdmin}
        />

        <ExpenseCharts
          monthlyExpenses={monthlyExpenses}
          monthlyCategoryData={
            "monthlyCategoryExpenses" in dataToUse
              ? dataToUse.monthlyCategoryExpenses
              : {}
          }
        />

        {isAdmin && (
          <UserList
            users={dummyUsers.slice(0, userLoadMore.displayCount)}
            hasMore={userLoadMore.hasMore}
            isLoading={userLoadMore.isLoading}
            onLoadMore={handleLoadMoreUsers}
          />
        )}

        <RecentExpenses
          expenses={dataToUse.recentExpenses.slice(
            0,
            expenseLoadMore.displayCount
          )}
          onDeleteExpense={handleDeleteExpense}
          onAddExpense={handleOpenAddExpenseModal}
          hasMore={expenseLoadMore.hasMore}
          isLoading={expenseLoadMore.isLoading}
          onLoadMore={handleLoadMoreExpenses}
        />
      </main>
      <AddExpenseModal
        isOpen={isAddExpenseModalOpen}
        onClose={() => setIsAddExpenseModalOpen(false)}
        onSubmit={handleAddExpense}
      />
      <PhoneOtpDrawer
        isOpen={isLoginDrawerOpen}
        onClose={() => setIsLoginDrawerOpen(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}
