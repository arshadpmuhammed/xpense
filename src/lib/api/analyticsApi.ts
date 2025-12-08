import { baseApi } from "./baseApi";

export interface DashboardAnalytics {
  totalExpenses: number;
  remainingBudget: number;
  mostExpensedCategory: string;
  leastExpensedCategory: string;
  monthlyExpenses: Array<{
    month: string;
    amount: number;
  }>;
  budgetByCategory: Array<{
    category: string;
    budget: number;
    spent: number;
  }>;
  recentExpenses: Array<{
    id: string;
    date: string;
    category: string;
    amount: number;
    description: string;
  }>;
}

export const analyticsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboard: builder.query<DashboardAnalytics, void>({
      query: () => "/analytics/dashboard",
      providesTags: ["Analytics"],
    }),
  }),
});

export const { useGetDashboardQuery } = analyticsApi;
