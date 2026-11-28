import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Cog, Droplets,
  Mail, MapPin, PackageCheck, Phone, ShieldCheck, Wrench, Zap,
} from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { api } from '../services/api.js';
import { categoryImages, editorialImages } from '../utils/content.js';
import { fallbackCatalogue, fallbackProducts } from '../utils/catalogue.js';
import { ContactStrip, ProductCard } from '../components/Site.jsx';

const reveal = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.2, .7, .2, 1] } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: .08 } } };

const productsServices = [
  { icon: Droplets, title: 'Pumps & pumping systems', text: 'Monobloc, submersible, centrifugal, pressure and sewage pump ranges.', to: '/products?category=pumps' },
  { icon: Cog, title: 'Electric motors', text: 'Motor ranges and customized motor cover enquiries.', to: '/products?category=electric-motors' },
  { icon: Wrench, title: 'Plumbing & hardware', text: 'Everyday plumbing goods and hardware for site and maintenance work.', to: '/products?category=plumbing-hardware' },
  { icon: Zap, title: 'Electrical & sanitary', text: 'Electrical goods, lights, fans and sanitary ware in one place.', to: '/products?category=electrical-goods' },
];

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
    to: '/products?category=electrical-items',
    label: 'Electrical Products',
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
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [banner, setBanner] = useState(null);
  const [settings, setSettings] = useState({});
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

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroDrift = useTransform(scrollYProgress, [0, 1], [0, 70]);

  useEffect(() => {
    Promise.allSettled([
      api.get('/categories'), api.get('/brands'),
      api.get('/products', { params: { featured: 1, limit: 12 } }),
      api.get('/banners'), api.get('/settings/public'),
    ]).then(([c, b, p, bn, s]) => {
      setCategories(c.status === 'fulfilled' ? c.value.data : fallbackCatalogue.categories);
      setBrands(b.status === 'fulfilled' ? b.value.data : fallbackCatalogue.brands);
      setProducts(p.status === 'fulfilled' ? p.value.data.items : fallbackProducts({ featured: '1', limit: 12 }).items);
      setBanner(bn.status === 'fulfilled' ? (bn.value.data[0] || null) : (fallbackCatalogue.banners?.[0] || null));
      if (s.status === 'fulfilled') setSettings(s.value.data);
      else if (fallbackCatalogue.settings) setSettings(fallbackCatalogue.settings);
    });
  }, []);

  const totalProducts = categories.reduce((sum, c) => sum + Number(c.product_count || 0), 0) || fallbackCatalogue.products.length;
  const totalBrands = brands.length || fallbackCatalogue.brands.length;
  const featuredCategories = (categories.some((c) => Boolean(c.is_featured)) ? categories.filter((c) => Boolean(c.is_featured)) : categories).slice(0, 4);
  const brandNames = brands.slice(0, 18).map((b) => b.name);
  const heroImage = banner?.image_url || editorialImages.hero;
  const rawPhones = typeof settings.phones === 'string' ? settings.phones : '80127 72734, 97872 12722, 044-45522370';
  const phone = rawPhones.split(',')[0].trim();
  const email = settings.email || 'chennailakshmiagency@gmail.com';

  return <>
    {/* Hero with 3-Image Carousel Background and Restored Content */}
    <section
      className="fab-hero"
      ref={heroRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{ position: 'relative' }}
    >
      {/* 3 Sliding Background Banners */}
      <div
        className="fab-hero__slider-bg"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -3,
          overflow: 'hidden',
          background: '#07091c',
        }}
      >
        {heroSlides.map((slide, idx) => (
          <motion.div
            key={slide.id}
            initial={false}
            animate={{
              opacity: currentSlide === idx ? 1 : 0,
              scale: currentSlide === idx ? 1 : 1.04,
            }}
            transition={{ duration: 0.75, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              inset: '-5% 0 -5% 0',
              backgroundImage: `url("${slide.image}")`,
              backgroundPosition: 'center right',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              pointerEvents: currentSlide === idx ? 'auto' : 'none',
              filter: 'saturate(0.95) contrast(1.05)',
            }}
          />
        ))}
      </div>

      {/* Dark overlay & tech grid for crisp contrast */}
      <div className="fab-hero__overlay" />
      <div className="fab-hero__grid" />

      {/* Hero Foreground Content */}
      <div className="wrap fab-hero__inner">
        <motion.div initial="hidden" animate="show" variants={stagger}>
          <motion.span className="fab-kicker" variants={reveal}>
            INDUSTRIAL SUPPLIES <i /> PARRYS · CHENNAI
          </motion.span>
          <motion.h1 variants={reveal}>
            {banner?.title || (
              <>
                Find the right product.
                <br />
                <em>Keep work moving.</em>
              </>
            )}
          </motion.h1>
          <motion.p variants={reveal}>
            {banner?.subtitle ||
              'Pumps, electric motors, plumbing, electrical and sanitary essentials — sourced for domestic, commercial and industrial requirements.'}
          </motion.p>
          <motion.div className="fab-hero__actions" variants={reveal}>
            <Link className="fab-btn" to={banner?.cta_url || '/products'}>
              {banner?.cta_label || 'Explore the catalogue'} <ArrowUpRight size={17} />
            </Link>
            <Link className="fab-btn fab-btn--ghost" to="/quote">
              Request a quote <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Active Featured Slide Indicator & Direct Category Link */}
          <motion.div
            variants={reveal}
            style={{
              marginTop: '28px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              background: 'rgba(11, 13, 38, 0.72)',
              padding: '8px 18px',
              borderRadius: '30px',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#ff8571',
                textTransform: 'uppercase',
                letterSpacing: '.12em',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#ea580c',
                  display: 'inline-block',
                }}
              />
              Banner 0{currentSlide + 1} of 0{heroSlides.length}:
            </span>
            <Link
              to={heroSlides[currentSlide].to}
              style={{
                color: '#ffffff',
                fontSize: '12px',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>{heroSlides[currentSlide].label}</span>
              <ArrowRight size={13} style={{ color: '#ea580c' }} />
            </Link>

            {/* Slide Arrows on Mobile / In-flow */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginLeft: '6px', borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '10px' }}>
              <button
                type="button"
                onClick={(e) => { e.preventDefault(); prevSlide(); }}
                aria-label="Previous slide"
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: 'none',
                  color: '#ffffff',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                onClick={(e) => { e.preventDefault(); nextSlide(); }}
                aria-label="Next slide"
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: 'none',
                  color: '#ffffff',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Side Stamp & Slide Indicators on Desktop */}
      <div className="fab-hero__side">
        <span>LA / CHENNAI</span>
        <b>
          Ready for
          <br />
          the next job.
        </b>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); prevSlide(); }}
            aria-label="Previous banner"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              color: '#ffffff',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#ea580c'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)'; }}
          >
            <ChevronLeft size={16} />
          </button>
          <span style={{ fontSize: '11px', color: '#ff8571', fontWeight: 700, minWidth: '40px', textAlign: 'center' }}>
            0{currentSlide + 1} / 0{heroSlides.length}
          </span>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); nextSlide(); }}
            aria-label="Next banner"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              color: '#ffffff',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#ea580c'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)'; }}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Slide Indicator Dots */}
        <div style={{ display: 'flex', gap: '6px', marginTop: '2px' }}>
          {heroSlides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              style={{
                width: currentSlide === idx ? '22px' : '6px',
                height: '6px',
                borderRadius: '3px',
                background: currentSlide === idx ? '#ea580c' : 'rgba(255, 255, 255, 0.35)',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="wrap fab-hero__bottom">
        <span>LAKSHMI AGENCY · PARRYS</span>
        <span>PRODUCTS / SOURCING / SUPPORT</span>
        <a href="#about">
          Scroll to explore <ArrowDownRight size={15} />
        </a>
      </div>
    </section>

    {/* Quick intro */}
    <section className="fab-intro">
      <div className="wrap fab-intro__grid">
        <div><span className="fab-label">ABOUT US</span><h2>We work with any type of <em>industrial product.</em></h2></div>
        <p>From a single replacement part to a wider project list, our team helps you narrow down options, check specifications and confirm availability.</p>
      </div>
      <div className="wrap fab-intro__quick">
        <div><span>01 / PRODUCT RANGE</span><b>{String(categories.length || fallbackCatalogue.categories.length).padStart(2, '0')} families</b></div>
        <div><span>02 / LISTED ENTRIES</span><b>{totalProducts}+ ranges</b></div>
        <div><span>03 / BRAND OPTIONS</span><b>{totalBrands}+ references</b></div>
        <Link to="/products">Open the catalogue <ArrowUpRight size={16} /></Link>
      </div>
    </section>

    {/* About */}
    <section className="fab-section fab-about" id="about">
      <div className="wrap fab-about__grid" style={{ alignItems: 'start' }}>
        <motion.div className="fab-about__visual" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .7 }}>
          <img loading="lazy" src="/images/lakshmi-agency-store.jpg" alt="Lakshmi Agency Parrys Store Showroom" style={{ objectFit: 'cover', height: '100%' }} />
          <span className="fab-image-wash" />
          <div className="fab-about__badge"><span>AUTHORISED DEALERS</span><b>CRI · SUGUNA · CROMPTON<br />V-GUARD · SENBA</b></div>
          <span className="fab-about__note">PARRYS · CHENNAI</span>
        </motion.div>
        <motion.div className="fab-about__copy" initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} variants={stagger}>
          <motion.span className="fab-label" variants={reveal}>ABOUT LAKSHMI AGENCY</motion.span>
          <motion.h2 variants={reveal}>Your Trusted Destination<br /><em>for Quality Products</em></motion.h2>
          <motion.p variants={reveal} style={{ fontSize: '15px', color: '#1e293b', fontWeight: 600, lineHeight: 1.7, margin: '14px 0 10px' }}>
            Welcome to Lakshmi Agency, your one-stop destination for Pumps &amp; Motors, Electrical Products, Pipes, Plumbing Materials and Sanitary Products.
          </motion.p>
          <motion.p variants={reveal} style={{ fontSize: '14px', color: '#475569', lineHeight: 1.7, margin: '0 0 18px' }}>
            We offer a wide selection of products across multiple categories and brands, making it convenient for customers to find their requirements under one roof.
          </motion.p>

          {/* More About Us Toggle Button */}
          <motion.div variants={reveal}>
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
          </motion.div>

          {/* Expandable About Us Content */}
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
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  padding: '24px',
                  borderRadius: '4px',
                  marginTop: '10px',
                  marginBottom: '20px',
                }}>
                  <p style={{ fontSize: '13px', color: '#334155', lineHeight: 1.7, margin: '0 0 20px', fontStyle: 'italic', borderLeft: '3px solid #ea580c', paddingLeft: '12px' }}>
                    "Our focus is on providing quality products, competitive pricing and friendly customer service. Whether you need a single product for your home or bulk quantities for a commercial project, Lakshmi Agency welcomes your enquiry."
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px', marginBottom: '20px' }}>
                    <div style={{ background: '#ffffff', padding: '16px', border: '1px solid #e2e8f0' }}>
                      <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', letterSpacing: '.08em', display: 'block', marginBottom: '6px' }}>OUR MISSION</span>
                      <p style={{ fontSize: '12px', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                        To provide quality products and reliable customer service while building long-term relationships with our customers.
                      </p>
                    </div>
                    <div style={{ background: '#ffffff', padding: '16px', border: '1px solid #e2e8f0' }}>
                      <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', letterSpacing: '.08em', display: 'block', marginBottom: '6px' }}>OUR VISION</span>
                      <p style={{ fontSize: '12px', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                        To become a trusted destination in Chennai for Pumps &amp; Motors, Electrical, Plumbing, Pipes and Sanitary Products.
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px' }}>
                    <div style={{ background: '#ffffff', padding: '16px', border: '1px solid #e2e8f0' }}>
                      <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', letterSpacing: '.08em', display: 'block', marginBottom: '10px' }}>WHAT WE OFFER</span>
                      <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12px', color: '#475569', lineHeight: 1.8 }}>
                        <li>Pumps &amp; Motors</li>
                        <li>Electrical Products</li>
                        <li>Plumbing Materials</li>
                        <li>PVC, CPVC and Other Pipes</li>
                        <li>Sanitary Products</li>
                        <li>Wholesale &amp; Retail Supply</li>
                      </ul>
                    </div>
                    <div style={{ background: '#ffffff', padding: '16px', border: '1px solid #e2e8f0' }}>
                      <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', letterSpacing: '.08em', display: 'block', marginBottom: '10px' }}>WHY CHOOSE LAKSHMI AGENCY?</span>
                      <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12px', color: '#475569', lineHeight: 1.8 }}>
                        <li>Multiple product categories under one roof</li>
                        <li>Wide range of brands</li>
                        <li>Competitive prices</li>
                        <li>Retail and wholesale enquiries</li>
                        <li>Convenient Parrys, Chennai location</li>
                        <li>Customer-focused service</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div variants={reveal} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Link className="fab-text-link" to="/about">Read complete business profile <ArrowRight size={16} /></Link>
            <Link className="fab-text-link" to="/gallery" style={{ color: '#ea580c' }}>View store gallery <ArrowUpRight size={15} /></Link>
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* Brand strip */}
    <section className="fab-clients" style={{ padding: '60px 0 68px', background: '#ffffff', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
      <div className="wrap">
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 36px' }}>
          <span className="fab-label" style={{ color: '#ea580c', letterSpacing: '.12em' }}>BRAND REFERENCES</span>
          <h2 style={{ fontSize: 'clamp(28px, 3.4vw, 38px)', fontWeight: 700, margin: '10px 0 14px', color: '#0f172a' }}>
            Explore Our Trusted Brands
          </h2>
          <p style={{ color: '#64748b', fontSize: '15px', lineHeight: 1.7, margin: 0 }}>
            We bring you a wide range of quality Pumps, Motors, Electrical, Plumbing and Sanitary products from multiple trusted brands, all under one roof.
          </p>
        </div>
      </div>
      <div className="fab-marquee" style={{ border: 0, padding: '16px 0', background: 'transparent' }}>
        <div className="fab-marquee__track" style={{ gap: '22px' }}>
          {[featuredPartnerBrands, featuredPartnerBrands].flat().map((b, i) => (
            <Link
              key={`${b.slug}-${i}`}
              to={`/brands/${b.slug}`}
              className="brand-scroll-card"
              title={`${b.name} - ${b.category}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '10px 18px',
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
                borderRadius: '8px',
                textDecoration: 'none',
                minWidth: '220px',
                height: '76px',
                flexShrink: 0,
                transition: 'all 0.2s ease',
              }}
            >
              <div
                style={{
                  width: '92px',
                  height: '52px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '4px',
                  background: '#f8fafc',
                  borderRadius: '6px',
                  border: '1px solid #f1f5f9',
                  flexShrink: 0,
                }}
              >
                {b.logo ? (
                  <img
                    src={b.logo}
                    alt={`${b.name} logo`}
                    loading="lazy"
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
                      fontSize: '13px',
                      color: '#ea580c',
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
                    color: '#0f172a',
                    fontSize: '13px',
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
                    color: '#ea580c',
                    fontSize: '10px',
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
      <div className="wrap" style={{ textAlign: 'center', marginTop: '24px' }}>
        <Link className="fab-text-link" to="/brands" style={{ fontSize: '12px' }}>
          Explore all {brands.length || totalBrands}+ brand relationships <ArrowUpRight size={15} />
        </Link>
      </div>
    </section>

    {/* Services */}
    <section className="fab-section fab-services">
      <div className="wrap">
        <div className="fab-section-head">
          <div><span className="fab-label">CORPORATE SERVICE</span><h2>Industrial product supply<br />&amp; <em>enquiry support.</em></h2></div>
          <div><p>Tell us what you need. We use your application details to point you towards the right product family and confirm availability.</p><Link className="fab-text-link" to="/services">All services <ArrowRight size={16} /></Link></div>
        </div>
        <motion.div className="fab-service-grid" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: .12 }}>
          {productsServices.map(({ icon: Icon, title, text, to }, i) => (
            <motion.div className="fab-service" variants={reveal} key={title} whileHover={{ y: -6 }}>
              <Link to={to}>
                <span className="fab-service__num">0{i + 1}</span>
                <span className="fab-service__icon"><Icon size={27} strokeWidth={1.5} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="fab-service__more">View range <ArrowUpRight size={16} /></span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Portfolio-style product families */}
    <section className="fab-section fab-portfolio">
      <div className="wrap">
        <div className="fab-section-head">
          <div><span className="fab-label">FROM THE CATALOGUE</span><h2>Explore by <em>product family.</em></h2></div>
          <div><p>Each card opens a filtered view of the catalogue. Exact models, specifications and prices are confirmed on enquiry.</p><Link className="fab-text-link" to="/products">View the full catalogue <ArrowUpRight size={16} /></Link></div>
        </div>
        <motion.div className="fab-portfolio__grid" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: .12 }}>
          {featuredCategories.map((c, i) => (
            <motion.div className="fab-portfolio__card" variants={reveal} key={c.slug}>
              <Link to={`/products?category=${c.slug}`}>
                <img loading="lazy" src={c.image_url || categoryImages[c.slug] || categoryImages.default} alt="" />
                <span className="fab-image-wash" />
                <span className="fab-portfolio__tag">0{i + 1} / {String(c.product_count || 0).padStart(2, '0')} LISTED</span>
                <span className="fab-portfolio__title">{c.name}</span>
                <span className="fab-portfolio__arrow"><ArrowUpRight size={18} /></span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
        {products.length > 0 && <p className="fab-portfolio__note">Representative category imagery. Confirm the exact product, specifications and availability with our team.</p>}
      </div>
    </section>

    {/* Featured & authentic products spotlight */}
    {products.length > 0 && (
      <section className="fab-section fab-featured-products" style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0', padding: '64px 0' }}>
        <div className="wrap">
          <div className="fab-section-head">
            <div>
              <span className="fab-label">FEATURED &amp; RECENT ADDITIONS</span>
              <h2>Industrial equipment &amp; <em>authentic products.</em></h2>
            </div>
            <div>
              <p>Direct from our warehouse in Parrys, Chennai. Explore our latest machinery, pumps, motors and accessories.</p>
              <Link className="fab-text-link" to="/products">View all {totalProducts} products <ArrowUpRight size={16} /></Link>
            </div>
          </div>
          <div className="product-grid" style={{ marginTop: '28px' }}>
            {products.map((p, i) => (
              <ProductCard key={`home-prod-${p.id || p.slug}-${i}`} product={p} />
            ))}
          </div>
        </div>
      </section>
    )}

    {/* Dark values section */}
    <section className="fab-values">
      <div className="wrap">
        <div className="fab-values__head"><span className="fab-label fab-label--light">WHY LAKSHMI AGENCY</span><h2>A dependable partner for <em>every enquiry.</em></h2></div>
        <div className="fab-values__grid">
          <div className="fab-value"><PackageCheck size={29} strokeWidth={1.4} /><h3>Product know-how</h3><p>Share the application, capacity and brand preference you know. Our team helps review the options in that category.</p><span>01</span></div>
          <div className="fab-value"><ShieldCheck size={29} strokeWidth={1.4} /><h3>Enquiry-led support</h3><p>Model, specification, price and availability are confirmed with our team before you make a decision.</p><span>02</span></div>
          <div className="fab-value"><MapPin size={29} strokeWidth={1.4} /><h3>Local presence</h3><p>Visit our store on Angappa Naicken Street in Parrys, or reach us by phone and email.</p><span>03</span></div>
        </div>
      </div>
    </section>

    {/* Process */}
    <section className="fab-section fab-process">
      <div className="wrap fab-process__grid">
        <div className="fab-process__visual">
          <img loading="lazy" src={editorialImages.process} alt="Industrial work in progress" />
          <span className="fab-image-wash" />
          <div className="fab-process__stamp"><span>SPEC</span><b>→ SOURCE<br />→ SUPPLY</b></div>
        </div>
        <div className="fab-process__copy">
          <span className="fab-label">WORK PROCESS</span>
          <h2>From requirement to <em>the right product.</em></h2>
          <p>We don't guess at the important details. Send what you know and our team will help fill in the gaps.</p>
          <div className="fab-steps">
            {[
              ['01', 'Share the need', 'Application, capacity, brand preference and quantity.'],
              ['02', 'Review options', 'We check the product families and brands listed for your category.'],
              ['03', 'Confirm details', 'Our team follows up on model, price, suitability and availability.'],
            ].map(([n, title, body]) => <div className="fab-step" key={n}><span>{n}</span><div><b>{title}</b><p>{body}</p></div><ArrowUpRight size={18} /></div>)}
          </div>
          <Link className="fab-btn fab-btn--navy" to="/quote">Build an enquiry <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>

    {/* Brief CTA */}
    <section className="fab-brief">
      <div className="wrap fab-brief__inner">
        <div><span className="fab-label fab-label--light">HAVE A PROJECT?</span><h2>Have a requirement?<br /><em>Send a brief!</em></h2></div>
        <div className="fab-brief__actions">
          <p>Tell us what you are working on. We will help get the right product conversation started.</p>
          <a className="fab-brief__mail" href={`mailto:${email}`}><Mail size={19} /> {email}</a>
          <Link className="fab-btn" to="/contact">Send brief <ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </section>

    {/* Catalogue at a glance */}
    <section className="fab-section fab-stats">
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

    {/* Useful starting points */}
    <section className="fab-section fab-guides">
      <div className="wrap">
        <div className="fab-section-head fab-section-head--compact"><div><span className="fab-label">FROM OUR CATALOGUE</span><h2>Useful starting points.</h2></div><Link className="fab-text-link" to="/products">Search the catalogue <ArrowUpRight size={16} /></Link></div>
        <div className="fab-guides__grid">
          {[
            { slug: 'pumps', name: 'Pumps', img: editorialImages.guidePumps, text: 'Monobloc, submersible, centrifugal and pressure ranges.' },
            { slug: 'electric-motors', name: 'Electric Motors', img: editorialImages.guideMotors, text: 'Motor ranges and custom motor cover enquiries.' },
            { slug: 'plumbing-hardware', name: 'Plumbing & Hardware', img: editorialImages.guidePlumbing, text: 'Plumbing goods and hardware for everyday site work.' },
          ].map((g, i) => <Link className="fab-guide" to={`/products?category=${g.slug}`} key={g.slug}><div className="fab-guide__image"><img loading="lazy" src={g.img} alt="" /><span className="fab-image-wash" /><span className="fab-guide__label">0{i + 1} / CATEGORY</span></div><div className="fab-guide__body"><h3>{g.name}</h3><p>{g.text}</p><span>View products <ArrowRight size={15} /></span></div></Link>)}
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
