import React from 'react'
import { useCandidateStore } from '@/store/candidateStore'

type Props = { onEdit: () => void }

export default function CandidateHeader({ onEdit }: Props) {
  const candidate = useCandidateStore(s => s.candidate)!

  return (
    <div className="header-card card">
      <img className="avatar" src={candidate.avatarUrl} alt={candidate.name} />
      <div>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <h2 style={{ margin: 0 }}>{candidate.name}</h2>
          <span className="chip"><i className="bx bxs-badge-check"></i> Verified</span>
          <i className="bx bx-star" style={{ color: 'var(--warning)'}}></i>
          <i className="bx bx-star" style={{ color: 'var(--warning)'}}></i>
          <i className="bx bx-star" style={{ color: 'var(--warning)'}}></i>
        </div>
        <div className="header-meta muted">
          <span>{candidate.title}</span>
          <span>•</span>
          <span>{candidate.country}</span>
          <span>•</span>
          <span>{candidate.city}</span>
        </div>
        <div className="header-meta">
          <i className="bx bx-envelope"></i>
          <a href={'mailto:' + candidate.email}>{candidate.email}</a>
          <span>•</span>
          <i className="bx bx-phone"></i>
          <a href={'tel:' + candidate.phone}>{candidate.phone}</a>
        </div>
      </div>

      <div className="header-actions">
        <button className="btn"><i className="bx bx-user-plus"></i> Contact Linked</button>
        <button onClick={onEdit} className="icon-btn" title="Edit details"><i className="bx bx-pencil"></i></button>
        <button className="icon-btn"><i className="bx bx-dots-horizontal-rounded"></i></button>
      </div>
    </div>
  )
}