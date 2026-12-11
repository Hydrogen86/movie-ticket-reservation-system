import React from 'react'
import '../css/Button.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Button({ id, className, type='button', text, icon, onClick }) {
  return (
    <button 
      id={id && id} 
      className={className && className}
      type={type}
      onClick={onClick && onClick}
    >
        { text && text }
        <FontAwesomeIcon className='icon' icon={icon && icon}/>
    </button>
  )
}

export default Button
