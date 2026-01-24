import { useState } from 'react'
import UserStatusTracker from './UserStatusTracker.jsx'
import './App.css'

function App() {
  return(
    <div>
      <UserStatusTracker username="Albus Dumbledore" />
      <UserStatusTracker username="Ron Weasley" />
    </div> 
  )
}

export default App
