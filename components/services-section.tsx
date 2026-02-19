"use client"

import Image from "next/image"
import { ShoppingBag, Shirt, Gem, Sparkles, Smartphone, Coffee } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const services = [
  {
    icon: Shirt,
    title: "High Fashion",
    description: "Discover the latest trends from top international and local fashion brands. From elegant attire to casual streetwear.",
  },
  {
    icon: Gem,
    title: "Jewelry & Accessories",
    description: "Exquisite collections of fine jewelry, watches, and luxury accessories from renowned designers.",
  },
  {
    icon: Smartphone,
    title: "Electronics",
    description: "Cutting-edge technology and electronics from the world's leading brands, all in one place.",
  },
  {
    icon: ShoppingBag,
    title: "Retail Shopping",
    description: "Wide variety of retail stores offering everything from home essentials to premium lifestyle products.",
  },
  {
    icon: Coffee,
    title: "Food & Dining",
    description: "Enjoy a diverse range of dining options, from local Somali cuisine to international gourmet restaurants.",
  },
  {
    icon: Sparkles,
    title: "Beauty & Wellness",
    description: "Premium beauty salons, cosmetics stores, and wellness centers for your complete self-care experience.",
  },
]

export function ServicesSection() {
  const [headerRef, headerVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 })
  const [gridRef, gridVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 })
  const [imageRef, imageVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.15 })
  const [fashionRef, fashionVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.15 })

  return (
    <section id="services" className="relative py-28 lg:py-36 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20">
          <div className={`flex items-center justify-center gap-4 mb-4 animate-fade-up ${headerVisible ? "is-visible" : ""}`}>
            <span className="h-px w-12 bg-primary" />
            <span className="text-xs tracking-[0.5em] uppercase text-primary">What We Offer</span>
            <span className="h-px w-12 bg-primary" />
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold tracking-tight text-foreground font-serif text-balance animate-fade-up delay-100 ${headerVisible ? "is-visible" : ""}`}>
            Our Services
          </h2>
          <p className={`mt-6 max-w-2xl mx-auto text-base leading-relaxed text-muted-foreground animate-fade-up delay-200 ${headerVisible ? "is-visible" : ""}`}>
            Alkowther Shopping Mall offers a comprehensive range of services designed to make your shopping experience exceptional and memorable.
          </p>
        </div>

        {/* Fashion Feature Image */}
        <div ref={fashionRef} className={`mb-16 relative overflow-hidden aspect-[21/9] img-hover-zoom animate-scale-in ${fashionVisible ? "is-visible" : ""}`} style={{ position: "relative" }}>
          <Image
            src="/images/fashion-store.jpg"
            alt="Premium fashion boutique inside Alkowther Mall"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
          <div className="absolute inset-0 flex items-center px-8 lg:px-16">
            <div className="max-w-md">
              <p className="text-xs tracking-[0.5em] uppercase text-primary mb-3">Premium Fashion</p>
              <p className="text-3xl md:text-4xl font-serif text-foreground font-bold text-balance">
                Where Style Meets Elegance
              </p>
              <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                Over 50 premium brands under one roof for the ultimate fashion experience.
              </p>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div ref={gridRef} className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children ${gridVisible ? "is-visible" : ""}`}>
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-background border border-border p-8 hover:border-primary/50 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center border border-primary/30 bg-primary/10 mb-6 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                <service.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors duration-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground font-serif tracking-wide">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Featured Image */}
        <div ref={imageRef} className={`mt-20 relative overflow-hidden aspect-[21/9] img-hover-zoom animate-fade-up ${imageVisible ? "is-visible" : ""}`} style={{ position: "relative" }}>
          <Image
            src="/images/mall-exterior.jpg"
            alt="Alkowther Shopping Mall exterior view"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <p className="text-2xl md:text-3xl font-serif text-foreground font-bold text-balance">
              Open 7 Days a Week
            </p>
            <p className="mt-2 text-sm tracking-wider text-foreground/70 uppercase">
              7:00 AM - 9:30 PM | Your convenience, our priority
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
