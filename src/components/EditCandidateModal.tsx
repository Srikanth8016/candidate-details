import React, { useState } from 'react'
import { useCandidateStore } from '@/store/candidateStore'
import type { EmploymentStatus } from '@/types'

export default function EditCandidateModal({ onClose }: { onClose: () => void }) {
  const candidate = useCandidateStore(s => s.candidate)!
  const patch = useCandidateStore(s => s.patch)
  const [form, setForm] = useState({
    name: candidate.name,
    title: candidate.title,
    summary: candidate.summary,
    currentOrganization: candidate.currentOrganization,
    currentEmploymentStatus: candidate.currentEmploymentStatus as EmploymentStatus,
    relevantExperienceYears: candidate.relevantExperienceYears,
    salaryExpectation: candidate.salaryExpectation,
    languageSkills: candidate.languageSkills,
    address: candidate.address,
    phone: candidate.phone,
    email: candidate.email,
  })

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    await patch(form)
    onClose()
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <header>
          <strong>Edit Candidate Details</strong>
          <button className="icon-btn" onClick={onClose}><i className="bx bx-x"></i></button>
        </header>
        <form onSubmit={onSubmit}>
          <div className="content">
            <div className="field">
              <label>Full Name</label>
              <input value={form.name} onChange={e => update('name', e.target.value)} required />
            </div>
            <div className="field">
              <label>Title</label>
              <input value={form.title} onChange={e => update('title', e.target.value)} />
            </div>
            <div className="field">
              <label>Current Organization</label>
              <input value={form.currentOrganization} onChange={e => update('currentOrganization', e.target.value)} />
            </div>
            <div className="field">
              <label>Employment Status</label>
              <select value={form.currentEmploymentStatus} onChange={e => update('currentEmploymentStatus', e.target.value as EmploymentStatus)}>
                <option>Employed</option>
                <option>Open to opportunities</option>
                <option>Freelance</option>
                <option>Unemployed</option>
              </select>
            </div>
            <div className="field">
              <label>Relevant Experience (years)</label>
              <input type="number" min={0} value={form.relevantExperienceYears} onChange={e => update('relevantExperienceYears', Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Salary Expectation (USD)</label>
              <input type="number" min={0} step={1000} value={form.salaryExpectation} onChange={e => update('salaryExpectation', Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Language Skills</label>
              <input value={form.languageSkills} onChange={e => update('languageSkills', e.target.value)} />
            </div>
            <div className="field">
              <label>Phone</label>
              <input value={form.phone} onChange={e => update('phone', e.target.value)} />
            </div>
            <div className="field">
              <label>Email</label>
              <input type="email" value={form.email} onChange={e => update('email', e.target.value)} />
            </div>
            <div className="field">
              <label>Address</label>
              <input value={form.address} onChange={e => update('address', e.target.value)} />
            </div>
            <div className="field" style={{ gridColumn: '1 / -1' }}>
              <label>Summary</label>
              <textarea value={form.summary} onChange={e => update('summary', e.target.value)} />
            </div>
          </div>
          <div className="actions">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn primary">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  )
}