'use client'
import React from 'react';
import { Bubble } from 'react-chartjs-2';
import { Chart, BubbleController, LinearScale, PointElement, Tooltip, Legend } from 'chart.js';

Chart.register(BubbleController, LinearScale, PointElement, Tooltip, Legend);

export default function ClientsBubble({ loading }) {
  const data = {
    datasets: [
      {
        label: 'Clients',
        data: [
          { x: 10, y: 20, r: 30 },
          { x: 15, y: 25, r: 40 },
          { x: 20, y: 30, r: 50 },
        ],
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
    ],
  };

  return (
    <div className="card p-4">
      <h3 className="text-lg font-semibold mb-2">Clients</h3>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <Bubble
          data={data}
          options={{
            responsive: true,
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true },
            },
            scales: {
              x: { beginAtZero: true },
              y: { beginAtZero: true },
            },
          }}
        />
      )}
    </div>
  );
}
