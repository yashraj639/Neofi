import React from "react";

const Navbar = () => {
  return (
    <nav className="max-w-7xl mx-auto p-2 flex justify-between items-center">
      <div className="logo flex items-center">
        <a href="#home">
          <img className="h-18 bg-transparent" src="./icon.png" alt="icon" />
        </a>
      </div>
      <div className="nav-links">
        <ul className="flex justify-center gap-12">
          <li>
            <a
              className="text-neutral-400 hover:text-white text-lg transition duration-200"
              href="#home"
            >
              Home
            </a>
          </li>
          <li>
            <a
              className="text-neutral-400 hover:text-white text-lg transition duration-200"
              href="#feature"
            >
              Features
            </a>
          </li>
          <li>
            <a
              className="text-neutral-400 hover:text-white text-lg transition duration-200"
              href="#testimonial"
            >
              Testimonial
            </a>
          </li>
          <li>
            <a
              className="text-neutral-400 hover:text-white text-lg transition duration-200"
              href="#faq"
            >
              FAQ
            </a>
          </li>
        </ul>
      </div>
      <div className="auth-buttons flex gap-5">
        <a
          className="transition duration-200 px-5 py-2 rounded-full hover:text-neutral-400"
          href="#login"
        >
          Login
        </a>
        <a
          className="text-black transition duration-200 px-5 py-2 bg-[#82ff3f] rounded-full hover:bg-[#72ff3f]"
          href="#signup"
        >
          Try For Free
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
