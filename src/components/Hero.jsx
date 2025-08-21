import React from "react";

const Hero = () => {
  return (
    <section className="max-w-7xl h-screen mx-auto flex items-center justify-center">
      <div className="right w-1/2 h-full flex flex-col justify-center gap-10">
        <div className="badge">
          <a
            className="px-5 py-2 border border-neutral-400 rounded-3xl text-[#82ff3f] text-center"
            href="#"
          >
            <span className="text-xs mr-2">&#x25CF;</span>
            Decentralised
          </a>
        </div>
        <div className="hero-title max-w-lg">
          <h1 className="text-7xl font-semibold">
            Revolutionizing Web3 Finance
          </h1>
        </div>
        <div className="hero-description">
          <p className="text-xl">
            Secure, scalable, and decentralized solutions for your digital
            assets—experience the future of financial freedom.
          </p>
        </div>
        <div className="auth-buttons flex gap-5">
          <a
            className="text-black transition duration-300 ease-in-out px-5 py-2 bg-[#82ff3f] rounded-full hover:bg-transparent hover:text-neutral-300 hover:border"
            href="#"
          >
            Get Started
          </a>
          <a
            className="transition duration-200 px-5 py-2 rounded-full hover:text-neutral-400 border border-neutral-500"
            href="#login"
          >
            Play Video
          </a>
        </div>
      </div>
      <div className="left w-1/2 h-full flex items-center justify-center">
        <div className="img">
          <img
            className="h-[40rem]  hover:animate-pulse ease-in-out bg-transparent rounded-full"
            src="./hero.png"
            alt="hero"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
