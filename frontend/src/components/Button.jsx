import React from 'react'
import '../css/Button.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Button({ id, className, type='button', text, icon, onClick }) {
  return (
    <button 
      className={className && className}
      id={id && id} 
      type={type}
      onClick={onClick && onClick}
    >
        {text}
        <FontAwesomeIcon className='icon' icon={icon && icon}/>
    </button>
  )
}

export default Button
