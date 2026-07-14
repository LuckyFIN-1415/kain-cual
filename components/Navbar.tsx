'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/tentang', label: 'Tentang Kami' },
  { href: '/produk', label: 'Produk' },
  { href: '/galeri', label: 'Galeri' },
  { href: '/kontak', label: 'Kontak' },
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-primary text-primary-foreground sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between h-16 items-center">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
          >
            {/* Ornament */}
            <span className="text-secondary text-lg leading-none" aria-hidden="true">✦</span>
            <div className="flex flex-col leading-none">
              <span
                className="font-serif font-bold text-secondary tracking-[0.18em] text-base uppercase"
                style={{ letterSpacing: '0.18em' }}
              >
                Tenun Cual
              </span>
              <span className="text-white/50 text-[9px] tracking-[0.35em] uppercase font-medium">
                Maslina · Bangka
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[11px] tracking-[0.2em] uppercase font-medium transition-colors hover:text-secondary ${
                  pathname === link.href ? 'text-secondary' : 'text-white/80'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/produk"
              className="ml-2 border border-secondary/40 text-secondary hover:bg-secondary hover:text-secondary-foreground px-4 py-1.5 text-[10px] tracking-[0.25em] uppercase font-bold transition-all"
            >
              Belanja
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white/80 hover:text-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Gold motif strip */}
      <div className="h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-primary-dark px-6 pt-4 pb-6 space-y-4 border-t border-secondary/10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block text-[11px] tracking-[0.2em] uppercase font-medium transition-colors hover:text-secondary py-1.5 ${
                pathname === link.href ? 'text-secondary' : 'text-white/75'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

