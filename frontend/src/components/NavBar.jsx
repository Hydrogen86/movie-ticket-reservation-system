import React from 'react'
import { images } from '../assets/assets'
import '../css/NavBar.css'

function NavBar() {
  return (
    <header>
        <div className="logo">
            <img src={images[0]} alt="company-icon" />
            <span className='company-name'>
                ROUCH THEATER
            </span>
        </div>
        <nav>
            <a href="#">Home</a>
            <a href="#">Movies</a>
            <a href="#">Calendar</a>
            <a href="#">Blog</a>
            <a href="#">About Us</a>
            <a href="#">Contact Us</a>
        </nav>
        <button>Book Now</button>
    </header>
  )
}

export default NavBar
