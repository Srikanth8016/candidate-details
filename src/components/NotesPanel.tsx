import React from 'react'
import { useCandidateStore } from '@/store/candidateStore'

export default function NotesPanel() {
  const notes = useCandidateStore(s => s.notes)

  return (
    <div className="panel card">
      <div className="title">
        <i className="bx bx-notepad"></i> Notes & Calls
      </div>
      <div className="notes-list">
        {notes.map(n => (
          <div className="note" key={n.id}>
            <div className="chip"><i className="bx bxs-circle"></i>{n.type}</div>
            <div style={{ marginTop: 8 }}>{n.text}</div>
            <div className="meta">
              <i className="bx bx-user"></i> {n.author}
              <span>•</span>
              <i className="bx bx-time-five"></i> {new Date(n.createdAt).toUTCString().slice(0, 22)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}