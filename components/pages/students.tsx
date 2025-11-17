'use client'

import { useState } from 'react'
import { Plus, Search, Filter } from 'lucide-react'
import StudentModal from '@/components/student-modal'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { Alert, AlertDescription } from '@/components/ui/alert'

const studentsData = [
  { id: 1, rollNo: '001', name: 'Aarjun Patel', class: '10-A', status: 'Active' },
  { id: 2, rollNo: '002', name: 'Bhavna Singh', class: '10-A', status: 'Active' },
  { id: 3, rollNo: '003', name: 'Chirag Sharma', class: '10-B', status: 'Active' },
  { id: 4, rollNo: '004', name: 'Diya Verma', class: '10-B', status: 'Active' },
  { id: 5, rollNo: '005', name: 'Eshan Kumar', class: '10-C', status: 'Inactive' },
  { id: 6, rollNo: '006', name: 'Fiona Das', class: '10-C', status: 'Active' },
]

export default function Students() {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedClass, setSelectedClass] = useState('all')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const getFilteredStudents = () => {
    let students = studentsData
    
    // Teachers only see students in their class
    if (user?.role === 'teacher' && user?.className) {
      students = students.filter((s) => s.class === user.className)
    }
    // Professors see all students

    const matchesSearch = (student: any) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNo.includes(searchTerm)
    const matchesClass = (student: any) =>
      selectedClass === 'all' || student.class === selectedClass

    return students.filter((s) => matchesSearch(s) && matchesClass(s))
  }

  const filteredStudents = getFilteredStudents()
  const classes = user?.role === 'professor' 
    ? ['10-A', '10-B', '10-C']
    : user?.className ? [user.className] : []

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {user?.role === 'professor' ? 'All Students' : 'Students'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {user?.role === 'professor' 
              ? 'View and manage all students in the school.'
              : `Manage student information for ${user?.className}.`}
          </p>
        </div>
        {user?.role === 'professor' && (
          <Button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90"
          >
            <Plus className="w-5 h-5" />
            Add Student
          </Button>
        )}
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        {classes.length > 1 && (
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Classes</option>
              {classes.map((cls) => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted">
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Roll No</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Class</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                {user?.role === 'professor' && (
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-foreground">{student.rollNo}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{student.name}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{student.class}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      student.status === 'Active'
                        ? 'bg-green-100 dark:bg-green-950 text-green-800 dark:text-green-300'
                        : 'bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  {user?.role === 'professor' && (
                    <td className="px-6 py-4 text-sm">
                      <button className="text-primary hover:underline">Edit</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && <StudentModal onClose={() => setIsModalOpen(false)} />}
    </div>
  )
}
