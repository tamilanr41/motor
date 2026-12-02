import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, ChevronLeft, ChevronRight,
  Mail, MapPin, Phone, Quote, Sparkles, Star,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api.js';
import { editorialImages } from '../utils/content.js';
import { fallbackCatalogue } from '../utils/catalogue.js';
import { ContactStrip } from '../components/Site.jsx';

const reveal = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.2, .7, .2, 1] } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: .08 } } };

const heroSlides = [
  {
    id: 1,
    image: '/images/hero-slide-1.jpg',
    alt: 'Lakshmi Agency - Your Needs. Our Products. Pumps & Motors, Electrical Products, Pipes & Plumbing, Sanitary Products',
    to: '/products',
    label: 'All Products',
  },
  {
    id: 2,
    image: '/images/hero-slide-2.jpg',
    alt: 'Lakshmi Agency - Pumps & Motors For Every Need. Agriculture, Home, Apartments, Industry',
    to: '/products?category=pumps-motors',
    label: 'Pumps & Motors',
  },
  {
    id: 3,
    image: '/images/hero-slide-3.jpg',
    alt: 'Lakshmi Agency - Electrical Products Powering a Better Life. Home, Commercial, Industrial, Construction',
    to: '/products?category=electrical-plumbing',
    label: 'Electrical & Plumbing',
  },
];

const productFamilies = [
  {
    slug: 'pumps-motors',
    title: 'Pumps & Motors',
    subtitle: 'Domestic · Agriculture · Industrial · Commercial',
    image: '/products/crompton-monobloc-centrifugal-pump.jpg',
    to: '/products?category=pumps-motors',
    tag: '01 / PUMPS & MOTORS',
  },
  {
    slug: 'electrical-plumbing',
    title: 'Electrical & Plumbing',
    subtitle: 'Control Panels · Fans · Lights · Valves & Fittings',
    image: '/products/crompton-armor-submersible-pump-control-panel.jpg',
    to: '/products?category=electrical-plumbing',
    tag: '02 / ELECTRICAL & PLUMBING',
  },
  {
    slug: 'sanitary',
    title: 'Sanitary',
    subtitle: 'Water Closets · Cisterns · Faucets & Washroom Ware',
    image: '/products/floor-mounted-ceramic-european-water-closet.png',
    to: '/products?category=sanitary',
    tag: '03 / SANITARY',
  },
  {
    slug: 'pipes',
    title: 'Pipes',
    subtitle: 'CPVC · uPVC · HDPE · Borewell Column & Suction Pipes',
    image: '/products/waterflo-cpvc-pipes-fittings-range.jpg',
    to: '/products?category=pipes',
    tag: '04 / PIPES',
  },
];

const customerTestimonials = [
  {
    id: '01',
    name: 'Ramesh Kannan',
    role: 'Homeowner · Anna Nagar, Chennai',
    product: 'Domestic Self-Priming Pump',
    story: 'Needed a quiet 1 HP self-priming pump for our apartment sump. The Lakshmi Agency team suggested the right CRI model, explained warranty terms clearly, and arranged quick same-day delivery.',
  },
  {
    id: '02',
    name: 'Senthil Murugan',
    role: 'Plumbing & Electrical Contractor · Ambattur, Chennai',
    product: 'Pipes, Sanitary & Control Panels',
    story: 'For our commercial building projects, getting pumps, CPVC pipes, sanitary fittings, and motor panels under one roof in Parrys saves us days of sourcing across multiple shops.',
  },
  {
    id: '03',
    name: 'Aravindhan V.',
    role: 'Farm & Borewell Owner · Red Hills, Chennai',
    product: 'Agricultural Submersible Pump',
    story: 'Genuine products with fair pricing. They helped calculate the exact head and stage requirement for our borewell submersible pump without overselling higher HP models.',
  },
];

const upcomingProducts = [
  {
    n: '01',
    title: 'Solar DC & Hybrid Water Pumping Systems',
    badge: 'Coming Soon · Agriculture & Residential',
    body: 'High-efficiency solar submersible and surface pump kits designed for zero electricity dependency and continuous irrigation.',
    to: '/quote?product=Solar%20Water%20Pumping%20System',
  },
  {
    n: '02',
    title: 'Smart Wi-Fi Pump Controllers & Dry-Run Guards',
    badge: 'Launching Next Month · Home & Apartments',
    body: 'App-enabled water level automation, voltage surge cutoff, and dry-run protection panels for overhead & sump pumps.',
    to: '/quote?product=Smart%20Pump%20Controller',
  },
  {
    n: '03',
    title: 'BLDC Energy-Saving Fans & Modern Sanitary Range',
    badge: 'New Stock Arriving · Electrical & Sanitary',
    body: 'Super-efficient BLDC ceiling and exhaust fans alongside rimless ceramic sanitary ware and designer brass faucets.',
    to: '/quote?product=BLDC%20Fans%20%26%20Sanitary%20Range',
  },
];

const featuredPartnerBrands = [
  { name: 'CRI PUMPS', slug: 'cri', category: 'Pumps & Motors', logo: '/images/brands/cri.png' },
  { name: 'SUGUNA', slug: 'suguna', category: 'Pumps & Motors', logo: '/images/brands/suguna.jpg' },
  { name: 'CROMPTON', slug: 'crompton', category: 'Pumps & Electricals', logo: '/images/brands/crompton.png' },
  { name: 'KIRLOSKAR', slug: 'kirloskar', category: 'Pumps & Motors', logo: '/images/brands/kirloskar.png' },
  { name: 'TEXMO', slug: 'texmo', category: 'Submersible Pumps', logo: '/images/brands/texmo.png' },
  { name: 'V-GUARD', slug: 'v-guard', category: 'Pumps & Motors', logo: '/images/brands/v-guard.png' },
  { name: 'ASHIRVAD', slug: 'ashirvad', category: 'Pipes & Fittings', logo: '/images/brands/ashirvad.png' },
  { name: 'FINOLEX', slug: 'finolex', category: 'Pipes & Cables', logo: '/images/brands/finolex.png' },
  { name: 'SUPREME', slug: 'supreme', category: 'Pipes & Sanitary', logo: '/images/brands/supreme.png' },
  { name: 'RAMESH', slug: 'ramesh', category: 'Hitech Pumps', logo: '/images/brands/ramesh.png' },
  { name: 'SENBA', slug: 'senba', category: 'Domestic Pumps' },
  { name: 'ABB', slug: 'abb', category: 'Electric Motors' },
  { name: 'BOSCH', slug: 'bosch', category: 'Power Tools' },
  { name: 'PARRYWARE', slug: 'parryware', category: 'Sanitary Ware' },
  { name: 'DEV ENGINEERS', slug: 'dev-engineers', category: 'Gear Pumps' },
  { name: 'LUBI', slug: 'lubi', category: 'Immersion & Coolant' },
  { name: 'HAVELLS', slug: 'havells', category: 'Electrical & Lighting' },
  { name: 'SIEMENS', slug: 'siemens', category: 'Motors & Switchgears' },
  { name: 'ALMONARD', slug: 'almonard', category: 'Industrial Fans' },
];

export default function HomePage() {
  const [categories, setCategories] = useState(() => fallbackCatalogue.categories || []);
  const [brands, setBrands] = useState(() => fallbackCatalogue.brands || []);
  const [settings, setSettings] = useState(() => fallbackCatalogue.settings || {});
  const [showMoreAbout, setShowMoreAbout] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) nextSlide();
    else if (diff < -45) prevSlide();
    touchStartX.current = null;
  };

  useEffect(() => {
    Promise.allSettled([
      api.get('/categories'), api.get('/brands'),
      api.get('/settings/public'),
    ]).then(([c, b, s]) => {
      if (c.status === 'fulfilled' && Array.isArray(c.value.data)) setCategories(c.value.data);
      if (b.status === 'fulfilled' && Array.isArray(b.value.data)) setBrands(b.value.data);
      if (s.status === 'fulfilled' && s.value.data) setSettings(s.value.data);
    });
  }, []);

  const totalProducts = categories.reduce((sum, c) => sum + Number(c.product_count || 0), 0) || fallbackCatalogue.products.length;
  const totalBrands = brands.length || fallbackCatalogue.brands.length;
  const rawPhones = typeof settings.phones === 'string' ? settings.phones : '80127 72734, 97872 12722, 044-45522370';
  const phone = rawPhones.split(',')[0].trim();

  return <>
    {/* Compact 3-Banner Hero Slider on Full White Background */}
    <section
      className="hero-slider-pure-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{
        position: 'relative',
        background: '#ffffff',
        width: '100%',
        paddingTop: '18px',
        paddingBottom: '18px',
        borderBottom: '1px solid #f1f5f9',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '900px',
        margin: '0 auto',
        padding: '0 14px',
      }}>
        {/* Compact Slider Frame */}
        <div style={{
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
          aspectRatio: '1024 / 520',
          maxHeight: '390px',
          borderRadius: '10px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)',
          background: '#ffffff',
        }}>
          <div style={{
            display: 'flex',
            width: '100%',
            height: '100%',
            transform: `translateX(-${currentSlide * 100}%)`,
            transition: 'transform 0.65s cubic-bezier(0.25, 1, 0.5, 1)',
          }}>
            {heroSlides.map((slide, idx) => (
              <div
                key={slide.id}
                style={{
                  minWidth: '100%',
                  height: '100%',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#ffffff',
                }}
              >
                <Link
                  to={slide.to}
                  title={`Click to explore ${slide.label}`}
                  style={{
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    textDecoration: 'none',
                    position: 'relative',
                  }}
                >
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block',
                      background: '#ffffff',
                    }}
                  />
                </Link>
              </div>
            ))}
          </div>

          {/* Previous Arrow Button */}
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); prevSlide(); }}
            aria-label="Previous slide"
            style={{
              position: 'absolute',
              top: '50%',
              left: '10px',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.92)',
              border: '1px solid #cbd5e1',
              color: '#090909',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(9, 9, 9, 0.1)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'linear-gradient(90deg, #00b3ff 0%, #bf2bdd 55%, #e70082 100%)'; e.currentTarget.style.color = '#ffffff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.92)'; e.currentTarget.style.color = '#090909'; }}
          >
            <ChevronLeft size={20} />
          </button>

          {/* Next Arrow Button */}
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); nextSlide(); }}
            aria-label="Next slide"
            style={{
              position: 'absolute',
              top: '50%',
              right: '10px',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.92)',
              border: '1px solid #e5e7eb',
              color: '#090909',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(9, 9, 9, 0.1)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'linear-gradient(90deg, #00b3ff 0%, #bf2bdd 55%, #e70082 100%)'; e.currentTarget.style.color = '#ffffff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.92)'; e.currentTarget.style.color = '#090909'; }}
          >
            <ChevronRight size={20} />
          </button>

          {/* Bottom Dots Indicator */}
          <div style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            background: 'rgba(255, 255, 255, 0.92)',
            padding: '5px 12px',
            borderRadius: '20px',
            border: '1px solid #e5e7eb',
            boxShadow: '0 4px 10px rgba(9, 9, 9, 0.08)',
          }}>
            {heroSlides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                style={{
                  width: currentSlide === i ? '22px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  background: currentSlide === i ? 'linear-gradient(90deg, #00b3ff 0%, #bf2bdd 55%, #e70082 100%)' : '#d4d4d8',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* About */}
    <section className="fab-section fab-about" id="about" style={{ padding: '68px 0', background: '#ffffff' }}>
      <div className="wrap fab-about__grid" style={{ alignItems: 'start' }}>
        <div className="fab-about__visual">
          <img loading="eager" src="/images/lakshmi-agency-store.jpg" alt="Lakshmi Agency Parrys Store Showroom" style={{ objectFit: 'cover', height: '100%' }} />
          <div className="fab-about__badge"><span>AUTHORISED DEALERS</span><b>CRI · SUGUNA · CROMPTON<br />V-GUARD · SENBA</b></div>
          <span className="fab-about__note">PARRYS · CHENNAI</span>
        </div>
        <div className="fab-about__copy">
          <span className="fab-label">ABOUT LAKSHMI AGENCY</span>
          <h2>Your Trusted Destination<br /><em>for Quality Products</em></h2>
          <p style={{ fontSize: '15px', color: '#1e293b', fontWeight: 600, lineHeight: 1.7, margin: '14px 0 10px' }}>
            Welcome to Lakshmi Agency, your one-stop destination for Pumps &amp; Motors, Electrical Products, Pipes, Plumbing Materials and Sanitary Products.
          </p>
          <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.7, margin: '0 0 18px' }}>
            We offer a wide selection of products across multiple categories and brands, making it convenient for customers to find their requirements under one roof.
          </p>

          {/* More About Us Toggle Button */}
          <div>
            <button
              type="button"
              onClick={() => setShowMoreAbout(!showMoreAbout)}
              className="button button-dark"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                minHeight: '44px',
                padding: '0 20px',
                cursor: 'pointer',
                marginBottom: '16px',
              }}
            >
              <span>{showMoreAbout ? 'Show Less Details' : 'More About Us'}</span>
              {showMoreAbout ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {/* Expandable About Us Content — Vision, Mission, Goal */}
          <AnimatePresence>
            {showMoreAbout && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  padding: '22px',
                  borderRadius: '6px',
                  marginTop: '8px',
                  marginBottom: '20px',
                  boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
                }}>
                  <p style={{ fontSize: '13px', color: '#3f3f46', lineHeight: 1.7, margin: '0 0 18px', fontStyle: 'italic', borderLeft: '3px solid #bf2bdd', paddingLeft: '12px' }}>
                    "Our focus is on providing quality products, competitive pricing and friendly customer service. Whether you need a single product for your home or bulk quantities for a commercial project, Lakshmi Agency welcomes your enquiry."
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '14px' }}>
                    <div style={{ background: '#ffffff', padding: '16px', border: '1px solid #e5e7eb', borderTop: '3px solid #00b3ff', borderRadius: '6px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 800, color: '#00b3ff', letterSpacing: '.08em', display: 'block', marginBottom: '6px' }}>OUR VISION</span>
                      <p style={{ fontSize: '12px', color: '#52525b', lineHeight: 1.6, margin: 0 }}>
                        To become Chennai's most trusted one-stop destination for Pumps &amp; Motors, Electrical, Plumbing, Pipes and Sanitary Products.
                      </p>
                    </div>
                    <div style={{ background: '#ffffff', padding: '16px', border: '1px solid #e5e7eb', borderTop: '3px solid #bf2bdd', borderRadius: '6px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 800, color: '#bf2bdd', letterSpacing: '.08em', display: 'block', marginBottom: '6px' }}>OUR MISSION</span>
                      <p style={{ fontSize: '12px', color: '#52525b', lineHeight: 1.6, margin: 0 }}>
                        To provide quality products, competitive pricing and reliable customer service while building long-term customer relationships.
                      </p>
                    </div>
                    <div style={{ background: '#ffffff', padding: '16px', border: '1px solid #e5e7eb', borderTop: '3px solid #e70082', borderRadius: '6px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 800, color: '#e70082', letterSpacing: '.08em', display: 'block', marginBottom: '6px' }}>OUR GOAL</span>
                      <p style={{ fontSize: '12px', color: '#52525b', lineHeight: 1.6, margin: 0 }}>
                        To deliver the right product on time for every domestic, agricultural, commercial and industrial need—all under one roof.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link className="fab-text-link" to="/about">Read complete business profile <ArrowRight size={16} /></Link>
            <Link className="fab-text-link" to="/gallery" style={{ color: '#e70082' }}>View store gallery <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </div>
    </section>

    {/* Brand strip */}
    <section className="fab-clients" style={{ padding: '48px 0 54px', background: '#ffffff', borderTop: '1px solid #e5e7eb', borderBottom: '1px solid #e5e7eb' }}>
      <div className="wrap">
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 26px' }}>
          <span className="fab-label" style={{ color: '#e70082', letterSpacing: '.12em' }}>BRAND REFERENCES</span>
          <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', fontWeight: 700, margin: '8px 0 12px', color: '#090909' }}>
            Explore Our <span className="text-gradient-brand">Trusted Brands</span>
          </h2>
          <p style={{ color: '#52525b', fontSize: '14px', lineHeight: 1.65, margin: 0 }}>
            We bring you a wide range of quality Pumps, Motors, Electrical, Plumbing and Sanitary products from multiple trusted brands, all under one roof.
          </p>
        </div>
      </div>
      <div className="fab-marquee" style={{ border: 0, padding: '12px 0', background: '#ffffff' }}>
        <div className="fab-marquee__track" style={{ gap: '18px' }}>
          {[featuredPartnerBrands, featuredPartnerBrands].flat().map((b, i) => (
            <Link
              key={`${b.slug}-${i}`}
              to={`/brands/${b.slug}`}
              className="brand-scroll-card"
              title={`${b.name} - ${b.category}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 14px',
                background: '#ffffff',
                border: '1px solid #e5e7eb',
                boxShadow: '0 4px 12px rgba(9, 9, 9, 0.04)',
                borderRadius: '8px',
                textDecoration: 'none',
                minWidth: '190px',
                height: '62px',
                flexShrink: 0,
                transition: 'all 0.2s ease',
              }}
            >
              <div
                style={{
                  width: '72px',
                  height: '42px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '3px',
                  background: '#ffffff',
                  borderRadius: '6px',
                  border: '1px solid #f1f5f9',
                  flexShrink: 0,
                }}
              >
                {b.logo ? (
                  <img
                    src={b.logo}
                    alt={`${b.name} logo`}
                    loading="eager"
                    style={{
                      maxWidth: '100%',
                      maxHeight: '100%',
                      objectFit: 'contain',
                      display: 'block',
                    }}
                  />
                ) : (
                  <span
                    style={{
                      fontWeight: 800,
                      fontSize: '12px',
                      color: '#bf2bdd',
                      letterSpacing: '.05em',
                    }}
                  >
                    {b.name.slice(0, 3)}
                  </span>
                )}
              </div>
              <div style={{ minWidth: 0, overflow: 'hidden' }}>
                <b
                  style={{
                    display: 'block',
                    color: '#090909',
                    fontSize: '12px',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {b.name}
                </b>
                <small
                  style={{
                    color: '#e70082',
                    fontSize: '9px',
                    textTransform: 'uppercase',
                    letterSpacing: '.06em',
                    fontWeight: 600,
                    display: 'block',
                    marginTop: '2px',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {b.category}
                </small>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="wrap" style={{ textAlign: 'center', marginTop: '18px' }}>
        <Link className="fab-text-link" to="/brands" style={{ fontSize: '11px' }}>
          Explore all {brands.length || totalBrands}+ brand relationships <ArrowUpRight size={15} />
        </Link>
      </div>
    </section>

    {/* 4 Product Family Links — Fixed visibility on back navigation */}
    <section className="fab-section fab-portfolio" style={{ padding: '72px 0', background: '#ffffff' }}>
      <div className="wrap">
        <div className="fab-section-head">
          <div><span className="fab-label">FROM THE CATALOGUE</span><h2>Explore by <em>product family.</em></h2></div>
          <div><p>Choose from our 4 core categories — Pumps &amp; Motors, Electrical &amp; Plumbing, Sanitary, and Pipes.</p><Link className="fab-text-link" to="/products">View the full catalogue <ArrowUpRight size={16} /></Link></div>
        </div>
        <div className="fab-portfolio__grid">
          {productFamilies.map((fam) => (
            <div className="fab-portfolio__card" key={fam.slug}>
              <Link to={fam.to}>
                <img
                  loading="eager"
                  src={fam.image}
                  alt={fam.title}
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = '1';
                      e.currentTarget.src = '/products/self-priming-regenerative-domestic-water-pump.jpg';
                    }
                  }}
                />
                <span className="fab-portfolio__tag">{fam.tag}</span>
                <span className="fab-portfolio__title">
                  {fam.title}
                  <small style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#64748b', marginTop: '4px', letterSpacing: 0 }}>{fam.subtitle}</small>
                </span>
                <span className="fab-portfolio__arrow"><ArrowUpRight size={18} /></span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials / Customer Stories (Light White Section) */}
    <section className="fab-values" style={{ padding: '72px 0', background: '#ffffff' }}>
      <div className="wrap">
        <div className="fab-values__head">
          <span className="fab-label">TESTIMONIALS · CUSTOMER STORIES</span>
          <h2>Trusted by Chennai <em>customers &amp; builders.</em></h2>
        </div>
        <div className="fab-values__grid">
          {customerTestimonials.map((t) => (
            <div className="fab-value" key={t.id}>
              <Quote size={26} strokeWidth={1.6} />
              <span>{t.id}</span>
              <div style={{ display: 'flex', gap: '3px', margin: '14px 0 8px' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={14} fill="#e70082" color="#e70082" />
                ))}
              </div>
              <p style={{ fontSize: '13px', color: '#3f3f46', lineHeight: 1.7, marginBottom: '16px' }}>
                "{t.story}"
              </p>
              <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
                <b style={{ display: 'block', fontSize: '15px', color: '#090909', fontFamily: "'Outfit', sans-serif" }}>{t.name}</b>
                <small style={{ display: 'block', fontSize: '11px', color: '#52525b', marginTop: '2px' }}>{t.role}</small>
                <small style={{ display: 'inline-block', marginTop: '6px', fontSize: '10px', fontWeight: 700, color: '#bf2bdd', textTransform: 'uppercase', letterSpacing: '.06em' }}>{t.product}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Upcoming Products (Replaces Work Process) */}
    <section className="fab-section fab-process" style={{ padding: '72px 0', background: '#ffffff' }}>
      <div className="wrap fab-process__grid">
        <div className="fab-process__visual">
          <img loading="eager" src={editorialImages.process} alt="Upcoming industrial & domestic products at Lakshmi Agency" />
          <div className="fab-process__stamp"><span>UPCOMING</span><b>NEW STOCK<br />ARRIVING SOON</b></div>
        </div>
        <div className="fab-process__copy">
          <span className="fab-label">UPCOMING PRODUCTS</span>
          <h2>Latest additions &amp; <em>upcoming launches.</em></h2>
          <p>Explore new product lines arriving soon at our Parrys store. Pre-book or enquire early for priority availability.</p>
          <div className="fab-steps">
            {upcomingProducts.map((item) => (
              <Link className="fab-step" key={item.n} to={item.to} style={{ textDecoration: 'none' }}>
                <span>{item.n}</span>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <b>{item.title}</b>
                    <small style={{ background: 'linear-gradient(90deg, rgba(0, 179, 255, 0.14), rgba(231, 0, 130, 0.14))', color: '#bf2bdd', fontSize: '9px', fontWeight: 700, padding: '2px 8px', borderRadius: '4px' }}>
                      <Sparkles size={10} style={{ display: 'inline', marginRight: '3px', color: '#e70082' }} />{item.badge}
                    </small>
                  </div>
                  <p>{item.body}</p>
                </div>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
          <Link className="fab-btn" to="/quote" style={{ marginTop: '24px' }}>Pre-book / Enquire Upcoming Stock <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>

    {/* Catalogue at a glance */}
    <section className="fab-section fab-stats" style={{ padding: '64px 0', background: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
      <div className="wrap">
        <div className="fab-section-head fab-section-head--compact"><div><span className="fab-label">CATALOGUE AT A GLANCE</span><h2>A wide range, <em>one enquiry.</em></h2></div><p>These counts reflect the product families, listed range entries and brand references in our catalogue.</p></div>
        <div className="fab-stats__grid">
          {[
            { n: categories.length || fallbackCatalogue.categories.length, label: 'PRODUCT FAMILIES', width: '100%' },
            { n: totalProducts, label: 'RANGE ENTRIES', width: '88%' },
            { n: totalBrands, label: 'BRAND REFERENCES', width: '76%' },
          ].map((s) => <div className="fab-stat" key={s.label}><b>{s.n}<i>+</i></b><span>{s.label}</span><div className="fab-stat__bar"><i style={{ width: s.width }} /></div></div>)}
        </div>
      </div>
    </section>

    <section className="fab-contact-band">
      <div className="wrap fab-contact-band__inner">
        <div><span className="fab-label fab-label--light">TALK TO OUR TEAM</span><h3>Let's find the right fit for your requirement.</h3></div>
        <div><a href={`tel:${phone.replace(/[^\d+]/g, '')}`}><Phone size={17} /> {phone}</a><Link className="fab-btn" to="/quote">Enquire now <ArrowUpRight size={16} /></Link></div>
      </div>
    </section>
    <ContactStrip />
  </>;
}
