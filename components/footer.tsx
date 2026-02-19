"use client"

import { Phone, MapPin, Clock } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Footer() {
  const [footerRef, footerVisible] = useScrollAnimation<HTMLElement>({ threshold: 0.1 })

  return (
    <footer ref={footerRef} className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 stagger-children ${footerVisible ? "is-visible" : ""}`}>
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-wider text-primary font-serif">
                ALKOWTHER
              </span>
              <span className="text-[10px] tracking-[0.35em] text-muted-foreground uppercase">
                Shopping Mall
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {"Mogadishu's premier shopping destination offering the finest fashion, electronics, and lifestyle products."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-foreground font-semibold mb-6">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {["Home", "About", "Services", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1 transition-all duration-300 inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-foreground font-semibold mb-6">
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <a href="tel:+252618771188" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  +252 618 771 188
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Makka Al-Mukarama Road, Muqdisho, Somalia
                </span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-foreground font-semibold mb-6">
              Hours
            </h4>
            <div className="flex items-start gap-3">
              <Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-foreground font-medium">Open All Week</p>
                <p className="text-sm text-muted-foreground mt-1">7:00 AM - 9:30 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-up ${footerVisible ? "is-visible" : ""}`}>
          <p className="text-xs text-muted-foreground tracking-wider">
            {"2026 ALKOWTHER SHOPPING MALL. All rights reserved."}
          </p>
          <p className="text-xs text-muted-foreground tracking-wider">
            Makka Al-Mukarama Road, Muqdisho, Somalia
          </p>
        </div>
      </div>
    </footer>
  )
}
