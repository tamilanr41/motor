import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Camera, Check, Eye, MapPin, Phone, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTitle } from '../components/Site.jsx';

const galleryItems = [
  {
    id: 1,
    title: 'Lakshmi Agency Store Counter & Staff',
    category: 'store',
    categoryName: 'Store & Counter',
    image: '/images/lakshmi-agency-store.jpg',
    description: 'Our retail counter and showroom at Parrys, Chennai with knowledgeable staff ready to help with pump, motor and electrical enquiries.',
    badge: 'Main Store',
  },
  {
    id: 2,
    title: 'Dev Engineers Gear Pump Unit with Motor',
    category: 'pumps',
    categoryName: 'Pumps & Motors',
    image: '/products/batch5_1.jpg',
    description: 'Dev Engineers RDP-100 heavy duty gear pump coupled with industrial electric motor for oil and viscous fluid transfer.',
    badge: 'Machinery',
  },
  {
    id: 3,
    title: 'Belt Driven Air Compressor Unit',
    category: 'machinery',
    categoryName: 'Machinery',
    image: '/products/batch5_2.jpg',
    description: 'Heavy duty single cylinder air compressor mounted with high efficiency electric motor for workshop and pneumatic service.',
    badge: 'Compressor',
  },
  {
    id: 4,
    title: 'High Pressure Triplex Plunger Washer Unit',
    category: 'machinery',
    categoryName: 'Machinery',
    image: '/products/batch5_3.jpg',
    description: 'Industrial high pressure triplex plunger car washer and sprayer pump assembly with delivery hose.',
    badge: 'Sprayer / Washer',
  },
  {
    id: 5,
    title: 'Centrifugal Monobloc & Mini Pumps Range',
    category: 'pumps',
    categoryName: 'Pumps & Motors',
    image: '/products/batch5_4.jpg',
    description: 'Domestic and commercial self priming monobloc water pumps in 0.5 HP, 1 HP, 1.5 HP and 2 HP ratings.',
    badge: 'Monobloc Range',
  },
  {
    id: 6,
    title: 'Portable Diesel Engine Trolley Pump Set',
    category: 'pumps',
    categoryName: 'Pumps & Motors',
    image: '/products/batch5_5.jpg',
    description: 'Mobile trolley-mounted diesel engine pump set for agricultural dewatering, irrigation and construction sites.',
    badge: 'Engine Pump',
  },
  {
    id: 7,
    title: '200W IP66 Heavy Duty LED Flood Light',
    category: 'electrical',
    categoryName: 'Electrical & Sanitary',
    image: '/products/batch5_6.jpg',
    description: 'Commercial 200W IP66 weatherproof outdoor LED flood luminaire for industrial yards, godowns and buildings.',
    badge: 'Outdoor Light',
  },
  {
    id: 8,
    title: 'Automatic Liquid Level Float Switch Cable',
    category: 'electrical',
    categoryName: 'Electrical & Sanitary',
    image: '/products/batch5_7.jpg',
    description: 'High reliability automatic water level float controller with weighted counter-balance for overhead and sump tanks.',
    badge: 'Level Controller',
  },
  {
    id: 9,
    title: 'Slimline Dual Flush Cistern Tank',
    category: 'electrical',
    categoryName: 'Electrical & Sanitary',
    image: '/products/batch5_8.jpg',
    description: 'Durable white PVC slimline dual flush cistern tank for modern residential and commercial bathrooms.',
    badge: 'Sanitary Ware',
  },
  {
    id: 10,
    title: 'Flange Mounted Industrial Electric Motor',
    category: 'pumps',
    categoryName: 'Pumps & Motors',
    image: '/products/batch5_9.jpg',
    description: 'B5 flange-mounted 3-phase induction electric motor built for pumps, agitators and industrial machinery.',
    badge: 'Electric Motor',
  },
  {
    id: 11,
    title: 'Stainless Steel SS304 Centrifugal Pump',
    category: 'pumps',
    categoryName: 'Pumps & Motors',
    image: '/products/batch1_3.jpg',
    description: 'Corrosion resistant SS304 stainless steel monobloc centrifugal pump for chemical, RO and food grade applications.',
    badge: 'SS304 Pump',
  },
  {
    id: 12,
    title: 'Submersible Borewell Pump Assembly',
    category: 'pumps',
    categoryName: 'Pumps & Motors',
    image: '/products/batch1_6.jpg',
    description: 'Deep well multi-stage water-filled submersible pump set for agricultural and residential borewells.',
    badge: 'Borewell Pump',
  },
  {
    id: 13,
    title: 'Heavy Duty PVC Flexible Suction Hose',
    category: 'machinery',
    categoryName: 'Machinery',
    image: '/products/batch1_14.jpg',
    description: 'Reinforced spiral PVC green suction and delivery hose for agricultural and dewatering water pumps.',
    badge: 'Pipes & Hoses',
  },
  {
    id: 14,
    title: 'Digital Pump Starter & Control Panel',
    category: 'electrical',
    categoryName: 'Electrical & Sanitary',
    image: '/products/batch2_1.jpg',
    description: 'Single phase digital motor starter with dry run and overload auto-cut protection.',
    badge: 'Control Panel',
  },
  {
    id: 15,
    title: 'Commercial Multistage Pressure Booster Pump',
    category: 'pumps',
    categoryName: 'Pumps & Motors',
    image: '/products/batch1_5.jpg',
    description: 'Multi-stage inline booster pump for constant water pressure in apartments, hotels and commercial complexes.',
    badge: 'Booster Pump',
  },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState('all');
  const [activeModal, setActiveModal] = useState(null);

  const filtered = filter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === filter);

  return (
    <>
      <PageTitle
        eyebrow="GALLERY & SHOWROOM"
        title="Our Store & Genuine Product Showcase"
        body="Take a look at our Parrys store, counter, and wide selection of genuine pumps, motors, machinery, and electrical supplies."
        crumb="Gallery"
      />

      {/* Featured Real Store Banner */}
      <section className="section" style={{ background: '#ffffff', padding: '48px 0', borderBottom: '1px solid #f1f5f9' }}>
        <div className="wrap">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(15, 23, 42, 0.04)',
          }}>
            <div style={{ position: 'relative', minHeight: '380px', maxHeight: '480px', overflow: 'hidden', background: '#ffffff' }}>
              <img
                src="/images/lakshmi-agency-store.jpg"
                alt="Lakshmi Agency Parrys Store"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                background: 'linear-gradient(90deg, #00b3ff 0%, #bf2bdd 55%, #e70082 100%)',
                color: '#fff',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '.08em',
                padding: '5px 12px',
                borderRadius: '6px',
                textTransform: 'uppercase',
              }}>
                Authorised Dealer Store
              </span>
            </div>
            <div style={{ padding: '36px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span className="eyebrow" style={{ color: '#e70082' }}>VISIT OUR CHENNAI STORE</span>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 32px)', margin: '12px 0 16px', color: '#090909', fontWeight: 700, lineHeight: 1.25 }}>
                Authentic Products, Direct from Trusted Brands.
              </h2>
              <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.7, margin: '0 0 20px' }}>
                Walk into Lakshmi Agency at Angappa Naicken Street, Parrys. We maintain extensive on-site stock of Pumps, Motors, Electricals, Pipes and Sanitary fittings from top brands like <strong>CRI, Suguna, Crompton, V-Guard, Senba</strong> and many more.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', margin: '0 0 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#334155' }}>
                  <Check size={16} color="#16a34a" /> Authorised Dealerships
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#334155' }}>
                  <Check size={16} color="#16a34a" /> Retail &amp; Wholesale
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#334155' }}>
                  <Check size={16} color="#16a34a" /> In-Store Expert Advice
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#334155' }}>
                  <Check size={16} color="#16a34a" /> Quick Parrys Sourcing
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/contact" className="button button-dark" style={{ minHeight: '44px', padding: '0 20px' }}>
                  <MapPin size={16} /> Get Store Directions
                </Link>
                <a href="tel:8012772734" className="button button-outline-dark" style={{ minHeight: '44px', padding: '0 20px' }}>
                  <Phone size={16} /> Call Store: 80127 72734
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Filter & Grid */}
      <section className="section" style={{ padding: '60px 0 90px' }}>
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
            <div>
              <span className="eyebrow">EXPLORE GALLERY</span>
              <h2 style={{ fontSize: '28px', margin: '6px 0 0', fontWeight: 700, color: '#090909' }}>
                Showroom, Products &amp; Equipment
              </h2>
            </div>
            {/* Filter Pills */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {[
                { key: 'all', label: 'All Photos' },
                { key: 'store', label: 'Store & Counter' },
                { key: 'pumps', label: 'Pumps & Motors' },
                { key: 'machinery', label: 'Machinery & Tools' },
                { key: 'electrical', label: 'Electrical & Sanitary' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  style={{
                    border: '1px solid',
                    borderColor: filter === tab.key ? 'transparent' : '#e5e7eb',
                    background: filter === tab.key ? 'linear-gradient(90deg, #00b3ff 0%, #bf2bdd 55%, #e70082 100%)' : '#ffffff',
                    color: filter === tab.key ? '#ffffff' : '#090909',
                    fontSize: '12px',
                    fontWeight: 600,
                    padding: '8px 16px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Image Grid */}
          <motion.div
            layout
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '20px',
            }}
          >
            {filtered.map(item => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                }}
                onClick={() => setActiveModal(item)}
              >
                <div style={{
                  height: '220px',
                  position: 'relative',
                  overflow: 'hidden',
                  background: '#f8fafc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: item.category === 'store' ? '0' : '12px',
                }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '100%',
                      width: item.category === 'store' ? '100%' : 'auto',
                      height: item.category === 'store' ? '100%' : 'auto',
                      objectFit: item.category === 'store' ? 'cover' : 'contain',
                      transition: 'transform 0.4s ease',
                    }}
                  />
                  <span style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    background: 'rgba(15, 23, 42, 0.75)',
                    color: '#ffffff',
                    fontSize: '9px',
                    fontWeight: 700,
                    letterSpacing: '.06em',
                    padding: '3px 8px',
                    borderRadius: '2px',
                    textTransform: 'uppercase',
                  }}>
                    {item.badge}
                  </span>
                  <span style={{
                    position: 'absolute',
                    right: '10px',
                    bottom: '10px',
                    width: '32px',
                    height: '32px',
                    background: '#ffffff',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                    display: 'grid',
                    placeItems: 'center',
                    color: '#090909',
                    borderRadius: '50%',
                  }}>
                    <Eye size={16} />
                  </span>
                </div>
                <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <span style={{ fontSize: '10px', fontWeight: 700, color: '#e70082', letterSpacing: '.06em', textTransform: 'uppercase' }}>
                    {item.categoryName}
                  </span>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#090909', margin: '6px 0 8px', lineHeight: 1.35 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '12px', color: '#52525b', lineHeight: 1.6, margin: 0 }}>
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgba(9, 9, 9, 0.85)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
              style={{
                maxWidth: '780px',
                width: '100%',
                background: '#ffffff',
                border: '1px solid #cbd5e1',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
              }}
            >
              <button
                onClick={() => setActiveModal(null)}
                style={{
                  position: 'absolute',
                  top: '14px',
                  right: '14px',
                  zIndex: 2,
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: '#090909',
                  color: '#ffffff',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={18} />
              </button>
              <div style={{
                height: '420px',
                background: '#f8fafc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: activeModal.category === 'store' ? '0' : '20px',
              }}>
                <img
                  src={activeModal.image}
                  alt={activeModal.title}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    width: activeModal.category === 'store' ? '100%' : 'auto',
                    height: activeModal.category === 'store' ? '100%' : 'auto',
                    objectFit: activeModal.category === 'store' ? 'cover' : 'contain',
                  }}
                />
              </div>
              <div style={{ padding: '24px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#e70082', letterSpacing: '.08em', textTransform: 'uppercase' }}>
                  {activeModal.badge} · {activeModal.categoryName}
                </span>
                <h3 style={{ fontSize: '20px', fontWeight: 700, margin: '8px 0 10px', color: '#090909' }}>
                  {activeModal.title}
                </h3>
                <p style={{ color: '#475569', fontSize: '13px', lineHeight: 1.7, margin: '0 0 18px' }}>
                  {activeModal.description}
                </p>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <Link
                    to={`/quote?product=${encodeURIComponent(activeModal.title)}`}
                    className="button button-dark"
                  >
                    Enquire About This Product <ArrowRight size={15} />
                  </Link>
                  <button
                    onClick={() => setActiveModal(null)}
                    className="button button-outline-dark"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
