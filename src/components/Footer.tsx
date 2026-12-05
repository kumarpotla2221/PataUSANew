interface FooterProps {
  onNavigate: (page: string) => void;
}

const asset = (name: string) => `${import.meta.env.BASE_URL}images/home/${name}`;

const quickLinks = [
  { label: 'Home', page: 'home' },
  { label: 'About PATA', page: 'about' },
  { label: 'Upcoming Events', page: 'events' },
  { label: 'Cultural Programs', page: 'programs' },
  { label: 'PATA Foundation', page: 'foundation' },
  { label: 'Membership', page: 'membership' },
  { label: 'Contact Us', page: 'contact' },
];

const programLinks = [
  'Paatasala - Telugu School',
  'Kalasala - Fine Arts',
  'Community Services',
  'Scholarships',
  'Cultural Festivals',
  'Matrimonial Services',
  'Youth Programs',
];

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-jakarta font-bold text-[12.8px] leading-[18.6px] tracking-[0.93px] uppercase text-pata-brown">
      {children}
    </h4>
  );
}

const linkClass =
  'font-jakarta text-[15.1px] leading-[23.3px] text-[#132b5b] text-left transition-colors hover:text-pata-maroon';

export default function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer>
      <div className="pata-band" aria-hidden />
      <div
        className="relative overflow-hidden pb-[190px] lg:min-h-[461px]"
        style={{
          backgroundColor: '#c0563f',
          backgroundImage: 'linear-gradient(to bottom, #ffa355 40.392%, #8f033b 132.11%)',
          backgroundSize: '100% 761px',
          backgroundPosition: '0 -31px',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <img
          src={asset('footer-skyline.webp')}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute bottom-[-149px] left-1/2 w-[1700px] max-w-none -translate-x-1/2"
        />

        <div className="relative mx-auto grid max-w-[1440px] gap-10 px-6 pt-[45px] md:grid-cols-2 lg:grid-cols-[421px_248px_272px_1fr] lg:gap-0 lg:pl-[102px] lg:pr-[100px]">
          <button onClick={() => handleNav('home')} className="flex items-start gap-3 self-start text-left">
            <img src={asset('logo.webp')} loading="lazy" decoding="async" alt="PATA Logo" className="size-[82px] object-cover" />
            <span className="pt-[22px] font-telugu font-black uppercase text-[#b05b08] text-[20.45px] leading-[1.08]">
              Progressive American
              <br />
              Telugu Association
            </span>
          </button>

          <div className="flex flex-col gap-[18.6px] lg:pt-[15px]">
            <ColumnHeading>Quick Links</ColumnHeading>
            <ul className="flex flex-col gap-[5px]">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <button onClick={() => handleNav(l.page)} className={linkClass}>
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-[18.6px] lg:pt-[15px]">
            <ColumnHeading>Our Programs</ColumnHeading>
            <ul className="flex flex-col gap-[5px]">
              {programLinks.map((l) => (
                <li key={l}>
                  <button onClick={() => handleNav('programs')} className={linkClass}>
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-[18.6px] lg:pt-[17px]">
            <ColumnHeading>Reach Us</ColumnHeading>
            <div className="flex flex-col gap-[9.3px]">
              <div className="flex items-start gap-[4.65px]">
                <img src={asset('icon-location.svg')} alt="" aria-hidden className="shrink-0" />
                <span className={linkClass}>1234 Telugu Way, Houston, TX 77001</span>
              </div>
              <a href="tel:+18555555555" className="flex items-center gap-[4.65px]">
                <img src={asset('icon-phone.svg')} alt="" aria-hidden className="shrink-0" />
                <span className={linkClass}>+1 (855) PATA-USA</span>
              </a>
              <a href="mailto:info@patausa.org" className="flex items-center gap-[4.65px]">
                <img src={asset('icon-mail.svg')} alt="" aria-hidden className="shrink-0" />
                <span className={linkClass}>info@patausa.org</span>
              </a>
            </div>
            <button
              onClick={() => handleNav('membership')}
              className="w-full rounded-[27px] bg-pata-brown px-[28px] py-[9.3px] font-jakarta font-semibold text-[16.3px] leading-[23.3px] tracking-[0.12px] text-white transition-colors hover:bg-[#5a2a00]"
            >
              Join PATA Today
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
