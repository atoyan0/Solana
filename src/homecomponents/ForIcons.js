import React from 'react'
import i1 from '../objectPic/upicons/icon1.png' 
import i2 from '../objectPic/upicons/icon2.png' 
import i3 from '../objectPic/upicons/icon3.png' 
import i4 from '../objectPic/upicons/icon4.png' 
import i5 from '../objectPic/upicons/icon5.png' 
import i6 from '../objectPic/upicons/icon6.png' 
import i7 from '../objectPic/upicons/icon7.png'
import Zoom from 'react-medium-image-zoom' 

export default function ForIcons() {
    const list =[i1,i2,i3,i4,i5,i6,i7];

 let styles = {
    background : 'black',
    padding : '50px 0px'
 }
  return (
    <div className='forIcon x' style={styles}>
      <section className='b tikinb'>
        {
            list.map((elem,index) =>{
                return(
                    <Zoom  key={index} >
                        <img src={elem} alt=""style={{cursor:'pointer'}}/>
                    </Zoom>
                )
            })
        }
      </section>
    </div>
  )
}
