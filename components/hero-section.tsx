"use client"

import { ShaderAnimation } from "@/components/ui/shader-animation"
import { ChevronDown } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Shader Background */}
      <ShaderAnimation />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-[1]" />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
        <div
          className={`mb-6 flex items-center gap-4 transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "0.2s" }}
        >
          <span className="h-px w-12 bg-primary" />
          <span className="text-xs tracking-[0.5em] uppercase text-primary font-sans">
            Welcome to
          </span>
          <span className="h-px w-12 bg-primary" />
        </div>

        <h1
          className={`text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground font-serif text-balance transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "0.5s" }}
        >
          ALKOWTHER
        </h1>
        <h2
          className={`mt-2 text-2xl md:text-4xl lg:text-5xl font-light tracking-[0.2em] uppercase text-foreground/80 font-serif transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "0.7s" }}
        >
          Shopping Mall
        </h2>

        <p
          className={`mt-8 max-w-lg text-sm md:text-base leading-relaxed text-foreground/60 tracking-wide transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "0.9s" }}
        >
          {"Mogadishu's premier destination for high fashion, luxury brands, and an unparalleled shopping experience."}
        </p>

        <div
          className={`mt-12 flex flex-col sm:flex-row items-center gap-4 transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "1.1s" }}
        >
          <a
            href="#about"
            className="rounded-none border-2 border-primary bg-primary px-10 py-4 text-xs tracking-[0.3em] uppercase text-primary-foreground hover:bg-transparent hover:text-primary transition-all duration-500 font-sans"
          >
            Discover More
          </a>
          <a
            href="#services"
            className="rounded-none border border-foreground/30 px-10 py-4 text-xs tracking-[0.3em] uppercase text-foreground/80 hover:border-primary hover:text-primary transition-all duration-500 font-sans"
          >
            Our Services
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 transition-all duration-1000 ${
          loaded ? "opacity-100 animate-bounce" : "opacity-0"
        }`}
        style={{ transitionDelay: "1.5s" }}
      >
        <span className="text-[10px] tracking-[0.4em] uppercase text-foreground/40">Scroll</span>
        <ChevronDown className="h-4 w-4 text-foreground/40" />
      </div>
    </section>
  )
}
