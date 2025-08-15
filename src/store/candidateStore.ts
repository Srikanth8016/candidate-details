import { create } from 'zustand'
import type { Candidate, JobAssignment, Note } from '@/types'
import { fetchCandidate, updateCandidate } from '@/services/candidateApi'

type State = {
  candidate: Candidate | null;
  loading: boolean;
  jobs: JobAssignment[];
  notes: Note[];
  fetch: () => Promise<void>;
  patch: (partial: Partial<Candidate>) => Promise<void>;
}

export const useCandidateStore = create<State>((set, get) => ({
  candidate: null,
  loading: false,
  jobs: [
    { id: 'j1', title: 'FrontEnd Developer', company: 'Recruit CRM', assignedTo: 'srikanth peddireddy', date: '2025-08-10', status: 'Assigned' },
    { id: 'j2', title: 'FrontEnd Developer', company: 'Recruit CRM', assignedTo: 'srikanth peddireddy', date: '2025-08-10', status: 'Assigned' },
    { id: 'j3', title: 'FrontEnd Developer', company: 'Recruit CRM', assignedTo: 'srikanth peddireddy', date: '2025-08-10', status: 'Assigned' },
  ],
  notes: [
    { id: 'n1', type: 'Note', author: 'Surya', text: 'Lorem dolor sit amet, consectetuer. Lorem ipsum dolor sit amet in clillum laboris occaecat.', createdAt: '2025-08-12T11:54:00Z' },
    { id: 'n2', type: 'To Do', author: 'Surya', text: 'Follow up with the candidate regarding availability.', createdAt: '2025-08-12T11:54:00Z' },
    { id: 'n3', type: 'Note', author: 'Surya', text: 'Add candidate to PM talent pool.', createdAt: '2025-08-12T11:54:00Z' },
  ],
  async fetch() {
    set({ loading: true })
    const data = await fetchCandidate()
    set({ candidate: data, loading: false })
  },
  async patch(partial) {
    set({ loading: true })
    await updateCandidate(partial)
    const current = get().candidate
    if (current) {
      set({ candidate: { ...current, ...partial }, loading: false })
    } else {
      set({ loading: false })
    }
  }
}))
