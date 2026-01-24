import UserStatusTracker from './UserStatusTracker.jsx'
import About from './components/about.jsx'
import Contact from './components/contact.jsx'
import Doc from './components/doc.jsx'
import {Routes, Route, Link} from 'react-router-dom'
import './App.css'

function App() {
  return(
    <div>
      <UserStatusTracker username="Albus Dumbledore" />
      {/* <UserStatusTracker username="Ron Weasley" /> */}

      <h1> React Router Example</h1>
      <nav>
        <Link to="/about">About</Link> | {" "}
        <Link to="/contact">Contact</Link> | {" "}
        <Link to="/doc">Documentation</Link>
      </nav>

      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/doc" element={<Doc />} />
      </Routes>

    </div> 
  )
}

export default App
