import React from 'react'

const icons = ['bx-grid-alt', 'bx-user', 'bx-briefcase', 'bx-calendar', 'bx-message-square-dots', 'bx-bar-chart', 'bx-cog']

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">rc</div>
      {icons.map((ic, i) => (
        <div key={ic} className={'nav-icon card ' + (i === 1 ? 'active' : '')}>
          <i className={'bx ' + ic}></i>
        </div>
      ))}
      <div style={{ marginTop: 'auto' }} />
    </aside>
  )
}