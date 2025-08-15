import React from 'react'

type Tab = { id: string, label: string }
type Props = { tabs: Tab[], active: string, onChange: (id: string) => void }

export default function Tabs({ tabs, active, onChange }: Props) {
  return (
    <div className="tabs">
      {tabs.map(t => (
        <div key={t.id} className={'tab ' + (active === t.id ? 'active' : '')} onClick={() => onChange(t.id)}>
          {t.label}
        </div>
      ))}
    </div>
  )
}