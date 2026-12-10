import { useState } from 'react'
import { images } from '../assets/assets'
import '../css/NavBar.css'
import Button from './Button'
import Form from './Form'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBookmark, faCalendarCheck } from '@fortawesome/free-solid-svg-icons'

function NavBar() {

    const [isOpen, setIsOpen] = useState(false)

    const handleBooking = (e) => {
        e.preventDefault()
        console.log("Booking Form Submitted")
        setIsOpen(false)
    }

  return (
    <>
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
                onClick={() => setIsOpen(true)}
            />
        </header>


        {isOpen && (
            <Form
                onSubmit={handleBooking}
                onClose={() => setIsOpen(false)}
            >
                <h2 className="mb-6 text-2xl font-bold text-gray-800">
                    Booking Form
                </h2>

                <input
                    type="text"
                    placeholder="Full Name"
                    required
                    className="mb-4 w-full rounded-lg border border-gray-300 p-3 text-gray-800 outline-none focus:border-emerald-500"
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="mb-4 w-full rounded-lg border border-gray-300 p-3 text-gray-800 outline-none focus:border-emerald-500"
                />

                <Button
                    className="w-full"
                    id="form__book-btn"
                    type = "submit"
                    text="Submit Booking"
                    icon={faCalendarCheck}
                />
            </Form>
        )}
    </>
  )
}

export default NavBar
