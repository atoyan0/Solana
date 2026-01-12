import './List.css';

export default function List() {
  return (
    <div className='list x'>
      <section className='x'>
        <div className='ObjOne'>
            <h2>Made for <br></br> mass adoption.</h2>
            <h6><div></div>LIVE DATA</h6>
        </div>
        <div className='ObjTwo x '>
          <div className='postOne y'>
            <div className='past y'>
                <h2>Fast</h2>
                <p>Don't keep your users waiting. Solana has block times of 400 miliseconds - add as hardware gets faster, so will the network</p>
                <h3><div></div>3.969</h3>
                <p>TRANSATION SECOND</p>
            </div>
            <div className='past y'>
                <h4>Scalbe</h4>
                <p>Get big.quick. Solana is made to handle thousands of transactions per second, and fees for both developers and users remain less than $0.01.</p>
                <h3><div></div>163,077,581,394</h3>
                <p>TOTAL TRAMSACTIONS</p>
            </div>
          </div>
          <div className='postTwo y'>
            <div className='past y'>
                <h5>Decentralized</h5>
                <p>The Solana network is validated by thousands of nodes that operate independetly of each other, ensorship resistant</p>
                <h3><div></div>1,675</h3>
                <p>VALIDATOR NODES</p>
            </div>
            <div className='past y'>
                <h1>Energy Efficient</h1>
                <p>Solana's proof of state network and other innvations minimize its impact on the <a>envirament.</a> Each Solana transaction uses about the same enerh=gy as a few Google searches.</p>
                <h3>0%</h3>
                <p>NWT CARBON IMPACT</p>
            </div>
          </div>
        </div>
      </section>      
    </div>
  )
}
