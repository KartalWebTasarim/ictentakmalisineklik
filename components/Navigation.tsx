'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Ürünler', href: '#urunler' },
  { label: 'Marka', href: '#marka' },
  { label: 'Süreç', href: '#surec' },
  { label: 'Hizmet Bölgeleri', href: '#bolgeler' },
  { label: 'SSS', href: '#sss' },
  { label: 'İletişim', href: '#iletisim' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group" aria-label="Ana Sayfa – Fenetre Systems">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#83bd81' }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <rect x="1" y="1" width="7" height="7" rx="1" fill="white" />
                <rect x="10" y="1" width="7" height="7" rx="1" fill="white" opacity=".6" />
                <rect x="1" y="10" width="7" height="7" rx="1" fill="white" opacity=".6" />
                <rect x="10" y="10" width="7" height="7" rx="1" fill="white" />
              </svg>
            </div>
            <span className="font-bold text-[#404e5e] text-lg leading-tight group-hover:text-[#83bd81] transition-colors">
              Fenetre<span style={{ color: '#83bd81' }}>.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Ana Menü">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#404e5e] hover:text-[#83bd81] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+905403363873"
              className="flex items-center gap-2 text-sm font-semibold text-[#404e5e] hover:text-[#83bd81] transition-colors"
              aria-label="Bizi Ara"
            >
              <Phone size={16} />
              <span>+90 540 336 3873</span>
            </a>
            <a
              href="https://wa.me/905403363873?text=Merhaba,%20içten%20takmalı%20sineklik%20hakkında%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-all hover:opacity-90"
              style={{ background: '#83bd81' }}
            >
              WhatsApp Teklif
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-[#404e5e]"
            onClick={() => setOpen(!open)}
            aria-label="Menüyü Aç/Kapat"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobil Menü">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 px-2 text-sm font-medium text-[#404e5e] border-b border-gray-50 hover:text-[#83bd81] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href="tel:+905403363873"
                className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-[#83bd81] text-[#83bd81] font-semibold text-sm"
              >
                <Phone size={16} />
                +90 540 336 3873
              </a>
              <a
                href="https://wa.me/905403363873?text=Merhaba,%20içten%20takmalı%20sineklik%20hakkında%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-sm"
                style={{ background: '#83bd81' }}
              >
                WhatsApp ile Teklif Al
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
