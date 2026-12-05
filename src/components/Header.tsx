import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navLinks = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Events', page: 'events' },
  { label: 'Foundation', page: 'foundation' },
  { label: 'Membership', page: 'membership' },
  { label: 'Contact Us', page: 'contact' },
];

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Switch to the frosted-glass look once the page has scrolled away from the top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page: string) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 overflow-hidden transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? 'border-b border-white/40 bg-pata-cream/60 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl backdrop-saturate-150'
          : 'border-b border-transparent bg-pata-cream'
      }`}
    >
      <img
        src={`${import.meta.env.BASE_URL}images/home/grunge-texture.webp`}
        alt=""
        aria-hidden
        className={`pointer-events-none absolute inset-0 h-full w-full max-w-none object-cover transition-opacity duration-300 ${
          scrolled ? 'opacity-0' : 'opacity-15'
        }`}
      />
      <div className="relative mx-auto flex h-[108px] max-w-[1440px] items-center justify-between px-4 lg:pl-[113px] lg:pr-[105px]">
        <button onClick={() => handleNav('home')} className="flex shrink-0 items-center gap-3">
          <img
            src={`${import.meta.env.BASE_URL}images/home/logo.webp`}
            alt="PATA Logo"
            className="size-[64px] object-cover md:size-[82px]"
          />
          <span className="text-left font-telugu font-black uppercase text-pata-orange text-[15px] leading-[1.08] md:text-[20.45px]">
            Progressive American
            <br />
            Telugu Association
          </span>
        </button>

        <nav className="relative -top-[5px] hidden items-center gap-8 xl:flex">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => handleNav(link.page)}
              className={`font-telugu font-semibold text-[22px] leading-[0.96] transition-colors ${
                currentPage === link.page ? 'text-pata-orange' : 'text-black hover:text-pata-orange'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          className="p-2 text-pata-orange xl:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="relative max-h-[calc(100vh-108px)] overflow-y-auto border-t border-pata-orange/30 bg-pata-cream/80 backdrop-blur-xl xl:hidden">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => handleNav(link.page)}
              className={`block w-full border-b border-pata-orange/10 px-6 py-3 text-left font-telugu font-semibold transition-colors ${
                currentPage === link.page ? 'bg-pata-orange/10 text-pata-orange' : 'text-black hover:bg-pata-orange/5'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
