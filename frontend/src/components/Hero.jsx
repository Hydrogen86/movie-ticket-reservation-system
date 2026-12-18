import React from 'react'
import '../css/Hero.css'
import { heroImages } from '../assets/assets'

function Hero() {
  return (
    <section id='hero-section'>

        <div 
        className="
            absolute inset-0
            z--1
            bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)]
        "></div>

        <div className="hero__slider">
            {heroImages.map((img, index) => (
                <div className="card" key={index}>
                    <img src={img.imgLink} alt={`image-${img.title}`} />
                </div>
            ))}
        </div>
        
    </section>
  )
}

export default Hero
