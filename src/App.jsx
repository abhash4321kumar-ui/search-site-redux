import React from 'react'
import Homepage from './pages/Homepage';
import { Route, Routes } from 'react-router-dom';
import Collectionpage from './pages/Collectionpage';
import Viewallpage from './pages/Viewallpage';

const App = () => {
  return (  
    <div>
  
     <Routes>
      <Route path='/' element={<Homepage />} />
      <Route path='/Collection' element={<Collectionpage />} />
      <Route path='/viewall' element={<Viewallpage />} />
     </Routes>

    </div>
  )
}

export default App