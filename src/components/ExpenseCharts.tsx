"use client";

import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  TooltipItem,
} from "chart.js";
import { Line, Bar, Pie } from "react-chartjs-2";
import { MonthlyExpense } from "@/lib/data";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface ExpenseChartsProps {
  monthlyExpenses: MonthlyExpense[];
  monthlyCategoryData: {
    [month: string]: { category: string; amount: number }[];
  };
}

export default function ExpenseCharts({
  monthlyExpenses,
  monthlyCategoryData,
}: ExpenseChartsProps) {
  const lineData = {
    labels: monthlyExpenses.map((item) => item.month),
    datasets: [
      {
        label: "Monthly Expenses",
        data: monthlyExpenses.map((item) => item.amount),
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  // Monthly Category Data for Grouped Bar Chart
  const months = Object.keys(monthlyCategoryData);
  const categories = ["Food", "Transport", "Bills", "Other"];
  const categoryColors = {
    Food: "rgba(54, 162, 235, 0.8)",
    Transport: "rgba(75, 192, 192, 0.8)",
    Bills: "rgba(255, 159, 64, 0.8)",
    Other: "rgba(255, 99, 132, 0.8)",
  };

  const monthlyGroupedData = {
    labels: months,
    datasets: categories.map((category) => ({
      label: category,
      data: months.map((month) => {
        const monthData = monthlyCategoryData[month] || [];
        const categoryData = monthData.find(
          (item) => item.category === category
        );
        return categoryData ? categoryData.amount : 0;
      }),
      backgroundColor: categoryColors[category as keyof typeof categoryColors],
      borderRadius: 4,
      maxBarThickness: 50,
    })),
  };

  // Calculate total expenses per category for pie chart
  const categoryTotals = categories.map((category) => {
    return months.reduce((total, month) => {
      const monthData = monthlyCategoryData[month] || [];
      const categoryData = monthData.find((item) => item.category === category);
      return total + (categoryData ? categoryData.amount : 0);
    }, 0);
  });

  const pieData = {
    labels: categories,
    datasets: [
      {
        data: categoryTotals,
        backgroundColor: categories.map(
          (category) => categoryColors[category as keyof typeof categoryColors]
        ),
        borderWidth: 0,
        cutout: "50%", // Creates the donut/ring effect
      },
    ],
  };

  const stackedBarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          usePointStyle: true,
          padding: 15,
        },
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        stacked: false,
        grid: {
          display: false,
        },
      },
      y: {
        stacked: false,
        beginAtZero: true,
        grid: {
          color: "rgba(0, 0, 0, 0.1)",
        },
        ticks: {
          callback: function (value: unknown) {
            return "$" + value;
          },
        },
      },
    },
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: "rgba(0, 0, 0, 0.1)",
        },
        ticks: {
          callback: function (value: unknown) {
            return "$" + value;
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          pointStyle: "circle",
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function (tooltipItem: TooltipItem<"pie">) {
            const dataset = tooltipItem.dataset;
            const total = dataset.data.reduce(
              (a: number, b: number) => (a as number) + (b as number),
              0
            ) as number;
            const currentValue = tooltipItem.raw as number;
            const percentage = ((currentValue / total) * 100).toFixed(1);
            return `${tooltipItem.label}: $${currentValue} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <>
      {/* Monthly Expenses Trend and Category Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Monthly Expenses Trend
          </h3>
          <div className="h-64">
            <Line data={lineData} options={lineOptions} />
          </div>
        </div>

        <div className="lg:col-span-1 bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Category-wise Expenses
          </h3>
          <div className="h-64">
            <Pie data={pieData} options={pieOptions} />
          </div>
        </div>
      </div>

      {/* Monthly Category Expenses */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Monthly Category-wise Expenses
        </h3>
        <div className="h-80">
          <Bar data={monthlyGroupedData} options={stackedBarOptions} />
        </div>
      </div>
    </>
  );
}
