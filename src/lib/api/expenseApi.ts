import { baseApi } from "./baseApi";

export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  createdAt?: string;
}

interface CreateExpenseRequest {
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface UpdateExpenseRequest {
  id: string;
  amount?: number;
  category?: string;
  description?: string;
  date?: string;
}

export const expenseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getExpenses: builder.query<Expense[], void>({
      query: () => "/expenses",
      providesTags: ["Expenses"],
    }),
    createExpense: builder.mutation<Expense, CreateExpenseRequest>({
      query: (expense) => ({
        url: "/expenses",
        method: "POST",
        body: expense,
      }),
      invalidatesTags: ["Expenses", "Analytics"],
    }),
    updateExpense: builder.mutation<Expense, UpdateExpenseRequest>({
      query: ({ id, ...patch }) => ({
        url: `/expenses/${id}`,
        method: "PUT",
        body: patch,
      }),
      invalidatesTags: ["Expenses", "Analytics"],
    }),
    deleteExpense: builder.mutation<void, string>({
      query: (id) => ({
        url: `/expenses/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Expenses", "Analytics"],
    }),
  }),
});

export const {
  useGetExpensesQuery,
  useCreateExpenseMutation,
  useUpdateExpenseMutation,
  useDeleteExpenseMutation,
} = expenseApi;
