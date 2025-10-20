import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import CreatePage from './Pages/CreatePage'
import Navabr from './component/Navabr'
import './index.css'

const App = () => {
  return (
   <>
   <Navabr/>
   <Routes>
    <Route  path='/' element={<HomePage/>} />
    <Route path='/create' element={<CreatePage/>} />

   </Routes>
   </>
  )
}

export default App