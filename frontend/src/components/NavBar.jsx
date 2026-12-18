import { useState } from 'react'
import { images } from '../assets/assets'
import '../css/NavBar.css'
import Button from './Button'
import Form from './Form'

import { faBookmark, faCalendarCheck } from '@fortawesome/free-solid-svg-icons'

function NavBar() {

    const [isOpen, setIsOpen] = useState(false)
    const [isActive, setIsActive] = useState(false)

    const handleBooking = (e) => {
        e.preventDefault()
        console.log("Booking Form Submitted")
    }

    const handleOpen = () => {
        setIsOpen(true);

        requestAnimationFrame(() => {
            setIsActive(true);
        });
    };

    const handleClose = () => {
        setIsActive(false);
    };

    // Seat List
    const seats = Array.from({ length: 32 }, (_, i) => i + 1);
    const [currentPage, setCurrentPage] = useState(1);

    const seatsPerPage = 16;
    const totalPages = Math.ceil(seats.length / seatsPerPage);

    const startIndex = (currentPage - 1) * seatsPerPage;
    const currentSeats = seats.slice(startIndex, startIndex + seatsPerPage);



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
                className="book-btn"
                text="Book Now"
                icon={faBookmark}
                onClick={handleOpen}
            />
        </header>


        {isOpen && (
            <Form
                isActive={isActive}
                onSubmit={handleBooking}
                onClose={handleClose}
                onAnimationEnd={() => {
                    if (!isActive) {
                        setIsOpen(false);
                    }
                }}
            >
                <h2 className="text-2xl font-bold text-[var(--text-color)] text-center">
                    Booking Form
                </h2>

                <div className="relative mb-6">
                    <input
                        type="text"
                        name="fullName"
                        id="fullName"
                        placeholder=" "
                        required
                        className="
                            peer w-full rounded-lg border border-gray-300
                            bg-transparent px-3 pt-6 pb-2
                            text-[var(--text-color)] outline-none
                            focus:border-emerald-500
                        "
                    />
                    <label
                        htmlFor="fullName"
                        className="
                            absolute left-3 top-1/2 -translate-y-1/2
                            text-gray-500 transition-all duration-200
                            peer-focus:top-3 peer-focus:translate-y-0
                            peer-focus:text-xs peer-focus:text-emerald-600
                            peer-[:not(:placeholder-shown)]:top-3
                            peer-[:not(:placeholder-shown)]:translate-y-0
                            peer-[:not(:placeholder-shown)]:text-xs
                        "
                    >
                        Full Name
                    </label>
                </div>
                <div className="relative mb-6">
                    <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder=" "
                        required
                        className="
                            peer w-full rounded-lg border border-gray-300
                            bg-transparent px-3 pt-6 pb-2
                            text-[var(--text-color)] outline-none
                            focus:border-emerald-500
                        "
                    />
                    <label
                        htmlFor="email"
                        className="
                            absolute left-3 top-1/2 -translate-y-1/2
                            text-gray-500 transition-all duration-200
                            peer-focus:top-3 peer-focus:translate-y-0
                            peer-focus:text-xs peer-focus:text-emerald-600
                            peer-[:not(:placeholder-shown)]:top-3
                            peer-[:not(:placeholder-shown)]:translate-y-0
                            peer-[:not(:placeholder-shown)]:text-xs
                        "
                    >
                        Email
                    </label>
                </div>
                <div className="relative mb-6">
                    <input
                        type="number"
                        name="personHead"
                        id="personHead"
                        placeholder=" "
                        required
                        className="
                            peer w-full rounded-lg border border-gray-300
                            bg-transparent px-3 pt-6 pb-2
                            text-[var(--text-color)] outline-none
                            focus:border-emerald-500
                        "
                    />
                    <label
                        htmlFor="personHead"
                        className="
                            absolute left-3 top-1/2 -translate-y-1/2
                            text-gray-500 transition-all duration-200
                            peer-focus:top-3 peer-focus:translate-y-0
                            peer-focus:text-xs peer-focus:text-emerald-600
                            peer-[:not(:placeholder-shown)]:top-3
                            peer-[:not(:placeholder-shown)]:translate-y-0
                            peer-[:not(:placeholder-shown)]:text-xs
                        "
                    >
                        Person Count
                    </label>
                </div>
                <div className="relative mb-6">
                    <select 
                        name="item" 
                        id="item"
                        className="
                            peer w-full rounded-lg border border-gray-300
                            bg-transparent px-3 pt-6 pb-2
                            text-[var(--text-color)] outline-none
                            focus:border-emerald-500
                        "
                    >
                        <option value=""></option>
                        <option value="">Spiderman No Way Home</option>
                        <option value="">Avenger</option>
                        <option value="">Avenger II</option>
                    </select>
                    <label
                        htmlFor="item"
                        className="
                            absolute left-3 top-1/2 -translate-y-1/2
                            text-gray-500 transition-all duration-200
                            peer-focus:top-3 peer-focus:translate-y-0
                            peer-focus:text-xs peer-focus:text-emerald-600
                            peer-[:not(:placeholder-shown)]:top-3
                            peer-[:not(:placeholder-shown)]:translate-y-0
                            peer-[:not(:placeholder-shown)]:text-xs
                        "
                    >
                        Movies
                    </label>
                </div>

                <div className="space-y-4">

                    {/* Seat Grid */}
                    <div className="grid grid-cols-4 gap-3 p-3">
                        {currentSeats.map((seat) => (
                            <div
                                className="
                                    flex items-center justify-center
                                    rounded-lg border border-gray-300
                                    bg-white p-3
                                    text-sm font-semibold text-gray-700
                                    cursor-pointer
                                    transition-all duration-200
                                    hover:bg-emerald-500 hover:text-white
                                    hover:border-emerald-500
                                    hover:scale-105
                                "
                                key={seat}
                            >
                                <span>{`A-${String(seat).padStart(2, '0')}`}</span>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between px-3 mb-4 pagination-btn__container">

                        <button
                            type="button"
                            onClick={() => setCurrentPage(prev => prev - 1)}
                            disabled={currentPage === 1}
                            className="
                                pg-btn
                                disabled:opacity-40 disabled:cursor-not-allowed
                            "
                        >
                            Previous
                        </button>

                        <span className="text-sm font-medium text-gray-600">
                            Page {currentPage} of {totalPages}
                        </span>

                        <button
                            type="button"
                            onClick={() => setCurrentPage(prev => prev + 1)}
                            disabled={currentPage === totalPages}
                            className="
                                pg-btn
                                disabled:opacity-40 disabled:cursor-not-allowed
                            "
                        >
                            Next
                        </button>

                    </div>
                </div>

                <Button
                    className="
                        w-full 
                        book-btn__submit
                    "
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
