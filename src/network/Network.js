import React from "react";
import "./Network.css";
import { TbArrowBounce } from "react-icons/tb";

export default function Network() {
  const obj = [
    {
      id: Math.random(),
      title: "TOOL/LIBERY",
      name: "Core Documentation",
      text: "The official Solana documentation on developing, validators, SPL tokens, wallets and more.",
      text2: "LEARN MORE",
    },
    {
      id: Math.random(),
      title: "TOOL/LIBERY",
      name: "Core Documentation",
      text: "The official Solana documentation on developing, validators, SPL tokens, wallets and more.",
      text2: "LEARN MORE",
    },
    {
      id: Math.random(),
      title: "TOOL/LIBERY",
      name: "Core Documentation",
      text: "The official Solana documentation on developing, validators, SPL tokens, wallets and more.",
      text2: "LEARN MORE",
    },
    {
      id: Math.random(),
      title: "TOOL/LIBERY",
      name: "Core Documentation",
      text: "The official Solana documentation on developing, validators, SPL tokens, wallets and more.",
      text2: "LEARN MORE",
    },
    {
      id: Math.random(),
      title: "TOOL/LIBERY",
      name: "Core Documentation",
      text: "The official Solana documentation on developing, validators, SPL tokens, wallets and more.",
      text2: "LEARN MORE",
    },
    {
      id: Math.random(),
      title: "TOOL/LIBERY",
      name: "Core Documentation",
      text: "The official Solana documentation on developing, validators, SPL tokens, wallets and more.",
      text2: "LEARN MORE",
    },
    {
      id: Math.random(),
      title: "TOOL/LIBERY",
      name: "Core Documentation",
      text: "The official Solana documentation on developing, validators, SPL tokens, wallets and more.",
      text2: "LEARN MORE",
    },
    {
      id: Math.random(),
      title: "TOOL/LIBERY",
      name: "Core Documentation",
      text: "The official Solana documentation on developing, validators, SPL tokens, wallets and more.",
      text2: "LEARN MORE",
    },
  ];
  return (
    <div className="network x">
      <section className="networkSection fsc">
        <h2>Dig Deeper.</h2>
        <p>Learn from resources across the greater Solana ecosystem</p>
        <div className="networkBoxContent">
          {obj.map((elem, index) => {
            return (
              <div className="networkBox fsc" key={elem.id}>
                <h3>{elem.title}</h3>
                <h2>{elem.name}</h2>
                <p>{elem.text}</p>
                <h3>
                  {elem.text2} <TbArrowBounce />
                </h3>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
