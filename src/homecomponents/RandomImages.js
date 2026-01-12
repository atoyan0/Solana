import React from 'react'
import './RandomImages.css'
import i1 from '../objectPic/itstime/time1.png'
import i2 from '../objectPic/itstime/time2.png'
import i3 from '../objectPic/itstime/time3.png'
import i4 from '../objectPic/itstime/time4.png'
import i5 from '../objectPic/itstime/time5.png'
import LastTextPage from './LastTextPage'


export default function RandomImages() {
    const forAll = [
        { id: Math.random(),  col:'#EC85FB',   txt1: '11,000', txt2: 'SOLANA HACKER HOUSE PARTICIPANTS'},
        { id: Math.random(), img: i2},
        { id: Math.random(), img: i3},
        { id: Math.random(), img: i4},
        { id: Math.random(), col:'#19F296',  txt1: '3,800', txt2: 'SOLANA BREAKPOINT 2022'  },
        { id: Math.random(), img: i1},
        { id: Math.random(), col:'#FFEB3B' ,   txt1: '48,000', txt2: 'DEVLOPERS BULDING DURING SOLANA HACKAYHONS' },
        { id: Math.random(), img: i5}
      
    ];
    return (
        <div className='randomImages y'>
            <section className='randomImagesSection'>
                 {
                    forAll.map((elem,index) => {
                        return(
                            <div className="gridItems" key={elem.id} style={{background : `url(${elem.img})`}}>
                                <p style={{color: elem.col}}>{elem.txt1}</p>
                                <span>{elem.txt2}</span>
                            </div>
                        )
                    })
                 }
            </section>
            
        <LastTextPage/>
        </div>
    )
}
