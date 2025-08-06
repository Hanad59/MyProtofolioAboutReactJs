import { Route, Routes } from "react-router-dom"
import Footer from "./Components/footer"
import Header from "./Components/Header"
import About from "./Pages/About"
import Home from "./Pages/Home"
import Contact from "./Pages/Contact"
import Projects from "./Pages/MyProjects"
import Seminars from "./Pages/Seminars"

function App() {
  return <>
      <Header />
      
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/About" element={<About />} />
    <Route path="/Contact" element={<Contact />} />
    <Route path="/Projects" element={<Projects />} />
    <Route path="/Seminars" element={<Seminars />} />
    {/* <Home />
    <About />
    <Contact /> */}
  </Routes>
           <Footer />
    </>

}

export default App