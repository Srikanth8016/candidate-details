import React, { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import CandidateHeader from './components/CandidateHeader'
import CandidateDetails from './components/CandidateDetails'
import NotesPanel from './components/NotesPanel'
import EditCandidateModal from './components/EditCandidateModal'
import { useCandidateStore } from './store/candidateStore'

export default function App() {
  const fetch = useCandidateStore(s => s.fetch)
  const loading = useCandidateStore(s => s.loading)
  const candidate = useCandidateStore(s => s.candidate)
  const [showEdit, setShowEdit] = useState(false)

  useEffect(() => { fetch() }, [fetch])

  return (
    <div className="app-shell">
      <Sidebar />
      <Topbar />
      <main className="main">
        {loading && <div className="muted">Loading candidate…</div>}
        {candidate && (
          <>
            <CandidateHeader onEdit={() => setShowEdit(true)} />
            <CandidateDetails />
          </>
        )}
      </main>
      <aside className="right">
        <NotesPanel />
        <div className="panel card">
          <div className="title"><i className="bx bx-task"></i> Tasks</div>
          <div style={{ padding: 12 }} className="muted">Just a placeholder as per assignment.</div>
        </div>
      </aside>
      {showEdit && <EditCandidateModal onClose={() => setShowEdit(false)} />}
    </div>
  )
}