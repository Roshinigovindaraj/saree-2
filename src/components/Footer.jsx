import { Link } from 'react-router-dom'

const collections = [
  { href: '/bridal', label: 'Bridal Silk Sarees' },
  { href: '/kanchipuram', label: 'Kanchipuram Sarees' },
  { href: '/soft-silk', label: 'Soft Silk Collections' },
  { href: '/designer', label: 'Designer Sarees' },
  { href: '/cotton', label: 'Cotton Sarees' },
  { href: '/festival', label: 'Festival Collections' },
]

const quickLinks = ['home', 'collections', 'story', 'designers', 'experience', 'contact']

const socials = [
  {
    label: 'Facebook',
    path: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
    fill: true,
  },
  {
    label: 'Instagram',
    path: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
    fill: false,
  },
  {
    label: 'Pinterest',
    path: (
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
    ),
    fill: true,
  },
]

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 68
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-dark border-t border-gold/20" id="contact">
      <div className="max-w-[1280px] mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand */}
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2.5 mb-4 no-underline">
            <span className="text-2xl text-gold">❋</span>
            <div>
              <div className="font-cormorant text-lg font-semibold tracking-[4px] text-white">Arulmathi</div>
              <div className="font-lato text-[7px] tracking-[2.5px] text-gold uppercase">THE SAREE BOUTIQUE</div>
            </div>
          </Link>
          <p className="font-lato text-xs text-white/50 leading-relaxed mb-6 max-w-xs">
            A Tamil Nadu based boutique bringing you the finest sarees woven with love, tradition and timeless elegance.
          </p>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-8 h-8 border border-gold/30 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-colors"
              >
                <svg
                  width="14" height="14" viewBox="0 0 24 24"
                  fill={s.fill ? 'currentColor' : 'none'}
                  stroke={s.fill ? 'none' : 'currentColor'}
                  strokeWidth="2"
                >
                  {s.path}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-lato text-[10px] tracking-[2.5px] text-gold uppercase mb-4">QUICK LINKS</h4>
          <ul className="flex flex-col gap-2">
            {quickLinks.map((id) => (
              <li key={id}>
                <button
                  onClick={() => scrollTo(id)}
                  className="font-lato text-xs text-white/50 hover:text-gold transition-colors capitalize"
                >
                  {id === 'story' ? 'Our Story' : id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Collections */}
        <div>
          <h4 className="font-lato text-[10px] tracking-[2.5px] text-gold uppercase mb-4">COLLECTIONS</h4>
          <ul className="flex flex-col gap-2">
            {collections.map((c) => (
              <li key={c.href}>
                <Link to={c.href} className="font-lato text-xs text-white/50 hover:text-gold transition-colors">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + Video */}
        <div>
          <h4 className="font-lato text-[10px] tracking-[2.5px] text-gold uppercase mb-4">CONTACT US</h4>
          <ul className="flex flex-col gap-3 mb-5">
            {[
              {
                icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
                text: '123, Heritage Street, Kanchipuram, Tamil Nadu – 631501',
              },
              {
                icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.6 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.82-.82a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
                text: '+91 98765-43210',
              },
              {
                icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>,
                text: 'hello@arulmathisarees.com',
              },
            ].map((item, i) => (
              <li key={i} className="flex gap-2.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                  {item.icon}
                </svg>
                <span className="font-lato text-[11px] text-white/50 leading-relaxed">{item.text}</span>
              </li>
            ))}
          </ul>
          <h4 className="font-lato text-[10px] tracking-[2.5px] text-gold uppercase mb-3">VISIT OUR BOUTIQUE</h4>
          <div className="aspect-video bg-dark/50 border border-gold/20 overflow-hidden mb-3">
            <video
              className="w-full h-full object-cover"
              playsInline
              preload="metadata"
              controls
              poster="/images/poster-img.png"
            >
              <source src="/images/Saree-vid.mp4" type="video/mp4" />
            </video>
          </div>
          <button
            onClick={() => scrollTo('contact')}
            className="w-full py-2.5 border border-gold text-gold font-lato text-[9px] tracking-[2px] uppercase hover:bg-gold hover:text-dark transition-all"
          >
            BOOK AN APPOINTMENT →
          </button>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gold/15 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className="font-lato text-[10px] text-white/30">
          © 2024 Arulmathi Saree Boutique. All Rights Reserved.
        </span>
        <div className="flex gap-4">
          <a href="#" className="font-lato text-[10px] text-white/30 hover:text-gold transition-colors">Privacy Policy</a>
          <span className="text-white/20">|</span>
          <a href="#" className="font-lato text-[10px] text-white/30 hover:text-gold transition-colors">Terms &amp; Conditions</a>
        </div>
      </div>

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="whatsapp-fab fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg z-50 transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="white" width="28" height="28">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </footer>
  )
}
