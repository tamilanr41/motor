import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Phone, MessageCircle, X, MapPin, Mail, ArrowRight, Droplets, Facebook, Instagram, Youtube, UserRound, ChevronDown } from 'lucide-react';
import { api } from '../services/api.js';
import { productImageFor, productMessage, waLink } from '../utils/content.js';
import { fallbackCatalogue } from '../utils/catalogue.js';
import { SiteLogo } from './SiteLogo.jsx';
import { motion, useScroll, useSpring } from 'framer-motion';
import { LanguageSwitcher } from '../i18n/LanguageSwitcher.jsx';

const nav=[['Home','/'],['About Us','/about'],['Product','/products'],['Service','/services'],['Gallery','/gallery'],['Contact','/contact']];

const productDropdownColumns = [
  {
    title: 'Pumps & Motors',
    to: '/products?category=pumps-motors',
    links: [
      { label: 'Domestic Pumps (All)', to: '/products?category=pumps-motors&subcategory=domestic' },
      { label: 'Self Priming Pumps', to: '/products?category=pumps-motors&subcategory=domestic&type=self-priming' },
      { label: 'Openwell Submersible', to: '/products?category=pumps-motors&subcategory=domestic&type=openwell' },
      { label: 'Jet & Shallow Well Pumps', to: '/products?category=pumps-motors&subcategory=domestic&type=jet' },
      { label: 'Borewell Submersible', to: '/products?category=pumps-motors&subcategory=domestic&type=borewell-sub' },
      { label: 'Agriculture Pumps', to: '/products?category=pumps-motors&subcategory=agriculture' },
      { label: 'Industrial Pumps', to: '/products?category=pumps-motors&subcategory=industrial' },
      { label: 'Commercial Pumps', to: '/products?category=pumps-motors&subcategory=commercial' },
    ],
  },
  {
    title: 'Product Families',
    to: '/products',
    links: [
      { label: 'All Products Catalogue', to: '/products' },
      { label: 'Electrical & Plumbing', to: '/products?category=electrical-plumbing' },
      { label: 'Sanitary Ware', to: '/products?category=sanitary' },
      { label: 'Pipes & Fittings', to: '/products?category=pipes' },
      { label: 'Refer Senba Pumps', to: '/products?category=pumps-motors&brand=senba' },
      { label: 'Explore All Brands', to: '/brands' },
    ],
  },
];

const getPhoneText = (val) => {
  if (typeof val === 'string' && val.trim()) return val;
  if (val && typeof val === 'object' && typeof val.value === 'string' && val.value.trim()) return val.value;
  return '80127 72734, 97872 12722, 044-45522370';
};

export function Header(){
  const [open,setOpen]=useState(false),[productMenuOpen,setProductMenuOpen]=useState(false),[settings,setSettings]=useState(() => fallbackCatalogue.settings || {}),[scrolled,setScrolled]=useState(false);const loc=useLocation();
  useEffect(()=>{setOpen(false);setProductMenuOpen(false);api.get('/settings/public').then(r=>setSettings(r.data)).catch(()=>{ setSettings(fallbackCatalogue.settings || {}); });},[loc.pathname,loc.search]);
  useEffect(()=>{const onScroll=()=>setScrolled(window.scrollY>10);onScroll();window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll);},[]);
  const accountUrl=localStorage.getItem('la_customer_token')?'/account/dashboard':'/account/login';
  const headerClass=`site-header${loc.pathname==='/'?' home':''}${scrolled?' scrolled':''}`;
  return <header className={headerClass}>
    <div className="wrap nav-row">
      <Link to="/" className="brand-lockup">
        <span className="brand-logo"><SiteLogo className="site-logo"/></span>
        <span>
          <b>{settings.business_name||'LAKSHMI AGENCY'}</b>
          <small>Everything you need. All under one roof</small>
        </span>
      </Link>
      <nav className={open?'main-nav open':'main-nav'}>
        {nav.map(([label,url])=>url==='/products'?(
          <div
            key={url}
            className={`nav-dropdown-wrap${productMenuOpen?' is-open':''}`}
            onMouseEnter={()=>setProductMenuOpen(true)}
            onMouseLeave={()=>setProductMenuOpen(false)}
          >
            <NavLink to={url} className={({isActive})=>`nav-dropdown-trigger${isActive||loc.pathname.startsWith('/products')?' active':''}`}>
              <span>{label}</span>
              <ChevronDown size={14} className="nav-dropdown-chevron"/>
            </NavLink>
            <div className="nav-mega-dropdown" role="menu" aria-label="Product categories">
              <div className="nav-mega-grid">
                {productDropdownColumns.map(col=>(
                  <div key={col.title} className="nav-mega-col">
                    <Link to={col.to} className="nav-mega-heading" onClick={()=>setProductMenuOpen(false)}>{col.title}</Link>
                    <ul>
                      {col.links.map(item=>(
                        <li key={item.to}><Link to={item.to} onClick={()=>setProductMenuOpen(false)}>{item.label}</Link></li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="nav-mega-col nav-mega-support">
                  <span className="nav-mega-eyebrow">TECHNICAL TEAM SUPPORT</span>
                  <p>Call or WhatsApp for Senba Pumps, Agriculture &amp; Domestic pump selection.</p>
                  <a href="tel:+918012772734" className="nav-mega-contact"><Phone size={14}/> Call: 80127 72734</a>
                  <a href={waLink('918012772734','Hello Lakshmi Agency Technical Team, I need pump & product guidance.')} target="_blank" rel="noreferrer" className="nav-mega-contact is-wa"><MessageCircle size={14}/> WhatsApp: +91 80127 72734</a>
                  <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer" className="nav-mega-contact is-yt"><Youtube size={14}/> YouTube Channel</a>
                </div>
              </div>
            </div>
          </div>
        ):<NavLink end={url==='/'} key={url} to={url}>{label}</NavLink>)}
        <LanguageSwitcher />
        <Link className="nav-account" to={accountUrl}><UserRound size={15}/>{localStorage.getItem('la_customer_token')?'My account':'Sign in'}</Link>
        <Link className="nav-quote" to="/quote">Request a quote <ArrowUpRight size={15}/></Link>
      </nav>
      <div className="nav-mobile-actions">
        <LanguageSwitcher mobile />
        <Link to="/quote" className="mobile-quote">Quote</Link>
        <button aria-label="Toggle menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </div>
  </header>;
}

export const YOUTUBE_CHANNEL_URL = 'https://youtube.com/@lakshmiagency-t7p?si=qs1zJovlxavLWQ3E';
export const resolveYoutubeUrl = (val) => (!val || String(val).includes('lakshmiagencychennai')) ? YOUTUBE_CHANNEL_URL : val;

export function Footer(){
  const [s,setS]=useState(() => fallbackCatalogue.settings || {});useEffect(()=>{api.get('/settings/public').then(r=>setS(r.data)).catch(()=>{ setS(fallbackCatalogue.settings || {}); });},[]);
  const phones=getPhoneText(s?.phones).split(',').map(x=>x.trim()).filter(Boolean);
  const emailAddress = s.email || 'chennailakshmiagency@gmail.com';
  const socials=[
    ['youtube_url', Youtube, resolveYoutubeUrl(s.youtube_url), 'YouTube'],
    ['instagram_url', Instagram, s.instagram_url || 'https://www.instagram.com/chennailakshmiagency/', 'Instagram'],
    ['facebook_url', Facebook, s.facebook_url || 'https://www.facebook.com/profile.php?id=61561044416459', 'Facebook'],
  ];
  return <footer className="footer">
    <div className="wrap footer-grid">
      <div className="footer-about">
        <Link to="/" className="brand-lockup footer-brand">
          <span className="brand-logo"><SiteLogo className="site-logo"/></span>
          <span>
            <b>{s.business_name||'LAKSHMI AGENCY'}</b>
            <small>Everything you need. All under one roof</small>
          </span>
        </Link>
        <p>{s.footer_text||'Dependable products for domestic, commercial and industrial requirements. Speak with our team for product information and quotations.'}</p>
        <Link className="footer-link" to="/about">More about us <ArrowRight size={15}/></Link>
        <div className="social-links">
          {socials.map(([key,Icon,url,label])=><a key={key} href={url} target="_blank" rel="noreferrer" aria-label={label} title={label}><Icon size={16}/></a>)}
        </div>
      </div>
      <div>
        <h4>Explore</h4>
        <Link to="/">Home</Link>
        <Link to="/about">About us</Link>
        <Link to="/products">Product catalogue</Link>
        <Link to="/services">Services</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/quote">Request a quote</Link>
        <Link to="/privacy-policy">Privacy Policy</Link>
        <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
      </div>
      <div>
        <h4>Contact</h4>
        <p><MapPin size={15}/>{s.address||'Old No: 99, New No: 203, Angappa Naicken Street, Parrys, Chennai – 600001, Tamil Nadu, India.'}</p>
        <a
          className="footer-email-big"
          href={`mailto:${emailAddress}`}
          style={{ fontSize: '18px', fontWeight: 700, color: '#090909', lineHeight: 1.35 }}
        >
          <Mail size={19}/>{emailAddress}
        </a>
        {phones.map((p,i)=><a key={i} href={`tel:${p.replace(/[^\d+]/g,'')}`}><Phone size={15}/>{p}</a>)}
      </div>
      <div className="footer-cta">
        <span className="eyebrow">NEED PRODUCT SUPPORT?</span>
        <h3>Let's find the right fit for your requirement.</h3>
        <Link to="/quote" className="button button-light">Talk to our team <ArrowUpRight size={16}/></Link>
      </div>
    </div>
    <div className="wrap footer-bottom">
      <span>© {new Date().getFullYear()} Lakshmi Agency. All rights reserved.</span>
      <span style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
        <Link to="/privacy-policy">Privacy Policy</Link>
        <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
        <span>GST: {s.gst_number||'33CYHPS0640F1ZM'}</span>
      </span>
    </div>
  </footer>;
}

export function FloatingWhatsApp({product}){
  const [settings,setSettings]=useState(() => fallbackCatalogue.settings || {});useEffect(()=>{api.get('/settings/public').then(r=>setSettings(r.data)).catch(()=>{ setSettings(fallbackCatalogue.settings || {}); });},[]);
  const configured=Boolean(settings.whatsapp_number),url=configured?waLink(settings.whatsapp_number,product?productMessage(product):'Hello Lakshmi Agency, I would like to enquire about your products and services.'):'/quote';
  return <a className="whatsapp-float" href={url} target={configured?'_blank':undefined} rel={configured?'noreferrer':undefined} aria-label={configured?'WhatsApp enquiry':'Send an enquiry'}><MessageCircle size={20}/><span>{configured?'WhatsApp':'Enquire now'}</span></a>;
}

export function PageTitle({eyebrow,title,body,crumb}){return <div className="page-title"><div className="wrap"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>{crumb||title}</span></div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{body&&<p>{body}</p>}</div></div>}

export function ContactStrip(){const [s,setS]=useState(() => fallbackCatalogue.settings || {});useEffect(()=>{api.get('/settings/public').then(r=>setS(r.data)).catch(()=>{ setS(fallbackCatalogue.settings || {}); });},[]);const phone=getPhoneText(s?.phones).split(',')[0].trim();const email=s.email||'chennailakshmiagency@gmail.com';return <div className="contact-strip"><div className="wrap strip-inner" style={{flexWrap:'wrap',gap:'18px'}}><div><span className="strip-icon"><Phone size={18}/></span><span><small>Call our team</small><b style={{fontSize:'14px'}}>{phone}</b></span></div><div><span className="strip-icon"><Mail size={18}/></span><span><small>Email us</small><a href={`mailto:${email}`} style={{fontSize:'18px',fontWeight:700,color:'#090909',textDecoration:'none',display:'block'}}>{email}</a></span></div><div><span className="strip-icon"><MapPin size={18}/></span><span><small>Find our store</small><b>Parrys, Chennai</b></span></div><Link to="/quote" className="button button-dark">Send an enquiry <ArrowRight size={16}/></Link></div></div>}

export function EmptyCatalog(){return <div className="empty-catalog"><div className="empty-icon"><Droplets/></div><h3>Call our technical team for product availability</h3><p>For Senba Pumps, Agriculture, Domestic, Industrial or Commercial pumps, speak directly with our technical team or WhatsApp us for immediate sizing &amp; pricing.</p><div style={{display:'flex',gap:'10px',justifyContent:'center',flexWrap:'wrap',marginTop:'14px'}}><a href="tel:+918012772734" className="button button-dark"><Phone size={15}/> Call Technical Team: 80127 72734</a><a href="https://wa.me/918012772734?text=Hello%20Lakshmi%20Agency%2C%20I%20would%20like%20to%20speak%20with%20your%20technical%20team%20for%20pump%20details." target="_blank" rel="noreferrer" className="button" style={{background:'#16a34a',color:'#ffffff'}}><MessageCircle size={15}/> WhatsApp: +91 80127 72734</a><Link to="/quote" className="button button-outline-dark">Ask our team <ArrowRight size={16}/></Link></div></div>}

export function ProductCard({product}){
  const image=productImageFor(product);
  const brandList=product.brand_list||String(product.brands||'').split(',').map(x=>x.trim()).filter(Boolean);
  const brandLabel=brandList.length>3?`${brandList.slice(0,2).join(', ')} +${brandList.length-2}`:brandList.join(', ');
  const priceText=product.price?`₹${Number(product.price).toLocaleString('en-IN')}`:'Enquire for Price';
  const catTrail=[product.category_name,product.subcategory_name].filter(Boolean).join(' › ')||'Industrial Product';
  return <article className="product-card senba-product-card">
    <Link to={`/products/${product.slug}`} className="product-image senba-product-image">
      <img loading="lazy" src={image} alt={`${product.category_name||'Industrial'} range image for ${product.name}`} onError={(e)=>{if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback='1';e.currentTarget.src='/products/self-priming-regenerative-domestic-water-pump.jpg';}}}/>
    </Link>
    <div className="product-info senba-product-info">
      <p className="senba-card-crumb">{catTrail}</p>
      <h3><Link to={`/products/${product.slug}`}>{product.name}</Link></h3>
      <div className="product-meta">
        {brandLabel&&<span title={brandList.join(', ')}><b>Brand:</b> {brandLabel}</span>}
        {product.hp_rating&&<span><b>HP:</b> {product.hp_rating}</span>}
        {product.phase&&<span><b>Spec:</b> {product.phase}</span>}
      </div>
      <div className="senba-card-price-row">
        <div>
          {product.price&&<small className="senba-from-label">From </small>}
          <span className="senba-card-price">{priceText}</span>
          {product.price&&<span className="senba-gst-note">+ GST</span>}
        </div>
        <Link to={`/quote?product=${encodeURIComponent(product.name)}`} className="senba-card-enquire">Enquire <ArrowUpRight size={13}/></Link>
      </div>
    </div>
  </article>;
}

function ScrollProgress(){const {scrollYProgress}=useScroll();const scaleX=useSpring(scrollYProgress,{stiffness:90,damping:28,restDelta:.001});return <motion.div aria-hidden="true" className="scroll-progress" style={{scaleX,transformOrigin:'0%'}}/>}
export function Layout({children}){return <><ScrollProgress/><Header/><main style={{background:'#ffffff'}}>{children}</main><Footer/><FloatingWhatsApp/></>}
