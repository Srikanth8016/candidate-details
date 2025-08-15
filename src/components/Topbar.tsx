import React from 'react'

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="search card">
        <i className="bx bx-search" />
        <input placeholder="Search Pipedrive" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button className="icon-btn"><i className="bx bx-bell"></i></button>
        <button className="icon-btn"><i className="bx bx-cog"></i></button>
        <img src="https://i.pravatar.cc/36?img=5" alt="user" style={{ width: 36, height:36, borderRadius: 12 }} />
      </div>
    </div>
  )
}