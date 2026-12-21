import { useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import HomePage from './HomePage'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path={"/"} element={<HomePage/>} />
        <Route path={"facile"} element={<div> <h2>Facile</h2></div>} />
        <Route path={"medio"} element={<div> <h2>Medio</h2></div>} />
        <Route path={"difficile"} element={<div> <h2>Difficile</h2></div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
