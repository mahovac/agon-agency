import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X, MapPin, Mail, Clock, Instagram, Linkedin } from 'lucide-react';

// Components
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Home', 'About', 'Services', 'Pricing', 'Team', 'Contact'];

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-obsidian/95 backdrop-blur-md border-b border-border-dark py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-0.5">
            <span className="font-serif font-bold text-[28px] text-champagne leading-none">monet</span>
            <span className="font-serif font-bold text-[28px] text-gold leading-none">iq</span>
          </a>
          
          <div className="hidden md:flex items-center gap-8">
            {links.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="font-heading font-semibold text-[13px] tracking-wider uppercase text-body hover:text-gold transition-colors duration-300">
                {link}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a href="#contact" className="px-6 py-2.5 border border-gold text-gold font-heading font-semibold text-[13px] tracking-wider uppercase hover:bg-gold hover:text-obsidian transition-all duration-300">
              Book a Free Call
            </a>
          </div>

          <button className="md:hidden text-gold" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-obsidian flex flex-col items-center justify-center"
          >
            <button className="absolute top-6 right-6 text-gold" onClick={() => setMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col items-center gap-8">
              {links.map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="font-serif text-4xl text-champagne hover:text-gold transition-colors">
                  {link}
                </a>
              ))}
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="mt-8 px-8 py-4 border border-gold text-gold font-heading font-semibold text-sm tracking-wider uppercase">
                Book a Free Call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/images/hero-bg.jpg" alt="Agency background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-obsidian/70"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-gold font-heading font-bold text-[12px] tracking-[0.25em] uppercase mb-6 block"
        >
          Digital Agency · Sarajevo
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="text-6xl md:text-[80px] leading-[1.1] mb-6"
        >
          <span className="block">We make</span>
          <span className="block">brands</span>
          <span className="block">grow<span className="text-gold">.</span></span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="font-heading font-light text-champagne text-lg md:text-xl tracking-[0.1em] mb-10"
        >
          Web design · Paid ads · SEO
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a href="#contact" className="px-8 py-4 bg-gold text-obsidian font-heading font-bold text-[13px] tracking-wider uppercase hover:bg-champagne transition-colors duration-300">
            Start a Project
          </a>
          <a href="#services" className="px-8 py-4 border border-gold text-gold font-heading font-bold text-[13px] tracking-wider uppercase hover:bg-gold hover:text-obsidian transition-all duration-300">
            View Services
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const Marquee = () => {
  return (
    <div className="bg-panel py-4 border-y border-border-dark overflow-hidden flex whitespace-nowrap">
      <motion.div 
        animate={{ x: [0, -1035] }} transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
        className="flex gap-8 items-center"
      >
        {[...Array(4)].map((_, i) => (
          <span key={i} className="text-gold font-heading font-bold text-sm tracking-[0.2em] uppercase shrink-0">
            WEB DESIGN · META ADS · GOOGLE ADS · SEO · BRAND IDENTITY · AD CREATIVES · 
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-gold font-heading font-bold text-[12px] tracking-[0.2em] uppercase mb-4 block">About Us</span>
          <h2 className="text-4xl md:text-5xl leading-tight mb-8">A results-driven agency built for growth.</h2>
          <div className="space-y-6 text-lg">
            <p>
              Based in the heart of Sarajevo, Monetiq is a premium digital agency dedicated to elevating brands across Bosnia, the EU, and the UK. We don't just build websites; we engineer digital experiences that convert.
            </p>
            <p>
              Our approach combines high-end aesthetics with data-driven performance marketing. Whether it's crafting a luxury brand identity or scaling your revenue through targeted Meta and Google Ads, we deliver measurable results.
            </p>
          </div>
          <a href="#team" className="inline-block mt-10 px-8 py-4 border border-gold text-gold font-heading font-bold text-[13px] tracking-wider uppercase hover:bg-gold hover:text-obsidian transition-all duration-300">
            Meet the Team
          </a>
        </div>
        <div className="relative">
          <div className="absolute -top-4 -right-4 w-full h-full border-t-2 border-r-2 border-gold/30 z-0"></div>
          <img src="/images/about-team.jpg" alt="Monetiq Team" className="relative z-10 w-full h-auto object-cover rounded-sm" />
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => {
        setServices(data);
        setLoading(false);
      });
  }, []);

  return (
    <section id="services" className="py-24 md:py-32 bg-obsidian border-t border-border-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-heading font-bold text-[12px] tracking-[0.2em] uppercase mb-4 block">What We Do</span>
          <h2 className="text-4xl md:text-5xl">Services Built for Growth</h2>
        </div>

        {loading ? (
          <div className="flex justify-center"><div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin"></div></div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <motion.div 
                key={service.id}
                whileHover={{ y: -6 }}
                className="bg-panel border-l-[3px] border-gold p-8 relative group hover:box-glow transition-all duration-300"
              >
                <div className="absolute top-6 right-6 text-gold/20 font-serif text-5xl font-bold transition-colors group-hover:text-gold/40">
                  {service.number}
                </div>
                <div className="mb-6 h-32 overflow-hidden rounded-sm">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 group-hover:opacity-100" />
                </div>
                <h3 className="text-2xl mb-4">{service.title}</h3>
                <p className="mb-8 min-h-[60px]">{service.description}</p>
                <a href="#contact" className="inline-flex items-center text-gold font-heading uppercase text-xs tracking-wider font-bold hover:text-champagne transition-colors">
                  Learn more <ArrowRight size={14} className="ml-2" />
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const Process = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/images/process-bg.jpg" alt="Process" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-obsidian/85"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-gold font-heading font-bold text-[12px] tracking-[0.2em] uppercase mb-4 block">How It Works</span>
          <h2 className="text-4xl md:text-5xl">Simple. Fast. Effective.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[1px] bg-gold/20 z-0"></div>
          
          {[
            { num: '01', title: 'Discovery Call', desc: '30 min, free, no obligation' },
            { num: '02', title: 'Strategy & Build', desc: 'Clear plan, fast delivery' },
            { num: '03', title: 'Launch & Scale', desc: 'Go live, optimise, grow' }
          ].map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-panel border border-gold/30 flex items-center justify-center mb-8 relative overflow-hidden group">
                <span className="font-serif text-5xl text-gold/30 group-hover:text-gold transition-colors">{step.num}</span>
              </div>
              <h3 className="text-2xl mb-2">{step.title}</h3>
              <p className="text-body">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  return (
    <section className="relative py-24 border-y border-border-dark">
      <div className="absolute inset-0 z-0">
        <img src="/images/results-dashboard.jpg" alt="Dashboard" className="w-full h-full object-cover grayscale opacity-20" />
        <div className="absolute inset-0 bg-obsidian/90"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
        {[
          { num: '15+', label: 'Projects Delivered' },
          { num: '3', label: 'Core Services' },
          { num: 'EU & UK', label: 'Clients' },
          { num: '100%', label: 'Satisfaction' }
        ].map((stat, i) => (
          <div key={i}>
            <div className="font-serif text-5xl md:text-6xl text-gold mb-2">{stat.num}</div>
            <div className="font-heading text-xs tracking-widest text-champagne uppercase">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="relative py-32 text-center">
      <div className="absolute inset-0 z-0">
        <img src="/images/cta-bg.jpg" alt="CTA Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-obsidian/80"></div>
      </div>
      
      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <h2 className="text-4xl md:text-[48px] leading-tight mb-6">Ready to grow your business?</h2>
        <p className="text-xl mb-10 text-body">Book a free 30-minute discovery call. No commitment.</p>
        <a href="#contact" className="inline-block px-10 py-5 bg-gold text-obsidian font-heading font-bold text-sm tracking-wider uppercase hover:bg-champagne transition-colors duration-300 mb-6">
          Book a Free Call →
        </a>
        <div>
          <a href="mailto:hello@monetiq.agency" className="text-gold text-sm hover:text-champagne transition-colors">hello@monetiq.agency</a>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const [pricing, setPricing] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/pricing')
      .then(res => res.json())
      .then(data => {
        setPricing(data);
        setLoading(false);
      });
  }, []);

  return (
    <section id="pricing" className="py-24 md:py-32 bg-obsidian border-t border-border-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-heading font-bold text-[12px] tracking-[0.2em] uppercase mb-4 block">Pricing</span>
          <h2 className="text-4xl md:text-5xl">Transparent. No hidden fees.</h2>
        </div>

        {loading ? (
          <div className="flex justify-center"><div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin"></div></div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricing.map((plan) => (
              <motion.div 
                key={plan.id}
                whileHover={{ y: -6 }}
                className={`bg-panel p-8 relative flex flex-col transition-all duration-300 ${plan.featured ? 'border border-gold box-glow' : 'border border-border-dark'}`}
              >
                {plan.featured && (
                  <div className="absolute top-0 right-0 bg-gold text-obsidian text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                    {plan.id === 2 ? 'Featured' : 'Best Value'}
                  </div>
                )}
                <h3 className="text-2xl mb-2">{plan.title}</h3>
                <div className="mb-6 pb-6 border-b border-border-dark">
                  <span className="text-champagne text-xl">{plan.price}</span>
                  {plan.type && <span className="text-sm ml-2">{plan.type}</span>}
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature: string, i: number) => (
                    <li key={i} className="flex items-start text-sm">
                      <span className="text-gold mr-3 mt-1">✦</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`text-center py-3 font-heading text-xs tracking-wider uppercase font-bold transition-colors ${plan.featured ? 'bg-gold text-obsidian hover:bg-champagne' : 'border border-gold text-gold hover:bg-gold hover:text-obsidian'}`}>
                  Select Plan
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const Team = () => {
  const [team, setTeam] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/team')
      .then(res => res.json())
      .then(data => {
        setTeam(data);
        setLoading(false);
      });
  }, []);

  return (
    <section id="team" className="py-24 md:py-32 bg-panel">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-heading font-bold text-[12px] tracking-[0.2em] uppercase mb-4 block">The Team</span>
          <h2 className="text-4xl md:text-5xl">Meet Monetiq</h2>
        </div>

        {loading ? (
          <div className="flex justify-center"><div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin"></div></div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <motion.div 
                key={member.id}
                whileHover={{ y: -6 }}
                className="group cursor-pointer"
              >
                <div className="mb-6 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/10 transition-colors duration-500 z-10"></div>
                  <img src={member.image} alt={member.name} className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-all duration-700" />
                </div>
                <h3 className="text-2xl mb-1">{member.name}</h3>
                <div className="text-gold font-heading text-xs tracking-widest uppercase mb-4">{member.role}</div>
                <p className="text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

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
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="border-t border-border-dark">
      <div className="grid md:grid-cols-2 min-h-[800px]">
        <div className="py-24 md:py-32 px-6 md:px-16 lg:px-24 bg-obsidian flex flex-col justify-center">
          <span className="text-gold font-heading font-bold text-[12px] tracking-[0.2em] uppercase mb-4 block">Contact</span>
          <h2 className="text-4xl md:text-5xl mb-12">Let's Work Together</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input type="text" placeholder="Your Name" required className="w-full bg-panel border border-border-dark px-4 py-4 focus:outline-none focus:border-gold transition-colors text-champagne"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <input type="email" placeholder="Email Address" required className="w-full bg-panel border border-border-dark px-4 py-4 focus:outline-none focus:border-gold transition-colors text-champagne"
                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div>
              <select className="w-full bg-panel border border-border-dark px-4 py-4 focus:outline-none focus:border-gold transition-colors text-champagne appearance-none"
                value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})}>
                <option>Web Design</option>
                <option>Meta Ads</option>
                <option>Google Ads</option>
                <option>SEO</option>
                <option>Brand Identity</option>
                <option>Ad Creatives</option>
                <option>Other / Custom</option>
              </select>
            </div>
            <div>
              <textarea placeholder="Tell us about your project" required rows={4} className="w-full bg-panel border border-border-dark px-4 py-4 focus:outline-none focus:border-gold transition-colors text-champagne resize-none"
                value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
            </div>
            <button type="submit" disabled={status === 'sending'} className="w-full py-4 bg-gold text-obsidian font-heading font-bold text-sm tracking-wider uppercase hover:bg-champagne transition-colors disabled:opacity-50">
              {status === 'sending' ? 'Sending...' : 'Send Message →'}
            </button>
            {status === 'success' && <p className="text-green-500 text-sm mt-2">Message sent successfully. We'll be in touch soon.</p>}
            {status === 'error' && <p className="text-red-500 text-sm mt-2">Failed to send. Please try again or email us directly.</p>}
          </form>
        </div>
        
        <div className="relative py-24 md:py-32 px-6 md:px-16 lg:px-24 flex flex-col justify-center">
          <div className="absolute inset-0 z-0">
            <img src="/images/contact-bg.jpg" alt="Office" className="w-full h-full object-cover grayscale opacity-30" />
            <div className="absolute inset-0 bg-obsidian/80"></div>
          </div>
          
          <div className="relative z-10 space-y-12">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center shrink-0 text-gold">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-champagne font-heading font-bold uppercase tracking-widest text-xs mb-2">Location</h4>
                <p className="text-lg">Čengić Vila, Sarajevo<br/>Bosnia & Herzegovina</p>
              </div>
            </div>
            
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center shrink-0 text-gold">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-champagne font-heading font-bold uppercase tracking-widest text-xs mb-2">Email</h4>
                <a href="mailto:hello@monetiq.agency" className="text-lg hover:text-gold transition-colors">hello@monetiq.agency</a>
              </div>
            </div>
            
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center shrink-0 text-gold">
                <Clock size={20} />
              </div>
              <div>
                <h4 className="text-champagne font-heading font-bold uppercase tracking-widest text-xs mb-2">Response Time</h4>
                <p className="text-lg">Within 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-obsidian border-t border-border-dark pt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 mb-16">
        <div>
          <a href="#" className="flex items-center gap-0.5 mb-6 inline-block">
            <span className="font-serif font-bold text-[32px] text-champagne leading-none">monet</span>
            <span className="font-serif font-bold text-[32px] text-gold leading-none">iq</span>
          </a>
          <p className="mb-8 max-w-sm">A premium digital agency delivering high-end web design and performance marketing.</p>
          <a href="#contact" className="inline-block px-6 py-3 border border-gold text-gold font-heading font-semibold text-[11px] tracking-wider uppercase hover:bg-gold hover:text-obsidian transition-all duration-300">
            Book a Free Call
          </a>
        </div>
        
        <div>
          <h4 className="text-champagne font-heading font-bold uppercase tracking-widest text-xs mb-6">Contact</h4>
          <p className="mb-2">Čengić Vila, Sarajevo</p>
          <p className="mb-6">Bosnia & Herzegovina</p>
          <a href="mailto:hello@monetiq.agency" className="block text-gold hover:text-champagne transition-colors mb-6">hello@monetiq.agency</a>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center text-gold hover:border-gold transition-colors"><Instagram size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center text-gold hover:border-gold transition-colors"><Linkedin size={18} /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-champagne font-heading font-bold uppercase tracking-widest text-xs mb-6">Services</h4>
          <ul className="space-y-3">
            {['Web Design', 'Meta Ads', 'Google Ads', 'SEO', 'Brand Identity', 'Ad Creatives'].map(s => (
              <li key={s}><a href="#services" className="hover:text-gold transition-colors">{s}</a></li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="bg-panel py-6 border-t border-border-dark text-center">
        <p className="text-xs tracking-wider">© 2026 Monetiq Digital Agency · Sarajevo, Bosnia & Herzegovina</p>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Process />
      <Stats />
      <CTA />
      <Pricing />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;