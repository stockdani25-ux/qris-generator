import { useState } from 'react'
import './index.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Result from './pages/Result';

function App() {


  return (
    <Router>
      <div className='min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 p-4 sm:p-6 md:p-8'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/:amount' element={<Result/>}/>
        </Routes>
      </div>
    </Router>
  )
}

export default App
