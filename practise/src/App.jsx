import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {CourseProvider} from './context/CourseContext';
import Home from './pages/home';
import Contact from './pages/contact';
import About from './pages/about';
import Navbar from './components/Navbar';
function App()
{
  return(
    <CourseProvider>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/contact" element={<Contact />}/>
      </Routes>
      </BrowserRouter>
    </CourseProvider>
  )
}
export default App;