import { useState } from 'react'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  return (
    <div className="App">
       <header style={{textAlign: 'center', marginBottom: '2rem'}}>
        <h1>Dashboard Interactivo</h1>
        <p>Consumiendo API de Rick & Morty</p>
      </header>
      <main>
        <Dashboard />
      </main>
    </div>
  )
}

export default App
