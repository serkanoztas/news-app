import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import NewsDetails from './components/NewsDetails'
import { Route, Routes } from 'react-router-dom'
import Details from './pages/Details'
import Home from './pages/Home'

function App() {


  return (
    <div >
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/details/:encodedUrl' element={<Details />} />
      </Routes>

    </div>
  )
}

export default App
