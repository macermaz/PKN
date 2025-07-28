import React from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function RadarChart({ data }) {
  const chartData = {
    labels: ['Familia', 'Trabajo', 'Pareja', 'Salud', 'Pasado', 'Ocio'],
    datasets: [
      {
        label: 'Explorado',
        data: data,
        backgroundColor: 'rgba(139, 126, 200, 0.2)',
        borderColor: 'rgba(139, 126, 200, 1)',
        borderWidth: 2,
      },
    ],
  };

  return <Radar data={chartData} />;
}