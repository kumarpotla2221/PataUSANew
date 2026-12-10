import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface EventsProps {
  onNavigate: (page: string) => void;
}

const BASE = import.meta.env.BASE_URL;
const homeImg = (name: string) => `${BASE}images/home/${name}`;
const eventImg = (name: string) => `${BASE}images/events/${name}`;

/** For images below the fold: let the browser defer them until they're near the viewport. */
const lazy = { loading: 'lazy', decoding: 'async' } as const;

type Status = 'upcoming' | 'past';

interface PataEvent {
  id: number;
  title: string;
  desc: string;
  date: string;
  time: string;
  venue: string;
  status: Status;
  image: string;
}

const allEvents: PataEvent[] = [
  {
    id: 1,
    title: 'Ugadi Cultural Celebration',
    desc: 'Celebrate the Telugu New Year with traditional rituals, cultural performances, music, and joyful moments with the PATA community.',
    date: 'Jul 12, 2025',
    time: '5:00 PM – 10:00 PM',
    venue: 'Houston Convention Center, TX',
    status: 'upcoming',
    image: eventImg('ugadi-celebration.jpg'),
  },
  {
    id: 2,
    title: 'Independence Day Gala',
    desc: 'A grand celebration of Indian and American Independence Day, honoring both our heritage and our home.',
    date: 'Aug 15, 2025',
    time: '6:00 PM – 11:00 PM',
    venue: 'Dallas Marriott, TX',
    status: 'upcoming',
    image: eventImg('card-awards.webp'),
  },
  {
    id: 3,
    title: 'PATA Annual Convention',
    desc: 'The flagship event of PATA featuring cultural programs, community awards, guest speakers, and networking.',
    date: 'Sep 20–21, 2025',
    time: 'All Day',
    venue: 'Austin Convention Center, TX',
    status: 'upcoming',
    image: eventImg('card-honoring.webp'),
  },
  {
    id: 4,
    title: 'Navratri & Dussehra Festival',
    desc: 'Traditional garba, dandiya, and Dussehra celebrations with live music and cultural performances.',
    date: 'Oct 5, 2025',
    time: '3:00 PM – 8:00 PM',
    venue: 'San Antonio Civic Center, TX',
    status: 'upcoming',
    image: eventImg('card-dancers.webp'),
  },
  {
    id: 5,
    title: 'Karthika Deepotsavam',
    desc: 'A festival of lights celebrating the auspicious month of Karthika with lamp lighting and devotional programs.',
    date: 'Nov 15, 2025',
    time: '2:00 PM – 7:00 PM',
    venue: 'Houston Temple, TX',
    status: 'upcoming',
    image: eventImg('card-dance-drama.webp'),
  },
  {
    id: 6,
    title: 'Winter Cultural Fest',
    desc: 'A three-day celebration of Telugu music, dance, drama, and food to welcome the winter festivities.',
    date: 'Dec 26–28, 2025',
    time: 'All Day',
    venue: 'George R. Brown Convention Center, TX',
    status: 'upcoming',
    image: eventImg('card-holiday.webp'),
  },
  {
    id: 7,
    title: 'PATA Cultural Awards Night',
    desc: 'Annual awards ceremony honoring community members for their contributions to Telugu culture and society.',
    date: 'Mar 29, 2025',
    time: '6:00 PM – 10:00 PM',
    venue: 'Houston Event Center, TX',
    status: 'past',
    image: `${BASE}images/CulturalImage1-CMEiyyEM.jpeg`,
  },
  {
    id: 8,
    title: 'PATA Annual Convention',
    desc: 'Flagship annual event featuring cultural performances, community awards, and leadership recognition.',
    date: 'Feb 22, 2025',
    time: '5:00 PM – 11:00 PM',
    venue: 'Dallas Convention Center, TX',
    status: 'past',
    image: `${BASE}images/CulturalImage2-DnRRJzhN.jpeg`,
  },
  {
    id: 9,
    title: 'Pongal Cultural Celebration',
    desc: 'Traditional Pongal celebrations with cultural speeches, performances, and a community feast.',
    date: 'Jan 18, 2025',
    time: '4:00 PM – 9:00 PM',
    venue: 'PATA Community Hall, Houston, TX',
    status: 'past',
    image: `${BASE}images/CulturalImage3-D96AVJoU.jpeg`,
  },
];

const tabs: { value: Status; label: string }[] = [
  { value: 'upcoming', label: 'Upcoming Events' },
  { value: 'past', label: 'Past Events' },
];

/**
 * Hero slides. Resized copies of event1–4 (originals stay in public/images/events).
 * `pos` is the object-position that keeps faces in frame in the wide banner crop.
 */
const heroSlides = [
  { src: eventImg('hero-1.webp'), pos: 'center 45%', alt: 'Two Bharatanatyam dancers performing on stage' },
  { src: eventImg('hero-2.webp'), pos: 'center 10%', alt: 'PATA volunteers presenting trophies on stage' },
  { src: eventImg('hero-3.webp'), pos: 'center 45%', alt: 'PATA leaders honoring performers after a cultural drama' },
  { src: eventImg('hero-4.webp'), pos: 'center 75%', alt: 'PATA members on stage at the holiday celebration' },
];

const SLIDE_MS = 5000;

function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;

  const go = (i: number) => setIndex((i + count) % count);

  // Auto-advance; restarts whenever the slide changes so a manual click gets a full interval.
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, count]);

  const arrowCls =
    'absolute top-1/2 flex size-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-colors hover:bg-pata-orange focus-visible:bg-pata-orange focus-visible:outline-none md:size-[52px]';

  return (
    <div
      className="relative h-[240px] w-full overflow-hidden bg-black md:h-[449px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos from PATA events"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {heroSlides.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          aria-hidden={i !== index}
          loading={i === 0 ? 'eager' : 'lazy'}
          decoding="async"
          style={{ objectPosition: s.pos }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      <button onClick={() => go(index - 1)} aria-label="Previous photo" className={`${arrowCls} left-[12px] md:left-[20px]`}>
        <ChevronLeft size={28} />
      </button>
      <button onClick={() => go(index + 1)} aria-label="Next photo" className={`${arrowCls} right-[12px] md:right-[20px]`}>
        <ChevronRight size={28} />
      </button>

      <div className="absolute bottom-[14px] left-1/2 flex -translate-x-1/2 gap-[10px]">
        {heroSlides.map((s, i) => (
          <button
            key={s.src}
            onClick={() => go(i)}
            aria-label={`Show photo ${i + 1} of ${count}`}
            aria-current={i === index}
            className={`h-[10px] rounded-full shadow-[0_0_4px_rgba(0,0,0,0.55)] transition-all ${
              i === index ? 'w-[28px] bg-pata-orange' : 'w-[10px] bg-white/70 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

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

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-grotesk font-bold text-[12px] leading-[15px] text-pata-orange">{label}</p>
      <p className="mt-[1px] font-grotesk font-bold text-[18px] leading-[23px] text-[#363636]">{value}</p>
    </div>
  );
}

function EventCard({ event, onRegister }: { event: PataEvent; onRegister: () => void }) {
  return (
    <article className="flex flex-col rounded-[1px] bg-gradient-to-b from-[#fed294] to-[#f3b663] px-[15px] pb-[23px] pt-[20px] lg:min-h-[681px]">
      <img
        {...lazy}
        src={event.image}
        alt={event.title}
        className="h-[240px] w-full object-cover md:h-[408px]"
      />
      <div className="flex flex-1 flex-col px-[4px] md:pr-[9px]">
        <h3 className="mt-[9px] font-fraunces wonk font-bold text-[26px] leading-[1.23] text-pata-maroon md:text-[32px]">
          {event.title}
        </h3>
        <p className="mt-[2px] pl-[3px] font-jakarta text-[16px] leading-[1.26] text-[#363636] md:max-w-[457px]">
          {event.desc}
        </p>

        <div className="mt-auto pt-[14px]">
          <div className="grid grid-cols-[152px_1fr]">
            <Detail label="DATE" value={event.date} />
            <Detail label="TIME" value={event.time} />
          </div>
          <div className="mt-[14px] flex flex-wrap items-end justify-between gap-[16px]">
            <Detail label="VENUE" value={event.venue} />
            {event.status === 'upcoming' && (
              <button
                onClick={onRegister}
                className="rounded-[36px] bg-pata-orange px-[25px] py-[15px] font-dmsans font-semibold text-[22px] leading-[23.3px] tracking-[0.12px] text-white transition-colors hover:bg-pata-rust"
              >
                Register Now
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Events({ onNavigate }: EventsProps) {
  const [status, setStatus] = useState<Status>('upcoming');
  const events = allEvents.filter((e) => e.status === status);

  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-pata-ivory">
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden">
        <Grunge />
        <div className="relative mx-auto max-w-[1240px] px-4 pb-[40px] pt-[27px] xl:px-0">
          <div className="bg-gradient-to-b from-[#fccd92] to-[#930b3f] p-[12px] md:p-[20px]">
            <HeroCarousel />
          </div>
          <div className="mt-[13px] flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0">
            <h1 className="shrink-0 pl-[2px] font-fraunces wonk font-semibold text-[40px] leading-[63px] tracking-[0.12px] text-pata-maroon md:text-[54px] lg:w-[565px]">
              Upcoming Events
            </h1>
            <p className="font-jakarta text-[18px] leading-[27.9px] tracking-[0.12px] text-pata-slate lg:mt-[7px] lg:w-[675px]">
              Celebrate, connect, and contribute. Discover cultural celebrations, community gatherings, and programs
              that bring the PATA family together.
            </p>
          </div>
        </div>
      </section>

      <div className="pata-band" aria-hidden />

      {/* ───────────── Events grid ───────────── */}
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

        <div className="relative mx-auto max-w-[1240px] px-4 pb-[113px] pt-[31px] xl:px-0">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 className="font-fraunces wonk font-semibold text-[40px] leading-[63px] tracking-[0.12px] text-pata-maroon md:text-[65px]">
              Events &amp; Programs
            </h2>
            <div
              role="tablist"
              aria-label="Filter events"
              className="flex h-[51px] w-full max-w-[371px] items-center rounded-full bg-white px-[3px]"
            >
              {tabs.map((t) => (
                <button
                  key={t.value}
                  role="tab"
                  aria-selected={status === t.value}
                  onClick={() => setStatus(t.value)}
                  className={`h-[44px] flex-1 rounded-full font-jakarta font-bold text-[14px] transition-colors ${
                    status === t.value ? 'bg-pata-orange text-white' : 'text-pata-brown hover:bg-pata-orange/10'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {events.length === 0 ? (
            <p className="mt-[41px] py-[80px] text-center font-jakarta text-[18px] text-pata-slate">
              No events to show yet. Please check back soon.
            </p>
          ) : (
            <div className="mt-[41px] grid gap-[22px] md:grid-cols-2 lg:gap-x-[22px] lg:gap-y-[30px]">
              {events.map((e) => (
                <EventCard key={e.id} event={e} onRegister={() => nav('contact')} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
