'use client'

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Users, UserCheck, UserX, TrendingUp } from 'lucide-react'
import StatCard from '@/components/stat-card'
import AttendanceTable from '@/components/attendance-table'
import { useAuth } from '@/lib/auth-context'

const weeklyData = [
  { day: 'Mon', present: 240, absent: 20, total: 260 },
  { day: 'Tue', present: 255, absent: 15, total: 270 },
  { day: 'Wed', present: 250, absent: 18, total: 268 },
  { day: 'Thu', present: 258, absent: 12, total: 270 },
  { day: 'Fri', present: 265, absent: 10, total: 275 },
]

const recentAttendance = [
  { id: 1, rollNo: '001', name: 'Aarjun Patel', class: '10-A', status: 'Present', time: '08:45 AM' },
  { id: 2, rollNo: '002', name: 'Bhavna Singh', class: '10-A', status: 'Present', time: '08:50 AM' },
  { id: 3, rollNo: '003', name: 'Chirag Sharma', class: '10-B', status: 'Absent', time: '-' },
  { id: 4, rollNo: '004', name: 'Diya Verma', class: '10-B', status: 'Present', time: '08:55 AM' },
  { id: 5, rollNo: '005', name: 'Eshan Kumar', class: '10-C', status: 'Present', time: '09:00 AM' },
]

export default function Dashboard() {
  const { user } = useAuth()

  const renderStudentDashboard = () => (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome, {user?.name}! Here's your attendance summary.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Total Days"
          value="180"
          icon={Users}
          color="bg-blue-50 dark:bg-blue-950"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Days Present"
          value="172"
          icon={UserCheck}
          color="bg-green-50 dark:bg-green-950"
          iconColor="text-green-600 dark:text-green-400"
        />
        <StatCard
          title="Attendance Rate"
          value="95.6%"
          icon={TrendingUp}
          color="bg-purple-50 dark:bg-purple-950"
          iconColor="text-purple-600 dark:text-purple-400"
        />
      </div>

      <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground mb-4">Your Attendance Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
              labelStyle={{ color: 'var(--foreground)' }}
            />
            <Legend />
            <Line type="monotone" dataKey="present" stroke="var(--chart-1)" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )

  const renderTeacherDashboard = () => (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here's {user?.className}'s attendance overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Total Students"
          value="275"
          icon={Users}
          color="bg-blue-50 dark:bg-blue-950"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Present Today"
          value="265"
          icon={UserCheck}
          color="bg-green-50 dark:bg-green-950"
          iconColor="text-green-600 dark:text-green-400"
        />
        <StatCard
          title="Absent Today"
          value="10"
          icon={UserX}
          color="bg-red-50 dark:bg-red-950"
          iconColor="text-red-600 dark:text-red-400"
        />
        <StatCard
          title="Monthly Average"
          value="96.3%"
          icon={TrendingUp}
          color="bg-purple-50 dark:bg-purple-950"
          iconColor="text-purple-600 dark:text-purple-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground mb-4">Weekly Attendance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
                labelStyle={{ color: 'var(--foreground)' }}
              />
              <Legend />
              <Bar dataKey="present" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="absent" fill="var(--chart-2)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground mb-4">Monthly Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
                labelStyle={{ color: 'var(--foreground)' }}
              />
              <Legend />
              <Line type="monotone" dataKey="present" stroke="var(--chart-1)" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Attendance</h2>
        <AttendanceTable data={recentAttendance} />
      </div>
    </div>
  )

  const renderProfessorDashboard = () => (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">School Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome, {user?.name}! Here's the school-wide attendance overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Total Students"
          value="1,250"
          icon={Users}
          color="bg-blue-50 dark:bg-blue-950"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Present Today"
          value="1,210"
          icon={UserCheck}
          color="bg-green-50 dark:bg-green-950"
          iconColor="text-green-600 dark:text-green-400"
        />
        <StatCard
          title="Absent Today"
          value="40"
          icon={UserX}
          color="bg-red-50 dark:bg-red-950"
          iconColor="text-red-600 dark:text-red-400"
        />
        <StatCard
          title="School Average"
          value="96.8%"
          icon={TrendingUp}
          color="bg-purple-50 dark:bg-purple-950"
          iconColor="text-purple-600 dark:text-purple-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground mb-4">Weekly School Attendance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
                labelStyle={{ color: 'var(--foreground)' }}
              />
              <Legend />
              <Bar dataKey="present" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="absent" fill="var(--chart-2)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground mb-4">Monthly Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
                labelStyle={{ color: 'var(--foreground)' }}
              />
              <Legend />
              <Line type="monotone" dataKey="present" stroke="var(--chart-1)" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground mb-4">All Classes Overview</h2>
        <AttendanceTable data={recentAttendance} />
      </div>
    </div>
  )

  return (
    <>
      {user?.role === 'student' && renderStudentDashboard()}
      {user?.role === 'teacher' && renderTeacherDashboard()}
      {user?.role === 'professor' && renderProfessorDashboard()}
    </>
  )
}
