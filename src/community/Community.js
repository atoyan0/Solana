import photo from "../pagesImages/networkpic/network.jpg";
import Zoom from "react-medium-image-zoom";
import youtube from '../pagesImages/networkpic/youtube.jpg';
import podcast from '../pagesImages/networkpic/podcast.jpg';
import { GoArrowUpRight } from "react-icons/go";
import './Community.css';
import { useRef, useState } from "react";

export default function Community() {
    const [$, _$] = useState(true);

    let bo = {
        left: $ ? '100%' : '0%',
        transform: $ ? 'translate(-100%)' : 'translate(0%)'
    }
    
    let eo = {
        left: $ ? '-100%' : '0%',
        transform: $ ? 'translate(100%)' : 'translate(-0%)',
        color: $ ? '#303030' : 'white'
    }

    const logic = () => _$(!$);

    return (
        <div className='community x'>
            <section className='end y'>
                <div className="up">
                    <div className="source fsc">
                        <h3>Go to the source.</h3>
                        <span>Read the documentation for Solana and popular tools.</span>
                        <div className="view b">
                            <h4>Solana Docs</h4>
                            <button className='x'>VIEW All  <GoArrowUpRight size={22} /></button>
                        </div>
                        <p>
                            Learn how Solana works and get a high-level understanding of Solana's architecture.
                        </p>
                    </div>
                    <div className="metaplex fsc">
                        <div className="view b">
                            <h4>Metaplex Docs</h4>
                            <button className='x'>VIEW All  <GoArrowUpRight size={22} /></button>
                        </div>
                        <p>
                            Learn what you build with Metaplex, make the process of creating and launching NFTs easier.
                        </p>
                    </div>
                </div>
                <div className="infoPhoto">
                    <div className="info fsc">
                        <h4>Solana Changelog</h4>
                        <p>
                            Some more Solana changes from Jacob & Joe. Subscribe to the newsletter: https://solana.us17.list-manage.com/s... Proposal - Priced Compute Units:....
                        </p>
                        <button>LATEST EPISODE</button>
                    </div>
                    <Zoom>
                        <img src={photo} alt="!!!Oops." />
                    </Zoom>
                </div>
                <div className="veryEnd">
                    <div className="upDate">
                        <h4>Solana Developer Update</h4>
                        <p>
                            Sign up to the newsletter and learn about new resources, new commits, new proposals, and more.
                        </p>
                        <div className="forMail b">
                            <button style={bo} onClick={logic}>SIGN UP</button>
                            <span style={eo}>Email</span>
                        </div>
                    </div>
                    <div className="even">
                        <h4>Even more resources</h4>
                        <p>
                            More videos, more episodes. Discussions between industry leaders in both blockchain and technology, our team, and community developers.
                        </p>
                        <div className="buttons b">
                            <button className="x">YOUTUBE <img src={youtube} alt="" /></button>
                            <button className="x">PODCAST <img src={podcast} alt="" /></button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
