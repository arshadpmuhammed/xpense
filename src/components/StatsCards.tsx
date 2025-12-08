"use client";

interface StatsCardsProps {
  totalExpenses: number;
  mostExpensedCategory: string;
  leastExpensedCategory: string;
  totalUsers?: number;
  isAdmin?: boolean;
}

export default function StatsCards({
  totalExpenses,
  mostExpensedCategory,
  leastExpensedCategory,
  totalUsers = 0,
  isAdmin = false,
}: StatsCardsProps) {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 ${
        isAdmin ? "lg:grid-cols-4" : "lg:grid-cols-3"
      } gap-6 mb-8`}
    >
      {isAdmin && (
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500 mb-2">
            Total Users
          </h3>
          <p className="text-2xl font-bold text-gray-900">
            {totalUsers.toLocaleString()}
          </p>
          <div className="mt-2 flex items-center">
            <svg
              className="w-4 h-4 text-blue-500 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-.5a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="text-xs text-blue-600 font-medium">
              Admin View
            </span>
          </div>
        </div>
      )}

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
