import React from 'react'

export default function InfoRow(props: { label: string, value: React.ReactNode }) {
  return (
    <div className="info-item">
      <div className="label">{props.label}</div>
      <div className="value">{props.value}</div>
    </div>
  )
}