import React from 'react'
import { images } from '../assets/assets'
import '../css/NavBar.css'
import Button from './Button'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBookmark } from '@fortawesome/free-solid-svg-icons'

function NavBar() {
  return (
    <header>
        <div className="logo-container">
            <img src={images[0]} alt="company-icon" />
            <span className='company-name'>
                ROUCH THEATER
            </span>
        </div>
        <nav>
            <a href="#" className='nav-link'>Home</a>
            <a href="#" className='nav-link'>Movies</a>
            <a href="#" className='nav-link'>Calendar</a>
            <a href="#" className='nav-link'>Blog</a>
            <a href="#" className='nav-link'>About Us</a>
            <a href="#" className='nav-link'>Contact Us</a>
        </nav>
        <Button
            id="header__book-btn"
            text="Book Now"
            icon={faBookmark}
        />
    </header>
  )
}

export default NavBar
