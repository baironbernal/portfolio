"use client"
import Link from 'next/link';
import React, { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className={`fixed w-full  z-10 border-b border-neon-green/20 ${
        isOpen ? "bg-black" : "max-h-[70px] glass-effect"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold gradient-text">
            <Link href="/#hero" className="hover:text-neon-green transition-colors duration-300">
              {"<BaironDev />"}
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-4">
            <Link href="#about" className="hover:text-neon-green transition-colors duration-300 hover:neon-text">About</Link>
            <Link href="#experience" className="hover:text-neon-blue transition-colors duration-300 hover:neon-text">Experience</Link>
            <Link href="#projects" className="hover:text-neon-pink transition-colors duration-300 hover:neon-text">Projects</Link>
            <Link href="#contact" className="hover:text-neon-green transition-colors duration-300 hover:neon-text">Contact</Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-neon-green focus:outline-none text-2xl">
              ☰
            </button>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        <div
          className={`
            md:hidden flex flex-col space-y-10 h-screen w-full justify-center items-center text-2xl
            transform transition-all duration-700 ease-in-out
            ${isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-5 pointer-events-none"}
          `}
        >
          <Link href="#about" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="#experience" onClick={() => setIsOpen(false)}>Experience</Link>
          <Link href="#projects" onClick={() => setIsOpen(false)}>Projects</Link>
          <Link href="#contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      </div>
    </header>
  );
}