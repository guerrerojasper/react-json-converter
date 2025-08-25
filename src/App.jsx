import React from 'react'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Footer from './components/Footer'
import { Routes, Route } from 'react-router-dom'
import About from './components/About'
import Contact from './components/Contact'

const App = () => {
    return (
        <div>
            <NavBar />
            <div className='min-h-screen'>
                <Routes>
                    <Route path='/' element={<Home/>} />
                    <Route path='/about' element={<About/>} />
                    <Route path='/contact' element={<Contact/>} />

                </Routes>
            </div>
            <Footer />
        </div>
    )
}

export default App
