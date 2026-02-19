"use client"

import Image from "next/image"
import { Clock, MapPin, Star, Users } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const stats = [
  { icon: Star, label: "Premium Brands", value: "50+" },
  { icon: Users, label: "Happy Visitors Daily", value: "1,000+" },
  { icon: Clock, label: "Years of Excellence", value: "10+" },
]

export function AboutSection() {
  const [sectionRef, isVisible] = useScrollAnimation<HTMLElement>({ threshold: 0.1 })
  const [imageRef, imageVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 })
  const [statsRef, statsVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 })

  return (
    <section ref={sectionRef} id="about" className="relative py-28 lg:py-36 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className={`flex items-center gap-4 mb-4 animate-fade-up ${isVisible ? "is-visible" : ""}`}>
          <span className="h-px w-12 bg-primary" />
          <span className="text-xs tracking-[0.5em] uppercase text-primary">About Us</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Content */}
          <div>
            <h2 className={`text-4xl md:text-5xl font-bold tracking-tight text-foreground font-serif text-balance animate-fade-up delay-100 ${isVisible ? "is-visible" : ""}`}>
              {"Mogadishu's Finest Shopping Destination"}
            </h2>

            <div className={`mt-8 space-y-6 animate-fade-up delay-200 ${isVisible ? "is-visible" : ""}`}>
              <p className="text-base leading-relaxed text-muted-foreground">
                Alkowther Center Shop stands as a beacon of modern retail excellence on Makka Al-Mukarama Road, in the heart of Mogadishu, Somalia. We bring together the finest collection of fashion, electronics, and lifestyle products under one roof.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Our mall is designed to provide a world-class shopping experience with premium amenities, spacious interiors, and a curated selection of local and international brands. From high fashion to everyday essentials, Alkowther is where quality meets convenience.
              </p>
            </div>

            {/* Location badge */}
            <div className={`mt-10 flex items-start gap-3 rounded-none border border-border bg-secondary/50 px-6 py-4 animate-fade-up delay-300 ${isVisible ? "is-visible" : ""}`}>
              <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-foreground tracking-wide">Our Location</p>
                <p className="text-sm text-muted-foreground mt-1">
                  28W9+Q7F, Makka Al-Mukarama Road, Muqdisho, Somalia
                </p>
              </div>
            </div>

            {/* Stats */}
            <div ref={statsRef} className={`mt-12 grid grid-cols-3 gap-6 stagger-children ${statsVisible ? "is-visible" : ""}`}>
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="h-5 w-5 text-primary mx-auto mb-3" />
                  <p className="text-2xl md:text-3xl font-bold text-foreground font-serif">{stat.value}</p>
                  <p className="mt-1 text-xs tracking-wider uppercase text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div ref={imageRef} className={`relative animate-fade-right delay-200 ${imageVisible ? "is-visible" : ""}`}>
            <div className="relative aspect-[4/5] overflow-hidden img-hover-zoom" style={{ position: "relative" }}>
              <Image
                src="/images/mall-interior.jpg"
                alt="Alkowther Shopping Mall luxurious interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Gold accent bar */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
