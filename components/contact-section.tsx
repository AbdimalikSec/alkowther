"use client"

import Image from "next/image"
import { Phone, MapPin, Clock, Mail, ArrowUpRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const contactInfo = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+252 618 771 188",
    href: "tel:+252618771188",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "28W9+Q7F, Makka Al-Mukarama Road, Muqdisho, Somalia",
    href: "https://maps.google.com/?q=28W9+Q7F+Muqdisho+Somalia",
  },
  {
    icon: Clock,
    label: "Opening Hours",
    value: "7:00 AM - 9:30 PM | Open All Week",
    href: null,
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "info@alkowthermall.so",
    href: "mailto:info@alkowthermall.so",
  },
]

export function ContactSection() {
  const [headerRef, headerVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 })
  const [imageRef, imageVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.15 })
  const [cardsRef, cardsVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.15 })
  const [formRef, formVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.15 })

  return (
    <section id="contact" className="relative py-28 lg:py-36 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20">
          <div className={`flex items-center justify-center gap-4 mb-4 animate-fade-up ${headerVisible ? "is-visible" : ""}`}>
            <span className="h-px w-12 bg-primary" />
            <span className="text-xs tracking-[0.5em] uppercase text-primary">Get In Touch</span>
            <span className="h-px w-12 bg-primary" />
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold tracking-tight text-foreground font-serif text-balance animate-fade-up delay-100 ${headerVisible ? "is-visible" : ""}`}>
            Contact Us
          </h2>
          <p className={`mt-6 max-w-2xl mx-auto text-base leading-relaxed text-muted-foreground animate-fade-up delay-200 ${headerVisible ? "is-visible" : ""}`}>
            {"We'd love to hear from you. Visit us on Makka Al-Mukarama Road or reach out through any of the channels below."}
          </p>
        </div>

        {/* Full-width entrance image */}
        <div ref={imageRef} className={`mb-16 relative overflow-hidden aspect-[21/9] img-hover-zoom animate-scale-in ${imageVisible ? "is-visible" : ""}`} style={{ position: "relative" }}>
          <Image
            src="/images/mall-entrance.jpg"
            alt="Alkowther Shopping Mall grand entrance at night"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-2xl md:text-3xl font-serif text-foreground font-bold text-balance">
                Visit Us Today
              </p>
              <p className="mt-2 text-sm tracking-wider text-foreground/70">
                Makka Al-Mukarama Road, Muqdisho
              </p>
            </div>
            <a
              href="tel:+252618771188"
              className="inline-flex items-center gap-2 border border-primary bg-primary/90 backdrop-blur-sm px-6 py-3 text-xs tracking-[0.2em] uppercase text-primary-foreground hover:bg-primary transition-all duration-300 shrink-0"
            >
              <Phone className="h-3.5 w-3.5" />
              +252 618 771 188
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Cards */}
          <div ref={cardsRef} className={`grid grid-cols-1 sm:grid-cols-2 gap-6 stagger-children ${cardsVisible ? "is-visible" : ""}`}>
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="group border border-border bg-secondary/30 p-6 hover:border-primary/50 hover:-translate-y-1 transition-all duration-500"
              >
                <div className="flex h-10 w-10 items-center justify-center border border-primary/30 bg-primary/10 mb-4 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                  <item.icon className="h-4 w-4 text-primary group-hover:text-primary-foreground transition-colors duration-500" />
                </div>
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm text-foreground hover:text-primary transition-colors leading-relaxed"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm text-foreground leading-relaxed">{item.value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div ref={formRef} className={`border border-border p-8 lg:p-10 animate-fade-right ${formVisible ? "is-visible" : ""}`}>
            <h3 className="text-2xl font-bold text-foreground font-serif mb-2">
              Send Us a Message
            </h3>
            <p className="text-sm text-muted-foreground mb-8">
              Have a question or feedback? Fill out the form and our team will get back to you.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className="border-b border-border bg-transparent px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Your email"
                    className="border-b border-border bg-transparent px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="How can we help?"
                  className="border-b border-border bg-transparent px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell us more..."
                  className="border-b border-border bg-transparent px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 flex items-center justify-center gap-2 border-2 border-primary bg-primary px-8 py-4 text-xs tracking-[0.3em] uppercase text-primary-foreground hover:bg-transparent hover:text-primary transition-all duration-500 w-full sm:w-auto self-start"
              >
                Send Message
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
