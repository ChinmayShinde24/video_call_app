import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { SocketProvider } from './context/Socket'
import Home from './pages/Home'
import Room from './pages/Room'

const App = () => {
  return(
    <div>
      <SocketProvider>
          <Routes>
              <Route path="/" element={<Home/>}/>
              <Route path="/room/:roomId" element={<Room/>}/>
          </Routes>
      </SocketProvider>
    </div>
  )
}
export default App