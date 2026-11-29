import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import ScrollToTop from "./components/layout/ScrollToTop"

import NavBar from './components/layout/NavBar'
import Footer from './components/layout/Footer'
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";

import HiddenGems from "./pages/Projects/HiddenGems/HiddenGems";
import BeerStash from "./pages/Projects/BeerStash/BeerStash";
import UImpactify from "./pages/Projects/UImpactify/UImpactify";


function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <NavBar/>
      <section id='wrapper'>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="projects/hidden-gems" element={<HiddenGems />} />
          <Route path="/projects/beer-stash" element={<BeerStash />} />
          <Route path="/projects/u-impactify" element={<UImpactify />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
        <div className="ticks"></div>
        <section id="spacer"></section>
      </section>

    </BrowserRouter>
  )
}

export default App
