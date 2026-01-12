import React from 'react'
import './Learn.css'
import sun from '../pagesImages/learnpic/learn.jpg'
import Zoom from 'react-medium-image-zoom' 
import { FaFileAlt } from 'react-icons/fa'

export default function Learn() {
  return (
    <div className = 'learn x'>
      <section className="b">
        <div className="learnInfo fsc">
            <div className="up fsc">
                <h2>Developer Resources </h2>
                <p>A Manual for joining the Solana. ecosystem. By building for builders. </p>
                <div className="buttons x">
                    <button>BUILD NOW </button>
                    <button className="x" style={{gap:'15px'}}>STACK EXCHANGE 
                        <FaFileAlt/>
                    </button>
                </div>
            </div>
            <div className="down fsc">
                <h3>Get started. </h3>
                <p>Use these Solana Foundation and commynity courses to begin your journey into Solana development.</p>
            </div>
        </div>
        <Zoom>
            <img src={sun} alt="" />
        </Zoom>
      </section>
    </div>
  )
}
