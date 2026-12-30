import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { currentPage } from './current-page'
import './index.css'

const root = document.getElementById('root')!

function mount(initialHome?: React.ComponentType) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App initialHome={initialHome} />
    </React.StrictMode>,
  )
}

if (root.querySelector('[data-prerendered-home]') && currentPage() === '/') {
  // Keep the usable static homepage visible until React can render the full page.
  void import('./site-pages/home').then(({ default: Home }) => mount(Home)).catch(console.error)
} else {
  mount()
}
