import React from 'react'
import './App.css'
import Header from './components/Header/Header'
import Intro from './pages/Intro/Intro'
import Skills from './pages/Skills/Skills'
import Footer from './components/Footer/Footer'
import Services from './pages/Services/Services'
import Contact from './pages/Contact/Contact'
import About from './pages/About/About'
import Projects from './pages/Projects/Projects'
import Works from './pages/Works/Works'
const App = () => {
  return (
    <div className='main'>
      <Header></Header>
      <Intro></Intro>
      <Services></Services>
      <Projects></Projects>
      <Works></Works>
      <About></About>
      <Skills></Skills>
      <Contact></Contact>
      <Footer></Footer> 
    </div>
  )
}

export default App
