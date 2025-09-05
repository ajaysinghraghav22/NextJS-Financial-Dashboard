'use client'
import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

// ✅ Register chart.js modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const labels = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
]

export default function MonthlyMisChart() {
  const data = {
    labels,
    datasets: [
      {
        label: 'Revenue',
        data: [120, 150, 180, 170, 200, 220, 250, 240, 260, 280, 300, 320],
        borderColor: 'rgb(239, 68, 68)', // Tailwind red-500
        backgroundColor: 'rgba(239, 68, 68, 0.5)',
        tension: 0.3,
      },
      {
        label: 'Expenses',
        data: [100, 130, 140, 160, 170, 180, 190, 200, 210, 230, 240, 250],
        borderColor: 'rgb(59, 130, 246)', // Tailwind blue-500
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        tension: 0.3,
      },
      {
        label: 'Profit',
        data: [20, 20, 40, 10, 30, 40, 60, 40, 50, 50, 60, 70],
        borderColor: 'rgb(34, 197, 94)', // Tailwind green-500
        backgroundColor: 'rgba(34, 197, 94, 0.5)',
        tension: 0.3,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: false,
      },
    },
  }

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border">
      <h2 className="text-sm font-medium mb-3 text-gray-700 dark:text-gray-200">
        Monthly MIS
      </h2>
      <Line data={data} options={options} />
    </div>
  )
}
