import React, { useState } from 'react'
import './Footer.css'
import logo from '../objectPic/down/minilogo.png'
import i1 from '../objectPic/down/v1.png'
import i2 from '../objectPic/down/v2.png'
import i3 from '../objectPic/down/v3.png'
import i4 from '../objectPic/down/v4.png'
import i5 from '../objectPic/down/v5.png'
import i6 from '../objectPic/down/v6.png'
import { MdOutlineLanguage } from "react-icons/md";

export default function Footer() {
    const icons = [i1, i2, i3, i4, i5, i6]
    const [texts1, setTexts1] = useState(['Grants', 'Break Solana', 'Media Kit', 'Careers', 'Disclaimer']);
    const [texts2, setTexts2] = useState(['Ecosystem', 'Blog', 'Newsletter'])
    return (
        <div className='footer x'>
            <section className='b'>
                <div className="box fsc">
                    <img src={logo} alt="" className='logo' />
                    <h3>Managed by Solana Foundation</h3>
                    <div className="icons x">
                        {
                            icons.map((elem, index) => {
                                return (
                                    <div className="icon x" key={index}>
                                        <img src={elem} alt="" />
                                    </div>
                                )
                            })
                        }
                    </div>
                    <p>© 2023 Solana Foundation. All rights reserved.</p>
                </div>
                <div className="pordznakan">
                    <div className="box1 ">
                        <ul className='fsc'>
                            <li>SOLANA</li>
                            {
                                texts1.map((elem, index) => {
                                    return (
                                        <li key={index}>{elem}</li>
                                    )
                                })
                            }
                        </ul>
                    </div>
                    <div className="box1  box2 ">
                        <ul className='fsc'>
                            <li>GET CONNECTED</li>
                            {
                                texts2.map((elem, index) => {
                                    return (
                                        <li key={index}>{elem}</li>
                                    )
                                })
                            }
                        </ul>
                    </div>
                    <div className="box1">
                        <h3><MdOutlineLanguage />EN</h3>
                    </div>
                </div>
            </section>
        </div>
    )
}
