'use client'

import { useState } from 'react'
import { Calendar, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { Alert, AlertDescription } from '@/components/ui/alert'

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
  const { user } = useAuth()
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [attendance, setAttendance] = useState<AttendanceRecord>({})
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const getStudentsToMarkAttendance = () => {
    if (user?.role === 'teacher' && user?.className) {
      return studentsData.filter((s) => s.class === user.className)
    }
    return []
  }

  const students = getStudentsToMarkAttendance()

  const toggleAttendance = (studentId: number) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: prev[studentId] === 'present' ? 'absent' : prev[studentId] === 'absent' ? null : 'present',
    }))
  }

  const markAllPresent = () => {
    const newAttendance: AttendanceRecord = {}
    students.forEach((student) => {
      newAttendance[student.id] = 'present'
    })
    setAttendance(newAttendance)
  }

  const handleSaveAttendance = async () => {
    setSaveMessage(null)
    setIsSaving(true)

    try {
      // Mock API call - replace with actual backend
      await new Promise((resolve) => setTimeout(resolve, 500))
      setSaveMessage({ type: 'success', text: 'Attendance saved successfully!' })
      setAttendance({})
    } catch (error) {
      setSaveMessage({ type: 'error', text: 'Failed to save attendance. Please try again.' })
      console.error('Save error:', error)
    } finally {
      setIsSaving(false)
    }
  }

  if (user?.role !== 'teacher') {
    return (
      <div className="p-8">
        <Alert className="bg-blue-50 border-blue-200">
          <AlertDescription className="text-blue-800">
            Only teachers can mark attendance. Your role: {user?.role}
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mark Attendance</h1>
        <p className="text-muted-foreground mt-1">Record attendance for {user?.className} on today's date.</p>
      </div>

      {saveMessage && (
        <Alert className={saveMessage.type === 'success' ? 'bg-green-50 border-green-200' : 'bg-destructive/10 border-destructive/20'}>
          <AlertDescription className={saveMessage.type === 'success' ? 'text-green-800' : 'text-destructive'}>
            {saveMessage.text}
          </AlertDescription>
        </Alert>
      )}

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
          disabled={isSaving}
        >
          <Check className="w-5 h-5" />
          Mark All Present
        </Button>
      </div>

      {/* Students List */}
      <div className="space-y-3">
        {students.map((student) => (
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
                disabled={isSaving}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  attendance[student.id] === 'present'
                    ? 'bg-green-600 text-white'
                    : 'bg-muted text-muted-foreground hover:bg-muted disabled:opacity-50'
                }`}
              >
                Present
              </button>
              <button
                onClick={() => toggleAttendance(student.id)}
                disabled={isSaving}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  attendance[student.id] === 'absent'
                    ? 'bg-red-600 text-white'
                    : 'bg-muted text-muted-foreground hover:bg-muted disabled:opacity-50'
                }`}
              >
                Absent
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <Button 
        onClick={handleSaveAttendance}
        disabled={isSaving || Object.keys(attendance).length === 0}
        className="w-full bg-primary hover:bg-primary/90 py-3 text-base"
      >
        {isSaving ? 'Saving...' : 'Save Attendance'}
      </Button>
    </div>
  )
}
