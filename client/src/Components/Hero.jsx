import React from 'react'
import './Hero.css'
import hero_image from '../assets/hero_image.png'
import hand_icon from '../assets/hand_icon.png'
import arrow from '../assets/arrow.png'

const Hero = () => {
  return (
    <div className="herobox">
      
      <div className="right_side">
        

        <div className="hero_badge">
          <span>NEW</span>
          <img src={hand_icon} alt="hand" />
        </div>

        <div className="hero_text">
          <p>COLLECTIONS</p>
          <p>FOR EVERYONE</p>
        </div>

        <div className="btn_hero">
          <button>
            Latest Collection
            <img src={arrow} alt="arrow" />
          </button>
        </div>
      </div>

      <div className="left_side">
        <img src={hero_image} alt="hero" />
      </div>

    </div>
  )
}

export default Hero
