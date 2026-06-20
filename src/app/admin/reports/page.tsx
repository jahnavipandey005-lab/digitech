"use client"

import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line, Bar, Pie } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

export default function AdminReportsPage() {
  // Mock data for beautiful charts
  const userGrowthData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Active Users',
        data: [1200, 2500, 4800, 7200, 9500, 12450],
        borderColor: '#6366F1',
        backgroundColor: 'rgba(99, 102, 241, 0.5)',
        tension: 0.4,
      },
    ],
  }

  const charityData = {
    labels: ['Education First', 'Ocean Cleanup', 'Food Bank', 'Mental Health'],
    datasets: [
      {
        data: [45, 25, 20, 10],
        backgroundColor: [
          '#6366F1',
          '#EC4899',
          '#8B5CF6',
          '#10B981',
        ],
        borderWidth: 0,
      },
    ],
  }

  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue (₹ Lakhs)',
        data: [5, 12, 24, 35, 48, 62],
        backgroundColor: '#10B981',
        borderRadius: 4,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: { color: '#F8FAFC' }
      },
    },
    scales: {
      x: { ticks: { color: '#94A3B8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { ticks: { color: '#94A3B8' }, grid: { color: 'rgba(255,255,255,0.05)' } }
    }
  }

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'right' as const, labels: { color: '#F8FAFC' } }
    }
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold font-heading">Analytics Reports</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <Line data={userGrowthData} options={chartOptions} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Charity Contributions Split</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <div className="w-64">
              <Pie data={charityData} options={pieOptions} />
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <Bar data={revenueData} options={chartOptions} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
