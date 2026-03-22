"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT US", href: "#mission" },
  { label: "REGISTER", href: "#tournaments" },
  { label: "SETTINGS", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-out flex justify-center ${scrolled ? 'h-[60px] md:h-[70px] lg:h-[75px]' : 'h-[80px] md:h-[100px] lg:h-[110px]'}`}>
      
      {/* Background Red Solid Container + Trailing Wave */}
      <div className="absolute inset-0 w-full h-full bg-clutch-red pointer-events-none drop-shadow-md transition-all duration-300 ease-out">
        {/* Trailing Wavy Appendage */}
        <div className="absolute top-[98%] left-0 w-full h-[3vw] min-h-[15px] max-h-[30px] z-0 overflow-hidden text-clutch-red rotate-180 transform-gpu translate-y-[1px]">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-full fill-current stroke-current" strokeWidth="2">
            <path d="M0,60 L0,30 C300,70 500,0 720,30 C940,60 1140,0 1440,30 L1440,60 Z" />
          </svg>
        </div>
      </div>

      {/* Navbar Content Strictly Centered inside the Solid Box */}
      <header className="relative z-10 w-full h-full max-w-7xl flex items-center justify-between px-4 md:px-6 lg:px-8">
        
        {/* ======================= DESKTOP LAYOUT ======================= */}
        
        {/* Left Links */}
        <div className="hidden md:flex gap-4 lg:gap-6 w-1/3 justify-end pr-4 lg:pr-8">
          {navItems.slice(0, 2).map((item) => (
             <a key={item.label} href={item.href} className={`bg-white text-black rounded-[2rem] font-sans font-extrabold tracking-widest shadow-md hover:bg-gray-200 hover:scale-105 active:scale-95 transition-all uppercase whitespace-nowrap flex items-center justify-center ${scrolled ? 'px-4 py-1.5 text-[10px] lg:text-[11px]' : 'px-5 py-2 lg:px-8 lg:py-2.5 text-[11px] lg:text-xs'}`}>
              {item.label}
            </a>
          ))}
        </div>

        {/* Center Logo Area */}
        <a href="#home" className="hidden md:flex relative justify-center items-center group w-1/3 focus:outline-none h-full transition-transform duration-300 group-hover:scale-105">
          {/* Black Splash Constraint */}
          <div className={`absolute flex justify-center items-center pointer-events-none transform-gpu opacity-95 transition-all duration-300 ease-out ${scrolled ? 'w-20 lg:w-24' : 'w-24 lg:w-32'}`}>
            <Image src="/Images/assets/blacksplash.png" alt="" width={654} height={498} priority className="w-[120%] max-w-[120%] h-auto object-contain drop-shadow-sm" sizes="200px" />
          </div>
          {/* Main Logo Container */}
          <div className={`relative flex justify-center items-center transform-gpu transition-all duration-300 ease-out ${scrolled ? 'w-14 lg:w-16' : 'w-20 lg:w-24'}`}>
            <Image src="/Images/assets/logo.png" alt="The Clutch Series logo" width={1280} height={1280} priority className="w-full h-auto object-contain drop-shadow-lg" sizes="200px" />
          </div>
        </a>

        {/* Right Links */}
        <div className="hidden md:flex gap-4 lg:gap-6 w-1/3 justify-start pl-4 lg:pl-8">
          {navItems.slice(2, 4).map((item) => (
            <a key={item.label} href={item.href} className={`bg-white text-black rounded-[2rem] font-sans font-extrabold tracking-widest shadow-md hover:bg-gray-200 hover:scale-105 active:scale-95 transition-all uppercase whitespace-nowrap flex items-center justify-center ${scrolled ? 'px-4 py-1.5 text-[10px] lg:text-[11px]' : 'px-5 py-2 lg:px-8 lg:py-2.5 text-[11px] lg:text-xs'}`}>
              {item.label}
            </a>
          ))}
        </div>

        {/* ======================= MOBILE LAYOUT ======================= */}

        {/* Left Logo Area (Mobile) */}
        <a href="#home" className="md:hidden relative flex items-center justify-start group focus:outline-none h-full pl-2">
          <div className={`absolute flex justify-center items-center pointer-events-none transform-gpu opacity-95 transition-all duration-300 ease-out ${scrolled ? 'w-16' : 'w-20'}`}>
            <Image src="/Images/assets/blacksplash.png" alt="" width={654} height={498} priority className="w-[120%] max-w-[120%] h-auto object-contain drop-shadow-sm" sizes="100px" />
          </div>
          <div className={`relative flex justify-center items-center transform-gpu transition-all duration-300 ease-out group-hover:scale-105 ${scrolled ? 'w-12' : 'w-16'}`}>
            <Image src="/Images/assets/logo.png" alt="The Clutch Series logo" width={1280} height={1280} priority className="w-full h-auto object-contain drop-shadow-lg" sizes="100px" />
          </div>
        </a>

        {/* Hamburger Menu (Mobile) */}
        <button 
          onClick={() => setMenuOpen(!menuOpen)} 
          className="md:hidden p-2 text-white focus:outline-none hover:scale-110 active:scale-95 transition-transform relative z-50 mr-2"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={28} strokeWidth={2.5} /> : <Menu size={28} strokeWidth={2.5} />}
        </button>

      </header>

      {/* Mobile Dropdown Menu (Z-index behind the red banner solid box so it slides out neatly) */}
      <div className={`md:hidden absolute top-0 left-0 w-full bg-clutch-red/95 backdrop-blur-md rounded-b-3xl shadow-2xl flex flex-col px-6 pb-8 pt-[100px] gap-5 transform-gpu transition-all duration-300 ease-out -z-10 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 pointer-events-none'}`}>
        {navItems.map((item) => (
           <a 
             key={item.label} 
             href={item.href} 
             onClick={() => setMenuOpen(false)}
             className="bg-white text-black rounded-[2rem] font-sans font-extrabold tracking-widest shadow-lg py-3.5 text-xs tracking-widest text-center uppercase active:scale-95 transition-transform"
           >
            {item.label}
          </a>
        ))}
      </div>

    </div>
  );
}
