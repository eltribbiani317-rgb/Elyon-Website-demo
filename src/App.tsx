/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Phone, 
  MessageSquare, 
  Menu, 
  X,
  Search,
  Filter,
  ArrowRight,
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { PROPERTIES, Property } from './constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="fixed w-full z-50 bg-[#FDFCFB]/95 backdrop-blur-sm border-b border-[#E5E1DA]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between h-24 items-center">
          <Link to="/" className="flex flex-col group leading-none">
            <span className="text-2xl font-serif font-bold tracking-tighter uppercase italic group-hover:text-editorial-accent transition-colors">Elyon</span>
            <span className="text-[10px] tracking-[0.2em] uppercase opacity-60">Real Estate Group</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10 text-[11px] uppercase tracking-widest font-semibold">
            <Link to="/" className={`editorial-nav-link ${pathname === '/' ? 'text-editorial-accent' : 'text-editorial-text'}`}>Home</Link>
            <Link to="/properties" className={`editorial-nav-link ${pathname === '/properties' ? 'text-editorial-accent' : 'text-editorial-text'}`}>Listings</Link>
            <Link to="/contact" className={`editorial-nav-link ${pathname === '/contact' ? 'text-editorial-accent' : 'text-editorial-text'}`}>Contact</Link>
            <Link to="/contact" className="px-6 py-3 bg-[#1A1A1A] text-white rounded-full hover:opacity-90 transition-all">
              Book a Viewing
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#FDFCFB] border-b border-[#E5E1DA] overflow-hidden"
          >
            <div className="px-6 pt-2 pb-8 flex flex-col gap-6 text-[11px] uppercase tracking-widest font-semibold">
              <Link to="/" onClick={() => setIsOpen(false)} className="py-2">Home</Link>
              <Link to="/properties" onClick={() => setIsOpen(false)} className="py-2">Listings</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="py-2">Contact</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="bg-[#1A1A1A] text-white py-4 rounded-full text-center font-bold tracking-widest">Book a Viewing</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const PropertyCard = ({ property }: { property: Property, key?: string }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group bg-white overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#E5E1DA] hover:shadow-2xl transition-all duration-500 rounded-sm"
  >
    <div className="relative aspect-[3/2] overflow-hidden">
      <img 
        src={property.image} 
        alt={property.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-6 left-6">
        <span className="bg-editorial-text text-white text-[9px] uppercase tracking-[0.2em] font-bold px-4 py-1.5 rounded-sm">
          {property.type}
        </span>
      </div>
    </div>
    
    <div className="p-8">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-2xl font-serif leading-tight group-hover:text-editorial-accent transition-colors">
          {property.title}
        </h3>
      </div>
      
      <div className="flex items-center gap-1 text-[11px] uppercase tracking-widest text-[#555] mb-6">
        <MapPin size={12} className="text-[#C5A059]" />
        {property.location}
      </div>

      <div className="grid grid-cols-3 gap-8 py-6 border-y border-[#1A1A1A]/10 mb-8">
        <div>
          <p className="text-[9px] uppercase tracking-widest opacity-60 mb-1">Beds</p>
          <p className="font-bold text-lg">{String(property.beds).padStart(2, '0')}</p>
        </div>
        <div>
          <p className="text-[9px] uppercase tracking-widest opacity-60 mb-1">Baths</p>
          <p className="font-bold text-lg">{property.baths}</p>
        </div>
        <div>
          <p className="text-[9px] uppercase tracking-widest opacity-60 mb-1">Price</p>
          <p className="font-bold text-lg text-editorial-accent">{property.price}</p>
        </div>
      </div>

      <Link 
        to={`/properties/${property.id}`}
        className="w-full py-4 border border-[#1A1A1A] text-editorial-text text-xs tracking-widest font-bold uppercase rounded-sm flex items-center justify-center gap-2 hover:bg-editorial-text hover:text-white transition-all duration-300"
      >
        Explore Details <ArrowRight size={14} />
      </Link>
    </div>
  </motion.div>
);

const PropertyDetails = () => {
  const { id } = useParams();
  const property = PROPERTIES.find(p => p.id === id);

  if (!property) return <div className="pt-32 text-center h-screen px-6">Property not found.</div>;

  return (
    <div className="pt-24 min-h-screen bg-[#FDFCFB]">
      <div className="bg-[#EFECE8] py-20">
        <div className="editorial-container">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-12 space-y-12">
              <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 border-b border-editorial-text/10 pb-12">
                <div className="max-w-2xl">
                  <span className="text-editorial-accent font-bold uppercase tracking-[0.3em] text-[11px] mb-4 block">Asset Details</span>
                  <h1 className="text-5xl md:text-7xl font-serif italic mb-4">{property.title}</h1>
                  <div className="flex items-center gap-2 text-editorial-secondary uppercase tracking-[0.1em] text-[12px] font-bold">
                    <MapPin size={16} className="text-editorial-accent" /> {property.location}
                  </div>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-[10px] uppercase tracking-widest opacity-60 mb-2">Acquisition Price</p>
                  <p className="text-5xl font-serif font-bold text-editorial-accent">{property.price}</p>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-16">
                <div className="lg:col-span-2 space-y-12">
                  <div className="aspect-[16/9] overflow-hidden rounded-sm shadow-2xl">
                    <img src={property.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                      { label: 'Bedrooms', value: property.beds, icon: Bed },
                      { label: 'Bathrooms', value: property.baths, icon: Bath },
                      { label: 'Total Sqft', value: property.sqft, icon: Square },
                      { label: 'Reference', value: `ELY-${property.id}`, icon: ShieldCheck }
                    ].map((s, i) => (
                      <div key={i} className="border-l border-editorial-text/10 pl-6 py-2">
                        <p className="text-[10px] uppercase tracking-widest opacity-60 mb-2">{s.label}</p>
                        <p className="text-2xl font-serif">{s.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-8 py-12 border-y border-editorial-text/5">
                    <h3 className="text-3xl font-serif italic">The Vision</h3>
                    <p className="text-editorial-secondary text-xl font-light leading-relaxed italic border-l-4 border-editorial-accent pl-8 py-2">
                      {property.description}
                    </p>
                    <div className="columns-1 md:columns-2 gap-12 space-y-6 text-editorial-secondary leading-relaxed">
                      <p>Built with uncompromising quality and attention to detail, this residence represents the pinnacle of modern tropical living. The architecture focuses on fluid spaces that blend the interior comfort with Ghana's natural vibrance.</p>
                      <p>Every element from the ventilation patterns to the material choice has been curated to ensure a legacy of luxury and functionality for generations to come.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-editorial-text p-10 text-white rounded-sm sticky top-32 shadow-2xl">
                    <h3 className="text-2xl font-serif italic mb-8">Secure Viewing</h3>
                    
                    <div className="space-y-6 mb-12">
                      <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                        <div className="w-12 h-12 bg-editorial-accent rounded-full flex items-center justify-center font-bold">JD</div>
                        <div>
                          <p className="font-bold tracking-tight">Josephine Danso</p>
                          <p className="text-[10px] uppercase tracking-widest opacity-50">Premium Advisor</p>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <button className="editorial-button-primary w-full tracking-[0.2em] py-5">
                          SCHEDULE VISIT
                        </button>
                        <a 
                          href="#" 
                          className="w-full flex items-center justify-center gap-2 border border-white/20 py-5 text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-editorial-text transition-all"
                        >
                          <MessageSquare size={16} /> WHATSAPP INQUIRY
                        </a>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-editorial-accent">Amenities</h4>
                      <ul className="space-y-4 text-[11px] tracking-widest uppercase opacity-70">
                        {['24/7 Gated Security', 'Solar Infrastructure', 'Custom Cabinetry', 'Estate Management'].map(a => (
                          <li key={a} className="flex items-center gap-2">
                            <span className="w-1 h-1 bg-editorial-accent rounded-full"></span>
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HomePage = () => {
  const featured = PROPERTIES.filter(p => p.featured);

  return (
    <div className="pt-24 lg:pt-0">
      {/* Editorial Hero Layout */}
      <section className="min-h-screen grid grid-cols-1 md:grid-cols-12 relative overflow-hidden">
        {/* Left Panel: Content & Conversion */}
        <div className="md:col-span-12 lg:col-span-5 flex flex-col justify-center px-6 md:px-12 py-20 bg-[#FDFCFB] z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <h4 className="text-[12px] uppercase tracking-[0.3em] font-bold text-editorial-accent">Modern Living in Ghana</h4>
              <h1 className="text-6xl md:text-8xl font-serif leading-[0.95] text-editorial-text">
                Premium <br/>
                <span className="italic font-normal">Affordable</span> <br/>
                Family Homes.
              </h1>
              <p className="text-lg text-editorial-secondary max-w-sm font-light leading-relaxed italic">
                Secure your future in the heart of the region with our turnkey developments designed for modern families.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/properties" className="editorial-button-primary">
                VIEW PROPERTIES
              </Link>
              <a 
                href="https://wa.me/2330000000" 
                className="editorial-button-outline flex items-center gap-2"
              >
                <MessageSquare size={18} />
                CHAT ON WHATSAPP
              </a>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-10 border-t border-editorial-border">
              <div>
                <p className="text-3xl font-serif">12+</p>
                <p className="text-[10px] uppercase tracking-wider opacity-60">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-serif">150+</p>
                <p className="text-[10px] uppercase tracking-wider opacity-60">Completed Homes</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Panel: Image & Urgency */}
        <div className="hidden lg:block lg:col-span-7 bg-[#EFECE8] relative">
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            <img 
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1920"
              className="w-full h-full object-cover mix-blend-multiply opacity-80"
              alt="Luxury Home"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#D9D1C7] mix-blend-multiply opacity-20"></div>
          </motion.div>
          
          <div className="absolute inset-0 flex flex-col justify-end p-12 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/90 backdrop-blur-md p-10 shadow-2xl max-w-lg border border-white/40"
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-3xl font-serif mb-1">{PROPERTIES[0].title}</h3>
                  <p className="text-xs tracking-widest text-[#555] uppercase font-semibold">{PROPERTIES[0].location}</p>
                </div>
                <span className="px-3 py-1 bg-editorial-accent text-white text-[9px] font-bold tracking-tighter uppercase whitespace-nowrap">
                  Only 2 Units Left
                </span>
              </div>
              
              <div className="grid grid-cols-3 gap-8 mb-10 py-6 border-y border-editorial-text/10">
                {[
                  { label: 'Beds', val: PROPERTIES[0].beds },
                  { label: 'Baths', val: PROPERTIES[0].baths },
                  { label: 'Price', val: PROPERTIES[0].price, accent: true }
                ].map((s, i) => (
                  <div key={i}>
                    <p className="text-[9px] uppercase tracking-widest opacity-60 mb-1">{s.label}</p>
                    <p className={`font-bold text-xl ${s.accent ? 'text-editorial-accent' : ''}`}>{s.val}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex -space-x-4">
                  {[1,2,3].map(i => (
                    <div key={i} className={`w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-md ${i===1?'bg-editorial-text':i===2?'bg-editorial-secondary':'bg-editorial-accent'}`}>
                      {i === 3 ? '+120' : ''}
                    </div>
                  ))}
                </div>
                <p className="text-[11px] italic text-[#555] text-right">Trusted by over 120+ <br/> homeowners in Ghana.</p>
              </div>
            </motion.div>
          </div>

          {/* Background decorative text */}
          <div className="absolute top-0 right-0 p-12">
            <div className="writing-mode-vertical rotate-180 text-[100px] font-serif opacity-5 select-none leading-none tracking-tighter pointer-events-none">
              ELYON
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Featured Bar */}
      <section className="bg-[#1A1A1A] py-16">
        <div className="editorial-container">
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-12 text-center md:text-left">
            {[
              { label: 'Real Photos', icon: CheckCircle2 },
              { label: 'Verified Projects', icon: ShieldCheck },
              { label: 'Municipal Licensed', icon: Award },
              { label: 'Expert Support', icon: Users, hideOnMobile: true }
            ].map((f, i) => (
              <div key={i} className={`flex items-center justify-center md:justify-start gap-4 ${f.hideOnMobile ? 'hidden lg:flex' : ''}`}>
                <f.icon className="text-editorial-accent" size={24} />
                <span className="text-white/60 text-[10px] uppercase tracking-[0.4em]">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-32 bg-editorial-bg">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-editorial-accent font-bold uppercase tracking-widest text-[11px]">Selected Listings</span>
              <h2 className="text-5xl md:text-7xl mt-4 font-serif italic leading-tight">Masterpieces of Living.</h2>
            </div>
            <Link to="/properties" className="editorial-nav-link text-editorial-text underline underline-offset-[12px] decoration-editorial-accent/30 hover:decoration-editorial-accent transition-all">
              Browse Full Catalogue
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {featured.map(p => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const PropertiesPage = () => {
  const [filter, setFilter] = useState('All');
  const types = ['All', 'Villa', 'Apartment', 'House'];
  
  const filteredProperties = filter === 'All' 
    ? PROPERTIES 
    : PROPERTIES.filter(p => p.type === filter);

  return (
    <div className="pt-40 pb-32 min-h-screen bg-[#FDFCFB]">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20 border-b border-editorial-border pb-16">
          <div className="max-w-2xl">
            <span className="text-editorial-accent font-bold uppercase tracking-[0.3em] text-[11px] mb-4 block">Our Portfolio</span>
            <h1 className="text-5xl md:text-7xl font-serif italic mb-4">The Selection.</h1>
            <p className="text-editorial-secondary italic leading-relaxed text-lg">Curated premium residences across Ghana's most prestigious districts.</p>
          </div>
          
          <div className="flex items-center gap-2 bg-editorial-surface p-1.5 rounded-full">
            {types.map(t => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-8 py-2.5 rounded-full text-[10px] uppercase font-bold tracking-widest transition-all ${
                  filter === t ? 'bg-editorial-text text-white shadow-xl' : 'hover:bg-white/50 text-editorial-secondary'
                }`}
              >
                {t}s
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16">
          {filteredProperties.map(p => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => {
  return (
    <div className="pt-40 pb-32 bg-[#FDFCFB]">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-2 gap-32">
          <div className="space-y-12">
            <div>
              <span className="text-editorial-accent font-bold uppercase tracking-[0.3em] text-[11px] mb-4 block">Consultation</span>
              <h1 className="text-6xl md:text-8xl font-serif italic leading-[0.9] mb-8">Personal Guidance.</h1>
              <p className="text-xl text-editorial-secondary italic font-light leading-relaxed">Our advisors are ready to walk you through your journey to premium ownership.</p>
            </div>
            
            <div className="space-y-10">
              <div className="flex gap-8 group">
                <div className="w-16 h-16 bg-editorial-surface rounded-sm flex items-center justify-center text-editorial-text group-hover:bg-editorial-accent group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-60 mb-1">Direct Line</h4>
                  <p className="text-2xl font-serif">+233 24 000 0000</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-16 h-16 bg-editorial-surface rounded-sm flex items-center justify-center text-editorial-text group-hover:bg-editorial-accent group-hover:text-white transition-colors">
                  <MessageSquare size={24} />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-60 mb-1">Instant Support</h4>
                  <a href="#" className="text-2xl font-serif underline decoration-editorial-accent/30 hover:decoration-editorial-accent transition-all">WhatsApp Chat</a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-editorial-surface p-12 md:p-16 rounded-sm">
            <h3 className="text-3xl font-serif italic mb-10">Inquiry Dossier</h3>
            <form className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-60">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-editorial-text/20 py-4 focus:border-editorial-accent outline-none transition-colors" placeholder="Enter your name" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-60">Mobile Number</label>
                <input type="tel" className="w-full bg-transparent border-b border-editorial-text/20 py-4 focus:border-editorial-accent outline-none transition-colors" placeholder="+233..." />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-60">Requirements</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-editorial-text/20 py-4 focus:border-editorial-accent outline-none transition-colors resize-none" placeholder="Describe your dream home"></textarea>
              </div>
              <button className="editorial-button-primary w-full py-5 tracking-[0.3em]">SUBMIT INQUIRY</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-[#1A1A1A] text-white pt-32 pb-8">
    <div className="editorial-container">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 pb-20 border-b border-white/5">
        <div className="md:col-span-6 space-y-8">
          <Link to="/" className="flex flex-col leading-none">
            <span className="text-3xl font-serif font-bold tracking-tighter uppercase italic group-hover:text-editorial-accent transition-colors">Elyon</span>
            <span className="text-[10px] tracking-[0.25em] uppercase opacity-40">Real Estate Group</span>
          </Link>
          <p className="text-white/40 text-xl font-light italic max-w-sm leading-relaxed">
            Redefining the standard of premium living in Ghana. Turning blueprints into legacies since 2012.
          </p>
        </div>
        <div className="md:col-span-3 space-y-6">
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-editorial-accent">Quick Links</h4>
          <ul className="space-y-4 text-white/50 text-[11px] uppercase tracking-widest font-semibold">
             <li><Link to="/properties" className="hover:text-white transition-colors">Catalogue</Link></li>
             <li><Link to="/contact" className="hover:text-white transition-colors">Consultation</Link></li>
             <li><Link to="/" className="hover:text-white transition-colors">Journal</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3 space-y-6">
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-editorial-accent">Legal</h4>
          <ul className="space-y-4 text-white/50 text-[11px] uppercase tracking-widest font-semibold">
             <li>Privacy Policy</li>
             <li>Asset Protection</li>
             <li>Terms of Service</li>
          </ul>
        </div>
      </div>

      <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/20 text-[9px] uppercase tracking-[0.4em]">© 2024 Elyon Properties Group. Licensed Kumasi Municipal.</p>
        <div className="flex items-center space-x-2 text-[9px] uppercase tracking-[0.4em]">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-white">Advisors Online Now</span>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/properties/:id" element={<PropertyDetails />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
        <a 
          href="https://wa.me/2330000000" 
          className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        >
          <MessageSquare size={32} className="text-white" />
        </a>
      </div>
    </Router>
  );
}
