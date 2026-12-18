import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons'
import '../css/Form.css'
import Button from './Button'


function Form({ children, onSubmit, onClose, isActive,onAnimationEnd  }) {
    return (
        <div
            onClick={onClose}
            onTransitionEnd={onAnimationEnd}
            className={`
                fixed inset-0 z-[1000]
                flex items-center justify-center
                bg-black/60
                transition-all duration-300
                ${isActive ? 'opacity-100 visible' : 'opacity-0 invisible'}
            `}
        >
            <form
                onSubmit={onSubmit}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg rounded-2xl bg-[var(--frost-white)] p-8 shadow-2xl"
            >
                {/* Close Button */}
                <Button
                    className="absolute right-4 top-4 text-2x1 close-form__btn"
                    icon={faCircleXmark}
                    onClick={onClose}
                />

                {children}
            </form>
        </div>
    )
}

export default Form
