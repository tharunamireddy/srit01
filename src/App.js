import React from 'react'
import Home from './Components/Home'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Counter from './Components/Counter'

function App() {
  return (
    <Router>
      <Routes>
        <>
        <Route path='/' element={<Home/>}/>
        <Route path='/counter' element={<Counter/>}/>
        </>
      </Routes>
    </Router>
  )
}

export default App