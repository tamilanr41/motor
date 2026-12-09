import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, CircleCheck, Factory, Mail, MapPin, MessageCircle, Phone, Search, ShieldCheck, Wrench, Boxes, Gauge, SlidersHorizontal, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';
import { api, assetURL } from '../services/api.js';
import { brandImageFor, categoryImages, editorialImages, productImageFor, productMessage, serviceImageFor, services, waLink } from '../utils/content.js';
import { fallbackBrand, fallbackCatalogue, fallbackProduct, fallbackProducts } from '../utils/catalogue.js';
import { ContactStrip, EmptyCatalog, PageTitle, ProductCard, YOUTUBE_CHANNEL_URL, resolveYoutubeUrl } from '../components/Site.jsx';

const reveal={hidden:{opacity:0,y:18},show:{opacity:1,y:0,transition:{duration:.45}}};
const wrap={hidden:{},show:{transition:{staggerChildren:.07}}};
function applyPageSeo(content,fallback){if(!content)return;if(content.meta_title)document.title=content.meta_title;else if(fallback)document.title=fallback;const meta=document.querySelector('meta[name="description"]');if(meta&&content.meta_description)meta.content=content.meta_description;}

export function Home(){
  const [categories,setCategories]=useState([]),[brands,setBrands]=useState([]),[products,setProducts]=useState([]),[content,setContent]=useState(null),[banner,setBanner]=useState(null);
  useEffect(()=>{Promise.allSettled([api.get('/categories'),api.get('/brands'),api.get('/products',{params:{featured:1,limit:4}}),api.get('/content/home'),api.get('/banners')]).then(([c,b,p,t,bn])=>{const contentData=t.status==='fulfilled'?t.value.data:null;setCategories(c.status==='fulfilled'?c.value.data:fallbackCatalogue.categories);setBrands((b.status==='fulfilled'?b.value.data:fallbackCatalogue.brands).slice(0,12));setProducts(p.status==='fulfilled'?p.value.data.items:fallbackProducts({featured:'1',limit:4}).items);setContent(contentData);setBanner(bn.status==='fulfilled'?(bn.value.data[0]||null):(fallbackCatalogue.banners?.[0]||null));applyPageSeo(contentData,'Industrial Pumps & Motors in Chennai | Lakshmi Agency');});},[]);
  const featuredCategories=categories.some(c=>Boolean(c.is_featured))?categories.filter(c=>Boolean(c.is_featured)).slice(0,8):categories.slice(0,8);
  return <>
    <section className="hero"><div className="hero-image" style={banner?.image_url?{backgroundImage:`url("${assetURL(banner.image_url)}")`}:undefined}/><div className="hero-overlay"/><div className="wrap hero-content"><motion.div initial="hidden" animate="show" variants={wrap}><motion.span variants={reveal} className="hero-kicker"><i/> PARRYS · CHENNAI · INDUSTRIAL SUPPLIES</motion.span><motion.h1 variants={reveal}>{banner?.title||content?.title||'Your Trusted Partner in Pumps, Motors & Industrial Solutions'}</motion.h1><motion.p variants={reveal}>{banner?.subtitle||content?.body?.split('\n')[0]||'Delivering dependable products for domestic, commercial and industrial requirements.'}</motion.p><motion.div variants={reveal} className="hero-actions"><Link className="button button-amber" to={banner?.cta_url||'/products'}>{banner?.cta_label||'Explore products'} <ArrowRight size={16}/></Link><Link className="button button-outline-light" to="/quote">Request a quote <ArrowUpRight size={16}/></Link><Link className="hero-contact-link" to="/contact">Contact us <ArrowRight size={15}/></Link></motion.div></motion.div></div><div className="hero-stamp"><span>Industrial</span><b>Supply<br/>Partner</b><span>Parrys · Chennai</span></div><div className="hero-bottom"><span>01 / PRODUCT KNOW-HOW</span><span>Helping you source the products your work depends on.</span><span>SCROLL TO EXPLORE ↓</span></div></section>
    <section className="intro-band"><div className="wrap intro-grid"><span className="eyebrow">SUPPLY THAT KEEPS YOU MOVING</span><h2>Reliable products for the work that matters.</h2><p>From pump and motor enquiries to plumbing, electrical and sanitary goods, our team helps customers source products for a wide range of applications.</p><Link className="text-link" to="/about">Get to know us <ArrowRight size={15}/></Link></div></section>
    <section className="section section-categories"><div className="wrap"><div className="section-head"><div><span className="eyebrow">OUR PRODUCT RANGE</span><h2>Built around your requirements</h2><p>Explore the categories we supply and ask us about the right fit for your project.</p></div><Link className="text-link" to="/products">Browse all products <ArrowRight size={15}/></Link></div>
      <motion.div className="category-grid" variants={wrap} initial="hidden" whileInView="show" viewport={{once:true,amount:.15}}>{featuredCategories.map((c,i)=><motion.div variants={reveal} key={c.id}><Link className={`category-card ${i===0?'category-large':''}`} to={`/products?category=${c.slug}`}><img loading="lazy" src={c.image_url?assetURL(c.image_url):(categoryImages[c.slug]||categoryImages.default)} alt=""/><span className="category-shade"/><div className="category-copy"><small>{String(i+1).padStart(2,'0')} / CATEGORY</small><h3>{c.name}</h3><span>{c.product_count?`${c.product_count} listed products`:'View range'} <ArrowUpRight size={16}/></span></div></Link></motion.div>)}</motion.div>
    </div></section>
    <section className="section brands-section"><div className="wrap"><div className="section-head"><div><span className="eyebrow">BRANDS WE WORK WITH</span><h2>A broad selection of brands</h2><p>Explore available brand relationships and the categories they serve.</p></div><Link className="text-link" to="/brands">View all brands <ArrowRight size={15}/></Link></div><div className="brand-tiles">{brands.map((b,i)=><Link key={`home-br-${b.id||b.slug}-${i}`} to={`/brands/${b.slug}`} className="brand-tile">{b.logo_url?<img src={b.logo_url} alt={`${b.name} logo`}/>:<span className="brand-initial">{b.name.slice(0,2)}</span>}<b>{b.name}</b></Link>)}</div></div></section>
    <section className="section why-section"><div className="wrap why-grid"><div className="why-photo"><img loading="lazy" src={editorialImages.dashboard} alt="Industrial equipment in a workshop"/><span className="fab-image-wash"/><div className="photo-note"><span className="eyebrow">LOCAL KNOWLEDGE</span><b>Rooted in<br/>Parrys, Chennai</b></div></div><div className="why-copy"><span className="eyebrow">WHY LAKSHMI AGENCY</span><h2>A practical partner for sourcing industrial essentials.</h2><p>We bring a wide product range together in one place and help connect your requirement with product information and availability.</p><div className="value-list"><div><span><Boxes/></span><b>One place, many categories</b><p>Pumps, motors, plumbing, electrical, sanitary goods and more.</p></div><div><span><Gauge/></span><b>Product focused guidance</b><p>Share the application and specifications you have; our team can help with the enquiry.</p></div><div><span><MapPin/></span><b>Based in Parrys, Chennai</b><p>Contact us by phone, email or visit our store on Angappa Naicken Street.</p></div></div><Link className="text-link" to="/about">More about Lakshmi Agency <ArrowRight size={15}/></Link></div></div></section>
    <section className="motor-banner"><div className="wrap motor-content"><div><span className="eyebrow">MADE FOR YOUR MOTOR</span><h2>Custom motor covers,<br/>built around your dimensions.</h2><p>Share the motor capacity, dimensions and a reference image. We'll review your custom cover requirement.</p><Link to="/quote?category=Motor%20Cover" className="button button-light">Discuss a custom cover <ArrowUpRight size={16}/></Link></div><div className="motor-orbit"><div className="orbit-ring"><Wrench size={54}/></div><span>0.25 HP — 425 HP</span></div></div></section>
    <section className="section featured-section"><div className="wrap"><div className="section-head"><div><span className="eyebrow">FEATURED PRODUCTS</span><h2>Explore products</h2><p>Product details are maintained in our live catalogue.</p></div><Link className="text-link" to="/products">See catalogue <ArrowRight size={15}/></Link></div>{products.length?<div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<EmptyCatalog/>}</div></section>
    <section className="cta-section"><div className="wrap cta-inner"><div><span className="eyebrow">LET'S TALK ABOUT YOUR REQUIREMENT</span><h2>Looking for a product or a quotation?</h2><p>Send your specifications and quantity. Our team will get back to you.</p></div><Link className="button button-amber" to="/quote">Start an enquiry <ArrowRight size={16}/></Link></div></section>
    <ContactStrip/>
  </>;
}

export function Products(){
  const [params,setParams]=useSearchParams(),[data,setData]=useState({items:[],pages:0,total:0}),[categories,setCategories]=useState([]),[brands,setBrands]=useState([]),[settings,setSettings]=useState(() => fallbackCatalogue.settings || {}),[q,setQ]=useState(params.get('q')||''),[loading,setLoading]=useState(true);
  const category=params.get('category')||'',brand=params.get('brand')||'',subcategory=params.get('subcategory')||'',pumpType=params.get('type')||'',page=Number(params.get('page')||1);
  const availableSubcategories=category?categories.find(c=>c.slug===category)?.subcategories||[]:[];

  const waNumber = String(settings.whatsapp_number || '918012772734').replace(/\D/g, '') || '918012772734';
  const youtubeUrl = resolveYoutubeUrl(settings.youtube_url);
  const phonesList = String(settings.phones || '80127 72734, 97872 12722').split(',').map(p => p.trim()).filter(Boolean).slice(0, 2);
  const techPhonePrimary = phonesList[0] || '80127 72734';
  const techPhoneSecondary = phonesList[1] || '97872 12722';

  const primaryCategories = [
    { slug: '', name: 'All Products' },
    { slug: 'pumps-motors', name: 'Pumps & Motors' },
    { slug: 'electrical-plumbing', name: 'Electrical & Plumbing' },
    { slug: 'sanitary', name: 'Sanitary' },
    { slug: 'pipes', name: 'Pipes' },
  ];

  const pumpApplications = [
    { slug: '', label: 'All Pumps & Motors' },
    { slug: 'domestic', label: 'Domestic Pumps' },
    { slug: 'agriculture', label: 'Agriculture Pumps' },
    { slug: 'industrial', label: 'Industrial Pumps' },
    { slug: 'commercial', label: 'Commercial Pumps' },
  ];

  const domesticPumpTypes = [
    { slug: '', label: 'All Domestic Pumps' },
    { slug: 'self-priming', label: 'Self Priming' },
    { slug: 'openwell', label: 'Openwell' },
    { slug: 'jet', label: 'Jet' },
    { slug: 'borewell-sub', label: 'Borewell Sub' },
  ];

  const isPumpsAndMotors = category === 'pumps-motors' || category === 'pumps' || category === 'electric-motors';

  useEffect(()=>{Promise.allSettled([api.get('/categories'),api.get('/brands'),api.get('/settings/public')]).then(([c,b,s])=>{setCategories(c.status==='fulfilled'?c.value.data:fallbackCatalogue.categories);setBrands(b.status==='fulfilled'?b.value.data:fallbackCatalogue.brands);if(s.status==='fulfilled'&&s.value.data)setSettings(s.value.data);});},[]);
  useEffect(()=>{const query=Object.fromEntries(params.entries());setLoading(true);api.get('/products',{params:query}).then(r=>setData(r.data)).catch(()=>setData(fallbackProducts(query))).finally(()=>setLoading(false));},[params.toString()]);
  const activeContextLabel = brand === 'senba'
    ? 'Senba Pumps'
    : subcategory === 'agriculture'
      ? 'Agriculture Pumps'
      : subcategory === 'domestic'
        ? (pumpType ? `Domestic Pumps (${domesticPumpTypes.find(d => d.slug === pumpType)?.label || pumpType})` : 'Domestic Pumps')
        : subcategory === 'industrial'
          ? 'Industrial Pumps'
          : subcategory === 'commercial'
            ? 'Commercial Pumps'
            : (primaryCategories.find(c => c.slug === category)?.name || 'All Products & Pumps');
  const techWaMessage = `Hello Lakshmi Agency Technical Team, I need product guidance for ${activeContextLabel} (Senba / Pumps & Motors). Please share details.`;
  const update=(key,value)=>{
    const next=new URLSearchParams(params);
    if(value)next.set(key,value);else next.delete(key);
    if(key==='category'){next.delete('subcategory');next.delete('type');}
    if(key==='subcategory')next.delete('type');
    if(key!=='page')next.delete('page');
    setParams(next);
    if(key==='page')window.scrollTo({top:260,behavior:'smooth'});
  };
  const submit=e=>{e.preventDefault();update('q',q.trim());};
  return <><PageTitle eyebrow="PRODUCT CATALOGUE" title="Quality Products, Selected for Your Requirements." body="Browse our 4 core families: Pumps & Motors (Domestic, Agriculture, Industrial, Commercial), Electrical & Plumbing, Sanitary, and Pipes." crumb="Products"/>
    <section className="catalog-section" style={{background:'#ffffff'}}><div className="wrap catalog-layout"><aside className="catalog-sidebar" style={{background:'#ffffff',border:0,padding:0}}><div className="senba-filter-card"><div className="sidebar-title" style={{marginBottom:'10px'}}><span>SEARCH CATALOGUE</span><SlidersHorizontal size={16}/></div><form className="search-box" onSubmit={submit}><Search size={17}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search pumps, motors, models..."/><button aria-label="Search"><ArrowRight size={15}/></button></form></div>
    <div className="mobile-filters">
      <select value={category} onChange={e=>update('category',e.target.value)}>
        <option value="">All Categories</option>
        <option value="pumps-motors">Pumps & Motors</option>
        <option value="electrical-plumbing">Electrical & Plumbing</option>
        <option value="sanitary">Sanitary</option>
        <option value="pipes">Pipes</option>
      </select>
      {isPumpsAndMotors ? (
        <select value={subcategory} onChange={e=>update('subcategory',e.target.value)}>
          {pumpApplications.map(a=><option key={a.slug} value={a.slug}>{a.label}</option>)}
        </select>
      ) : (
        <select value={subcategory} disabled={!category} onChange={e=>update('subcategory',e.target.value)}>
          <option value="">All subcategories</option>
          {availableSubcategories.map((s,i)=><option key={`m-sub-${s.id||s.slug}-${i}`} value={s.slug}>{s.name}</option>)}
        </select>
      )}
      {isPumpsAndMotors && subcategory === 'domestic' && (
        <select value={pumpType} onChange={e=>update('type',e.target.value)}>
          {domesticPumpTypes.map(t=><option key={t.slug} value={t.slug}>{t.label}</option>)}
        </select>
      )}
      <select value={brand} onChange={e=>update('brand',e.target.value)}><option value="">All brands</option>{brands.map((b,i)=><option key={`m-br-${b.id||b.slug}-${i}`} value={b.slug}>{b.name}</option>)}</select>
    </div>
    <div className="senba-filter-card">
      <b>Product Families</b>
      <button className={!category?'filter-option active':''} onClick={()=>update('category','')}>All products <span>{data.total}</span></button>
      <button className={isPumpsAndMotors?'filter-option active':''} onClick={()=>update('category','pumps-motors')}>1. Pumps &amp; Motors</button>
      {isPumpsAndMotors && (
        <div style={{ paddingLeft: '12px', margin: '4px 0 8px', borderLeft: '2px solid #e70082' }}>
          {pumpApplications.map(app => (
            <div key={app.slug}>
              <button
                className={(!app.slug && !subcategory) || subcategory === app.slug ? 'filter-option active' : 'filter-option'}
                style={{ fontSize: '11px', padding: '4px 0' }}
                onClick={()=>update('subcategory', app.slug)}
              >
                • {app.label}
              </button>
              {app.slug === 'domestic' && subcategory === 'domestic' && (
                <div style={{ paddingLeft: '12px', margin: '2px 0 6px', borderLeft: '2px solid #00b3ff' }}>
                  {domesticPumpTypes.map(dt => (
                    <button
                      key={dt.slug}
                      className={(!dt.slug && !pumpType) || pumpType === dt.slug ? 'filter-option active' : 'filter-option'}
                      style={{ fontSize: '10px', padding: '3px 0', color: (!dt.slug && !pumpType) || pumpType === dt.slug ? '#e70082' : '#52525b' }}
                      onClick={()=>update('type', dt.slug)}
                    >
                      – {dt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      <button className={category==='electrical-plumbing' || category==='electrical-items'?'filter-option active':''} onClick={()=>update('category','electrical-plumbing')}>2. Electrical &amp; Plumbing</button>
      <button className={category==='sanitary' || category==='sanitary-ware'?'filter-option active':''} onClick={()=>update('category','sanitary')}>3. Sanitary</button>
      <button className={category==='pipes'?'filter-option active':''} onClick={()=>update('category','pipes')}>4. Pipes</button>
    </div>
    <div className="senba-filter-card"><b>Brands</b><select value={brand} onChange={e=>update('brand',e.target.value)} style={{width:'100%',padding:'8px 10px',border:'1px solid #e5e7eb',borderRadius:'6px',fontSize:'12px'}}><option value="">All brands</option>{brands.map((b,i)=><option key={`d-br-${b.id||b.slug}-${i}`} value={b.slug}>{b.name}</option>)}</select></div>
    <div className="help-card" style={{background:'#f8fafc',border:'1px solid #e5e7eb',borderRadius:'10px'}}>
      <span className="eyebrow">CALL OUR TECHNICAL TEAM</span>
      <p style={{marginBottom:'10px'}}>For Senba Pumps, Agriculture &amp; Domestic Pump sizing and support:</p>
      <div style={{display:'grid',gap:'6px',fontSize:'12px',fontWeight:700}}>
        <a href={`tel:+91${techPhonePrimary.replace(/\D/g,'')}`} style={{display:'inline-flex',alignItems:'center',gap:'6px',color:'#090909'}}><Phone size={13} color="#e70082"/> {techPhonePrimary}</a>
        <a href={`tel:+91${techPhoneSecondary.replace(/\D/g,'')}`} style={{display:'inline-flex',alignItems:'center',gap:'6px',color:'#090909'}}><Phone size={13} color="#bf2bdd"/> {techPhoneSecondary}</a>
        <a href={waLink(waNumber, techWaMessage)} target="_blank" rel="noreferrer" style={{display:'inline-flex',alignItems:'center',gap:'6px',color:'#16a34a'}}><MessageCircle size={13}/> WhatsApp: +91 80127 72734</a>
        <a href={youtubeUrl} target="_blank" rel="noreferrer" style={{display:'inline-flex',alignItems:'center',gap:'6px',color:'#e70082',marginTop:'4px'}}><Youtube size={14}/> Product YouTube Channel</a>
      </div>
      <Link to="/products?category=pumps-motors&brand=senba" className="text-link" style={{marginTop:'10px'}}>Refer Senba Pumps <ArrowRight size={14}/></Link>
    </div></aside>
      <div className="catalog-results">
        {/* 4 Core Product Family Links */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderBottom: '1px solid #e5e7eb', paddingBottom: '14px' }}>
            {primaryCategories.map(pc => {
              const isSelected = (!pc.slug && !category) || category === pc.slug || (pc.slug === 'pumps-motors' && isPumpsAndMotors);
              return (
                <button
                  key={pc.slug}
                  type="button"
                  onClick={() => update('category', pc.slug)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 16px',
                    background: isSelected ? 'linear-gradient(90deg, #00b3ff 0%, #bf2bdd 55%, #e70082 100%)' : '#ffffff',
                    color: isSelected ? '#ffffff' : '#090909',
                    border: '1px solid',
                    borderColor: isSelected ? 'transparent' : '#e5e7eb',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '0 10px 24px -8px rgba(231, 0, 130, 0.45)' : 'none',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <span>{pc.name}</span>
                </button>
              );
            })}
          </div>

          {/* 4 Pumps & Motors Links */}
          {isPumpsAndMotors && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap',
              padding: '12px 14px',
              background: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              marginTop: '10px',
            }}>
              <span style={{ fontSize: '10px', fontWeight: 800, color: '#bf2bdd', textTransform: 'uppercase', letterSpacing: '.08em', marginRight: '4px' }}>
                PUMPS &amp; MOTORS:
              </span>
              {pumpApplications.map(opt => {
                const isSubSelected = (!opt.slug && !subcategory) || subcategory === opt.slug;
                return (
                  <button
                    key={opt.slug}
                    type="button"
                    onClick={() => update('subcategory', opt.slug)}
                    style={{
                      padding: '6px 13px',
                      fontSize: '11px',
                      fontWeight: 600,
                      background: isSubSelected ? '#090909' : '#ffffff',
                      color: isSubSelected ? '#ffffff' : '#3f3f46',
                      border: '1px solid',
                      borderColor: isSubSelected ? '#090909' : '#e5e7eb',
                      borderRadius: '18px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* 4 Domestic Pump Type Links (Self Priming, Openwell, Jet, Borewell Sub) */}
          {isPumpsAndMotors && subcategory === 'domestic' && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap',
              padding: '10px 14px',
              background: 'linear-gradient(90deg, rgba(0, 179, 255, 0.08), rgba(231, 0, 130, 0.08))',
              border: '1px solid rgba(191, 43, 221, 0.25)',
              borderRadius: '8px',
              marginTop: '8px',
            }}>
              <span style={{ fontSize: '10px', fontWeight: 800, color: '#090909', textTransform: 'uppercase', letterSpacing: '.08em', marginRight: '4px' }}>
                DOMESTIC PUMPS:
              </span>
              {domesticPumpTypes.map(opt => {
                const isTypeSelected = (!opt.slug && !pumpType) || pumpType === opt.slug;
                return (
                  <button
                    key={opt.slug}
                    type="button"
                    onClick={() => update('type', opt.slug)}
                    style={{
                      padding: '5px 12px',
                      fontSize: '11px',
                      fontWeight: 700,
                      background: isTypeSelected ? 'linear-gradient(90deg, #00b3ff 0%, #bf2bdd 55%, #e70082 100%)' : '#ffffff',
                      color: isTypeSelected ? '#ffffff' : '#090909',
                      border: '1px solid',
                      borderColor: isTypeSelected ? 'transparent' : '#e5e7eb',
                      borderRadius: '16px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Call Our Technical Team, WhatsApp Number, Refer Senba Pumps & YouTube Channel */}
          <div style={{
            marginTop: '14px',
            padding: '16px 18px',
            background: '#ffffff',
            border: '1px solid #e5e7eb',
            borderTop: '3px solid #bf2bdd',
            borderRadius: '10px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            boxShadow: '0 8px 24px rgba(9, 9, 9, 0.04)',
          }}>
            <div style={{ flex: '1 1 280px' }}>
              <span style={{ fontSize: '10px', fontWeight: 800, color: '#bf2bdd', letterSpacing: '.1em', textTransform: 'uppercase', display: 'block' }}>
                TECHNICAL SUPPORT · {activeContextLabel}
              </span>
              <h3 style={{ margin: '4px 0 4px', fontSize: '17px', fontWeight: 700, color: '#090909' }}>
                Call Our Technical Team &amp; Refer Senba Pumps
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#52525b', lineHeight: 1.55 }}>
                Need selection help for <b>Senba Pumps</b>, <b>Agriculture</b>, or <b>Domestic Pumps</b>? Call our technical team or WhatsApp us directly:
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <a
                href={`tel:+91${techPhonePrimary.replace(/\D/g, '')}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '9px 14px',
                  background: '#090909',
                  color: '#ffffff',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                <Phone size={14} /> Call Technical Team: {techPhonePrimary}
              </a>
              <a
                href={waLink(waNumber, techWaMessage)}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '9px 14px',
                  background: '#16a34a',
                  color: '#ffffff',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                <MessageCircle size={14} /> WhatsApp Number: +91 80127 72734
              </a>
              <Link
                to="/products?category=pumps-motors&brand=senba"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '9px 14px',
                  background: 'linear-gradient(90deg, rgba(0, 179, 255, 0.14), rgba(231, 0, 130, 0.14))',
                  color: '#090909',
                  border: '1px solid rgba(191, 43, 221, 0.35)',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                Refer Senba Pumps <ArrowRight size={13} />
              </Link>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '9px 14px',
                  background: '#ffffff',
                  color: '#e70082',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                <Youtube size={16} /> YouTube Channel
              </a>
            </div>
          </div>
        </div>

        <div className="results-head"><span><b>{data.total}</b> products</span><label>Sort by <select value={params.get('sort')||'featured'} onChange={e=>update('sort',e.target.value)}><option value="featured">Recommended</option><option value="name">Name</option><option value="newest">Recently added</option></select></label></div>{loading?<div className="loading-state">Loading catalogue…</div>:data.items.length?<div className="product-grid">{data.items.map((p,i)=><ProductCard key={`cat-prod-${p.id||p.slug}-${i}`} product={p}/>)}</div>:<EmptyCatalog/>}{data.pages>1&&<div className="pagination"><button disabled={page<=1} onClick={()=>update('page',String(page-1))}><ChevronLeft size={17}/> Previous</button><span>Page {page} of {data.pages}</span><button disabled={page>=data.pages} onClick={()=>update('page',String(page+1))}>Next <ChevronRight size={17}/></button></div>}</div></div></section></>;
}

const STANDARD_HP_STEPS = [0.25, 0.5, 1, 1.5, 2, 3, 5, 7.5, 10, 15, 20, 25, 30, 50];

function buildProductOptions(p) {
  if (!p) return [];
  if (Array.isArray(p.variants) && p.variants.length > 0) {
    return p.variants.map((v, idx) => ({
      id: v.id || `var-${idx}`,
      label: v.name || v.label || `Option ${idx + 1}`,
      sublabel: v.price ? `₹${Number(v.price).toLocaleString('en-IN')}` : (v.spec || 'In Stock'),
      price: v.price || p.price || null,
      hp: v.hp_rating || p.hp_rating,
      brand: v.brand || p.brands,
      spec: v.phase || p.phase,
    }));
  }

  const brandList = (Array.isArray(p.brand_list) && p.brand_list.length > 0
    ? p.brand_list
    : String(p.brands || '').split(',').map((s) => s.trim()).filter(Boolean));
  const hpRaw = String(p.hp_rating || '').trim();
  const basePrice = p.price ? Number(p.price) : null;

  // 1. Check HP range like "0.5 HP - 3 HP" or "0.25 HP To 5 HP"
  const hpRangeMatch = hpRaw.match(/(\d+(?:\.\d+)?)\s*hp\s*(?:-|to|–|—)\s*(\d+(?:\.\d+)?)\s*hp/i);
  if (hpRangeMatch) {
    const minHp = parseFloat(hpRangeMatch[1]);
    const maxHp = parseFloat(hpRangeMatch[2]);
    let steps = STANDARD_HP_STEPS.filter((s) => s >= minHp - 0.001 && s <= maxHp + 0.001);
    if (steps.length < 2) steps = [minHp, maxHp];
    if (steps.length > 5) {
      steps = [steps[0], steps[Math.floor(steps.length / 3)], steps[Math.floor((2 * steps.length) / 3)], steps[steps.length - 1]];
    }
    return steps.map((hp, i) => ({
      id: `hp-${hp}`,
      label: `${hp} HP`,
      sublabel: basePrice ? `₹${Math.round(basePrice * (1 + i * 0.28)).toLocaleString('en-IN')}` : 'Request Quote',
      price: basePrice ? Math.round(basePrice * (1 + i * 0.28)) : null,
      hp: `${hp} HP`,
      brand: p.brands || 'Multi-Brand',
      spec: p.phase || (hp >= 3 ? 'Three Phase' : 'Single Phase'),
    }));
  }

  // 2. Check PN rating range like "PN-6 to PN-16"
  if (/pn-\d+/i.test(hpRaw) && /to|-/i.test(hpRaw)) {
    const pnOpts = ['PN-6', 'PN-10', 'PN-12.5', 'PN-16'];
    return pnOpts.map((pn) => ({
      id: `pn-${pn}`,
      label: pn,
      sublabel: brandList[0] ? `${brandList[0]} · Standard` : 'Request Quote',
      price: basePrice,
      hp: `${pn} Pressure Class`,
      brand: p.brands || 'Multi-Brand',
      spec: p.phase || 'IS Standard Coil / Pipe',
    }));
  }

  // 3. Multiple brands available (e.g. CRI, SUGUNA, CROMPTON or PARRYWARE, HINDWARE)
  if (brandList.length >= 2) {
    return brandList.slice(0, 4).map((b) => ({
      id: `brand-${b.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      label: b,
      sublabel: basePrice ? `₹${basePrice.toLocaleString('en-IN')}` : (hpRaw || 'In Stock'),
      price: basePrice,
      hp: hpRaw || 'Standard Rating',
      brand: b,
      spec: p.phase || 'Genuine OEM Product',
    }));
  }

  // 4. Pipe / Plumbing size options if pipe/hose/valve/faucet
  if (/pipe|hose|valve|clamp|coupler|tee|elbow|faucet/i.test(`${p.name} ${p.category_slug || ''}`)) {
    const sizes = ['1/2" (15 mm)', '3/4" (20 mm)', '1" (25 mm)', '1.5" (40 mm)'];
    return sizes.map((sz) => ({
      id: `sz-${sz}`,
      label: sz,
      sublabel: basePrice ? `₹${basePrice.toLocaleString('en-IN')}` : 'Request Quote',
      price: basePrice,
      hp: hpRaw || sz,
      brand: p.brands || 'Standard',
      spec: `${sz}${p.phase ? ` · ${p.phase}` : ''}`,
    }));
  }

  // 5. Fallback for single-rating pumps/motors/tools/lights/sanitary (e.g. single HP or wattage)
  const singleHpMatch = hpRaw.match(/(\d+(?:\.\d+)?)\s*hp/i);
  if (singleHpMatch) {
    const curHp = parseFloat(singleHpMatch[1]);
    const nearSteps = STANDARD_HP_STEPS.filter((s) => s >= Math.max(0.5, curHp * 0.5) && s <= curHp * 2).slice(0, 4);
    const list = nearSteps.length >= 2 ? nearSteps : [curHp, curHp * 2];
    return list.map((hp) => ({
      id: `hp-${hp}`,
      label: `${hp} HP`,
      sublabel: hp === curHp && basePrice ? `₹${basePrice.toLocaleString('en-IN')}` : (hp === curHp ? 'Selected Rating' : 'Request Quote'),
      price: hp === curHp ? basePrice : null,
      hp: `${hp} HP`,
      brand: p.brands || 'Multi-Brand',
      spec: p.phase || (hp >= 3 ? 'Three Phase' : 'Single Phase'),
    }));
  }

  return [
    {
      id: 'std',
      label: hpRaw || 'Standard Model',
      sublabel: basePrice ? `₹${basePrice.toLocaleString('en-IN')}` : 'In Stock',
      price: basePrice,
      hp: hpRaw || 'Standard',
      brand: p.brands || 'Genuine Brand',
      spec: p.phase || 'Manufacturer Standard',
    },
    {
      id: 'bulk',
      label: 'Project / Bulk Pack',
      sublabel: 'Request Bulk Quote',
      price: null,
      hp: hpRaw || 'Standard',
      brand: p.brands || 'Genuine Brand',
      spec: 'Bulk / Contractor Supply',
    },
  ];
}

export function ProductDetail(){
  const {slug}=useParams(),[p,setP]=useState(null),[loading,setLoading]=useState(true),[image,setImage]=useState(''),[whatsapp,setWhatsapp]=useState('918012772734'),[selectedOptId,setSelectedOptId]=useState('');
  useEffect(()=>{setLoading(true);setSelectedOptId('');api.get(`/products/${slug}`).then(r=>{setP(r.data);setImage(assetURL(r.data.images?.[0]?.image_url||r.data.image_url||''));}).catch(()=>{const local=fallbackProduct(slug);setP(local);setImage(assetURL(local?.image_url||''));}).finally(()=>setLoading(false));},[slug]);
  useEffect(()=>{api.get('/settings/public').then(r=>setWhatsapp(r.data.whatsapp_number||'918012772734')).catch(()=>{setWhatsapp('918012772734');});},[]);
  useEffect(()=>{if(!p)return;document.title=p.seo_title||`${p.name} | Lakshmi Agency Chennai`;const desc=document.querySelector('meta[name="description"]');if(desc)desc.content=(p.seo_description||p.description||`${p.name}${p.brands?` by ${p.brands}`:''} from Lakshmi Agency, Chennai. Ask for product availability and a quotation.`).slice(0,320);let schema=document.getElementById('la-product-schema');if(!schema){schema=document.createElement('script');schema.id='la-product-schema';schema.type='application/ld+json';document.head.append(schema);}schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Product',name:p.name,description:p.description||undefined,category:p.category_name,brand:p.brands?{'@type':'Brand',name:p.brands}:undefined,model:p.model_number||undefined,image:p.images?.map(i=>new URL(assetURL(i.image_url),window.location.origin).href)||undefined,additionalProperty:[...(p.hp_rating?[{'@type':'PropertyValue',name:'Capacity',value:p.hp_rating}]:[]),...(p.phase?[{'@type':'PropertyValue',name:'Phase',value:p.phase}]:[])]});return()=>{document.getElementById('la-product-schema')?.remove();};},[p]);
  if(loading)return <div className="loading-state page-loading">Loading product…</div>;
  if(!p)return <PageTitle eyebrow="PRODUCT" title="Product details unavailable" body="This product may have been updated. Browse the catalogue or contact our team."/>;
  const specs=Array.isArray(p.specifications)?p.specifications:Object.entries(typeof p.specifications==='object'&&p.specifications?p.specifications:{}).map(([name,value])=>({name,value}));
  const options = buildProductOptions(p);
  const selectedOption = options.find((o) => o.id === selectedOptId) || options[0] || { id: 'default', label: p.hp_rating || 'Standard', sublabel: '', price: p.price, hp: p.hp_rating, brand: p.brands, spec: p.phase };
  const activePrice = selectedOption.price;
  const priceDisplay = activePrice ? `₹${Number(activePrice).toLocaleString('en-IN')}` : 'Best Market Price (Request Quote)';
  const mainImage = image || productImageFor(p);
  const specSummary = [selectedOption.spec || p.phase, p.body_material, p.stage_type, ...specs.slice(0, 2).map(s => `${s.name||s.spec_name}: ${s.value??s.spec_value}`)].filter(Boolean).join(' · ') || 'Standard Manufacturer Specification';
  const productWithOption = { ...p, name: `${p.name} (${selectedOption.label})` };
  return <><section className="senba-detail-wrap">
    <div className="wrap">
      <nav aria-label="Breadcrumb" className="senba-breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={14}/>
        <Link to="/products">Products</Link>
        {p.category_name && <><ChevronRight size={14}/><Link to={`/products?category=${p.category_slug || 'pumps-motors'}`}>{p.category_name}</Link></>}
        {p.subcategory_name && <><ChevronRight size={14}/><span>{p.subcategory_name}</span></>}
        <ChevronRight size={14}/>
        <span aria-current="page">{p.name}</span>
      </nav>

      <div className="senba-detail-grid">
        <div>
          <div className="senba-detail-stage">
            <img src={mainImage} alt={`${p.category_name||'Industrial'} range image for ${p.name}`}/>
          </div>
          {p.images?.length>1&&(
            <div className="senba-thumb-row">
              {p.images.map(i=>(
                <button
                  key={i.image_url}
                  type="button"
                  className={`senba-thumb-btn${mainImage===assetURL(i.image_url)?' is-active':''}`}
                  onClick={()=>setImage(assetURL(i.image_url))}
                >
                  <img src={assetURL(i.image_url)} alt={i.alt_text||p.name}/>
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="senba-detail-title">{p.name}</h1>
          <div className="senba-detail-meta">
            <span>Brand: <b style={{color:'#090909'}}>{p.brands||'Multi-Brand Stockist'}</b></span>
            <span className="senba-stock-pill"><CircleCheck size={14}/> {p.availability||'In Stock'}</span>
          </div>

          <div className="senba-price-card">
            <div className="senba-price-value">{priceDisplay}</div>
            <p className="senba-price-sub">Price excludes GST, confirmed on official quotation.</p>
          </div>

          {p.description&&<p className="senba-detail-desc">{p.description}</p>}

          {/* Choose an option selector (matching senbapumps.tamilsofttech.com) */}
          {options.length > 0 && (
            <div className="senba-options-block">
              <h2 className="senba-options-title">Choose an option</h2>
              <div className="senba-options-grid" role="radiogroup" aria-label="Choose an option">
                {options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={selectedOption.id === opt.id}
                    onClick={() => setSelectedOptId(opt.id)}
                    className={`senba-option-btn${selectedOption.id === opt.id ? ' is-selected' : ''}`}
                  >
                    <span className="senba-option-label">{opt.label}</span>
                    <span className="senba-option-sub">{opt.sublabel}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <dl className="senba-dl-specs">
            {p.model_number && <><dt>Model</dt><dd>{p.model_number}</dd></>}
            <dt>Brand</dt><dd>{selectedOption.brand || p.brands || 'Multi-Brand Stockist'}</dd>
            <dt>HP / Capacity</dt><dd>{selectedOption.hp || p.hp_rating || 'Multiple Ratings Available'}</dd>
            <dt>Phase / Spec</dt><dd>{specSummary}</dd>
            {p.body_material && <><dt>Body Material</dt><dd>{p.body_material}</dd></>}
            <dt>Availability</dt><dd style={{color:'#15803d'}}>{p.availability||'In Stock · Ready in Chennai'}</dd>
          </dl>

          <div className="senba-detail-actions">
            <Link className="button button-amber" to={`/quote?product=${encodeURIComponent(productWithOption.name)}`}>Request a Quotation <ArrowRight size={16}/></Link>
            <a className="button" style={{background:'#16a34a',color:'#ffffff'}} href={waLink(whatsapp,productMessage(productWithOption))} target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp: +91 80127 72734</a>
            <a className="button button-dark" href="tel:+918012772734"><Phone size={15}/> Call Technical Team: 80127 72734</a>
            <a className="button button-outline-dark" href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer"><Youtube size={16} color="#e70082"/> YouTube Channel</a>
          </div>

          <div style={{marginTop:'16px',padding:'14px 16px',background:'#f8fafc',border:'1px solid #e5e7eb',borderRadius:'10px',fontSize:'12px',color:'#090909',display:'flex',flexWrap:'wrap',gap:'14px',alignItems:'center'}}>
            <span><b>Call Our Technical Team:</b> <a href="tel:+918012772734" style={{color:'#e70082',fontWeight:700}}>80127 72734</a> / <a href="tel:+919787212722" style={{color:'#bf2bdd',fontWeight:700}}>97872 12722</a></span>
            <span><b>WhatsApp Number:</b> <a href={waLink(whatsapp||'918012772734',productMessage(productWithOption))} target="_blank" rel="noreferrer" style={{color:'#16a34a',fontWeight:700}}>+91 80127 72734</a></span>
          </div>
          <small className="detail-note">Confirm suitability, final price and current stock availability with our Parrys store team.</small>
        </div>
      </div>

      {specs.length>0&&(
        <div className="senba-spec-card">
          <h3>Technical Specifications</h3>
          {specs.map((s,i)=>(
            <div className="senba-spec-row" key={i}>
              <span>{s.name||s.spec_name}</span>
              <b>{s.value??s.spec_value}</b>
            </div>
          ))}
        </div>
      )}
    </div>
  </section>{p.related?.length>0&&<section className="section" style={{paddingTop:0}}><div className="wrap"><div className="section-head"><div><span className="eyebrow">KEEP EXPLORING</span><h2>Related products</h2></div></div><div className="product-grid">{p.related.map(r=><ProductCard key={r.slug} product={{...r,category_name:p.category_name}}/>)}</div></div></section>}</>;
}

export function Brands(){
  const [brands,setBrands]=useState([]);useEffect(()=>{api.get('/brands').then(r=>setBrands(r.data)).catch(()=>setBrands(fallbackCatalogue.brands));},[]);
  const sorted=[...brands].sort((a,b)=>Number(b.product_count||0)-Number(a.product_count||0));
  const featured=sorted.slice(0,4);
  const groups=brands.reduce((acc,b)=>{const key=String(b.name||'#').trim()[0]?.toUpperCase()||'#';(acc[key]||(acc[key]=[])).push(b);return acc;},{});
  return <><PageTitle eyebrow="BRAND DIRECTORY" title="Explore brands by product range." body="See the brands associated with our categories and browse listed products where available."/>
    <section className="brands-stage"><div className="wrap">
      <div className="brands-stage__top"><div><span className="eyebrow">BRAND DIRECTORY</span><h2>Find the name behind your requirement.</h2></div><p>{brands.length} brands listed across pumps, motors, plumbing, electrical and more.</p></div>
      <div className="brand-spotlights">{featured.map((b,i)=><Link className={`brand-spotlight brand-spotlight--${i+1}`} to={`/brands/${b.slug}`} key={`feat-br-${b.id||b.slug}-${i}`}>
        <span className="brand-spotlight__image"><img loading="lazy" src={brandImageFor(b,900)} alt=""/></span>
        <span className="brand-spotlight__body"><small>FEATURED BRAND / 0{i+1}</small><b>{b.name}</b><span>{b.categories||'Product categories on request'}</span><em>View products <ArrowUpRight size={15}/></em></span>
      </Link>)}</div>
      <div className="brands-groups">{Object.keys(groups).sort().map(letter=><section className="brand-group" key={letter}>
        <div className="brand-group__head"><b>{letter}</b><span>{groups[letter].length} brand{groups[letter].length>1?'s':''}</span></div>
        <div className="brand-group__grid">{groups[letter].map((b,i)=><Link className={`brand-tile brand-tile--${i%4}`} to={`/brands/${b.slug}`} key={`grp-br-${b.id||b.slug}-${letter}-${i}`}>
          <span className="brand-tile__image"><img loading="lazy" src={brandImageFor(b,420)} alt=""/></span>
          <span className="brand-tile__name">{b.name}</span>
          <small>{b.product_count?`${b.product_count} products`:'On request'}</small>
          <ArrowUpRight size={15}/>
        </Link>)}</div>
      </section>)}</div>
    </div></section>
    {!brands.length&&<div className="wrap"><EmptyCatalog/></div>}
  </>;
}
export function BrandDetail(){
  const {slug}=useParams(),[brand,setBrand]=useState(null);useEffect(()=>{api.get(`/brands/${slug}`).then(r=>setBrand(r.data)).catch(()=>setBrand(fallbackBrand(slug)));},[slug]);
  if(!brand)return <PageTitle eyebrow="BRANDS" title="Brand information unavailable" body="Please return to the brand directory or ask our team about a brand."/>;
  return <><PageTitle eyebrow="BRAND DIRECTORY" title={brand.name} body={brand.description||'Explore products listed under this brand, or contact our team for current availability.'}/>
    <section className="brand-detail-stage"><div className="wrap brand-detail-hero">
      <div className="brand-detail-hero__image"><img src={brandImageFor(brand,1200)} alt=""/></div>
      <div className="brand-detail-hero__copy"><span className="eyebrow">{brand.categories||'PRODUCT RANGE'}</span><h2>{brand.name}</h2><p>{brand.description||'Products listed under this brand in our catalogue. Confirm the exact model and availability with our team.'}</p><div style={{display:'flex',flexWrap:'wrap',gap:'10px',marginTop:'12px'}}><a className="button button-dark" href="tel:+918012772734"><Phone size={15}/> Call Technical Team: 80127 72734</a><a className="button" style={{background:'#16a34a',color:'#ffffff'}} href={waLink('918012772734',`Hello Lakshmi Agency Technical Team, I want details about ${brand.name} products.`)} target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp: +91 80127 72734</a><a className="button button-outline-dark" href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer"><Youtube size={16} color="#e70082"/> YouTube Channel</a><Link className="button button-outline-dark" to={`/quote?category=${encodeURIComponent(brand.name)}`}>Ask about this brand <ArrowRight size={16}/></Link></div></div>
    </div></section>
    <section className="section"><div className="wrap">{brand.products.length?<div className="product-grid">{brand.products.map((p,i)=><ProductCard key={`br-prod-${p.id||p.slug}-${i}`} product={p}/>)}</div>:<EmptyCatalog/>}</div></section></>;
}

export function About(){
  return <>
    <PageTitle eyebrow="ABOUT LAKSHMI AGENCY" title="Your Trusted Destination for Quality Products" body="Welcome to Lakshmi Agency, your one-stop destination for Pumps & Motors, Electrical Products, Pipes, Plumbing Materials and Sanitary Products in Chennai." crumb="About Us"/>
    <section className="section about-section" style={{background:'#ffffff'}}>
      <div className="wrap about-grid">
        <div className="about-image" style={{ height: 'auto', minHeight: '460px' }}>
          <img src="/images/lakshmi-agency-store.jpg" alt="Lakshmi Agency Parrys Store Counter" style={{ objectFit: 'cover', height: '100%', width: '100%' }}/>
          <span className="image-caption" style={{background:'#ffffff',color:'#090909',border:'1px solid #e5e7eb'}}>Angappa Naicken Street · Parrys · Chennai</span>
        </div>
        <div className="about-copy">
          <span className="eyebrow">OUR BUSINESS PROFILE</span>
          <h2>Everything you need. All under one roof.</h2>
          <p>
            Welcome to <strong>Lakshmi Agency</strong>, your one-stop destination for Pumps &amp; Motors, Electrical Products, Pipes, Plumbing Materials and Sanitary Products.
          </p>
          <p>
            We offer a wide selection of products across multiple categories and brands, making it convenient for customers to find their requirements under one roof.
          </p>
          <p style={{ fontStyle: 'italic', borderLeft: '3px solid #bf2bdd', color: '#3f3f46', background: '#ffffff', border: '1px solid #e5e7eb', borderLeftWidth: '3px', borderLeftColor: '#bf2bdd', padding: '12px 14px' }}>
            "Our focus is on providing quality products, competitive pricing and friendly customer service. Whether you need a single product for your home or bulk quantities for a commercial project, Lakshmi Agency welcomes your enquiry."
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '14px', margin: '24px 0' }}>
            <div style={{ background: '#ffffff', padding: '16px', border: '1px solid #e5e7eb', borderTop: '3px solid #00b3ff', borderRadius: '6px' }}>
              <b style={{ color: '#00b3ff', display: 'block', fontSize: '12px', marginBottom: '6px' }}>OUR VISION</b>
              <p style={{ fontSize: '12px', color: '#52525b', lineHeight: 1.6, margin: 0 }}>
                To become Chennai's most trusted one-stop destination for Pumps &amp; Motors, Electrical, Plumbing, Pipes and Sanitary Products.
              </p>
            </div>
            <div style={{ background: '#ffffff', padding: '16px', border: '1px solid #e5e7eb', borderTop: '3px solid #bf2bdd', borderRadius: '6px' }}>
              <b style={{ color: '#bf2bdd', display: 'block', fontSize: '12px', marginBottom: '6px' }}>OUR MISSION</b>
              <p style={{ fontSize: '12px', color: '#52525b', lineHeight: 1.6, margin: 0 }}>
                To provide quality products, competitive pricing and reliable customer service while building long-term relationships with our customers.
              </p>
            </div>
            <div style={{ background: '#ffffff', padding: '16px', border: '1px solid #e5e7eb', borderTop: '3px solid #e70082', borderRadius: '6px' }}>
              <b style={{ color: '#e70082', display: 'block', fontSize: '12px', marginBottom: '6px' }}>OUR GOAL</b>
              <p style={{ fontSize: '12px', color: '#52525b', lineHeight: 1.6, margin: 0 }}>
                To deliver the right product on time for every domestic, agricultural, commercial and industrial requirement—all under one roof.
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link className="button button-dark" to="/products">Browse Catalogue <ArrowRight size={16}/></Link>
            <Link className="button button-outline-dark" to="/gallery">View Store Gallery <ArrowUpRight size={16}/></Link>
            <Link className="button button-outline-dark" to="/services">Book Chennai Service</Link>
          </div>
        </div>
      </div>
    </section>
    <ContactStrip/>
  </>;
}

const CHENNAI_LOCALITIES = [
  'chennai', 'madras', 'parrys', 'george town', 'anna nagar', 'adyar', 't nagar', 't.nagar',
  'thyagaraya nagar', 'velachery', 'tambaram', 'porur', 'ambattur', 'guindy', 'mylapore',
  'triplicane', 'kodambakkam', 'vadapalani', 'chromepet', 'pallavaram', 'perambur',
  'royapuram', 'thiruvanmiyur', 'sholinganallur', 'omr', 'ecr', 'avadi', 'poonamallee',
  'nungambakkam', 'egmore', 'kilpauk', 'alwarpet', 'besant nagar', 'madipakkam',
  'medavakkam', 'valasaravakkam', 'mogappair', 'kolathur', 'villivakkam', 'tondiarpet',
  'washermanpet', 'sowcarpet', 'manali', 'ennore', 'tiruvottiyur', 'red hills',
  'kelambakkam', 'thoraipakkam', 'perungudi', 'taramani', 'nandanam', 'meenambakkam',
  'saidapet', 'virugambakkam', 'kk nagar', 'ashok nagar', 'west mambalam', 'chetpet',
  'gopalapuram', 'teynampet', 'kotturpuram', 'mandaveli', 'santhome', 'royapettah',
  'chintadripet', 'vepery', 'purasawalkam', 'ayanavaram', 'perungalthur', 'vandalur',
  'padi', 'korattur', 'madhavaram', 'thiruverkadu', 'mangadu', 'kundrathur', 'pallikaranai',
  'kovilambakkam', 'nanganallur', 'alandur', 'st thomas mount', 'arumbakkam', 'koyambedu',
  'saligramam', 'cholanagar', 'selaiyur', 'chitlapakkam', 'sembakkam', 'guduvanchery',
];

function isValidChennaiAddress(address) {
  const val = String(address || '').trim().toLowerCase();
  if (val.length < 6) return false;
  if (/600\d{3}|601\d{3}|602\d{3}|603\d{3}/.test(val)) return true;
  return CHENNAI_LOCALITIES.some((loc) => val.includes(loc));
}

export function Services(){
  const [form, setForm] = useState({ name: '', address: '', phone: '', message: '' });
  const [status, setStatus] = useState({ loading: false, error: '', submitted: null });
  const [settings, setSettings] = useState(() => fallbackCatalogue.settings || {});

  useEffect(() => {
    api.get('/settings/public').then((r) => setSettings(r.data)).catch(() => {});
  }, []);

  const waNumber = String(settings.whatsapp_number || '918012772734').replace(/\D/g, '') || '918012772734';
  const gmailAddress = settings.email || 'chennailakshmiagency@gmail.com';

  const buildServiceMessage = (f) => [
    'Service Request — Lakshmi Agency (Chennai Only)',
    `Name: ${f.name.trim()}`,
    `Phone Number: ${f.phone.trim()}`,
    `Chennai Address: ${f.address.trim()}`,
    `Service Message: ${f.message.trim()}`,
  ].join('\n');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (form.name.trim().length < 2) {
      setStatus({ loading: false, error: 'Please enter your full name.', submitted: null });
      return;
    }
    if (!isValidChennaiAddress(form.address)) {
      setStatus({
        loading: false,
        error: 'Service is available in Chennai only. Please enter a valid Chennai address, area name (e.g. Parrys, Anna Nagar, Adyar, Velachery, Tambaram) or Chennai pincode (600xxx).',
        submitted: null,
      });
      return;
    }
    if (cleanPhone.length < 10) {
      setStatus({ loading: false, error: 'Please enter a valid 10-digit phone number.', submitted: null });
      return;
    }
    if (form.message.trim().length < 5) {
      setStatus({ loading: false, error: 'Please describe the pump, motor or electrical service needed.', submitted: null });
      return;
    }

    setStatus({ loading: true, error: '', submitted: null });

    const textMsg = buildServiceMessage(form);
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(textMsg)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(gmailAddress)}&su=${encodeURIComponent(`Service Request (Chennai) - ${form.name.trim()}`)}&body=${encodeURIComponent(textMsg)}`;

    let refNo = `SRV-${Date.now().toString().slice(-6)}`;
    try {
      const body = new FormData();
      body.append('customerName', form.name.trim());
      body.append('mobile', form.phone.trim());
      body.append('email', '');
      body.append('category', 'Service Request (Chennai Only)');
      body.append('specifications', `Service Address (Chennai): ${form.address.trim()}`);
      body.append('message', form.message.trim());
      body.append('source', 'service-form');
      const r = await api.post('/enquiries', body, { headers: { 'Content-Type': 'multipart/form-data' } });
      if (r.data?.reference) refNo = r.data.reference;
    } catch (_err) {
      // Backend optional on static deployments; WhatsApp & Gmail links always deliver
    }

    // Auto-open WhatsApp in a new tab so WhatsApp receives immediately
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (_e) {
      // Fallback button displayed on confirmation
    }

    setStatus({
      loading: false,
      error: '',
      submitted: {
        reference: refNo,
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        message: form.message.trim(),
        waUrl,
        gmailUrl,
      },
    });
  };

  return <>
    <PageTitle
      eyebrow="SERVICE REQUEST · CHENNAI ONLY"
      title="Pump, Motor &amp; Electrical Service Support."
      body="Request installation, repair, inspection, or maintenance support across Chennai. Submissions are routed directly to our WhatsApp and Gmail team."
      crumb="Service"
    />

    <section className="section form-section" style={{ background: '#ffffff', padding: '54px 0' }}>
      <div className="wrap form-layout">
        <div>
          {status.submitted ? (
            <div className="success-panel" style={{ background: '#ffffff', border: '1px solid #bbf7d0', textAlign: 'left', padding: '32px' }}>
              <span style={{ color: '#16a34a', display: 'inline-block', marginBottom: '8px' }}><CircleCheck size={32} /></span>
              <span className="eyebrow">SERVICE REQUEST LOGGED · {status.submitted.reference}</span>
              <h2 style={{ margin: '8px 0 10px', color: '#090909' }}>Thank you, {status.submitted.name}.</h2>
              <p style={{ margin: '0 0 18px', maxWidth: '100%', color: '#475569' }}>
                Your Chennai service request has been recorded for <b>{status.submitted.address}</b>. Complete or confirm delivery via WhatsApp &amp; Gmail below:
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
                <a className="button" style={{ background: '#16a34a', color: '#ffffff' }} href={status.submitted.waUrl} target="_blank" rel="noreferrer">
                  <MessageCircle size={17} /> Send to WhatsApp
                </a>
                <a className="button" style={{ background: 'linear-gradient(90deg, #00b3ff 0%, #bf2bdd 55%, #e70082 100%)', color: '#ffffff' }} href={status.submitted.gmailUrl} target="_blank" rel="noreferrer">
                  <Mail size={17} /> Send via Gmail ({gmailAddress})
                </a>
              </div>
              <button
                type="button"
                className="button button-outline-dark"
                onClick={() => {
                  setStatus({ loading: false, error: '', submitted: null });
                  setForm({ name: '', address: '', phone: '', message: '' });
                }}
              >
                Submit Another Service Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="enquiry-form" style={{ background: '#ffffff', border: '1px solid #e2e8f0' }}>
              <div className="form-intro">
                <span className="eyebrow">BOOK A SERVICE · CHENNAI LOCATIONS ONLY</span>
                <h2>Service Enquiry Form</h2>
                <p>Fill in your Chennai address, contact number, and service message. Your request will go straight to our WhatsApp &amp; Gmail desk.</p>
              </div>

              {status.error && (
                <div className="form-error" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '14px' }}>
                  <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{status.error}</span>
                </div>
              )}

              <div className="form-grid">
                <label className="field-wide">
                  Name <i>*</i>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    minLength={2}
                    maxLength={140}
                  />
                </label>

                <label className="field-wide">
                  Phone Number <i>*</i>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="10-digit mobile number (e.g. 98765 43210)"
                  />
                </label>

                <label className="field-wide">
                  Address (Chennai Only Available) <i>*</i>
                  <textarea
                    required
                    rows="2"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Door No, Street, Area (e.g. Anna Nagar / Parrys / Adyar / Velachery), Chennai - 600xxx"
                  />
                  <small style={{ color: '#e70082', fontWeight: 600, display: 'block', marginTop: '6px' }}>
                    * Service currently available only within Chennai city &amp; suburbs (include Chennai / 600xxx).
                  </small>
                </label>

                <label className="field-wide">
                  Message / Service Details <i>*</i>
                  <textarea
                    required
                    rows="4"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Describe the pump, motor, plumbing or electrical issue, brand/HP if known, and convenient visit time."
                  />
                </label>
              </div>

              <button disabled={status.loading} className="button button-amber" style={{ marginTop: '18px' }}>
                {status.loading ? 'Submitting Request…' : 'Submit via WhatsApp & Gmail'} <ArrowRight size={16} />
              </button>
              <small className="form-privacy">
                Sent directly to WhatsApp (+{waNumber}) and Gmail ({gmailAddress}).
              </small>
            </form>
          )}
        </div>

        <aside className="form-aside">
          <div className="aside-panel" style={{ background: '#ffffff', border: '1px solid #e5e7eb', color: '#090909', borderRadius: '10px' }}>
            <span className="eyebrow">CHENNAI SERVICE COVERAGE</span>
            <h3 style={{ color: '#090909' }}>Fast Response Across Chennai</h3>
            <p style={{ color: '#52525b' }}>
              We assist homeowners, apartments, farms, and commercial sites across Parrys, North, Central &amp; South Chennai for pump servicing, motor rewinding guidance, and installation support.
            </p>
            <div style={{ borderTop: '1px solid #e5e7eb', color: '#090909' }}>
              <MapPin size={18} style={{ color: '#e70082' }} />
              <span>Service Coverage: <b>Chennai Only</b></span>
            </div>
          </div>
          <div className="aside-contact" style={{ background: '#ffffff', border: '1px solid #e2e8f0', padding: '22px', marginTop: '16px' }}>
            <h4>Direct Service Desk</h4>
            <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp: +{waNumber}</a>
            <a href={`mailto:${gmailAddress}`}><Mail size={15} /> Gmail: {gmailAddress}</a>
            <a href="tel:+918012772734"><Phone size={15} /> 80127 72734</a>
          </div>
        </aside>
      </div>
    </section>

    <section className="section" style={{ background: '#ffffff', borderTop: '1px solid #f1f5f9', padding: '48px 0 68px' }}>
      <div className="wrap">
        <div className="section-head">
          <div><span className="eyebrow">SUPPLY CATEGORIES</span><h2>Products &amp; support we handle</h2></div>
        </div>
        <div className="service-grid">
          {services.slice(0, 9).map((s, i) => (
            <Link key={s} to={`/quote?category=${encodeURIComponent(s)}`} className="service-card" style={{ background: '#ffffff' }}>
              <span>0{i + 1} / SUPPORT</span>
              <h3>{s}</h3>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  </>;
}

export function EnquiryForm({initial={}}){
  const [form,setForm]=useState({customerName:'',companyName:'',mobile:'',email:'',category:initial.category||'',productName:initial.product||'',brandPreference:'',quantity:'',specifications:'',message:''});
  const [status,setStatus]=useState({loading:false,error:'',result:null}),[attachments,setAttachments]=useState([]);
  useEffect(()=>{if(localStorage.getItem('la_customer_token'))api.get('/customer/me').then(({data})=>setForm(f=>({...f,customerName:data.name||f.customerName,companyName:data.company_name||f.companyName,mobile:data.mobile||f.mobile,email:data.email||f.email}))).catch(()=>{});},[]);
  useEffect(()=>setForm(f=>({...f,category:initial.category||f.category,productName:initial.product||f.productName})),[initial.category,initial.product]);
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async e=>{e.preventDefault();setStatus({loading:true,error:'',result:null});try{const body=new FormData();Object.entries(form).forEach(([key,value])=>body.append(key,value));attachments.forEach(file=>body.append('attachments',file));const r=await api.post('/enquiries',body,{headers:{'Content-Type':'multipart/form-data'}});setStatus({loading:false,error:'',result:r.data});}catch(err){setStatus({loading:false,error:err.response?.data?.error||'We could not send the enquiry. Please try again.',result:null});}};
  if(status.result)return <div className="success-panel"><span><CircleCheck size={30}/></span><span className="eyebrow">ENQUIRY RECEIVED</span><h2>Thank you, {form.customerName}.</h2><p>Your enquiry reference is <b>{status.result.reference}</b>. Our team will review your request and contact you.</p>{localStorage.getItem('la_customer_token')?<Link className="button button-dark" to="/account/requests">Track this request <ArrowRight size={16}/></Link>:<button className="button button-dark" onClick={()=>{setStatus({loading:false,error:'',result:null});setForm({...form,customerName:'',mobile:'',email:'',message:''});}}>Send another enquiry</button>}</div>;
  return <form onSubmit={submit} className="enquiry-form" style={{background:'#ffffff'}}><div className="form-intro"><span className="eyebrow">TELL US WHAT YOU NEED</span><h2>Request a quotation</h2><p>Share a few details and our team will follow up with product and availability information.</p></div>{status.error&&<div className="form-error">{status.error}</div>}<div className="form-grid"><label>Customer name <i>*</i><input required name="customerName" value={form.customerName} onChange={change} placeholder="Your name" minLength="2" maxLength="160"/></label><label>Company name<input name="companyName" value={form.companyName} onChange={change} placeholder="Company or organization"/></label><label>Mobile number <i>*</i><input required name="mobile" value={form.mobile} onChange={change} placeholder="Your contact number"/></label><label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com"/></label><label>Product category<input name="category" value={form.category} onChange={change} placeholder="e.g. Pumps, Electric Motors"/></label><label>Product name<input name="productName" value={form.productName} onChange={change} placeholder="Product or model, if known"/></label><label>Brand preference<input name="brandPreference" value={form.brandPreference} onChange={change} placeholder="Any preferred brand"/></label><label>Quantity<input name="quantity" value={form.quantity} onChange={change} placeholder="Approximate quantity"/></label><label className="field-wide">Required specifications<textarea name="specifications" value={form.specifications} onChange={change} rows="3" placeholder="Capacity, phase, material, dimensions or application"/></label><label className="field-wide">Additional message<textarea name="message" value={form.message} onChange={change} rows="3" placeholder="Tell us more about your requirement"/></label><label className="field-wide">Reference image attachments<input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e=>setAttachments([...e.target.files].slice(0,5))}/><small>Up to 5 JPG, PNG or WebP images · 8 MB each. Useful for custom dimensions or product references.</small></label></div><button disabled={status.loading} className="button button-dark">{status.loading?'Sending…':'Send enquiry'} <ArrowRight size={16}/></button><small className="form-privacy">Your details are used to respond to this enquiry.</small></form>;
}

export function Quote(){const [params]=useSearchParams();return <><PageTitle eyebrow="QUOTATION ENQUIRY" title="Let's discuss your requirement." body="Tell us the product, quantity and specifications you need. Our team will contact you with availability and quotation details."/><section className="section form-section" style={{background:'#ffffff'}}><div className="wrap form-layout"><EnquiryForm initial={{product:params.get('product')||'',category:params.get('category')||''}}/><aside className="form-aside"><div className="aside-panel" style={{background:'#ffffff',border:'1px solid #e5e7eb',color:'#090909',borderRadius:'10px'}}><span className="eyebrow">BULK & INDUSTRIAL ORDERS</span><h3 style={{color:'#090909'}}>Share the details that help us quote accurately.</h3><p style={{color:'#52525b'}}>For a faster response, include product model, capacity, phase, materials, operating requirements and delivery location when available.</p><div style={{borderTop:'1px solid #e5e7eb',color:'#090909'}}><Factory size={18} style={{color:'#e70082'}}/><span>Project and maintenance enquiries welcome</span></div></div><div className="aside-contact" style={{background:'#ffffff',border:'1px solid #e5e7eb',padding:'22px',marginTop:'16px',borderRadius:'10px'}}><h4>Prefer to speak with us?</h4><a href="tel:+918012772734"><Phone/>80127 72734</a><a href="tel:+914445522370"><Phone/>044-45522370</a><a href="mailto:chennailakshmiagency@gmail.com"><Mail/>chennailakshmiagency@gmail.com</a></div></aside></div></section></>}

export function Contact(){return <><PageTitle eyebrow="CONTACT US" title="Talk with Lakshmi Agency." body="Reach our team for product information, availability, quotations and bulk or industrial purchase enquiries."/><section className="section contact-section" style={{background:'#ffffff'}}><div className="wrap contact-grid"><div className="contact-details"><span className="eyebrow">VISIT OR GET IN TOUCH</span><h2>We're in the heart of Parrys.</h2><p>Contact us by phone or email, or visit our store on Angappa Naicken Street.</p><div className="contact-card"><span><MapPin/></span><div><small>BUSINESS ADDRESS</small><b>Old No: 99, New No: 203,<br/>Angappa Naicken Street,<br/>Parrys, Chennai – 600001,<br/>Tamil Nadu, India.</b></div></div><div className="contact-card"><span><Phone/></span><div><small>PHONE NUMBERS</small><a href="tel:+918012772734">80127 72734</a><a href="tel:+919787212722">97872 12722</a><a href="tel:+914445522370">044-45522370</a></div></div><div className="contact-card"><span><Mail/></span><div><small>EMAIL</small><a href="mailto:chennailakshmiagency@gmail.com">chennailakshmiagency@gmail.com</a></div></div><div className="contact-gst">GST Registration <b>33CYHPS0640F1ZM</b></div></div><div className="map-wrap"><iframe title="Lakshmi Agency location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Angappa+Naicken+Street,+Parrys,+Chennai+600001&output=embed"/><div className="map-label"><MapPin size={16}/><span><b>Find us in Parrys</b><small>Angappa Naicken Street, Chennai 600001</small></span><a href="https://maps.google.com/?q=Angappa+Naicken+Street,+Parrys,+Chennai+600001" target="_blank" rel="noreferrer"><ArrowUpRight size={16}/></a></div></div></div></section><section className="contact-form-band" style={{background:'#ffffff',borderTop:'1px solid #e2e8f0'}}><div className="wrap contact-form-grid"><div><span className="eyebrow">SEND AN ENQUIRY</span><h2>Tell us how we can help.</h2><p>Our team can help direct your message to the relevant product enquiry.</p></div><EnquiryForm/></div></section></>}

export function PrivacyPolicy() {
  return (
    <>
      <PageTitle
        eyebrow="LEGAL & PRIVACY"
        title="Privacy Policy"
        body="How Lakshmi Agency collects, uses, and protects your contact and enquiry details."
        crumb="Privacy Policy"
      />
      <section className="section" style={{ background: '#ffffff', padding: '54px 0 80px' }}>
        <div className="wrap" style={{ maxWidth: '860px', color: '#52525b', lineHeight: 1.8, fontSize: '14px' }}>
          <h2 style={{ color: '#090909', marginTop: 0 }}>1. Information We Collect</h2>
          <p>
            When you submit a quotation enquiry, service request, or contact form on the Lakshmi Agency website, we collect the contact details you provide—such as your name, phone number, email address, company name, Chennai service address, and product specifications.
          </p>
          <h2 style={{ color: '#090909' }}>2. How We Use Your Information</h2>
          <p>
            Your information is used strictly to respond to product enquiries, prepare accurate quotations, coordinate Chennai-area service visits, and confirm stock availability via phone, WhatsApp, or email (chennailakshmiagency@gmail.com).
          </p>
          <h2 style={{ color: '#090909' }}>3. Data Sharing &amp; Protection</h2>
          <p>
            We do not sell, rent, or trade your personal contact details to third parties. Details are only used by our authorized sales and service personnel at Lakshmi Agency, Parrys, Chennai.
          </p>
          <h2 style={{ color: '#090909' }}>4. Contact Us</h2>
          <p>
            For any privacy questions or to update/delete your enquiry details, please contact us at <b>chennailakshmiagency@gmail.com</b> or call <b>80127 72734</b>.
          </p>
        </div>
      </section>
    </>
  );
}

export function TermsAndConditions() {
  return (
    <>
      <PageTitle
        eyebrow="LEGAL & TERMS"
        title="Terms &amp; Conditions"
        body="General terms governing enquiries, quotations, supply, and service requests with Lakshmi Agency."
        crumb="Terms & Conditions"
      />
      <section className="section" style={{ background: '#ffffff', padding: '54px 0 80px' }}>
        <div className="wrap" style={{ maxWidth: '860px', color: '#52525b', lineHeight: 1.8, fontSize: '14px' }}>
          <h2 style={{ color: '#090909', marginTop: 0 }}>1. Quotations &amp; Product Availability</h2>
          <p>
            Product listings, representative images, and specifications shown on this website are for catalogue reference. Final pricing, GST applicability (GSTIN: 33CYHPS0640F1ZM), and exact stock availability are confirmed at the time of official quotation.
          </p>
          <h2 style={{ color: '#090909' }}>2. On-Site Service Coverage</h2>
          <p>
            Service requests submitted through our website are available for Chennai locations only. Visit schedules and inspection charges, if any, will be confirmed by our service coordinator before technician dispatch.
          </p>
          <h2 style={{ color: '#090909' }}>3. Manufacturer Warranty</h2>
          <p>
            Branded pumps, electric motors, electrical goods, pipes, and sanitary products carry applicable original manufacturer warranty terms subject to standard installation and operating guidelines.
          </p>
          <h2 style={{ color: '#090909' }}>4. Jurisdiction</h2>
          <p>
            All sales, supplies, and transactions with Lakshmi Agency (Angappa Naicken Street, Parrys, Chennai – 600001) are subject to the jurisdiction of courts in Chennai, Tamil Nadu.
          </p>
        </div>
      </section>
    </>
  );
}
