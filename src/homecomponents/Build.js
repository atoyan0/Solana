import React, { useState } from "react";
import "./Build.css";
import Boy from '../objectPic/build/boy.png'
import logo from '../objectPic/build/anybodies.png'
import i1 from '../objectPic/build/mult1.png'
import i2 from '../objectPic/build/mult2.png'
import i3 from '../objectPic/build/mult3.png'
import i4 from '../objectPic/build/mult4.png'

export default function Build() {
    const forIcons = [i1, i2, i3, i4];
    const [forLi, setLi] = useState(['NFTs', 'DeFi', 'Paymonts', 'Gaming', 'DAOs']);
    return (
        <div className="buildContainer x">
            <section className="buildSection y">
                <div className="forHeader b">
                    <h2 className="title">Build for growth</h2>
                    <nav className="nav x">
                        <ul className="x">
                            {forLi.map((elem, i) => (<li key={i}>{elem}</li>)) }
                        </ul>
                    </nav>
                </div>
                <div className="forContent x">
                    <img src={Boy} alt="" className="forImg" />
                    <div className="forDetals fsc">
                        <img src={logo} alt="" />
                        <p className="text">
                            It's time to bridge the digital and physical.
                            Anybodies helps established brands like Toys'R'Us connect
                            real-life places and products with NFTs.
                        </p>
                        <span className="span">
                            Learn more about NFTs on Solana
                        </span>
                    </div>
                </div>
                <div className="forItems b">
                    {
                        forIcons.map((elem, index) => {
                            return (
                                <img src={elem} alt="" key={index} />
                            )
                        })
                    }
                </div>
            </section>
        </div>
    );
}
