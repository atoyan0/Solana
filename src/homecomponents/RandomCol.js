import React from "react";
import "./RandomCol.css";
import Adoption from './Adoption';

export default function RandomCol() {
  const forText = [
    {bigText: "11.5M+", smallText: "ACTIVE ACCOUNTS" },
    {bigText: "21.9M", smallText: "NFTS MINTED" },
    {bigText: "$0.00025", smallText: "AVERAGE CST PER TRANSACTION" },
  ];

  return (
    <div className="randomCol y">
      <section className="fs">
        <div className="forText x">
          <h3>Join a community of millions</h3>
        </div>
        <div className="numberContainer y">
          {forText.map((elem, index) => {
            return (
              <div className="containerForText fsc" key={index}>
                <h2>{elem.bigText}</h2>
                <p>{elem.smallText}</p>
              </div>
            );
          })}
        </div>
      </section>
      <Adoption />
    </div>
  );
}
