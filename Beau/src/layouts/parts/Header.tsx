import { Link, useLocation } from "react-router";
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
export default function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);
  const navItems: {
    href: string;
    label: string;
  }[] = [];
  const isHome = location.pathname === '/';
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || !isHome || isMobileMenuOpen ? 'bg-[#1a1612]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 lg:px-10">
        <div className="flex h-20 items-center justify-between">
          {/* Wordmark */}
          <Link to="/" className="font-heading text-2xl font-bold tracking-widest text-white hover:text-[#c9923a] transition-colors duration-300" style={{
          fontFamily: 'var(--font-heading)',
          letterSpacing: '0.15em'
        }}>
            BEAU
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navItems.map(item => <Link key={item.href} to={item.href} className={`relative text-xs font-medium tracking-widest uppercase transition-colors duration-300 group ${location.pathname === item.href ? 'text-[#c9923a]' : 'text-white/80 hover:text-white'}`}>
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-[#c9923a] transition-all duration-500 ease-out ${location.pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </Link>)}
          </nav>

          {/* Mobile toggle */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-white hover:text-[#c9923a] transition-colors" aria-label="Toggle menu">
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && <div className="md:hidden bg-[#1a1612] border-t border-white/10">
          <nav className="flex flex-col px-6 py-6 gap-1" aria-label="Mobile navigation">
            {navItems.map(item => <Link key={item.href} to={item.href} className={`text-sm font-medium tracking-widest uppercase py-3 border-b border-white/5 transition-colors duration-200 ${location.pathname === item.href ? 'text-[#c9923a]' : 'text-white/70 hover:text-white'}`} onClick={() => setIsMobileMenuOpen(false)}>
                {item.label}
              </Link>)}
          </nav>
        </div>}
    </header>;
}
