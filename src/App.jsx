
import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Header from './components/layout/Header';
import Footer from './components/layout/Footer'
function App() {
  return(
   <div className="min-h-screen flex flex-col">
    <Header />
    <div className="grow">
       <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    </div>
    <Footer />
   </div>
  )
}

export default App
