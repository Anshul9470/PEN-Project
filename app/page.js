'use client';
// app/page.js

import { useRouter } from 'next/navigation'
import SearchBar from '@/components/SearchBar'
import Header from '@/components/Header'
import { TrendingDown, Search, MapPin, Star, Award, Zap, Shield } from 'lucide-react'
import '@/styles/homepage.css'

export default function HomePage() {
  const router = useRouter()
  const handleSearch = (location) => router.push(`/search?location=${encodeURIComponent(location)}`)

  return (
    <div className="home">
      <Header />

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="mask">
            <div className="blob white"></div>
            <div className="blob yellow"></div>
            <div className="blob pink"></div>
          </div>

          <div className="wrap content">
            <div className="badge">🏆 UK's #1 Property Search Platform</div>
            <h1 className="h1">Find Your Dream Home</h1>
            <p className="sub">
              Search properties from Rightmove with our advanced price reduction tracker.
              <span style={{ fontWeight:700 }}> Find the best deals instantly!</span>
            </p>

            <div style={{ maxWidth: '960px', margin: '0 auto' }}>
              <SearchBar onSearch={handleSearch} />
            </div>

            <div className="trust">
              <div className="item"><Star width={20} height={20} color="#fde047" /><span>4.9/5 Rating</span></div>
              <div className="item"><Shield width={20} height={20} /><span>100% Secure</span></div>
              <div className="item"><Award width={20} height={20} /><span>1M+ Properties</span></div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features">
          <div className="wrap">
            <div className="head">
              <h2 className="title">Why Choose Us?</h2>
              <p className="desc">Powerful features to help you find your perfect property</p>
            </div>

            <div className="cards">
              {/* Card 1 */}
              <div className="card" style={{ borderColor:'#fecaca', background:'linear-gradient(145deg,#fff,#fff5f5)' }}>
                <div className="iconwrap" style={{ background:'linear-gradient(135deg,#ef4444,#b91c1c)', borderRadius:16 }}>
                  <TrendingDown color="#fff" width={28} height={28} />
                </div>
                <div className="mt">
                  <h3 className="title">Price Reduction Tracker</h3>
                  <p className="text">
                    Instantly find properties with the biggest price reductions.
                    Never miss a great deal with our real-time tracking system.
                  </p>
                </div>
                <div className="cta" style={{ color:'#dc2626' }}>
                  <span>Learn more</span><span>→</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="card" style={{ borderColor:'#bfdbfe', background:'linear-gradient(145deg,#fff,#f5f9ff)' }}>
                <div className="iconwrap" style={{ background:'linear-gradient(135deg,#2563eb,#1d4ed8)', borderRadius:16 }}>
                  <Search color="#fff" width={28} height={28} />
                </div>
                <div className="mt">
                  <h3 className="title">Keyword Search</h3>
                  <p className="text">
                    Search by keywords like "garden", "parking", "garage" to find exactly what you need.
                    Filter properties by your must-have features.
                  </p>
                </div>
                <div className="cta" style={{ color:'#2563eb' }}>
                  <span>Learn more</span><span>→</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="card" style={{ borderColor:'#bbf7d0', background:'linear-gradient(145deg,#fff,#f4fff7)' }}>
                <div className="iconwrap" style={{ background:'linear-gradient(135deg,#22c55e,#16a34a)', borderRadius:16 }}>
                  <MapPin color="#fff" width={28} height={28} />
                </div>
                <div className="mt">
                  <h3 className="title">Comprehensive Search</h3>
                  <p className="text">
                    Search any location in the UK with flexible radius options.
                    Find your perfect home from city centers to rural areas.
                  </p>
                </div>
                <div className="cta" style={{ color:'#16a34a' }}>
                  <span>Learn more</span><span>→</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats">
          <div className="wrap">
            <div className="grid">
              <div>
                <div className="num">1M+</div>
                <div className="label">Properties Listed</div>
              </div>
              <div>
                <div className="num">500K+</div>
                <div className="label">Happy Customers</div>
              </div>
              <div>
                <div className="num">24/7</div>
                <div className="label">Customer Support</div>
              </div>
              <div>
                <div className="num">100%</div>
                <div className="label">Free to Use</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta">
          <div className="veil"></div>
          <div className="wrap inner">
            <Zap width={64} height={64} style={{ margin:'0 auto 16px' }} />
            <h2 className="heading">Ready to Find Your Dream Home?</h2>
            <p className="sub">Start your property search today and discover thousands of homes across the UK</p>
            <button className="btn" onClick={() => router.push('/search')}>Start Searching Now →</button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="grid">
          <div>
            <div className="top">
              <div className="brand"><Shield color="#fff" width={24} height={24} /></div>
              <span style={{ fontWeight:800, fontSize:18 }}>PropertySearch</span>
            </div>
            <p>Find your perfect home with confidence. The UK's most trusted property search platform.</p>
          </div>

          <div>
            <h4>Company</h4>
            <div><a href="#">About Us</a></div>
            <div><a href="#">Careers</a></div>
            <div><a href="#">Press</a></div>
          </div>

          <div>
            <h4>Support</h4>
            <div><a href="#">Help Center</a></div>
            <div><a href="#">Contact Us</a></div>
            <div><a href="#">FAQ</a></div>
          </div>

          <div>
            <h4>Legal</h4>
            <div><a href="#">Privacy Policy</a></div>
            <div><a href="#">Terms of Service</a></div>
            <div><a href="#">Cookie Policy</a></div>
          </div>
        </div>

        <div className="btm">© 2025 PropertySearch. All rights reserved. Made with ❤️ in the UK</div>
      </footer>
    </div>
  )
}


