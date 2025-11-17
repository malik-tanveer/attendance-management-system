'use client'

interface AttendanceRecord {
  id: number
  rollNo: string
  name: string
  class: string
  status: 'Present' | 'Absent'
  time: string
}

interface AttendanceTableProps {
  data: AttendanceRecord[]
}

export default function AttendanceTable({ data }: AttendanceTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border bg-muted">
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Roll No</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Class</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Time</th>
          </tr>
        </thead>
        <tbody>
          {data.map((record) => (
            <tr key={record.id} className="border-b border-border hover:bg-muted/50 transition-colors">
              <td className="px-6 py-4 text-sm text-foreground">{record.rollNo}</td>
              <td className="px-6 py-4 text-sm text-foreground">{record.name}</td>
              <td className="px-6 py-4 text-sm text-foreground">{record.class}</td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  record.status === 'Present'
                    ? 'bg-green-100 dark:bg-green-950 text-green-800 dark:text-green-300'
                    : 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300'
                }`}>
                  {record.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-foreground">{record.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
