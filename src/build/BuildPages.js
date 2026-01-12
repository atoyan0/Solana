import React from 'react'
import './BuildPages.css'
import img1 from '../pagesImages/buldpic/bulidback.jpg'
import img2 from '../pagesImages/buldpic/bulid1.png'
import img3 from '../pagesImages/buldpic/bulid2.png'
import img4 from '../pagesImages/buldpic/bulid3.png'
import img5 from '../pagesImages/buldpic/bulid4.png'
import img6 from '../pagesImages/buldpic/bulid5.png'
import img7 from '../pagesImages/buldpic/bulid6.png'
import { MdOutlineArrowCircleRight } from "react-icons/md";


export default function BuildPages() {
  const obj = [
    {id:Math.random(), img:img1, name:'17 Chapters',  title:'Solana Development Course', text:'Quick start your Solana development  starting from nothing to complex programs.'},
    {id:Math.random(), img:img2, name:'14 Chapters',  title:'BuildSpace'},
    {id:Math.random(), img:img3, name:'12 Chapters',  title:'Solana Bytes'},
    {id:Math.random(), img:img4, name:'1 Chapters',   title:'Scaffold Series'},
    {id:Math.random(), img:img5, name:'3 Chapters',   title:'Freecodecamp Solana'},
    {id:Math.random(), img:img6, name:'167 Chapters', title:'Solana Development'},
    {id:Math.random(), img:img7, name:'14 Chapters',  title:'Solana Bootcamp'},
  ]
  return (
    <div className = 'buildPages x'>
      <div className="gridBox">
       {
        obj.map((elem,index) => {
          return(
            <div className="buildItems fsc" key={elem.id} style={{background: `url(${elem.img})`, backgroundRepeat:'no-repeat', backgroundSize:'100% 100%'}}>
              <button>{elem.name}</button>
              <h3>{elem.title}</h3>
              <p>{elem.text}</p>
              <MdOutlineArrowCircleRight/>
              
            </div>
          )
        })
       }
      </div>
    </div>
  )
}
