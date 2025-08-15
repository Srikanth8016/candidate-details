import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/base.scss'
import './styles/layout.scss'
import './styles/candidate.scss'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)