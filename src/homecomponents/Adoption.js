import React from "react";
import "./Adoption.css";

export default function Adoption() {
  const forBlock = [
    {
      id: Math.random(),
      name: "Fast",
      text: "Don't keep your users waiting. Solana has block times of 400 milliseconds and as hardware gets faster, so will the network",
      number: "3,969",
      title: "TRANSACTIONS PER SECOND ",
    },
    {
      id: Math.random(),
      name: "Decentralized",
      text: "The Solana network is validated by thousands of nodes that operate independently of each other, ensuring your data remains secure and censorship resistant",
      number: "1,675",
      title: "VALIDATOR NODES ",
    },
    {
      id: Math.random(),
      name: "Scalabel",
      text: "Get big, quick. Solana is made to handle thousands of transactions per second, and fees for both developers and users remain less than $0.01. ",
      number: "163,077,581,394",
      title: "TOTAL TRANSACTIONS ",
    },
    {
      id: Math.random(),
      name: "Energy Efficient",
      text: "Solana's proof of stake network and other innovations minimize its impact on the environment. Each Solana transaction uses about the same energy as a few Google searches.",
      number: "0%",
      title: "NET CARBON IMPACT",
    },
  ];
  return (
    <div className="adoptionContainer x">
      <section className="adaptionSection fs">
        <div className="forT fsc">
          <h2>Made for mass adoption.</h2>
          <p>LIVE DATA</p>
        </div>
        <div className="boxContainer x">
          {forBlock.map((elem, index) => {
            return (
              <div className="block fsc" key={elem.id}>
                <h2>{elem.name}</h2>
                <p>{elem.text}</p>
                <h3>{elem.number}</h3>
                <p>{elem.title}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
