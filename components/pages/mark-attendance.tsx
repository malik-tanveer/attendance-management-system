'use client'

import { useState } from 'react'
import { Calendar, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

const studentsData = [
  { id: 1, rollNo: '001', name: 'Aarjun Patel', class: '10-A' },
  { id: 2, rollNo: '002', name: 'Bhavna Singh', class: '10-A' },
  { id: 3, rollNo: '003', name: 'Chirag Sharma', class: '10-B' },
  { id: 4, rollNo: '004', name: 'Diya Verma', class: '10-B' },
  { id: 5, rollNo: '005', name: 'Eshan Kumar', class: '10-C' },
  { id: 6, rollNo: '006', name: 'Fiona Das', class: '10-C' },
]

interface AttendanceRecord {
  [key: number]: 'present' | 'absent' | null
}

export default function MarkAttendance() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [attendance, setAttendance] = useState<AttendanceRecord>({})

  const toggleAttendance = (studentId: number) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: prev[studentId] === 'present' ? 'absent' : prev[studentId] === 'absent' ? null : 'present',
    }))
  }

  const markAllPresent = () => {
    const newAttendance: AttendanceRecord = {}
    studentsData.forEach((student) => {
      newAttendance[student.id] = 'present'
    })
    setAttendance(newAttendance)
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mark Attendance</h1>
        <p className="text-muted-foreground mt-1">Record attendance for today's classes.</p>
      </div>

      {/* Date Picker and Action */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2">
          <Calendar className="w-5 h-5 text-primary" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-transparent text-foreground focus:outline-none"
          />
        </div>
        <Button
          onClick={markAllPresent}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
        >
          <Check className="w-5 h-5" />
          Mark All Present
        </Button>
      </div>

      {/* Students List */}
      <div className="space-y-3">
        {studentsData.map((student) => (
          <div
            key={student.id}
            className="bg-card border border-border rounded-lg p-4 flex items-center justify-between hover:shadow-sm transition-shadow"
          >
            <div className="flex-1">
              <p className="font-medium text-foreground">{student.name}</p>
              <p className="text-sm text-muted-foreground">{student.class} • Roll No: {student.rollNo}</p>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => toggleAttendance(student.id)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  attendance[student.id] === 'present'
                    ? 'bg-green-600 text-white'
                    : 'bg-muted text-muted-foreground hover:bg-muted'
                }`}
              >
                Present
              </button>
              <button
                onClick={() => toggleAttendance(student.id)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  attendance[student.id] === 'absent'
                    ? 'bg-red-600 text-white'
                    : 'bg-muted text-muted-foreground hover:bg-muted'
                }`}
              >
                Absent
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <Button className="w-full bg-primary hover:bg-primary/90 py-3 text-base">
        Save Attendance
      </Button>
    </div>
  )
}
