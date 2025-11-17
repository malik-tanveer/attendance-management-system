'use client'

import { useState } from 'react'
import { Save } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Settings() {
  const [schoolInfo, setSchoolInfo] = useState({
    schoolName: 'ABC Senior Secondary School',
    email: 'admin@abcschool.edu',
    phone: '+91-1234567890',
    address: '123 School Street, City, State 12345',
  })

  const [userProfile, setUserProfile] = useState({
    fullName: 'John Doe',
    email: 'john@abcschool.edu',
    role: 'Admin',
    department: 'Administration',
  })

  const handleSchoolChange = (field: string, value: string) => {
    setSchoolInfo((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleUserChange = (field: string, value: string) => {
    setUserProfile((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your school and account settings.</p>
      </div>

      {/* School Information */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-foreground mb-4">School Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">School Name</label>
            <input
              type="text"
              value={schoolInfo.schoolName}
              onChange={(e) => handleSchoolChange('schoolName', e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                value={schoolInfo.email}
                onChange={(e) => handleSchoolChange('email', e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
              <input
                type="tel"
                value={schoolInfo.phone}
                onChange={(e) => handleSchoolChange('phone', e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Address</label>
            <textarea
              value={schoolInfo.address}
              onChange={(e) => handleSchoolChange('address', e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-foreground mb-4">User Profile</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
              <input
                type="text"
                value={userProfile.fullName}
                onChange={(e) => handleUserChange('fullName', e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                value={userProfile.email}
                onChange={(e) => handleUserChange('email', e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Role</label>
              <select
                value={userProfile.role}
                onChange={(e) => handleUserChange('role', e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Admin</option>
                <option>Teacher</option>
                <option>Staff</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Department</label>
              <input
                type="text"
                value={userProfile.department}
                onChange={(e) => handleUserChange('department', e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90 py-2">
        <Save className="w-5 h-5" />
        Save Changes
      </Button>
    </div>
  )
}
