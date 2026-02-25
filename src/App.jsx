import React from 'react'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Partners from './components/Partners'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
    return (
        <div className="min-h-screen font-sans">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Partners />
                <Services />
                <Testimonials />
                <Contact />
            </main>
            <Footer />
        </div>
    )
}

export default App
