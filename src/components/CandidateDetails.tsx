import React, { useState } from 'react'
import InfoRow from './InfoRow'
import Tabs from './Tabs'
import JobCard from './JobCard'
import { useCandidateStore } from '@/store/candidateStore'

export default function CandidateDetails() {
  const candidate = useCandidateStore(s => s.candidate)!
  const jobs = useCandidateStore(s => s.jobs)
  const [tab, setTab] = useState('all')

  return (
    <div className="panel card">
      <div className="info-grid">
        <InfoRow label="Current Organization" value={candidate.currentOrganization} />
        <InfoRow label="Summary" value={candidate.summary} />
        <InfoRow label="Current Employment Status" value={candidate.currentEmploymentStatus} />
        <InfoRow label="Date of Birth" value={new Date(candidate.dateOfBirth).toLocaleDateString()} />
        <InfoRow label="Relevant Experience" value={`${candidate.relevantExperienceYears} Years`} />
        <InfoRow label="Salary Expectation" value={`$${candidate.salaryExpectation.toLocaleString()}`} />
        <InfoRow label="Available From" value={candidate.availableFrom} />
        <InfoRow label="Language Skills" value={candidate.languageSkills} />
        <InfoRow label="Skills" value={candidate.skills.join(', ')} />
        <InfoRow label="Current Salary" value={`$${candidate.currentSalary.toLocaleString()}`} />
        <InfoRow label="Notice Period" value={candidate.noticePeriod} />
        <InfoRow label="Full Address" value={candidate.address} />
        <InfoRow label="Total Experience" value={`${candidate.totalExperienceYears} Years`} />
      </div>

      <Tabs
        tabs={[
          { id: 'all', label: 'All Details' },
          { id: 'jobs', label: 'Assigned Jobs' },
          { id: 'emails', label: 'Related Emails' },
          { id: 'hotlists', label: 'Hotlists' },
          { id: 'related', label: 'Related Deals' },
          { id: 'pitched', label: 'Contact(s) Pitched' },
        ]}
        active={tab}
        onChange={setTab}
      />

      <div className="tab-panels">
        {tab === 'all' && <div className="muted">All candidate details are shown in the cards above.</div>}
        {tab === 'jobs' && (
          <div className="jobs">
            {jobs.map(j => <JobCard key={j.id} job={j} />)}
          </div>
        )}
        {tab !== 'all' && tab !== 'jobs' && <div className="muted">Tab content is for reference only per assignment; not implemented.</div>}
      </div>
    </div>
  )
}