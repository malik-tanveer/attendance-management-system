'use client'

import { useState } from 'react'
import { Download, Filter } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'

const monthlyData = [
  { month: 'Jan', percentage: 94 },
  { month: 'Feb', percentage: 95 },
  { month: 'Mar', percentage: 93 },
  { month: 'Apr', percentage: 96 },
  { month: 'May', percentage: 94 },
  { month: 'Jun', percentage: 97 },
]

export default function Reports() {
  const { user } = useAuth()
  const [selectedClass, setSelectedClass] = useState('all')
  const [selectedMonth, setSelectedMonth] = useState('June')

  const renderStudentReport = () => (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Attendance Report</h1>
          <p className="text-muted-foreground mt-1">View your personal attendance history.</p>
        </div>
        <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90">
          <Download className="w-5 h-5" />
          Download Report
        </Button>
      </div>

      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground mb-4">Monthly Attendance</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
              labelStyle={{ color: 'var(--foreground)' }}
            />
            <Legend />
            <Bar dataKey="percentage" name="Attendance %" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-1">Your Average</p>
          <p className="text-3xl font-bold text-foreground">95.2%</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-1">Days Present</p>
          <p className="text-3xl font-bold text-foreground">172</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-1">Days Absent</p>
          <p className="text-3xl font-bold text-foreground">8</p>
        </div>
      </div>
    </div>
  )

  const renderTeacherReport = () => (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Class Reports</h1>
          <p className="text-muted-foreground mt-1">View attendance reports for {user?.className}.</p>
        </div>
        <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90">
          <Download className="w-5 h-5" />
          Download Report
        </Button>
      </div>

      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Filters</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Month</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {['January', 'February', 'March', 'April', 'May', 'June'].map((month) => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground mb-4">Monthly Attendance ({selectedMonth})</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
              labelStyle={{ color: 'var(--foreground)' }}
            />
            <Legend />
            <Bar dataKey="percentage" name="Attendance %" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-1">Class Average</p>
          <p className="text-3xl font-bold text-foreground">96.3%</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-1">Total Students</p>
          <p className="text-3xl font-bold text-foreground">45</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-1">Today Present</p>
          <p className="text-3xl font-bold text-foreground">43</p>
        </div>
      </div>
    </div>
  )

  const renderProfessorReport = () => (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">School Reports</h1>
          <p className="text-muted-foreground mt-1">View and analyze school-wide attendance reports.</p>
        </div>
        <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90">
          <Download className="w-5 h-5" />
          Download Report
        </Button>
      </div>

      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Filters</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Class</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Classes</option>
              {['10-A', '10-B', '10-C'].map((cls) => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Month</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {['January', 'February', 'March', 'April', 'May', 'June'].map((month) => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground mb-4">School-wide Attendance ({selectedMonth})</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
              labelStyle={{ color: 'var(--foreground)' }}
            />
            <Legend />
            <Bar dataKey="percentage" name="Attendance %" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-1">School Average</p>
          <p className="text-3xl font-bold text-foreground">95.8%</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-1">Highest Class Average</p>
          <p className="text-3xl font-bold text-foreground">97%</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-1">Total Students</p>
          <p className="text-3xl font-bold text-foreground">1,250</p>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {user?.role === 'student' && renderStudentReport()}
      {user?.role === 'teacher' && renderTeacherReport()}
      {user?.role === 'professor' && renderProfessorReport()}
    </>
  )
}
