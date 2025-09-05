'use client'
import React from 'react'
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
} from 'chart.js'
import { Chart } from 'react-chartjs-2'

// ✅ Register chart.js modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const labels = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
]

export default function SipChart({ filter = 7 }) {
  const data = {
    labels,
    datasets: [
      {
        type: 'bar',
        label: 'SIP Amount',
        data: [12, 19, 15, 17, 22, 25, 28, 26, 30, 32, 34, 36],
        backgroundColor: 'rgba(59, 130, 246, 0.6)', // Tailwind blue-500
        borderRadius: 4,
      },
      {
        type: 'line',
        label: 'Growth',
        data: [10, 14, 12, 15, 18, 21, 24, 23, 27, 29, 31, 34],
        borderColor: 'rgb(239, 68, 68)', // Tailwind red-500
        backgroundColor: 'rgba(239, 68, 68, 0.5)',
        tension: 0.3,
        yAxisID: 'y1',
      },
    ],
  }

  const options = {
    responsive: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    stacked: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        type: 'linear',
        display: true,
        position: 'left',
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        grid: {
          drawOnChartArea: false, // only show main grid on left axis
        },
      },
    },
  }

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border">
      <h2 className="text-sm font-medium mb-3 text-gray-700 dark:text-gray-200">
        SIP Business
      </h2>
      <Chart type="bar" data={data} options={options} />
    </div>
  )
}
