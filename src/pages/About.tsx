interface AboutProps {
  onNavigate: (page: string) => void;
}

const BASE = import.meta.env.BASE_URL;
const homeImg = (name: string) => `${BASE}images/home/${name}`;
const aboutImg = (name: string) => `${BASE}images/about/${name}`;

/** For images below the fold: let the browser defer them until they're near the viewport. */
const lazy = { loading: 'lazy', decoding: 'async' } as const;

type CardTone = 'orange' | 'white';

/**
 * Listed in reading order. On desktop they lay out in two columns: odd entries on the left,
 * even entries on the right (pushed 60px down to create the staggered look from the design).
 */
const services: { title: string; tone: CardTone; desc: string }[] = [
  {
    title: 'Accident & Bereavement Support',
    tone: 'orange',
    desc: 'When an accident or loss affects a family, clear information and compassionate community connections can make a difference. This service area focuses on helping families identify relevant resources, understand practical next steps, and connect with appropriate local support during a difficult time.',
  },
  {
    title: 'Doctor Connection',
    tone: 'white',
    desc: 'Health questions can feel easier to approach with reliable information and the right professional connection. This initiative focuses on doctor-led awareness sessions, preparing questions for appointments, and helping community members explore qualified sources for medical guidance and second opinions.',
  },
  {
    title: 'Career Guidance',
    tone: 'white',
    desc: 'Career growth begins with direction, preparation, and people who understand the journey. PATA’s career focus encourages mentor connections, resume and interview workshops, skill-sharing, and professional networking for students, job seekers, and members considering their next opportunity.',
  },
  {
    title: 'Community Development',
    tone: 'orange',
    desc: 'Strong communities grow through everyday participation. This focus brings families, professionals, entrepreneurs, and local leaders into conversation around shared needs. Community gatherings, collaborative projects, and knowledge-sharing can turn individual ideas into meaningful opportunities for connection and collective progress.',
  },
  {
    title: 'Family Safety & Support',
    tone: 'orange',
    desc: 'Every person deserves dignity, safety, and a supportive environment. This area centers on domestic-violence awareness, respectful family conversations, and information about qualified local support organizations. The aim is to help people recognize available resources and take an informed next step toward appropriate assistance.',
  },
  {
    title: 'Education & Telugu Schools',
    tone: 'white',
    desc: 'Learning connects our children to both their heritage and their future. PATA encourages Telugu-language learning, reading, cultural knowledge, and educational enrichment. This focus includes opportunities to connect families with educators, share learning resources, and explore school and scholarship information together.',
  },
  {
    title: 'Immigration Assistance',
    tone: 'white',
    desc: "Immigration processes can raise unfamiliar questions for students, workers, and families. This focus encourages awareness sessions, trusted educational resources, and connections to qualified immigration professionals. It offers a place to begin gathering information and preparing questions specific to each person's circumstances.",
  },
  {
    title: 'Medical Assistance',
    tone: 'orange',
    desc: 'Understanding healthcare options is especially important when someone is new to the country, visiting family, or unsure about coverage. This area focuses on healthcare navigation, insurance awareness, and information about community resources so members can discuss their needs with suitable providers.',
  },
  {
    title: 'Parent & Family Connections',
    tone: 'orange',
    desc: "Living far from family can bring uncertainty for parents and loved ones. PATA encourages stronger parent-child connections through community introductions, shared experiences, and conversations about wellbeing. The goal is to create a reassuring sense of belonging while respecting each family's independence and privacy.",
  },
  {
    title: 'Student Insurance Awareness',
    tone: 'white',
    desc: 'Insurance decisions are an important part of student life. This focus helps students identify the questions to ask about university requirements, plan benefits, exclusions, and access to care. Information sessions and trusted resources can support informed comparisons before students choose a suitable policy.',
  },
];

const cardStyle: Record<CardTone, { bg: string; title: string }> = {
  orange: { bg: aboutImg('card-orange.svg'), title: 'text-pata-maroon' },
  white: { bg: aboutImg('card-white.svg'), title: 'text-[#132b5b]' },
};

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

function ServiceCard({ title, tone, desc }: (typeof services)[number]) {
  const s = cardStyle[tone];
  return (
    <article
      className="relative rounded-[19px] px-[28px] pb-[24px] pt-[33px] transition-shadow duration-300 hover:shadow-[0_12px_28px_-12px_rgba(115,54,0,0.45)] lg:h-[223px] lg:w-[586px] lg:pb-0 lg:even:translate-y-[60px]"
      style={{ backgroundImage: `url("${s.bg}")`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}
    >
      <h3
        className={`font-fraunces wonk font-bold text-[22px] leading-[1.22] md:text-[28px] ${s.title}`}
      >
        {title}
      </h3>
      <p className="mt-[9px] pl-[1px] font-jakarta text-[16px] leading-[1.25] text-pata-slate lg:w-[536px]">{desc}</p>
    </article>
  );
}

export default function About({ onNavigate }: AboutProps) {
  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-pata-ivory">
      {/* ───────────── What We Do ───────────── */}
      <section className="relative overflow-hidden">
        <Grunge />
        <div className="relative mx-auto max-w-[1240px] px-4 pb-[55px] pt-[27px] xl:px-0">
          <img
            src={aboutImg(encodeURIComponent('about banner.webp'))}
            alt="PATA members and performers on stage at a cultural program"
            fetchPriority="high"
            className="h-[260px] w-full object-cover object-[center_65%] md:h-[489px]"
          />
          <div className="mt-[13px] flex flex-col gap-3 lg:flex-row lg:gap-0">
            <h1 className="shrink-0 pl-[2px] font-fraunces wonk font-semibold text-[40px] leading-[63px] tracking-[0.12px] text-pata-maroon md:text-[54px] lg:w-[382px]">
              What We Do
            </h1>
            <p className="font-jakarta text-[18px] leading-[27.9px] tracking-[0.12px] text-pata-slate lg:mt-[7px] lg:w-[858px]">
              Preserving our heritage. Supporting our people. Creating opportunities to grow together. Explore PATA’s
              cultural programs and community service priorities for Telugu families, students
            </p>
          </div>
        </div>
      </section>

      <div className="pata-band" aria-hidden />

      {/* ───────────── Community Services ───────────── */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          aria-hidden
          style={{
            backgroundImage: `url("${homeImg('doodle-pattern.webp')}")`,
            backgroundSize: '524px 362px',
            backgroundRepeat: 'repeat',
          }}
        />
        <Grunge />

        <div className="relative mx-auto max-w-[1240px] px-4 pb-[172px] pt-[63px] xl:px-0">
          <header className="text-center">
            <p className="font-fraunces wonk font-bold text-[18px] leading-[22px] text-pata-orange">
              SERVING OUR COMMUNITY
            </p>
            <h2 className="mt-[4px] font-fraunces wonk font-bold text-[36px] leading-[56px] text-[#132b5b] md:text-[46px]">
              Community Services
            </h2>
            <p className="font-fraunces wonk font-bold text-[22px] leading-[34px] text-pata-brown md:text-[28px]">
              Practical support. Meaningful connections.
            </p>
            <p className="mx-auto mt-[9px] max-w-[670px] font-jakarta text-[17px] leading-[1.26] text-pata-slate">
              PATA’s service priorities reflect the moments when community matters most: finding guidance, building
              confidence, supporting families, and making it easier to help one another. Contact us to discuss current
              initiatives and ways to participate.
            </p>
          </header>

          <div className="mt-[47px] grid gap-[24px] lg:mt-[67px] lg:grid-cols-[586px_586px] lg:justify-between lg:gap-x-0 lg:gap-y-[62px]">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>

          {/* Get involved */}
          <div className="relative mt-[80px] overflow-hidden rounded-[31px] lg:mt-[228px] lg:h-[394px]">
            <img
              {...lazy}
              src={aboutImg('get-involved.jpg')}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full max-w-none object-cover object-left"
            />
            <div className="relative px-[24px] pb-[32px] pt-[40px] lg:pl-[31px] lg:pt-[84px]">
              <p className="font-fraunces wonk font-bold text-[12.8px] leading-[18.6px] tracking-[0.12px] text-[#132b5b]">
                GET INVOLVED
              </p>
              <h2 className="font-fraunces wonk font-semibold text-[32px] leading-[40px] tracking-[0.12px] text-pata-maroon md:text-[41.88px] md:leading-[51.2px]">
                Be part of the difference.
              </h2>
              <p className="mt-[3px] max-w-[555px] font-jakarta text-[18px] leading-[27.9px] tracking-[0.12px] text-pata-slate">
                Whether you want to share your expertise, support a program, or meet people who care about the same
                causes, there is a place for you in the PATA community. Start a conversation and help shape what we do
                next.
              </p>
              <div className="mt-[14px] flex flex-wrap gap-[16px] md:gap-[35px]">
                <button
                  onClick={() => nav('membership')}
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
