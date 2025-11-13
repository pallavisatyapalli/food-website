import React from 'react'
import swiggy from "../images/swiggy.webp";
import zomato from "../images/zomato.webp";
import kfc from "../images/kfc_png.webp";

const Hero = () => {
  return (
    <div className='hero'>
      <div className='left'>
      <span className='title'>TASTE THE BEST KFC CHICKEN</span>
      <p>
        KFC has been spreading the love of crispy, golden fried chicken since the day Colonel Sanders shared his secret recipe with the world.
Each piece is cooked to perfection with the unique blend of 11 herbs and spices that make every bite unforgettable.
From our iconic chicken buckets to hot wings and zinger burgers, every meal is a celebration of flavor and crunch.
We believe good food brings people together, and that’s exactly what we serve — happiness in every bucket.
Freshly made, always delicious, and served with love — that’s the KFC way!
      </p>

    <div className='btns'>
      <button className='btn1'>ORDER NOW</button>
      <button className='btn2'>KFC CHICKEN</button>
    </div>

    <div className='social'>
      <span className='social-1'>Also Available On</span>
      <div  className='social-icons'>
        <img src={swiggy} alt="" />
        <img src={zomato} alt="" />
      </div>
    </div>

      </div>
      <div className='right'>
        <img src={kfc} alt="" />
      </div>
    </div>
  )
}

export default Hero