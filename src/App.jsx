import React from 'react'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Footer from './components/Footer'
import { Routes, Route } from 'react-router-dom'

const App = () => {
    return (
        <div>
            <NavBar />
            <div className='min-h-[70vh]'>
                <Routes>
                    <Route path='/' element={<Home/>} />
                </Routes>
            </div>
            <Footer />
        </div>
    )
}

export default App
