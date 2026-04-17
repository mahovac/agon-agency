import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowUpRight, Menu, X, MapPin, Mail, Instagram, Linkedin } from 'lucide-react';

// ─── Navbar ──────────────────────────────────────────────────────────────────
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const links = ['About', 'Services', 'Pricing', 'Team', 'Contact'];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-obsidian/95 backdrop-blur-sm border-b border-border-dark' : 'bg-transparent'}`}>
        <div className="max-w-[1400px] mx-auto px-8 md:px-12 flex justify-between items-center h-16 md:h-20">
          <a href="#" className="flex items-center gap-0 z-10">
            <span className="font-serif font-bold text-[26px] text-champagne leading-none">monet</span>
            <span className="font-serif font-bold text-[26px] text-gold leading-none">iq</span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            {links.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`}
                className="font-heading text-[11px] tracking-[0.18em] uppercase text-body hover:text-champagne transition-colors duration-200">
                {link}
              </a>
            ))}
          </div>

          <a href="#contact" className="hidden md:inline-flex items-center gap-2 font-heading text-[11px] tracking-[0.18em] uppercase text-gold border border-gold/40 px-5 py-2.5 hover:border-gold hover:bg-gold hover:text-obsidian transition-all duration-300">
            Book a Call <ArrowUpRight size={12} />
          </a>

          <button className="md:hidden text-champagne" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
            <Menu size={24} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-obsidian flex flex-col"
          >
            <div className="flex justify-between items-center px-8 h-16 border-b border-border-dark">
              <span className="font-serif font-bold text-[26px] text-champagne leading-none">monet<span className="text-gold">iq</span></span>
              <button className="text-champagne" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col pt-16 px-8 gap-6">
              {links.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                  className="font-serif text-5xl text-champagne hover:text-gold transition-colors border-b border-border-dark pb-6"
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
const Hero = () => {
  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background image — no dark overlay, just subtle vignette */}
      <div className="absolute inset-0">
        <img src="/images/hero-bg.jpg" alt="" aria-hidden="true" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/60 to-obsidian/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"></div>
      </div>

      {/* Top-left label */}
      <div className="absolute top-28 left-8 md:left-12 z-10">
        <motion.span
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
          className="font-heading text-[10px] tracking-[0.3em] uppercase text-gold/80 block"
        >
          Digital Agency · Sarajevo
        </motion.span>
      </div>

      {/* Top-right year */}
      <div className="absolute top-28 right-8 md:right-12 z-10 hidden md:block">
        <motion.span
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
          className="font-heading text-[10px] tracking-[0.3em] uppercase text-body"
        >
          Est. 2024
        </motion.span>
      </div>

      {/* Main headline — left-aligned, massive */}
      <div className="absolute bottom-20 left-8 md:left-12 z-10 max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[clamp(64px,10vw,130px)] leading-[0.95] tracking-[-0.02em] text-champagne"
        >
          We make<br />
          brands<br />
          <span className="italic text-gold">grow.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.7 }}
          className="flex items-center gap-6 mt-10"
        >
          <a href="#contact"
            className="inline-flex items-center gap-3 font-heading text-[11px] tracking-[0.2em] uppercase bg-gold text-obsidian px-7 py-4 hover:bg-champagne transition-colors duration-300 font-bold">
            Start a Project <ArrowUpRight size={13} />
          </a>
          <a href="#services" className="font-heading text-[11px] tracking-[0.2em] uppercase text-champagne/70 hover:text-champagne transition-colors">
            See services →
          </a>
        </motion.div>
      </div>

      {/* Bottom-right discipline tags */}
      <div className="absolute bottom-20 right-8 md:right-12 z-10 hidden md:flex flex-col items-end gap-2">
        {['Web Design', 'Paid Ads', 'SEO'].map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1 + i * 0.1 }}
            className="font-heading text-[10px] tracking-[0.2em] uppercase text-body"
          >
            {s}
          </motion.span>
        ))}
      </div>
    </section>
  );
};

// ─── Marquee ─────────────────────────────────────────────────────────────────
const Marquee = () => {
  const items = ['Web Design', 'Meta Ads', 'Google Ads', 'SEO', 'Brand Identity', 'Ad Creatives'];
  return (
    <div className="border-y border-border-dark overflow-hidden py-3.5 bg-panel">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
        className="flex gap-0 whitespace-nowrap w-max"
      >
        {[...Array(3)].map((_, ri) => (
          <span key={ri} className="flex items-center">
            {items.map((item, i) => (
              <span key={i} className="flex items-center">
                <span className="font-heading text-[10px] tracking-[0.25em] uppercase text-body px-6">{item}</span>
                <span className="text-gold/40 text-xs">·</span>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

// ─── About ───────────────────────────────────────────────────────────────────
const FadeIn = ({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }} className={className}>
      {children}
    </motion.div>
  );
};

const About = () => {
  return (
    <section id="about" className="py-28 md:py-40 border-b border-border-dark">
      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        {/* Section label row */}
        <div className="flex items-center gap-4 mb-16 md:mb-24">
          <span className="font-heading text-[10px] tracking-[0.3em] uppercase text-gold">01 — About</span>
          <div className="h-px flex-1 bg-border-dark max-w-[120px]"></div>
        </div>

        <div className="grid md:grid-cols-12 gap-12 md:gap-0">
          {/* Left — big pull quote */}
          <FadeIn className="md:col-span-5 md:pr-16" delay={0}>
            <h2 className="font-serif text-[clamp(36px,4vw,56px)] leading-[1.05] tracking-[-0.01em] text-champagne">
              A results-driven studio for brands that need to{' '}
              <span className="italic text-gold">actually grow.</span>
            </h2>
          </FadeIn>

          {/* Right — dense facts + text */}
          <FadeIn className="md:col-span-7 md:pl-16 md:border-l border-border-dark flex flex-col justify-between gap-10" delay={0.15}>
            <div className="space-y-5 text-body leading-relaxed">
              <p>
                Based in Čengić Vila, Sarajevo — we work with businesses across Bosnia, the EU and the UK.
                Not a sprawling agency. A tight team that knows what it&apos;s doing.
              </p>
              <p>
                We combine sharp aesthetics with performance marketing that converts. Whether it&apos;s engineering a brand identity or scaling revenue through Meta and Google Ads, we measure everything.
              </p>
            </div>

            {/* Inline stat row */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border-dark">
              {[
                { n: '15+', l: 'Projects' },
                { n: 'EU & UK', l: 'Client markets' },
                { n: '3', l: 'Core services' },
              ].map(s => (
                <div key={s.l}>
                  <div className="font-serif text-3xl md:text-4xl text-champagne mb-1">{s.n}</div>
                  <div className="font-heading text-[10px] tracking-widest uppercase text-body">{s.l}</div>
                </div>
              ))}
            </div>

            <a href="#team"
              className="self-start inline-flex items-center gap-2 font-heading text-[11px] tracking-[0.18em] uppercase text-gold border-b border-gold/30 pb-0.5 hover:border-gold transition-colors">
              Meet the team <ArrowUpRight size={12} />
            </a>
          </FadeIn>
        </div>

        {/* Full-width image below */}
        <FadeIn delay={0.3} className="mt-16 md:mt-24">
          <div className="relative w-full aspect-[21/7] overflow-hidden">
            <img src="/images/about-team.jpg" alt="Monetiq team at work" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-obsidian/20"></div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

// ─── Services ─────────────────────────────────────────────────────────────────
const Services = () => {
  const [services, setServices] = useState<any[]>([]);
  const [openId, setOpenId] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => setServices(data));
  }, []);

  const fallback = [
    { id: 1, number: '01', title: 'Web Design & Development', description: 'Custom websites engineered for performance. We build experiences that convert visitors into clients — fast-loading, mobile-first, SEO-ready.' },
    { id: 2, number: '02', title: 'Meta & Instagram Ads', description: 'Paid social that actually makes money. Creative strategy, audience research, and relentless optimisation across Meta platforms.' },
    { id: 3, number: '03', title: 'Google Ads & SEO', description: 'Capture intent at the moment it matters. Search ads and organic optimisation that put you in front of buyers, not browsers.' },
    { id: 4, number: '04', title: 'Brand Identity', description: 'Logo, typography, colour systems, and brand guidelines. The visual language your business deserves.' },
    { id: 5, number: '05', title: 'Ad Creatives', description: 'Thumb-stopping static and motion ads. Copy, design, and production handled in-house.' },
  ];

  const list = services.length ? services : fallback;

  return (
    <section id="services" className="py-28 md:py-40 border-b border-border-dark">
      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        <div className="flex items-center gap-4 mb-16 md:mb-24">
          <span className="font-heading text-[10px] tracking-[0.3em] uppercase text-gold">02 — Services</span>
          <div className="h-px flex-1 bg-border-dark max-w-[120px]"></div>
          <span className="font-heading text-[10px] tracking-[0.18em] uppercase text-body hidden md:block">Built for growth</span>
        </div>

        <div className="divide-y divide-border-dark">
          {list.map((service, i) => (
            <FadeIn key={service.id} delay={i * 0.05}>
              <button
                className="w-full text-left py-7 md:py-9 group flex items-start md:items-center justify-between gap-6 cursor-pointer"
                onClick={() => setOpenId(openId === service.id ? null : service.id)}
              >
                <div className="flex items-start md:items-center gap-6 md:gap-10 flex-1">
                  <span className="font-heading text-[10px] tracking-[0.2em] text-body/50 shrink-0 mt-1 md:mt-0 w-6">{service.number || `0${i + 1}`}</span>
                  <h3 className="font-serif text-[clamp(22px,3vw,38px)] text-champagne group-hover:text-gold transition-colors duration-300 leading-tight">
                    {service.title}
                  </h3>
                </div>
                <div className={`shrink-0 w-8 h-8 border border-border-dark flex items-center justify-center text-gold transition-transform duration-300 ${openId === service.id ? 'rotate-45' : ''}`}>
                  <span className="text-lg leading-none">+</span>
                </div>
              </button>

              <AnimatePresence>
                {openId === service.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-9 pl-12 md:pl-16 grid md:grid-cols-2 gap-8 items-end">
                      <p className="text-body leading-relaxed">{service.description}</p>
                      <div className="flex md:justify-end">
                        <a href="#contact" className="inline-flex items-center gap-2 font-heading text-[11px] tracking-[0.18em] uppercase text-gold border-b border-gold/30 pb-0.5 hover:border-gold transition-colors">
                          Enquire about this <ArrowUpRight size={12} />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Process ─────────────────────────────────────────────────────────────────
const Process = () => {
  const steps = [
    { num: '01', title: 'Discovery Call', desc: '30 minutes. Free. We ask hard questions to understand what you actually need.' },
    { num: '02', title: 'Strategy & Build', desc: 'A clear plan, a fixed timeline, and a team that executes without hand-holding.' },
    { num: '03', title: 'Launch & Scale', desc: 'Go live. Measure everything. Optimise without stopping.' },
  ];

  return (
    <section className="py-28 md:py-40 border-b border-border-dark bg-panel">
      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        <div className="flex items-center gap-4 mb-16 md:mb-24">
          <span className="font-heading text-[10px] tracking-[0.3em] uppercase text-gold">03 — Process</span>
          <div className="h-px flex-1 bg-border-dark max-w-[120px]"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-border-dark">
          {steps.map((step, i) => (
            <FadeIn key={i} delay={i * 0.1} className="py-10 md:py-0 md:px-12 first:md:pl-0 last:md:pr-0">
              <div className="font-serif text-[80px] md:text-[100px] leading-none text-gold/10 mb-6 select-none">{step.num}</div>
              <h3 className="font-serif text-2xl md:text-3xl text-champagne mb-4">{step.title}</h3>
              <p className="text-body leading-relaxed text-sm md:text-base">{step.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Pricing ─────────────────────────────────────────────────────────────────
const Pricing = () => {
  const [pricing, setPricing] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/pricing')
      .then(res => res.json())
      .then(data => setPricing(data));
  }, []);

  const fallback = [
    { id: 1, title: 'Starter', price: 'From €800', type: 'one-off', features: ['5-page website', 'Mobile-first design', 'Basic SEO setup', '2 rounds of revisions'], featured: false },
    { id: 2, title: 'Growth', price: 'From €1,500', type: 'one-off + retainer', features: ['10-page website', 'Ad campaign setup', 'Monthly reporting', 'Dedicated account manager', 'Priority support'], featured: true },
    { id: 3, title: 'Scale', price: 'Custom', type: 'retainer', features: ['Full-stack digital presence', 'Ads management', 'SEO & content strategy', 'Brand identity', 'Quarterly strategy sessions'], featured: false },
  ];

  const list = pricing.length ? pricing : fallback;

  return (
    <section id="pricing" className="py-28 md:py-40 border-b border-border-dark">
      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        <div className="flex items-start justify-between mb-16 md:mb-24 flex-col md:flex-row gap-8">
          <div className="flex items-center gap-4">
            <span className="font-heading text-[10px] tracking-[0.3em] uppercase text-gold">04 — Pricing</span>
            <div className="h-px bg-border-dark w-[120px]"></div>
          </div>
          <p className="font-heading text-[11px] tracking-[0.1em] uppercase text-body max-w-xs md:text-right leading-relaxed">
            Transparent pricing. No hidden retainers. No surprises.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-border-dark">
          {list.map((plan, i) => (
            <FadeIn key={plan.id} delay={i * 0.1}
              className={`py-10 md:py-0 md:px-12 first:md:pl-0 last:md:pr-0 flex flex-col gap-8 ${plan.featured ? 'relative' : ''}`}
            >
              {plan.featured && (
                <div className="absolute top-0 md:-top-px left-0 md:left-12 h-[2px] w-20 bg-gold"></div>
              )}
              <div>
                <div className="font-heading text-[10px] tracking-[0.2em] uppercase text-body mb-4">{plan.title}</div>
                <div className="font-serif text-4xl md:text-5xl text-champagne leading-none">{plan.price}</div>
                {plan.type && <div className="font-heading text-[10px] tracking-widest uppercase text-gold/60 mt-2">{plan.type}</div>}
              </div>

              <ul className="space-y-3 flex-1">
                {plan.features.map((f: string, j: number) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-body">
                    <span className="text-gold mt-0.5 shrink-0">—</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a href="#contact"
                className={`inline-flex items-center gap-2 font-heading text-[11px] tracking-[0.18em] uppercase transition-colors self-start ${plan.featured ? 'text-gold border-b border-gold pb-0.5 hover:border-champagne hover:text-champagne' : 'text-body border-b border-border-dark pb-0.5 hover:text-champagne hover:border-champagne'}`}>
                Get started <ArrowUpRight size={12} />
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Team ─────────────────────────────────────────────────────────────────────
const Team = () => {
  const [team, setTeam] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/team')
      .then(res => res.json())
      .then(data => setTeam(data));
  }, []);

  const fallback = [
    { id: 1, name: 'Adnan H.', role: 'Founder & Creative Director', image: '/images/hero-bg.jpg', bio: 'Architect of the agency. Oversees every project from discovery to delivery.' },
    { id: 2, name: 'Lejla K.', role: 'Performance Marketing Lead', image: '/images/about-team.jpg', bio: 'Runs paid acquisition. Meta and Google certified, ruthlessly data-driven.' },
    { id: 3, name: 'Emir S.', role: 'Web Developer', image: '/images/process-bg.jpg', bio: 'Builds fast, accessible, and conversion-optimised websites from scratch.' },
  ];

  const list = team.length ? team : fallback;

  return (
    <section id="team" className="py-28 md:py-40 border-b border-border-dark bg-panel">
      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        <div className="flex items-center gap-4 mb-16 md:mb-24">
          <span className="font-heading text-[10px] tracking-[0.3em] uppercase text-gold">05 — Team</span>
          <div className="h-px flex-1 bg-border-dark max-w-[120px]"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-border-dark">
          {list.map((member, i) => (
            <FadeIn key={member.id} delay={i * 0.1} className="py-10 md:py-0 md:px-12 first:md:pl-0 last:md:pr-0">
              <div className="overflow-hidden mb-8 aspect-[4/5] bg-panel relative group">
                <img src={member.image} alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-obsidian/30 group-hover:bg-obsidian/10 transition-colors duration-500"></div>
              </div>
              <div className="font-heading text-[10px] tracking-[0.2em] uppercase text-gold mb-2">{member.role}</div>
              <h3 className="font-serif text-2xl md:text-3xl text-champagne mb-4">{member.name}</h3>
              <p className="text-body text-sm leading-relaxed">{member.bio}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── CTA Banner ───────────────────────────────────────────────────────────────
const CTABanner = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="border-b border-border-dark overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }}
        className="max-w-[1400px] mx-auto px-8 md:px-12 py-20 md:py-32 flex flex-col md:flex-row items-start md:items-end justify-between gap-10"
      >
        <h2 className="font-serif text-[clamp(40px,6vw,84px)] leading-[0.95] tracking-[-0.02em] text-champagne max-w-3xl">
          Ready to grow<br />
          <span className="italic text-gold">your business?</span>
        </h2>
        <div className="flex flex-col items-start md:items-end gap-4 shrink-0">
          <a href="#contact"
            className="inline-flex items-center gap-3 font-heading text-[11px] tracking-[0.2em] uppercase bg-gold text-obsidian px-7 py-4 hover:bg-champagne transition-colors duration-300 font-bold">
            Book a Free Call <ArrowUpRight size={13} />
          </a>
          <a href="mailto:hello@monetiq.agency" className="font-heading text-[11px] tracking-[0.1em] text-body hover:text-champagne transition-colors">
            hello@monetiq.agency
          </a>
        </div>
      </motion.div>
    </section>
  );
};

// ─── Contact ──────────────────────────────────────────────────────────────────
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', service: 'Web Design', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', service: 'Web Design', message: '' });
        setTimeout(() => setStatus(''), 6000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="border-b border-border-dark">
      <div className="max-w-[1400px] mx-auto px-8 md:px-12 py-28 md:py-40">
        <div className="flex items-center gap-4 mb-16 md:mb-24">
          <span className="font-heading text-[10px] tracking-[0.3em] uppercase text-gold">06 — Contact</span>
          <div className="h-px flex-1 bg-border-dark max-w-[120px]"></div>
        </div>

        <div className="grid md:grid-cols-12 gap-12 md:gap-0">
          {/* Left — form */}
          <div className="md:col-span-7 md:pr-16">
            <h2 className="font-serif text-[clamp(32px,4vw,56px)] text-champagne mb-12 leading-tight">
              Let&apos;s work<br /><span className="italic text-gold">together.</span>
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <input type="text" placeholder="Your Name" required
                  className="bg-transparent border border-border-dark px-5 py-4 text-champagne placeholder-body/50 focus:outline-none focus:border-gold transition-colors text-sm w-full"
                  value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                <input type="email" placeholder="Email Address" required
                  className="bg-transparent border border-border-dark px-5 py-4 text-champagne placeholder-body/50 focus:outline-none focus:border-gold transition-colors text-sm w-full"
                  value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <select className="w-full bg-transparent border border-border-dark px-5 py-4 text-champagne focus:outline-none focus:border-gold transition-colors text-sm appearance-none"
                value={formData.service} onChange={e => setFormData({ ...formData, service: e.target.value })}>
                {['Web Design', 'Meta Ads', 'Google Ads', 'SEO', 'Brand Identity', 'Ad Creatives', 'Other / Custom'].map(o => (
                  <option key={o} className="bg-obsidian">{o}</option>
                ))}
              </select>
              <textarea placeholder="Tell us about your project" required rows={5}
                className="w-full bg-transparent border border-border-dark px-5 py-4 text-champagne placeholder-body/50 focus:outline-none focus:border-gold transition-colors resize-none text-sm"
                value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}></textarea>
              <button type="submit" disabled={status === 'sending'}
                className="w-full py-4 bg-gold text-obsidian font-heading font-bold text-[11px] tracking-[0.2em] uppercase hover:bg-champagne transition-colors disabled:opacity-50 flex items-center justify-center gap-3">
                {status === 'sending' ? 'Sending…' : <>Send Message <ArrowUpRight size={13} /></>}
              </button>
              {status === 'success' && <p className="text-[11px] tracking-wider uppercase font-heading text-gold/80">Message sent. We&apos;ll be in touch within 24 hours.</p>}
              {status === 'error' && <p className="text-[11px] tracking-wider uppercase font-heading text-red-400">Something went wrong. Email us directly.</p>}
            </form>
          </div>

          {/* Right — contact info */}
          <div className="md:col-span-5 md:pl-16 md:border-l border-border-dark flex flex-col justify-between gap-10 pt-4">
            <div className="space-y-10">
              <div>
                <div className="font-heading text-[10px] tracking-[0.3em] uppercase text-body mb-3">Location</div>
                <p className="text-champagne">Čengić Vila, Sarajevo<br />Bosnia & Herzegovina</p>
              </div>
              <div>
                <div className="font-heading text-[10px] tracking-[0.3em] uppercase text-body mb-3">Email</div>
                <a href="mailto:hello@monetiq.agency" className="text-champagne hover:text-gold transition-colors">hello@monetiq.agency</a>
              </div>
              <div>
                <div className="font-heading text-[10px] tracking-[0.3em] uppercase text-body mb-3">Response time</div>
                <p className="text-champagne">Within 24 hours</p>
              </div>
              <div>
                <div className="font-heading text-[10px] tracking-[0.3em] uppercase text-body mb-3">Follow</div>
                <div className="flex gap-4">
                  <a href="#" aria-label="Instagram" className="font-heading text-[10px] tracking-[0.18em] uppercase text-gold hover:text-champagne transition-colors flex items-center gap-1.5">
                    <Instagram size={13} /> Instagram
                  </a>
                  <a href="#" aria-label="LinkedIn" className="font-heading text-[10px] tracking-[0.18em] uppercase text-gold hover:text-champagne transition-colors flex items-center gap-1.5">
                    <Linkedin size={13} /> LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="hidden md:block">
              <MapPin size={16} className="text-gold/30 mb-2" />
              <p className="text-body text-xs leading-relaxed">Sarajevo, capital of Bosnia & Herzegovina.<br />Working remotely across the EU and UK.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = () => {
  return (
    <footer className="bg-panel">
      <div className="max-w-[1400px] mx-auto px-8 md:px-12 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <a href="#" className="flex items-center gap-0">
          <span className="font-serif font-bold text-[22px] text-champagne leading-none">monet</span>
          <span className="font-serif font-bold text-[22px] text-gold leading-none">iq</span>
        </a>

        <nav className="flex flex-wrap gap-6 md:gap-10">
          {['About', 'Services', 'Pricing', 'Team', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="font-heading text-[10px] tracking-[0.2em] uppercase text-body hover:text-champagne transition-colors">
              {link}
            </a>
          ))}
        </nav>

        <p className="font-heading text-[10px] tracking-[0.1em] text-body/50">
          © 2026 Monetiq · Sarajevo
        </p>
      </div>
    </footer>
  );
};

// ─── App ──────────────────────────────────────────────────────────────────────
function App() {
  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Process />
      <Pricing />
      <Team />
      <CTABanner />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
