import { Link } from "react-router";
export default function Footer() {
  const navItems = [{
    href: '/',
    label: 'Home'
  }, {
    href: '/photos',
    label: 'Photos'
  }, {
    href: '/videos',
    label: 'Videos'
  }, {
    href: '/about',
    label: 'About'
  }];
  return <footer className="bg-[#1a1612] text-white">
      {/* Amber accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#c9923a] to-transparent" />

      <div className="container mx-auto px-6 lg:px-10 py-12">
        {/* Nav links */}
        <nav className="flex flex-wrap justify-center gap-6 md:gap-10 mb-8" aria-label="Footer links">
          {navItems.map(item => <Link key={item.href} to={item.href} className="text-xs tracking-widest uppercase text-white/50 hover:text-[#c9923a] transition-colors duration-300">
              {item.label}
            </Link>)}
        </nav>

        <div className="h-px bg-white/10 mb-6 max-w-xs mx-auto" />

        <p className="text-center text-white/25 text-xs tracking-widest">
          © {new Date().getFullYear()} Beau
        </p>
      </div>
    </footer>;
}
