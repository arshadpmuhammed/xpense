"use client";

import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { BudgetData } from "@/lib/data";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface BudgetChartProps {
  budgetData: BudgetData[];
}

export default function BudgetChart({ budgetData }: BudgetChartProps) {
  const data = {
    labels: budgetData.map((item) => item.category),
    datasets: [
      {
        label: "Budget",
        data: budgetData.map((item) => item.budget),
        backgroundColor: "rgba(6, 182, 212, 0.8)",
        borderRadius: 4,
        maxBarThickness: 60,
      },
      {
        label: "Spent",
        data: budgetData.map((item) => item.spent),
        backgroundColor: "rgba(59, 130, 246, 0.8)",
        borderRadius: 4,
        maxBarThickness: 60,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        align: "end" as const,
        labels: {
          usePointStyle: true,
          padding: 20,
        },
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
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
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Budget vs Expenses
      </h3>
      <div className="h-64">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
