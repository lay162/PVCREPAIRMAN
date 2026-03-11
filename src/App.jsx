import React, { useState } from 'react';
import {
  Wrench,
  ShieldCheck,
  Clock,
  MapPin,
  Star,
  Camera,
  Phone,
  Mail,
  Menu,
  X,
  CheckCircle2,
  Zap,
  ArrowRight,
  Facebook,
} from 'lucide-react';

// --- Configuration & SEO Keywords ---
const BUSINESS_NAME = 'The PVC Repair Man';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=100088601949939&locale=en_GB';
const PRIMARY_AREAS = ['Merseyside', 'Wirral', 'Liverpool', 'Birkenhead', 'Wallasey', 'St Helens', 'Southport'];
const SERVICES = [
  { title: 'Window Repair', desc: 'Hinges, handles, and locks for all uPVC windows.', keywords: 'broken window hinge, window handle replacement' },
  { title: 'Door Realignment', desc: 'Stop sticking doors and draughts with precision leveling.', keywords: 'uPVC door adjustment, drop door repair' },
  { title: 'Locksmith Services', desc: 'Anti-snap cylinder upgrades and emergency entry.', keywords: 'emergency locksmith, lock replacement' },
  { title: 'Misted Glass', desc: 'Replacement of foggy or broken double-glazed units.', keywords: 'misted double glazing, cloudy windows' },
  { title: 'Hinge & Seal', desc: 'Eliminating draughts and improving energy efficiency.', keywords: 'draughty window seal, uPVC gasket repair' },
];

const REVIEWS = [
  { name: 'Samantha Lillian', date: '6 February', text: 'The guys were incredible. Punctual, polite and tidy. Transparent upfront about costs. 100% use again!', stars: 5 },
  { name: 'Connor Sumner', date: '5 February', text: 'Highly recommend for any uPVC repairs in Wallasey. Fast and professional.', stars: 5 },
];

// --- Assets (in public folder) ---
const LOGO_SRC = '/pvcrepair-logo.jpg';
const BEFORE_AFTER = [
  { before: '/BROKEN-FRAME-WINDOW.jpg', after: '/REPAIRED%20WINDOW.jpg', title: 'Window Hinge Restoration' },
  { before: '/WINDOW-FRAMING.jpg', after: '/WINDOW-HINGES.jpg', title: 'Mechanism Replacement' },
];

const SERVICE_ICONS = [Wrench, ShieldCheck, MapPin, Clock, ShieldCheck];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', area: '', issue: '', photos: null });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect + window.scrollY - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log('Lead Captured:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const updateForm = (field, value) => setFormData((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group" onClick={() => scrollTo('hero')}>
              <div className="h-10 w-10 sm:h-14 sm:w-14 rounded-full overflow-hidden border-2 border-blue-600 shadow-sm transition-transform group-hover:scale-105">
                <img src={LOGO_SRC} alt="The PVC Repair Man logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm sm:text-xl font-black tracking-tight text-blue-900 leading-none">
                  THE PVC <span className="text-red-600">REPAIR</span> MAN
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-500 tracking-widest uppercase">Merseyside & Wirral</span>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              <button onClick={() => scrollTo('services')} className="font-bold text-slate-600 hover:text-blue-600 transition-colors">Services</button>
              <button onClick={() => scrollTo('work')} className="font-bold text-slate-600 hover:text-blue-600 transition-colors">Our Work</button>
              <button onClick={() => scrollTo('reviews')} className="font-bold text-slate-600 hover:text-blue-600 transition-colors">Reviews</button>
              <div className="h-6 w-px bg-slate-200" />
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-all hover:scale-110" title="Follow us on Facebook">
                <Facebook size={22} fill="currentColor" className="fill-transparent hover:fill-blue-600" />
              </a>
              <button onClick={() => scrollTo('quote')} className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-black hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all transform hover:-translate-y-0.5 active:translate-y-0">
                GET A QUOTE
              </button>
            </div>

            <div className="lg:hidden flex items-center gap-3">
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="p-2 text-blue-600" aria-label="Facebook">
                <Facebook size={24} />
              </a>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600 rounded-lg bg-slate-100" aria-label="Toggle Menu">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 p-4 space-y-3 animate-in fade-in slide-in-from-top-2">
            <button onClick={() => scrollTo('services')} className="block w-full text-left p-4 font-bold text-lg text-slate-700 bg-slate-50 rounded-xl">Our Services</button>
            <button onClick={() => scrollTo('work')} className="block w-full text-left p-4 font-bold text-lg text-slate-700 bg-slate-50 rounded-xl">Before & After</button>
            <button onClick={() => scrollTo('reviews')} className="block w-full text-left p-4 font-bold text-lg text-slate-700 bg-slate-50 rounded-xl">Customer Reviews</button>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between w-full p-4 font-bold text-lg text-blue-600 bg-blue-50 rounded-xl">
              Follow Our Facebook <Facebook size={20} />
            </a>
            <button onClick={() => scrollTo('quote')} className="block w-full text-center bg-blue-600 text-white p-5 rounded-2xl font-black shadow-lg">REQUEST QUOTE NOW</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-8 pb-16 md:pt-16 md:pb-24 lg:pt-24 lg:pb-32 bg-gradient-to-br from-blue-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-100 text-blue-700 rounded-full text-xs sm:text-sm font-black mb-6 animate-bounce">
                <Zap size={14} className="sm:size-4" /> 2026 TOP RATED uPVC SPECIALIST
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 leading-[1.1] mb-6">
                Repair Your Windows, <br className="hidden sm:block" />
                <span className="text-blue-600">Save Your Money.</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-8 sm:mb-10 max-w-2xl mx-auto lg:mx-0 font-medium">
                Don&apos;t get talked into expensive new windows. We specialize in fixing hinges, locks, and misted glass across <strong> Merseyside & The Wirral</strong>. Professional service, guaranteed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button onClick={() => scrollTo('quote')} className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-lg hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all flex items-center justify-center gap-3 active:scale-95">
                  <Camera size={22} /> GET FREE QUOTE
                </button>
                <a href="tel:01234567890" className="w-full sm:w-auto bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-2xl font-black text-lg hover:border-blue-600 transition-all flex items-center justify-center gap-3 active:scale-95 shadow-sm">
                  <Phone size={22} /> CALL US NOW
                </a>
              </div>
              <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-slate-500 font-bold text-sm">
                <div className="flex items-center justify-center lg:justify-start gap-2"><CheckCircle2 size={18} className="text-green-500 shrink-0" /> Fully Insured</div>
                <div className="flex items-center justify-center lg:justify-start gap-2"><CheckCircle2 size={18} className="text-green-500 shrink-0" /> No Call Out Fee</div>
                <div className="flex items-center justify-center lg:justify-start gap-2"><CheckCircle2 size={18} className="text-green-500 shrink-0" /> 12 Month Parts Warranty</div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative mt-8 lg:mt-0 max-w-lg lg:max-w-none">
              <div className="relative rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white sm:rotate-2 hover:rotate-0 transition-transform duration-700 aspect-[4/5] lg:aspect-square">
                <img src="/REPAIRED%20WINDOW.jpg" alt="uPVC Window Repair Merseyside" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 text-white">
                  <p className="font-black text-xl sm:text-2xl italic">&quot;Saved me £400 on a new window!&quot;</p>
                  <p className="text-slate-300 font-bold mt-2">— Local Wallasey Customer</p>
                </div>
              </div>
              <div className="absolute -top-6 -right-4 sm:-right-8 bg-red-600 text-white p-4 sm:p-6 rounded-2xl shadow-2xl -rotate-12 animate-pulse z-20">
                <p className="text-[10px] sm:text-xs uppercase font-black">Typical Saving</p>
                <p className="text-2xl sm:text-4xl font-black leading-none">£300+</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mb-4">Expert Repairs</h2>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium text-base sm:text-lg">If it&apos;s uPVC or Composite, we fix it. Using only high-grade, long-lasting industrial parts.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[i] || Wrench;
              return (
                <div key={s.title} className="group p-6 sm:p-8 bg-slate-50 rounded-3xl hover:bg-blue-600 transition-all duration-300 transform hover:-translate-y-2">
                  <div className="h-12 w-12 sm:h-14 sm:w-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black mb-3 text-slate-900 group-hover:text-white">{s.title}</h3>
                  <p className="text-slate-600 group-hover:text-blue-50 transition-colors leading-relaxed font-medium">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Before & After Gallery */}
      <section id="work" className="py-20 md:py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-5xl font-black mb-4">Proven Results.</h2>
              <p className="text-slate-400 font-medium">We don&apos;t just talk — we deliver. See the difference our specialist tools and techniques make.</p>
            </div>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all text-sm sm:text-base">
              SEE MORE ON FACEBOOK <Facebook size={18} />
            </a>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16">
            {BEFORE_AFTER.map((item) => (
              <div key={item.title} className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 space-y-2">
                    <span className="text-[10px] uppercase font-black text-slate-500 tracking-widest block">Before Repair</span>
                    <div className="rounded-2xl overflow-hidden aspect-video border border-slate-700 bg-slate-800">
                      <img src={item.before} alt="Before PVC Repair" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <span className="text-[10px] uppercase font-black text-blue-400 tracking-widest block">After Specialist Service</span>
                    <div className="rounded-2xl overflow-hidden aspect-video border-2 border-blue-500 shadow-2xl shadow-blue-500/30">
                      <img src={item.after} alt="After PVC Repair" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
                <h4 className="text-lg sm:text-xl font-black text-center text-slate-200">{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mb-4">What Our Customers Say</h2>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium text-base sm:text-lg">Real feedback from Merseyside & Wirral.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {REVIEWS.map((r) => (
              <div key={r.name} className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-100">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 font-medium mb-4">&quot;{r.text}&quot;</p>
                <p className="font-black text-slate-900">{r.name}</p>
                <p className="text-slate-500 text-sm font-bold">{r.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="quote" className="py-20 md:py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 md:p-12 shadow-2xl">
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-4">Fast Photo Quote</h2>
              <p className="text-slate-500 font-bold px-4">Attach a photo and we&apos;ll send a price back within 15 mins during work hours.</p>
            </div>
            {isSubmitted ? (
              <div className="py-16 text-center">
                <div className="h-16 w-16 sm:h-20 sm:w-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">Lead Received!</h3>
                <p className="text-slate-500 font-bold">The PVC Repair Man will be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <input
                  required
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all font-bold"
                  value={formData.name}
                  onChange={(e) => updateForm('name', e.target.value)}
                />
                <input
                  required
                  type="tel"
                  placeholder="Best Phone Number"
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all font-bold"
                  value={formData.phone}
                  onChange={(e) => updateForm('phone', e.target.value)}
                />
                <select
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all font-bold cursor-pointer"
                  value={formData.area}
                  onChange={(e) => updateForm('area', e.target.value)}
                >
                  <option value="">Select Your Area...</option>
                  {PRIMARY_AREAS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
                <select
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all font-bold cursor-pointer"
                  value={formData.issue}
                  onChange={(e) => updateForm('issue', e.target.value)}
                >
                  <option value="">What&apos;s the issue?</option>
                  {SERVICES.map((s) => (
                    <option key={s.title} value={s.title}>{s.title}</option>
                  ))}
                  <option value="Other">Emergency / Lock Issue</option>
                </select>
                <div className="md:col-span-2">
                  <label htmlFor="photo-upload" className="block border-2 border-dashed border-slate-200 rounded-3xl p-6 sm:p-10 text-center hover:border-blue-400 transition-colors bg-slate-50 relative group cursor-pointer">
                    <input
                      type="file"
                      id="photo-upload"
                      accept="image/*"
                      className="absolute inset-0 opacity-0 w-0 h-0 overflow-hidden"
                      onChange={(e) => updateForm('photos', e.target.files?.[0] ?? null)}
                    />
                    <Camera className="mx-auto text-blue-500 mb-4 group-hover:scale-110 transition-transform" size={40} />
                    <p className="font-black text-slate-700 text-lg">UPLOAD PHOTO OF DAMAGE</p>
                    <p className="text-xs text-slate-400 mt-1 uppercase font-bold tracking-widest">Help us quote you instantly</p>
                  </label>
                </div>
                <button type="submit" className="md:col-span-2 bg-slate-900 text-white p-5 rounded-2xl font-black text-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 mt-4 shadow-xl active:scale-95">
                  SEND QUOTE REQUEST <ArrowRight size={24} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 pt-16 sm:pt-20 pb-10 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-blue-600">
                  <img src={LOGO_SRC} alt="Logo" className="w-full h-full object-cover" />
                </div>
                <span className="text-xl font-black text-white uppercase tracking-tighter">The PVC Repair Man</span>
              </div>
              <p className="text-slate-400 max-w-sm mb-8 font-medium leading-relaxed">
                Expert repairs for all uPVC windows and doors across Merseyside. We save our customers an average of £300 vs full replacement costs.
              </p>
              <div className="flex gap-4">
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition-all shadow-lg" aria-label="Facebook">
                  <Facebook size={24} />
                </a>
                <a href="tel:01234567890" className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition-all shadow-lg" aria-label="Call">
                  <Phone size={24} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-black text-white uppercase tracking-widest text-sm mb-8">Service Areas</h4>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-slate-400 font-bold text-sm">
                {PRIMARY_AREAS.map((a) => (
                  <li key={a} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />{a}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-black text-white uppercase tracking-widest text-sm mb-8">Get In Touch</h4>
              <ul className="space-y-4 text-slate-400 font-bold text-sm">
                <li className="flex items-center gap-3"><Phone size={18} className="text-blue-500 shrink-0" /> 01234 567 890</li>
                <li className="flex items-center gap-3"><Mail size={18} className="text-blue-500 shrink-0" /> hello@pvcrepairman.co.uk</li>
                <li className="flex items-center gap-3"><Facebook size={18} className="text-blue-500 shrink-0" /> Visit Our Facebook</li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] sm:text-xs text-slate-500 font-black uppercase tracking-widest">
            <p>© 2026 {BUSINESS_NAME}. TRADING AS PVC SPECIALIST SERVICES.</p>
            <div className="flex gap-8">
              <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
              <span className="hover:text-white cursor-pointer transition-colors">Cookies</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating CTA (Mobile) */}
      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-xl p-3 border-t border-slate-200 lg:hidden z-50 flex gap-2">
        <a href="tel:01234567890" className="flex-1 bg-slate-900 text-white rounded-xl py-4 font-black flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-transform">
          <Phone size={20} /> CALL NOW
        </a>
        <button type="button" onClick={() => scrollTo('quote')} className="flex-1 bg-blue-600 text-white rounded-xl py-4 font-black flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-transform">
          <Camera size={20} /> GET QUOTE
        </button>
      </div>
    </div>
  );
}
