import { useState } from 'react';

interface ContactProps {
  onNavigate: (page: string) => void;
}

const BASE = import.meta.env.BASE_URL;
const homeImg = (name: string) => `${BASE}images/home/${name}`;
const contactImg = (name: string) => `${BASE}images/contact/${name}`;

/** Info tiles beside the form. Icons are alpha masks filled with the tile's accent colour. */
const infoCards = [
  {
    title: 'Our Address',
    icon: 'icon-address.png',
    lines: ['Provo, Utah'],
    bg: 'bg-[#753802]',
    accent: '#f3b663',
    text: 'text-white',
  },
  {
    title: 'Email',
    icon: 'icon-email.png',
    lines: ['info@patausa.org', 'membership@patausa.org'],
    href: (l: string) => `mailto:${l}`,
    bg: 'bg-[#f6be72]',
    accent: '#733600',
    text: 'text-[#302d2d]',
  },
  {
    title: 'Phone',
    icon: 'icon-phone.png',
    lines: ['+1 (855) PATA-USA'],
    href: () => 'tel:+18557282872',
    bg: 'bg-[#4d4539]',
    accent: '#ffd395',
    text: 'text-white',
  },
];

const fieldCls =
  'w-full rounded-[7px] bg-[#ebe7d3] px-[18px] font-jakarta text-[18px] text-pata-slate placeholder:text-[#737375] outline-none transition-shadow focus:ring-2 focus:ring-pata-orange';
const labelCls = 'mb-[3px] block font-grotesk font-bold text-[20px] leading-[1.28] text-[#132b5b]';

type Form = { name: string; email: string; phone: string; subject: string; message: string; consent: boolean };
const emptyForm: Form = { name: '', email: '', phone: '', subject: '', message: '', consent: false };

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- App passes onNavigate to every page
export default function Contact(_props: ContactProps) {
  const [form, setForm] = useState<Form>(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative overflow-hidden bg-[#f6f1d9]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        aria-hidden
        style={{
          backgroundImage: `url("${homeImg('doodle-pattern.webp')}")`,
          backgroundSize: '520px 370px',
          backgroundRepeat: 'repeat',
        }}
      />
      <img
        src={homeImg('grunge-texture.webp')}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full max-w-none object-cover opacity-15"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 pb-[91px] pt-[20px] xl:px-0">
        <h1 className="text-center font-fraunces wonk font-semibold text-[44px] leading-[63px] tracking-[0.12px] text-pata-maroon md:text-[65px]">
          Contact Us
        </h1>

        <div className="mt-[33px] flex flex-col gap-[20px] lg:flex-row lg:items-start">
          {/* Form card */}
          <div className="rounded-[18px] bg-gradient-to-b from-[#fed192] to-[#f3b663] px-[20px] pb-[24px] pt-[21px] md:px-[35px] lg:min-h-[630px] lg:w-[925px] lg:shrink-0">
            <h2 className="-ml-[6px] font-fraunces wonk font-bold text-[30px] leading-[1.23] text-pata-maroon md:text-[36px]">
              Send us a message
            </h2>
            <p className="-ml-[5px] mt-[2px] max-w-[435px] font-jakarta text-[16px] leading-[1.26] text-pata-slate">
              Tell us how we can help. Share your question and contact details so the right PATA team can follow up
              with you.
            </p>

            {submitted ? (
              <div className="mt-[40px] rounded-[12px] bg-[#ebe7d3]/80 px-[24px] py-[48px] text-center">
                <p className="font-fraunces wonk font-bold text-[28px] text-pata-maroon">Thank you!</p>
                <p className="mt-[8px] font-jakarta text-[18px] text-pata-slate">
                  Your message has been sent. The PATA team will get back to you soon.
                </p>
                <button
                  onClick={() => {
                    setForm(emptyForm);
                    setSubmitted(false);
                  }}
                  className="mt-[20px] font-dmsans font-semibold text-[18px] text-pata-orange hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-[16px]">
                <div className="grid gap-x-[42px] gap-y-[14px] md:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className={labelCls}>Full name *</label>
                    <input
                      id="c-name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      placeholder="Enter your full name"
                      className={`h-[49px] ${fieldCls}`}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className={labelCls}>Email address *</label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      placeholder="you@example.com"
                      className={`h-[49px] ${fieldCls}`}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className={labelCls}>Phone number</label>
                    <input
                      id="c-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => set('phone', e.target.value)}
                      placeholder="Enter your phone number"
                      className={`h-[49px] ${fieldCls}`}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-subject" className={labelCls}>Subject *</label>
                    <input
                      id="c-subject"
                      required
                      value={form.subject}
                      onChange={(e) => set('subject', e.target.value)}
                      placeholder="What would you like to discuss?"
                      className={`h-[49px] ${fieldCls}`}
                    />
                  </div>
                </div>

                <div className="mt-[14px]">
                  <label htmlFor="c-message" className={labelCls}>Your message *</label>
                  <textarea
                    id="c-message"
                    required
                    value={form.message}
                    onChange={(e) => set('message', e.target.value)}
                    placeholder="Write your message here..."
                    className={`h-[187px] resize-none py-[11px] ${fieldCls}`}
                  />
                </div>

                <div className="mt-[17px] flex flex-col gap-[16px] md:flex-row md:items-start md:justify-between">
                  <label className="flex cursor-pointer items-center gap-[11px] font-jakarta text-[15px] text-pata-slate">
                    <input
                      type="checkbox"
                      required
                      checked={form.consent}
                      onChange={(e) => set('consent', e.target.checked)}
                      className="size-[20px] shrink-0 cursor-pointer appearance-none rounded-[2px] bg-[#ebe7d3] bg-center bg-no-repeat outline-none checked:bg-pata-orange focus-visible:ring-2 focus-visible:ring-pata-orange"
                      style={{
                        backgroundImage: form.consent
                          ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5 10.5l3.2 3.2L15 7' fill='none' stroke='white' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`
                          : undefined,
                      }}
                    />
                    I agree to be contacted about my inquiry.
                  </label>
                  <button
                    type="submit"
                    className="self-start rounded-[36px] bg-pata-orange px-[25px] py-[15px] font-dmsans font-semibold text-[22px] leading-[23.3px] tracking-[0.12px] text-white transition-colors hover:bg-pata-rust md:mt-[13px] md:self-auto"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Info tiles */}
          <div className="grid gap-[20px] sm:grid-cols-3 lg:w-[295px] lg:grid-cols-1 lg:gap-[30px]">
            {infoCards.map((c) => (
              <div
                key={c.title}
                className={`flex min-h-[190px] flex-col items-center justify-center px-[16px] py-[24px] text-center ${c.bg}`}
              >
                <span
                  aria-hidden
                  className="size-[36px]"
                  style={{
                    backgroundColor: c.accent,
                    maskImage: `url("${contactImg(c.icon)}")`,
                    WebkitMaskImage: `url("${contactImg(c.icon)}")`,
                    maskSize: '36px 36px',
                    WebkitMaskSize: '36px 36px',
                  }}
                />
                <h3
                  className="mt-[15px] font-fraunces wonk font-bold text-[18px] leading-[18.6px] tracking-[0.12px]"
                  style={{ color: c.accent }}
                >
                  {c.title}
                </h3>
                <div className={`mt-[4px] font-jakarta text-[16px] leading-[1.26] ${c.text}`}>
                  {c.lines.map((l) =>
                    c.href ? (
                      <a key={l} href={c.href(l)} className="block hover:underline">
                        {l}
                      </a>
                    ) : (
                      <p key={l}>{l}</p>
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
