import React from 'react'
import type { JobAssignment } from '@/types'

export default function JobCard({ job }: { job: JobAssignment }) {
  return (
    <div className="job">
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        <div className="icon-btn"><i className="bx bx-briefcase"></i></div>
        <div>
          <div style={{ fontWeight: 700 }}>{job.title}</div>
          <div className="muted" style={{ fontSize: 12 }}>{job.company}</div>
        </div>
      </div>
      <div className="muted" style={{ fontSize: 12 }}>
        <i className="bx bx-user"></i> {job.assignedTo} &nbsp; • &nbsp;
        <i className="bx bx-calendar"></i> {job.date}
      </div>
      <div className="status">{job.status}</div>
    </div>
  )
}