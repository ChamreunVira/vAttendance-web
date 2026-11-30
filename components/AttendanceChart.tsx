'use client';

import { useMemo } from 'react';
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
  type ChartOptions,
  type ScriptableContext,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { attendanceChartData, type AttendancePeriod } from '@/data/attendanceChartData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

interface AttendanceChartProps {
  period: AttendancePeriod;
}

const options: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    intersect: false,
    mode: 'index',
  },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#0f172a',
      titleColor: '#f8fafc',
      bodyColor: '#e2e8f0',
      borderColor: '#334155',
      borderWidth: 1,
      padding: 10,
      displayColors: true,
      usePointStyle: true,
    },
  },
  scales: {
    x: {
      grid: { display: false },
      border: { display: false },
      ticks: {
        color: '#64748b',
        maxTicksLimit: 7,
        maxRotation: 0,
        autoSkip: true,
        font: { size: 11 },
      },
    },
    y: {
      beginAtZero: true,
      min: 0,
      max: 50,
      border: { display: false },
      grid: { color: '#e9eef6', drawTicks: false },
      ticks: {
        color: '#64748b',
        stepSize: 10,
        padding: 8,
        font: { size: 11 },
      },
    },
  },
  elements: {
    line: { tension: 0.22, borderCapStyle: 'round', borderJoinStyle: 'round' },
    point: { radius: 0, hoverRadius: 3, hitRadius: 8 },
  },
  layout: { padding: { top: 4, right: 8, bottom: 0, left: 2 } },
};

function presentGradient(context: ScriptableContext<'line'>): string | CanvasGradient {
  const { chart } = context;
  const { ctx, chartArea } = chart;

  if (!chartArea) return 'rgba(37, 99, 235, 0.12)';

  const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
  gradient.addColorStop(0, 'rgba(37, 99, 235, 0.18)');
  gradient.addColorStop(1, 'rgba(37, 99, 235, 0)');
  return gradient;
}

export function AttendanceChart({ period }: AttendanceChartProps) {
  const chartData = attendanceChartData[period];
  const data = useMemo(
    () => ({
      labels: chartData.labels,
      datasets: [
        {
          label: 'Present',
          data: chartData.present,
          borderColor: '#2563eb',
          backgroundColor: presentGradient,
          fill: true,
          borderWidth: 2.4,
        },
        {
          label: 'Absent',
          data: chartData.absent,
          borderColor: '#f43f5e',
          backgroundColor: '#f43f5e',
          fill: false,
          borderWidth: 1.8,
        },
        {
          label: 'Late',
          data: chartData.late,
          borderColor: '#f59e0b',
          backgroundColor: '#f59e0b',
          fill: false,
          borderWidth: 1.8,
        },
      ],
    }),
    [chartData],
  );

  return (
    <div className="w-full min-w-0 px-4 pb-3 pt-2 sm:px-5">
      <div className="mb-2 flex w-full justify-end gap-4 text-[11px] text-slate-600" aria-hidden="true">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
          Present
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
          Absent
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          Late
        </span>
      </div>
      <div className="relative h-[230px] w-full min-w-0 sm:h-[250px]">
        <Line
          data={data}
          options={options}
          role="img"
          aria-label={`Attendance overview for ${period}: present, absent, and late records`}
        />
      </div>
    </div>
  );
}
