
import React from 'react'
import Home from './Pages/Home'
import Login from './Pages/Login'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/trayon" element={<Home />} />
      <Route path="/trayon/login" element={<Login />} />
    </Routes>
    </BrowserRouter>
    
  )
}

export default App
