import Image from "next/image";
import ProgressiveSection from "./progressive-section";
import Navbar from "./navbar";

const socialItems = [
  { label: "Instagram", href: "#", icon: "/Images/assets/instagram-icon.png" },
  { label: "Discord", href: "#", icon: "/Images/assets/discord-icon.png" },
  { label: "YouTube", href: "#", icon: "/Images/assets/youtube-icon.png" },
];

export default function Homepage() {
  return (
    <main className="relative flex flex-col items-center overflow-hidden" id="home">
      <Navbar />

      {/* Hero Section */}
      <section className="relative w-full min-h-[100svh] pt-32 pb-16 flex flex-col items-center justify-center">
        {/* Background Typography */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 mt-20">
          <div className="relative w-full max-w-7xl flex flex-col items-center justify-center xl:scale-110">
            <h1 className="font-grunge text-[13vw] sm:text-[14vw] leading-none text-black/40 uppercase tracking-widest translate-y-12 sm:translate-y-16">ESPORTS</h1>
            <h2 className="font-mano text-[16vw] sm:text-[18vw] leading-none text-clutch-red/50 -translate-y-12 sm:-translate-y-24">legends</h2>
          </div>
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 w-full max-w-[1000px] flex flex-col items-center px-4 mt-8 sm:mt-0">
          <Image
            src="/Images/assets/herosection-image.png"
            alt="The Clutch Series hero art"
            width={4096}
            height={2300}
            priority
            className="w-full h-auto drop-shadow-lg hover:scale-105 transition-transform duration-700 hover:-translate-y-4 transform-gpu"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
          />

          <div className="flex gap-4 sm:gap-8 mt-4 sm:mt-12 group">
            <a href="#tournaments" className="clip-slanted bg-white text-clutch-red font-sans font-bold text-sm sm:text-lg px-8 py-2 sm:px-12 sm:py-3 shadow-xl hover:bg-gray-100 hover:scale-105 active:scale-95 transition-all tracking-widest ring-2 ring-inset ring-clutch-red">
              SIGN UP
            </a>
            <a href="#contact" className="clip-slanted bg-clutch-red text-white font-sans font-bold text-sm sm:text-lg px-8 py-2 sm:px-12 sm:py-3 shadow-xl hover:bg-red-800 hover:scale-105 active:scale-95 transition-all tracking-widest">
              LOG IN
            </a>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <ProgressiveSection className="relative w-full max-w-[1400px] py-16 sm:py-24 flex flex-col items-center px-4" id="mission" skeletonVariant="mission">
        {/* Characters + Title Visual */}
        <div className="relative w-full h-[400px] sm:h-[600px] flex justify-center items-end mt-12 mb-8">
          {/* Titles Overlay */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center z-20 pointer-events-none drop-shadow-2xl">
            <div className="relative flex flex-col items-center text-white scale-75 sm:scale-100 lg:scale-125 xl:scale-150">
              <span className="font-script text-6xl sm:text-8xl -mb-4 sm:-mb-8 -ml-24 sm:-ml-40 rotate-[10deg]">Our</span>
              <h2 className="font-south text-[5rem] sm:text-[9rem] tracking-tight leading-none">MISSION</h2>
            </div>
          </div>

          {/* Agents */}
          <div className="relative z-10 w-full h-full flex justify-center items-end gap-1 sm:gap-2">
            {[
              { src: "jett", h: "h-[50%] sm:h-[60%]" },
              { src: "reyna", h: "h-[65%] sm:h-[75%]" },
              { src: "omen", h: "h-[85%] sm:h-[95%]" },
              { src: "sage", h: "h-[65%] sm:h-[75%]" },
              { src: "phoenix", h: "h-[50%] sm:h-[60%]" },
            ].map((agent, i) => (
              <div key={agent.src} className="relative w-1/5 max-w-[200px] h-full flex flex-col items-center justify-end group">
                <div className={`absolute bottom-0 w-full bg-clutch-mission/80 clip-ribbon transition-all duration-700 ease-out group-hover:h-full ${agent.h}`}></div>
                <Image
                  src={`/Images/assets/${agent.src}.png`}
                  alt={agent.src}
                  width={587}
                  height={900}
                  className="relative z-10 w-full h-auto object-contain object-bottom drop-shadow-md group-hover:scale-110 group-hover:-translate-y-4 transition-transform duration-500 ease-out max-h-full transform-gpu"
                  sizes="(max-width: 768px) 20vw, 200px"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Mission Copy */}
        <div className="max-w-4xl mx-auto text-center z-20 px-2 sm:px-6">
          <p className="font-body text-base sm:text-2xl lg:text-[28px] font-bold uppercase tracking-wide leading-snug text-black">
            The Clutch Series is a competitive esports platform built to bring together the most skilled players in high-intensity tournaments. Our mission is to create opportunities for gamers to showcase talent, compete at higher levels, and experience professional esports environments.
          </p>

          <a href="#contact" className="inline-block mt-8 sm:mt-12 clip-slanted bg-white text-clutch-red ring-2 ring-inset ring-clutch-red font-sans font-bold text-sm sm:text-lg px-8 py-2 sm:px-10 sm:py-2.5 shadow-xl hover:bg-gray-100 hover:scale-105 transition-all tracking-widest">
            Learn more
          </a>
        </div>
      </ProgressiveSection>

      {/* Tournaments Section */}
      <ProgressiveSection className="relative w-full max-w-[1400px] py-16 sm:py-24 flex flex-col items-center overflow-hidden" id="tournaments" skeletonVariant="tournaments">
        <h2 className="font-condensed font-black text-5xl sm:text-7xl lg:text-[90px] text-clutch-accent text-center uppercase tracking-wider mb-8 sm:mb-12">
          TOURNAMENTS
        </h2>

        <div className="relative w-full flex flex-col items-center justify-center">
          {/* Background Text Overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 z-0">
            <span className="font-zuume text-[16vw] sm:text-[20vw] font-black text-black tracking-widest whitespace-nowrap">COMING SOON</span>
          </div>

          <div className="relative z-10 w-full max-w-[800px] hover:scale-105 transition-transform duration-700 ease-out px-4">
            <Image
              src="/Images/assets/tournamentsection-image.png"
              alt="Tournament controller art"
              width={4096}
              height={2300}
              className="w-full h-auto drop-shadow-lg transform-gpu"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 800px"
              loading="lazy"
            />
          </div>

          {/* Countdown Timer */}
          <div className="flex items-center justify-center gap-2 sm:gap-6 mt-12 sm:mt-16 z-20" aria-label="Tournament countdown">
            {["00", "00", "00", "00"].map((val, index) => (
              <div key={index} className="flex items-center gap-2 sm:gap-6">
                <div className="flex gap-1 sm:gap-2">
                  <div className="bg-[#a50000] border-4 border-white ring-[3px] ring-clutch-red rounded-lg w-10 h-16 sm:w-16 sm:h-24 md:w-20 md:h-[110px] shadow-2xl flex items-center justify-center">
                    <span className="opacity-0">0</span>
                  </div>
                  <div className="bg-[#a50000] border-4 border-white ring-[3px] ring-clutch-red rounded-lg w-10 h-16 sm:w-16 sm:h-24 md:w-20 md:h-[110px] shadow-2xl flex items-center justify-center">
                    <span className="opacity-0">0</span>
                  </div>
                </div>
                {index < 3 && <span className="font-body text-clutch-red text-3xl sm:text-5xl md:text-7xl font-black mb-2 sm:mb-4">:</span>}
              </div>
            ))}
          </div>
        </div>
      </ProgressiveSection>

      {/* Contact Section */}
      <ProgressiveSection className="w-full py-16 sm:py-24 flex flex-col items-center text-center px-4" id="contact" skeletonVariant="contact">
        <h2 className="font-condensed font-black text-5xl sm:text-7xl lg:text-[90px] text-clutch-accent italic uppercase mb-8 sm:mb-12">
          CONTACT US
        </h2>

        <div className="max-w-4xl font-body font-bold text-sm sm:text-lg lg:text-xl tracking-wide uppercase leading-relaxed text-black space-y-4 mb-12 sm:mb-16">
          <p>
            Step into the arena. Stay updated, connect with players,<br/>
            and be part of the next generation of competitive esports.
          </p>
          <p className="mt-8">
            The Clutch Series is more than just tournaments.<br/>
            It's a growing competitive community.<br/>
            Follow us, join the conversation, and never miss a match, update,<br/>
            or opportunity to compete.
          </p>
        </div>

        <div className="flex gap-6 sm:gap-10">
          {socialItems.map((item) => (
            <a key={item.label} href={item.href} className="hover:-translate-y-2 hover:scale-110 active:scale-95 transition-all duration-300 drop-shadow-xl" aria-label={item.label}>
              <Image src={item.icon} alt={item.label} width={64} height={64} className="w-14 h-14 sm:w-20 sm:h-20" />
            </a>
          ))}
        </div>
      </ProgressiveSection>

      {/* Footer */}
      <footer className="w-full bg-clutch-red text-white py-12 px-8 sm:px-16 flex flex-col md:flex-row justify-between items-center md:items-start gap-12 font-sans overflow-hidden">
        <div className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4 font-body">The Clutch Series</h3>
          <p className="text-sm font-semibold max-w-sm">
            An Esports tournaments hosting group, that aims to create such an environment to players to compete and enjoy the fun of the hi energy spirits in gamers.
          </p>
        </div>

        <div className="md:w-1/3 flex flex-col items-center gap-4 font-bold text-lg">
          <a href="#home" className="hover:text-gray-200 transition-colors underline underline-offset-4">Home</a>
          <a href="#mission" className="hover:text-gray-200 transition-colors underline underline-offset-4">About Us</a>
          <a href="#tournaments" className="hover:text-gray-200 transition-colors underline underline-offset-4">Register</a>
        </div>

        <div className="md:w-1/3 flex flex-col items-center md:items-end gap-6 text-lg font-bold">
          {socialItems.map((item) => (
            <a key={item.label} href={item.href} className="flex items-center justify-end gap-4 hover:-translate-x-2 transition-transform group w-full md:w-auto">
              <span className="hidden md:inline group-hover:underline underline-offset-4">{item.label}</span>
              <Image src={item.icon} alt="" width={42} height={42} className="w-10 h-10 group-hover:scale-110 transition-transform bg-white rounded-full p-1" />
            </a>
          ))}
        </div>
      </footer>
      <div className="w-full bg-clutch-red text-white text-center py-4 font-bold text-xs bg-opacity-95">
        &copy; 2026 The Clutch Series. All rights reserved.
      </div>
    </main>
  );
}
