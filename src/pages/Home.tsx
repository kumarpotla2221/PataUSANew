import { useState } from 'react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

/** Serves the optimized .webp version of each home-page image (originals kept in public/images/home). */
const img = (name: string) =>
  `${import.meta.env.BASE_URL}images/home/${encodeURIComponent(name.replace(/\.(png|jpe?g)$/i, '.webp'))}`;

/** For images below the hero: let the browser defer them until they're near the viewport. */
const lazy = { loading: 'lazy', decoding: 'async' } as const;

/** Subtle paper-grain overlay used on most sections of the design. */
function Grunge({ className = 'opacity-15' }: { className?: string }) {
  return (
    <img
      src={img('grunge-texture.png')}
      alt=""
      aria-hidden
      {...lazy}
      className={`pointer-events-none absolute inset-0 h-full w-full max-w-none object-cover ${className}`}
    />
  );
}

/** Orange divider strip with repeating motif. */
function Band() {
  return <div className="pata-band" aria-hidden />;
}

function Eyebrow({ children, className = 'text-pata-ink' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`font-fraunces wonk font-bold text-[12.8px] leading-[18.6px] tracking-[0.93px] uppercase ${className}`}>
      {children}
    </p>
  );
}

function SectionTitle({ children, className = 'text-pata-ink' }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={`font-fraunces font-bold text-[32px] md:text-[41.9px] leading-[51.2px] tracking-[-0.58px] ${className}`}
      style={{ fontVariationSettings: "'SOFT' 0, 'WONK' 1, 'opsz' 36" }}
    >
      {children}
    </h2>
  );
}

function PillButton({
  children,
  onClick,
  variant = 'solid',
  className = '',
}: {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'solid' | 'outline' | 'outline-light';
  className?: string;
}) {
  const styles = {
    solid: 'bg-pata-orange text-white hover:bg-[#a95d12]',
    outline: 'border-2 border-pata-orange text-pata-orange hover:bg-pata-orange hover:text-white',
    'outline-light': 'border-[3px] border-white text-white hover:bg-white/15',
  }[variant];
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-[36px] px-[25px] py-[15px] font-dmsans font-semibold text-[18px] md:text-[22px] leading-[23.3px] tracking-[0.12px] whitespace-nowrap transition-colors ${styles} ${className}`}
    >
      {children}
    </button>
  );
}

/** Logo box positions are relative to the 295×360 card, from the Figma "PATA WEBSITE Home Page" frame. */
const programs: {
  title: string;
  logo: string;
  box: { left: number; top: number; width: number; height: number };
  crop?: boolean;
  desc: string;
}[] = [
  {
    title: 'Cultural',
    logo: 'program-cultural.png',
    box: { left: 41, top: 59, width: 210, height: 70 },
    desc: 'Promoting Telugu culture, traditions, language, arts & heritage through meaningful cultural activities.',
  },
  {
    title: 'Health',
    logo: 'program-health.png',
    box: { left: 41, top: 59, width: 210, height: 70 },
    desc: 'Supporting healthier Communities through Awareness Programs, Health Initiatives',
  },
  {
    title: 'Immigration',
    logo: 'program-immigration.png',
    box: { left: 64, top: 57, width: 163, height: 75 },
    crop: true,
    desc: 'Providing guidance & support to individuals Navigating Immigration Related challenges',
  },
  {
    title: 'Student Assist',
    logo: 'program-student-assist.png',
    box: { left: 75, top: 42, width: 138, height: 92 },
    desc: 'Supporting students with guidance, Financial assistance & Logistical help during challenging times.',
  },
];

const events = [
  {
    title: 'Ugadi Cultural Celebration',
    location: 'Houston Convention Center, TX',
    image: 'cultural 1.png',
  },
  {
    title: 'PATA Annual Convention',
    location: 'Dallas Convention Center, TX',
    image: 'cultural 3.jpeg',
  },
  {
    title: 'PATA Cultural Awards Night',
    location: 'Austin Convention Center, TX',
    image: 'cultural 2.jpeg',
  },
];

const moments = [
  { src: 'cultural 1.png', alt: 'PATA Award Ceremony' },
  { src: 'cultural 3.jpeg', alt: 'PATA Annual Convention' },
  { src: 'cultural 2.jpeg', alt: 'PATA Cultural Awards Night' },
];

const foundationStats = [
  { n: '1,000', l: 'Scholarships' },
  { n: '500+', l: 'Schools Supported' },
  { n: '100+', l: 'Medical Camps' },
  { n: '$2M+', l: 'Funds Raised' },
];

export default function Home({ onNavigate }: HomeProps) {
  const [slide, setSlide] = useState(0);

  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevSlide = () => setSlide((s) => (s - 1 + moments.length) % moments.length);
  const nextSlide = () => setSlide((s) => (s + 1) % moments.length);

  return (
    <div className="bg-white overflow-x-hidden">
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden bg-pata-cream">
        <Grunge />
        <div className="relative z-10 mx-auto flex max-w-[793px] flex-col items-center px-4 pt-8 md:pt-[45px] text-center">
          <p className="font-fraunces wonk font-bold text-[26px] md:text-[42px] leading-[1.15] tracking-[-0.75px] text-black">
            మన సంస్కృతి.&nbsp; మన ప్రగతి.
          </p>
          <h1
            style={{ fontVariationSettings: "'SOFT' 0, 'WONK' 1, 'opsz' 54" }}
            className="font-fraunces font-bold text-[38px] leading-[40px] md:text-[65px] md:leading-[66px] tracking-[-1.16px] text-[#bc6110]">
            Progressive American
            <br />
            Telugu Association
          </h1>
          <p className="mt-[5px] max-w-[620px] font-jakarta font-medium text-[16px] md:text-[18px] leading-[32.6px] text-[#0a0a0a]">
            Bridging two great nations — celebrating Telugu culture, language, and heritage while building a thriving
            community across America.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-[22px]">
            <button
              onClick={() => nav('about')}
              className="w-[223px] rounded-[36px] bg-pata-orange px-[19px] py-[15px] font-dmsans font-semibold text-[22px] leading-[23.3px] tracking-[0.12px] text-[#eae9ce] transition-colors hover:bg-[#a95d12]"
            >
              Discover <span className="font-bold">PATA</span>
            </button>
            <button
              onClick={() => nav('membership')}
              className="w-[223px] rounded-[36px] border-2 border-pata-orange px-[19px] py-[15px] font-jakarta font-semibold text-[22px] leading-[23.3px] tracking-[0.12px] text-pata-orange transition-colors hover:bg-pata-orange hover:text-white"
            >
              Join Us Today
            </button>
          </div>
        </div>

        {/* Illustrated skyline — positions are % of a 1440×430 stage from the design */}
        <div className="relative -mt-[6.53%] aspect-[1440/430] w-full" aria-hidden>
          <img
            src={img('hero-arch-bridge.png')}
            alt=""
            className="absolute left-[50%] top-[42.79%] w-[56.04%] max-w-none"
          />
          <img
            src={img('hero-buddha.png')}
            alt=""
            className="absolute left-[47.01%] top-[34.42%] h-[79.53%] w-[24.86%] max-w-none object-cover"
          />
          <img
            src={img('hero-golden-gate.png')}
            alt=""
            className="absolute left-[-4.93%] top-[23.26%] w-[48.33%] max-w-none -scale-x-100"
          />
          <div className="absolute left-[28.33%] top-[2.33%] h-[106.98%] w-[24.86%] overflow-hidden">
            <img
              src={img('hero-liberty.png')}
              alt=""
              className="absolute left-[-4.49%] top-[12.09%] h-[121.82%] w-[104.35%] max-w-none"
            />
          </div>
          <img
            src={img('hero-gopuram.png')}
            alt=""
            className="absolute left-[40.97%] top-[23.26%] w-[18.06%] max-w-none"
          />
        </div>
      </section>

      <Band />

      {/* ───────────── Welcome to PATA ───────────── */}
      <section className="relative overflow-hidden bg-[#f6eedd] lg:min-h-[664px]">
        <div className="absolute inset-x-0 top-[-50px] hidden h-[412px] overflow-hidden opacity-[0.59] md:block">
          <img {...lazy} src={img('sea-sky.png')} alt="" aria-hidden className="h-full w-full object-cover object-top" />
        </div>
        <div className="absolute inset-x-0 bottom-[-60px] h-[362px] overflow-hidden">
          <img
            {...lazy}
            src={img('sea-sky.png')}
            alt=""
            aria-hidden
            className="h-full w-full object-cover"
            style={{ objectPosition: '50% 93%' }}
          />
        </div>
        <img
          {...lazy}
          src={img('sea-bridge.png')}
          alt=""
          aria-hidden
          className="absolute bottom-0 left-0 w-[101.8%] max-w-none translate-y-[34.8%]"
        />
        <img
          {...lazy}
          src={img('goddess.png')}
          alt=""
          aria-hidden
          className="absolute bottom-[-59px] left-[-38px] hidden h-[567px] w-[378px] max-w-none object-cover md:block"
        />

        <div className="relative mx-auto max-w-[1440px] px-6 pb-[300px] pt-[58px] md:pl-[310px] md:pr-[100px] lg:pb-0">
          <h2 className="font-fraunces font-bold" style={{ fontVariationSettings: "'SOFT' 0, 'WONK' 1, 'opsz' 36" }}>
            <span className="block text-[40px] leading-[51px] tracking-[-0.58px] text-pata-green">Welcome to</span>
            <span className="-ml-[3px] -mt-[5px] block text-[72px] md:text-[91.5px] leading-[83px] tracking-[-3px] text-pata-plum">
              PATA
            </span>
          </h2>
          <div className="grid gap-6 font-jakarta text-[18px] leading-[27.9px] text-pata-slate text-justify md:grid-cols-[479px_505px] md:gap-[42px]">
            <p>
              The Progressive American Telugu Association (PATA) is a premier non-profit organization dedicated to
              uniting Telugu-speaking people across the United States. Founded with a vision to preserve and promote
              Telugu culture, language, and values,
            </p>
            <p>
              From cultural festivals to educational initiatives, from community services to charitable foundations,
              PATA is committed to enriching the lives of its members and contributing meaningfully to American
              society.
            </p>
          </div>
        </div>
      </section>

      <Band />

      {/* ───────────── President's message ───────────── */}
      <section className="relative overflow-hidden bg-pata-ivory">
        <Grunge />
        <div className="relative mx-auto max-w-[1440px] lg:min-h-[738px]">
          <div className="relative mx-auto w-full max-w-[815px] pt-[44px] lg:absolute lg:left-[-40px] lg:top-0 lg:mx-0 lg:w-[815px]">
            <img
              {...lazy}
              src={img('president.png')}
              alt="James Watt Kommu, President of PATA"
              className="h-auto w-full"
            />
            <div className="relative mx-4 -mt-16 flex flex-col items-center justify-center border-[6px] border-pata-peach bg-pata-brown py-3 text-center md:absolute md:left-[100px] md:top-[600px] md:mx-0 md:mt-0 md:h-[105px] md:w-[616px] md:justify-start md:py-0 md:pt-[5px]">
              <p className="font-fraunces wonk font-semibold text-[34px] md:pl-[12px] md:text-[46.85px] leading-[59.6px] text-white">
                James Watt Kommu
              </p>
              <p className="font-jakarta font-semibold text-[18px] leading-[18.6px] tracking-[0.47px] text-[#e9e6e7] md:-mt-[4.6px] md:pr-[3px]">
                President, PATA
              </p>
            </div>
          </div>

          <div className="relative px-6 pb-16 pt-10 lg:ml-[730px] lg:w-[594px] lg:px-0 lg:pb-0 lg:pt-[93px]">
            <h2
              className="font-fraunces font-bold leading-[51.2px] tracking-[-0.58px]"
              style={{ fontVariationSettings: "'SOFT' 0, 'WONK' 1, 'opsz' 36" }}
            >
              <span className="block text-[36px] text-[#403d3d]">Message from the</span>
              <span className="block text-[54px] text-pata-maroon">President</span>
            </h2>
            <div className="mt-[21px] font-jakarta text-[18px] leading-[27.9px] text-black text-justify lg:pl-[3px]">
              <p className="mb-[27.9px]">
                It is my great honor and privilege to serve as the President of the Progressive American Telugu
                Association. Our organization stands as a beacon of Telugu culture, unity, and progress in the United
                States — and that is only possible because of the dedication and passion of every one of you.
              </p>
              <p>
                Since our founding, PATA has grown from a small community gathering into a thriving association that
                celebrates our rich Telugu heritage, supports our youth through education, and gives back through
                meaningful charitable work. We bridge two great nations — India and America — while carrying the
                values of our ancestors into the future.
              </p>
              <p>
                I invite every Telugu family to join PATA, participate in our events, and help us write the next
                inspiring chapter of our community's story. Together, we are stronger, prouder, and unstoppable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Band />

      {/* ───────────── Programs & Services ───────────── */}
      <section className="relative overflow-hidden lg:min-h-[859px]">
        {/* Design places the 1706×922 artwork at x −169, y −5 on a 1440 frame (i.e. centred) */}
        <img
          {...lazy}
          src={img('programs-bg.png')}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full max-w-none object-cover object-top lg:inset-auto lg:left-[calc(50%-889px)] lg:top-[-5px] lg:h-[922px] lg:w-[1706px] lg:object-fill"
        />
        <img
          {...lazy}
          src={img('programs-left.png')}
          alt=""
          aria-hidden
          className="absolute bottom-[-9px] left-[-88px] hidden h-[224px] w-[299px] max-w-none -scale-x-100 md:block"
        />
        <img
          {...lazy}
          src={img('programs-right.png')}
          alt=""
          aria-hidden
          className="absolute bottom-[-5px] right-[38px] hidden h-[153px] w-[272px] max-w-none md:block"
        />

        <div className="relative mx-auto max-w-[1272px] px-4 pb-[200px] pt-[39px] text-center lg:pb-[100px]">
          <Eyebrow>What we do</Eyebrow>
          <SectionTitle className="-mt-[4px] text-pata-ink">
            Our <span className="text-pata-maroon">Programs</span> &amp;{' '}
            <span className="text-pata-maroon">Services</span>
          </SectionTitle>
          <p className="mx-auto max-w-[500px] font-jakarta text-[18px] leading-[27.9px] text-pata-slate">
            Comprehensive programs designed to preserve culture,
            <br className="hidden md:block" /> Educate youth&nbsp; and support the Telugu community.
          </p>

          <div className="mt-[71px] flex flex-wrap justify-center gap-[19px] lg:-translate-x-[1.5px]">
            {programs.map((p) => (
              <button
                key={p.title}
                onClick={() => nav('programs')}
                className="relative h-[360px] w-[295px] shrink-0 text-left transition-transform hover:-translate-y-1"
              >
                <img {...lazy} src={img('program-card.svg')} alt="" aria-hidden className="absolute left-0 top-0" />
                <div className="absolute left-[10px] top-[10px] h-[340px] w-[275px] overflow-hidden">
                  <Grunge className="opacity-[0.13]" />
                </div>
                {p.crop ? (
                  <div className="absolute overflow-hidden" style={p.box}>
                    <img
                      {...lazy}
                      src={img(p.logo)}
                      alt={p.title}
                      className="absolute left-0 top-[-3.16%] h-[108.62%] w-full max-w-none"
                    />
                  </div>
                ) : (
                  <img
                    {...lazy}
                    src={img(p.logo)}
                    alt={p.title}
                    className="absolute max-w-none object-cover"
                    style={p.box}
                  />
                )}
                <p className="absolute left-1/2 top-[207px] w-[246px] -translate-x-1/2 -translate-y-1/2 text-center font-jakarta text-[18px] leading-[27.9px] text-[#f5f5f7]">
                  {p.desc}
                </p>
              </button>
            ))}
          </div>

          <PillButton onClick={() => nav('programs')} className="mt-[46px]">
            Explore All Programs
          </PillButton>
        </div>
      </section>

      <Band />

      {/* ───────────── News & Events + PATA Moments ───────────── */}
      <section className="relative overflow-hidden bg-pata-sand">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          aria-hidden
          style={{
            backgroundImage: `url('${img('doodle-pattern.png')}')`,
            backgroundSize: '520px 370px',
            backgroundRepeat: 'repeat',
          }}
        />

        {/* News & Events */}
        <div className="relative mx-auto max-w-[1240px] px-4 pt-[159px] xl:px-0">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow className="pl-[7px] text-pata-ink">Latest</Eyebrow>
              <SectionTitle className="-mt-[6px] pl-[5px] text-pata-ink">
                <span className="text-pata-maroon">News</span> &amp; <span className="text-pata-maroon">Events</span>
              </SectionTitle>
            </div>
            <PillButton onClick={() => nav('events')}>All Events</PillButton>
          </div>

          <div className="mt-[41px] grid justify-center gap-5 md:grid-cols-[repeat(auto-fit,400px)]">
            {events.map((e) => (
              <button
                key={e.title}
                onClick={() => nav('events')}
                className="relative h-[334px] w-[400px] max-w-full bg-pata-brown text-left transition-transform hover:-translate-y-1"
              >
                <div className="absolute left-[18px] top-[21px] h-[227px] w-[363px] max-w-[calc(100%-36px)] overflow-hidden bg-[#a9a9a9]">
                  <img {...lazy} src={img(e.image)} alt={e.title} className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <div className="absolute left-[16px] top-[260px] right-4">
                  <p className="truncate font-fraunces wonk font-semibold text-[25.6px] leading-[32.6px] text-white">
                    {e.title}
                  </p>
                  <p className="pl-[2px] font-jakarta text-[18px] leading-[23.3px] text-white">{e.location}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* PATA Moments */}
        <div className="relative mx-auto max-w-[1240px] px-4 pb-[133px] pt-[276px] text-center">
          <Eyebrow className="text-[#132b5b]">Our community</Eyebrow>
          <SectionTitle className="-mt-[4px] text-pata-ink">
            <span className="text-pata-maroon">PATA</span> Moments
          </SectionTitle>
          <p className="font-jakarta font-medium text-[18px] leading-[27.9px] text-pata-slate">
            Real moments from our events, celebrations, and community gatherings across America.
          </p>

          <div className="relative mx-auto mt-[13px] w-full max-w-[860px] bg-pata-rust px-[5%] pb-[109px] pt-[43px] md:h-[626px] md:px-[41px]">
            <div className="relative aspect-[779/487] w-full overflow-hidden">
              {moments.map((m, i) => (
                <img
                  {...lazy}
                  key={m.src}
                  src={img(m.src)}
                  alt={m.alt}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                    i === slide ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
            </div>
            <div className="absolute bottom-[17px] left-[5%] flex gap-[37px] md:left-[42px]">
              <button
                onClick={prevSlide}
                aria-label="Previous photo"
                className="relative size-[62px] transition-transform hover:scale-105"
              >
                <img {...lazy} src={img('circle.svg')} alt="" aria-hidden className="absolute left-0 top-0" />
                <span className="absolute left-[14.5px] top-[14.5px] flex size-[33px] -scale-x-100 items-center justify-center">
                  <img {...lazy} src={img('arrow-left.svg')} alt="" aria-hidden />
                </span>
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next photo"
                className="relative size-[62px] transition-transform hover:scale-105"
              >
                <img {...lazy} src={img('circle.svg')} alt="" aria-hidden className="absolute left-0 top-0" />
                <img {...lazy} src={img('arrow-right.svg')} alt="" aria-hidden className="absolute left-[14.5px] top-[14.5px]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Band />

      {/* ───────────── Foundation + Join ───────────── */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-x-0 bottom-[-148px] top-[-40px]"
          aria-hidden
          style={{ backgroundImage: 'linear-gradient(to bottom, #8ab1bd 0%, #9eaea7 32.811%, #ffd2a6 92.225%)' }}
        />
        <Grunge />

        {/* PATA Foundation */}
        <div className="relative mx-auto max-w-[1240px] px-4 pt-[100px] xl:px-0">
          <p className="pl-1 font-jakarta font-bold text-[12.8px] leading-[18.6px] tracking-[0.93px] uppercase text-pata-ink">
            Giving back
          </p>
          <div className="mt-[6px] flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[915px]">
              <SectionTitle className="pl-[3px] text-pata-navy">
                <span className="text-pata-maroon">PATA</span> Foundation
              </SectionTitle>
              <p className="mt-[2px] pl-1 font-jakarta text-[18px] leading-[27.9px] text-[#f5f5f7]">
                The PATA Foundation channels the generosity of our community into meaningful change — supporting
                education, healthcare, disaster relief, and infrastructure in Telugu communities across the US and
                India.
              </p>
            </div>
            <PillButton onClick={() => nav('foundation')} className="mb-[7px] mr-[2px]">
              Support Our Mission
            </PillButton>
          </div>

          <img
            {...lazy}
            src={img('cultural 2.jpeg')}
            alt="PATA Foundation event"
            className="mt-[15px] aspect-[1240/451] w-full object-cover"
          />

          <div className="mt-[17px] grid grid-cols-2 gap-[15px] lg:grid-cols-[repeat(4,295px)] lg:gap-[20px]">
            {foundationStats.map((s, i) => (
              <div
                key={s.l}
                className="min-h-[93px] bg-pata-orange pb-2 pr-4 pt-[5px] lg:h-[93px] lg:pb-0"
                style={{ paddingLeft: 16 - i }}
              >
                <p className="font-fraunces wonk font-semibold text-[36px] md:text-[48.7px] leading-[62.6px] tracking-[-0.43px] text-white">
                  {s.n}
                </p>
                <p className="-mt-[8px] pl-[3px] font-jakarta text-[15.1px] leading-[23.3px] text-[#d9d6d6]">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Join PATA */}
        <div className="relative mx-auto max-w-[1240px] px-4 pb-[141px] pt-[112px] xl:px-0">
          <img
            {...lazy}
            src={img('logo.png')}
            alt="PATA logo"
            className="absolute left-1/2 top-[112px] z-10 size-[180px] -translate-x-1/2 md:size-[270px]"
          />
          <div
            className="relative mt-[90px] overflow-hidden rounded-[39px] pb-[clamp(120px,23vw,284px)] pt-[110px] text-center md:mt-[124px] md:pt-[143px] lg:h-[616px] lg:pb-0"
            style={{ backgroundImage: 'linear-gradient(to bottom, #4cb7ec 0%, #9eaea7 61.082%, #ffa355 92.225%)' }}
          >
            <Grunge />
            <img
              {...lazy}
              src={img('join-skyline.png')}
              alt=""
              aria-hidden
              className="absolute bottom-0 left-[-1%] w-[102.3%] max-w-none translate-y-[13.7%]"
            />
            <div className="relative px-4">
              <SectionTitle className="text-white">
                Join <span className="text-pata-maroon">PATA</span> Today
              </SectionTitle>
              <p className="font-jakarta text-[17px] md:text-[20px] leading-[32.6px] text-pata-ink">
                Be part of the largest Telugu community organization in America.
                <br />
                Together we celebrate, serve, and succeed.
              </p>
              <div className="mt-[18px] flex flex-wrap items-start justify-center gap-[19px]">
                <PillButton onClick={() => nav('membership')}>Become a Member</PillButton>
                <PillButton onClick={() => nav('contact')} variant="outline-light">
                  Get in Touch
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
