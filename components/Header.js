// components/Header.js
'use client'
import Link from 'next/link'
import { Home, Search, Heart } from 'lucide-react'
import '@/styles/header.css'

export default function Header() {
  return (
    <header className="hdr">
      <div className="hdr-ctr">
        <div className="hdr-row">
          {/* Logo */}
          <Link href="/" className="hdr-logo" aria-label="Home">
            <div className="hdr-logo-icon">
              <Home size={24} color="#fff" />
            </div>
            <span className="hdr-logo-text">PropertySearch</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hdr-nav">
            <Link href="/" className="hdr-link">
              <Home size={16} /> Home
            </Link>
            <Link href="/search" className="hdr-link">
              <Search size={16} /> Search
            </Link>
            <Link href="/saved" className="hdr-link">
              <Heart size={16} /> Saved
            </Link>
          </nav>

          {/* Mobile Navigation */}
          <div className="hdr-mobi">
            <Link href="/"><Home size={20} className="hdr-ico" /></Link>
            <Link href="/search"><Search size={20} className="hdr-ico" /></Link>
            <Link href="/saved"><Heart size={20} className="hdr-ico" /></Link>
          </div>
        </div>
      </div>
    </header>
  )
}





