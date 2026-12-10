import React from 'react'
import '../css/Button.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Button({ id, type='button', text, icon }) {
  return (
    <button id={id} type={type}>
        {text}
        <FontAwesomeIcon className='icon' icon={icon && icon}/>
    </button>
  )
}

export default Button
