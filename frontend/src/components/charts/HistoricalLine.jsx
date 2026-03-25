import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const HistoricalLine = ({ data = [] }) => {
  if (!data || !data.length) return <div style={{ color: 'var(--text-dim)', padding: '12px' }}>AWAITING DATA...</div>;

  const reversed = [...data].reverse();
  const labels = reversed.map(d => d.quarter);
  
  const actualEPS = reversed.map(d => d.actual_eps);
  const estimatedEPS = reversed.map(d => d.estimated_eps);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'ACTUAL EPS',
        data: actualEPS,
        borderColor: '#00d4aa',
        backgroundColor: '#00d4aa',
        borderWidth: 2,
        tension: 0.1,
        pointRadius: 4,
        pointBackgroundColor: '#00d4aa'
      },
      {
        label: 'ESTIMATED EPS',
        data: estimatedEPS,
        borderColor: '#ffaa00',
        backgroundColor: '#ffaa00',
        borderDash: [5, 5],
        borderWidth: 2,
        tension: 0.1,
        pointRadius: 4,
        pointBackgroundColor: '#ffaa00'
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#8899aa',
          font: { family: 'IBM Plex Mono', size: 10 }
        }
      },
      tooltip: {
        backgroundColor: '#111820',
        titleFont: { family: 'IBM Plex Mono' },
        bodyFont: { family: 'Roboto Mono' },
        borderColor: '#1e2d3d',
        borderWidth: 1
      }
    },
    scales: {
      x: {
        grid: { color: '#1e2d3d' },
        ticks: { color: '#8899aa', font: { family: 'IBM Plex Mono', size: 10 } }
      },
      y: {
        grid: { color: '#1e2d3d' },
        ticks: { color: '#8899aa', font: { family: 'Roboto Mono', size: 10 } }
      }
    }
  };

  return (
    <div style={{ width: '100%', height: 'calc(100% - 24px)', padding: '8px' }}>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default HistoricalLine;
