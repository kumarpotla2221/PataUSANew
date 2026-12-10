interface AboutUsProps {
  onNavigate: (page: string) => void;
}

const BASE = import.meta.env.BASE_URL;
const homeImg = (name: string) => `${BASE}images/home/${name}`;
const aboutImg = (name: string) => `${BASE}images/about/${name}`;

/** For images below the fold: let the browser defer them until they're near the viewport. */
const lazy = { loading: 'lazy', decoding: 'async' } as const;

type CardTone = 'orange' | 'white';

const cardBg: Record<CardTone, string> = {
  orange: 'bg-gradient-to-b from-[#fed292] to-[#f3b663]',
  white: 'bg-gradient-to-b from-[#fffcf7] from-[42%] to-[#dddad6]',
};

/** Listed in reading order: on desktop they fill a 2×2 grid row by row. */
const pillars: { title: [string, string]; tone: CardTone; titleColor: string; desc: string }[] = [
  {
    title: ['American Telugu', 'Community Service'],
    tone: 'white',
    titleColor: 'text-pata-brown',
    desc: 'Service is one of the core values of PATA. We strive to support individuals and families in need and contribute to causes that make a meaningful difference in our community. From charitable initiatives and health awareness programs to educational support and community assistance, PATA encourages members to give back and make a positive impact.',
  },
  {
    title: ['Education & Professional', 'Development'],
    tone: 'orange',
    titleColor: 'text-pata-maroon',
    desc: 'PATA believes in creating a community where people can learn, grow, and succeed together. We aim to connect students, educators, professionals, entrepreneurs, and community leaders through networking opportunities, mentorship programs, educational initiatives, workshops, and knowledge-sharing platforms.',
  },
  {
    title: ['Empowering', 'Our Youth'],
    tone: 'orange',
    titleColor: 'text-pata-maroon',
    desc: 'The youth are the future of our community. PATA encourages young Telugu Americans to embrace their heritage while developing the confidence, knowledge, leadership skills, and opportunities needed to succeed. Through educational initiatives, mentorship, scholarships, youth programs and leadership opportunities, we aim to inspire the next generation of community leaders.',
  },
  {
    title: ['Celebrating Our Own', 'Telugu Culture'],
    tone: 'white',
    titleColor: 'text-pata-brown',
    desc: 'Our rich Telugu heritage is reflected in our language, literature, music, dance, arts, traditions, festivals, and values. PATA provides opportunities for families and individuals to celebrate and share this heritage through cultural programs, festivals, artistic performances, talent showcases, competitions, and community gatherings.',
  },
];

/** Subtle paper-grain overlay used on every section of the design. */
function Grunge() {
  return (
    <img
      src={homeImg('grunge-texture.webp')}
      alt=""
      aria-hidden
      {...lazy}
      className="pointer-events-none absolute inset-0 h-full w-full max-w-none object-cover opacity-15"
    />
  );
}

/** Small orange all-caps label above each section heading. */
function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`font-fraunces wonk font-bold text-[18px] leading-[18.6px] tracking-[0.12px] text-pata-orange ${className}`}
    >
      {children}
    </p>
  );
}

const headingCls = 'font-fraunces wonk font-bold text-[34px] leading-[1.22] md:text-[46px]';
const bodyCls = 'font-jakarta text-[18px] leading-[1.27] text-pata-slate';

export default function AboutUs({ onNavigate }: AboutUsProps) {
  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#f6f1d9]">
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden">
        <Grunge />
        <div className="relative mx-auto max-w-[1240px] px-4 pb-[55px] pt-[27px] xl:px-0">
          <div className="bg-gradient-to-b from-[#fccd92] to-[#930b3f] p-[12px] md:p-[20px]">
            <img
              src={aboutImg(encodeURIComponent('img 1.jpg'))}
              alt="PATA community members at a cultural program"
              fetchPriority="high"
              className="h-[240px] w-full object-cover md:h-[449px]"
            />
          </div>
          <div className="mt-[13px] flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0">
            <h1 className="shrink-0 pl-[2px] font-fraunces wonk font-semibold text-[40px] leading-[63px] tracking-[0.12px] text-pata-maroon md:text-[54px] lg:w-[552px]">
              About PATA
            </h1>
            <p className="font-jakarta text-[18px] leading-[27.9px] tracking-[0.12px] text-pata-slate lg:w-[688px]">
              United by our Telugu heritage, strengthened by our community, and inspired by a shared vision for a
              brighter future.
            </p>
          </div>
        </div>
      </section>

      <div className="pata-band" aria-hidden />

      {/* ───────────── Who we are / Mission / Pillars ───────────── */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          aria-hidden
          style={{
            backgroundImage: `url("${homeImg('doodle-pattern.webp')}")`,
            backgroundSize: '520px 370px',
            backgroundRepeat: 'repeat',
          }}
        />
        <Grunge />

        <div className="relative mx-auto max-w-[1240px] px-4 pb-[94px] pt-[93px] xl:px-0">
          {/* Who we are */}
          <div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:gap-0">
            <div className="lg:w-[515px]">
              <Eyebrow className="pl-[2px]">WHO WE ARE</Eyebrow>
              <h2 className={`mt-[6px] text-[#132b5b] lg:w-[515px] ${headingCls}`}>
                Building Connections in <span className="text-pata-maroon">UTAH</span>
              </h2>
              <p className={`mt-[6px] text-justify lg:w-[479px] ${bodyCls}`}>
                Utah is home to a growing and diverse Telugu community. PATA seeks to provide a platform where Telugu
                families, professionals, students, entrepreneurs, artists, and community leaders can come together.
                Through community events and collaborative initiatives, we aim to build friendships, strengthen
                networks, celebrate achievements, and create a sense of belonging.
              </p>
            </div>
            <img
              {...lazy}
              src={homeImg(encodeURIComponent('cultural 1.webp'))}
              alt="PATA members together at a community event"
              className="h-[240px] w-full object-cover object-[center_22%] md:h-[330px] lg:w-[702px]"
            />
          </div>

          {/* Mission & Vision */}
          <div className="mt-[80px] lg:mt-[120px]">
            <Eyebrow className="pl-[2px]">OUR PURPOSE</Eyebrow>
            <h2 className={`mt-[2px] text-[#132b5b] ${headingCls}`}>
              <span className="text-pata-maroon">Mission</span> and <span className="text-pata-maroon">Vision</span>
            </h2>
            <div className="mt-[23px] grid gap-[20px] lg:grid-cols-2">
              <article className={`rounded-[18px] px-[37px] pb-[28px] pt-[29px] lg:h-[297px] ${cardBg.orange}`}>
                <p className="font-fraunces wonk font-bold text-[18px] leading-[18.6px] tracking-[0.12px] text-[#132b5b]">
                  OUR MISSION
                </p>
                <h3 className="mt-[6px] font-fraunces wonk font-bold text-[24px] leading-[1.25] text-pata-maroon md:text-[30px]">
                  Serving the Telugu community
                </h3>
                <p className={`mt-[4px] ${bodyCls}`}>
                  To identify and address the social, cultural, educational and community needs of Telugu people in
                  America and the Telugu community worldwide. PATA is committed to creating opportunities that promote
                  Telugu language and culture, education, youth development, professional growth, entrepreneurship,
                  community service, and social responsibility.
                </p>
              </article>
              <article className={`rounded-[18px] px-[37px] pb-[28px] pt-[29px] lg:h-[297px] ${cardBg.white}`}>
                <p className="font-fraunces wonk font-bold text-[18px] leading-[18.6px] tracking-[0.12px] text-[#132b5b]">
                  OUR VISION
                </p>
                <h3 className="mt-[6px] font-fraunces wonk font-bold text-[24px] leading-[1.25] text-pata-brown md:text-[30px]">
                  A United, Thriving UTAH
                </h3>
                <p className={`mt-[4px] ${bodyCls}`}>
                  To build a united, progressive, and thriving Telugu community in Utah—rooted in culture, inspired by
                  education, empowered by opportunity, and driven by service. PATA looks forward to building a stronger
                  community today while creating opportunities and preserving our heritage for generations to come.
                </p>
              </article>
            </div>
          </div>

          {/* Pillars */}
          <div className="mt-[80px] lg:mt-[75px]">
            <header className="text-center">
              <Eyebrow>OUR PILLARS</Eyebrow>
              <h2 className={`mt-[-2px] text-pata-maroon ${headingCls}`}>
                <span className="text-[#132b5b]">Rooted in culture.</span>
                <br />
                Driven by service.
              </h2>
            </header>
            <div className="mt-[25px] grid gap-[20px] lg:grid-cols-2 lg:gap-y-[23px]">
              {pillars.map((p) => (
                <article
                  key={p.title.join(' ')}
                  className={`rounded-[18px] px-[32px] pb-[28px] pt-[21px] transition-shadow duration-300 hover:shadow-[0_12px_28px_-12px_rgba(115,54,0,0.45)] lg:h-[318px] ${cardBg[p.tone]}`}
                >
                  <h3 className={`font-fraunces wonk font-bold text-[24px] leading-[1.25] md:text-[28px] ${p.titleColor}`}>
                    {p.title[0]}
                    <br />
                    {p.title[1]}
                  </h3>
                  <p className={`mt-[12px] lg:w-[522px] ${bodyCls}`}>{p.desc}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Get involved */}
          <div className="relative mt-[80px] overflow-hidden rounded-[31px] lg:mt-[241px] lg:h-[363px]">
            <img
              {...lazy}
              src={aboutImg('story-banner.jpg')}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full max-w-none object-cover object-left"
            />
            <div className="relative px-[24px] pb-[32px] pt-[40px] lg:pl-[57px] lg:pt-[50px]">
              <p className="font-fraunces wonk font-bold text-[12.8px] leading-[18.6px] tracking-[0.12px] text-[#132b5b]">
                GET INVOLVED
              </p>
              <h2 className="mt-[1px] font-fraunces wonk font-semibold text-[32px] leading-[40px] tracking-[0.12px] text-pata-maroon md:text-[40px] md:leading-[51.2px]">
                Be Part of Our Story
              </h2>
              <p className="mt-[6px] max-w-[518px] font-jakarta text-[18px] leading-[27.9px] tracking-[0.12px] text-pata-slate">
                Join PATA and become part of a growing Telugu community that celebrates its heritage, supports one
                another, and creates opportunities for a brighter future.
              </p>
              <div className="mt-[14px] flex flex-wrap gap-[16px] md:gap-[38px]">
                <button
                  onClick={() => nav('contact')}
                  className="rounded-[36px] border-2 border-pata-orange bg-pata-orange px-[23px] py-[13px] font-dmsans font-semibold text-[18px] leading-[23.3px] tracking-[0.12px] text-white transition-colors hover:border-pata-rust hover:bg-pata-rust md:text-[22px]"
                >
                  Volunteer with PATA
                </button>
                <button
                  onClick={() => nav('contact')}
                  className="rounded-[36px] border-2 border-pata-orange px-[23px] py-[13px] font-dmsans font-semibold text-[18px] leading-[23.3px] tracking-[0.12px] text-pata-orange transition-colors hover:bg-pata-orange hover:text-white md:text-[22px]"
                >
                  Contact PATA
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
