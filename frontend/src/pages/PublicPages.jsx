import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, CircleCheck, Factory, Mail, MapPin, Phone, Search, ShieldCheck, Wrench, Boxes, Gauge, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import { api, assetURL } from '../services/api.js';
import { brandImageFor, categoryImages, editorialImages, productImageFor, productMessage, serviceImageFor, services, waLink } from '../utils/content.js';
import { fallbackBrand, fallbackCatalogue, fallbackProduct, fallbackProducts } from '../utils/catalogue.js';
import { ContactStrip, EmptyCatalog, PageTitle, ProductCard } from '../components/Site.jsx';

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
  const [params,setParams]=useSearchParams(),[data,setData]=useState({items:[],pages:0,total:0}),[categories,setCategories]=useState([]),[brands,setBrands]=useState([]),[q,setQ]=useState(params.get('q')||''),[loading,setLoading]=useState(true);
  const category=params.get('category')||'',brand=params.get('brand')||'',subcategory=params.get('subcategory')||'',page=Number(params.get('page')||1);
  const availableSubcategories=category?categories.find(c=>c.slug===category)?.subcategories||[]:[];

  const primaryCategories = [
    { slug: '', name: 'All Products', icon: '📦' },
    { slug: 'pumps-motors', name: 'Pumps & Motors', icon: '⚙️' },
    { slug: 'electrical-items', name: 'Electrical Items', icon: '⚡' },
    { slug: 'sanitary', name: 'Sanitary', icon: '🚿' },
    { slug: 'pipes', name: 'Pipes & Plumbing', icon: '🔧' },
  ];

  const isPumpsAndMotors = category === 'pumps-motors' || category === 'pumps' || category === 'electric-motors';

  useEffect(()=>{Promise.allSettled([api.get('/categories'),api.get('/brands')]).then(([c,b])=>{setCategories(c.status==='fulfilled'?c.value.data:fallbackCatalogue.categories);setBrands(b.status==='fulfilled'?b.value.data:fallbackCatalogue.brands);});},[]);
  useEffect(()=>{const query=Object.fromEntries(params.entries());setLoading(true);api.get('/products',{params:query}).then(r=>setData(r.data)).catch(()=>setData(fallbackProducts(query))).finally(()=>setLoading(false));},[params.toString()]);
  const update=(key,value)=>{const next=new URLSearchParams(params);if(value)next.set(key,value);else next.delete(key);if(key==='category')next.delete('subcategory');if(key!=='page')next.delete('page');setParams(next);if(key==='page')window.scrollTo({top:260,behavior:'smooth'});};
  const submit=e=>{e.preventDefault();update('q',q.trim());};
  return <><PageTitle eyebrow="PRODUCT CATALOGUE" title="Quality Products, Selected for Your Requirements." body="Browse our core categories: Pumps & Motors (Domestic, Agriculture, Industrial), Electrical Items, Sanitary and Pipes & Plumbing." crumb="Products"/>
    <section className="catalog-section"><div className="wrap catalog-layout"><aside className="catalog-sidebar"><div className="sidebar-title"><span>REFINE PRODUCTS</span><SlidersHorizontal size={16}/></div><form className="search-box" onSubmit={submit}><Search size={17}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search catalogue"/><button aria-label="Search"><ArrowRight size={15}/></button></form>
    <div className="mobile-filters">
      <select value={category} onChange={e=>update('category',e.target.value)}>
        <option value="">All Categories</option>
        <option value="pumps-motors">Pumps & Motors</option>
        <option value="electrical-items">Electrical Items</option>
        <option value="sanitary">Sanitary</option>
        <option value="pipes">Pipes & Plumbing</option>
        {categories.filter(c => !['pumps','electric-motors','electrical-goods','lights','fans','sanitary-ware','plumbing-hardware'].includes(c.slug)).map((c,i)=><option key={`m-cat-${c.id||c.slug}-${i}`} value={c.slug}>{c.name}</option>)}
      </select>
      {isPumpsAndMotors ? (
        <select value={subcategory} onChange={e=>update('subcategory',e.target.value)}>
          <option value="">All Applications</option>
          <option value="domestic">Domestic</option>
          <option value="agriculture">Agriculture</option>
          <option value="industrial">Industrial</option>
        </select>
      ) : (
        <select value={subcategory} disabled={!category} onChange={e=>update('subcategory',e.target.value)}>
          <option value="">All subcategories</option>
          {availableSubcategories.map((s,i)=><option key={`m-sub-${s.id||s.slug}-${i}`} value={s.slug}>{s.name}</option>)}
        </select>
      )}
      <select value={brand} onChange={e=>update('brand',e.target.value)}><option value="">All brands</option>{brands.map((b,i)=><option key={`m-br-${b.id||b.slug}-${i}`} value={b.slug}>{b.name}</option>)}</select>
    </div>
    <div className="filter-group">
      <b>Core Categories</b>
      <button className={!category?'filter-option active':''} onClick={()=>update('category','')}>All products <span>{data.total}</span></button>
      <button className={isPumpsAndMotors?'filter-option active':''} onClick={()=>update('category','pumps-motors')}>Pumps &amp; Motors</button>
      {isPumpsAndMotors && (
        <div style={{ paddingLeft: '14px', margin: '4px 0 8px', borderLeft: '2px solid #ea580c' }}>
          {[
            { slug: '', label: 'All Pumps & Motors' },
            { slug: 'domestic', label: 'Domestic' },
            { slug: 'agriculture', label: 'Agriculture' },
            { slug: 'industrial', label: 'Industrial' },
          ].map(app => (
            <button
              key={app.slug}
              className={(!app.slug && !subcategory) || subcategory === app.slug ? 'filter-option active' : 'filter-option'}
              style={{ fontSize: '11px', padding: '4px 0' }}
              onClick={()=>update('subcategory', app.slug)}
            >
              • {app.label}
            </button>
          ))}
        </div>
      )}
      <button className={category==='electrical-items'?'filter-option active':''} onClick={()=>update('category','electrical-items')}>Electrical Items</button>
      <button className={category==='sanitary' || category==='sanitary-ware'?'filter-option active':''} onClick={()=>update('category','sanitary')}>Sanitary</button>
      <button className={category==='pipes' || category==='plumbing-hardware'?'filter-option active':''} onClick={()=>update('category','pipes')}>Pipes &amp; Plumbing</button>
    </div>
    <div className="filter-group"><b>Brands</b><select value={brand} onChange={e=>update('brand',e.target.value)}><option value="">All brands</option>{brands.map((b,i)=><option key={`d-br-${b.id||b.slug}-${i}`} value={b.slug}>{b.name}</option>)}</select></div><div className="help-card"><span className="eyebrow">NEED A HAND?</span><p>Tell us what you're looking for and our team can help with product availability.</p><Link to="/quote" className="text-link">Ask our team <ArrowRight size={14}/></Link></div></aside>
      <div className="catalog-results">
        {/* 4 Core Category Pills */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderBottom: '1px solid #e2e8f0', paddingBottom: '14px' }}>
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
                    padding: '8px 16px',
                    background: isSelected ? '#0f172a' : '#ffffff',
                    color: isSelected ? '#ffffff' : '#334155',
                    border: '1px solid',
                    borderColor: isSelected ? '#0f172a' : '#cbd5e1',
                    borderRadius: '4px',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <span>{pc.icon}</span>
                  <span>{pc.name}</span>
                </button>
              );
            })}
          </div>

          {/* Pumps & Motors Subcategory Selector */}
          {isPumpsAndMotors && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap',
              padding: '12px 14px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '4px',
              marginTop: '10px',
            }}>
              <span style={{ fontSize: '10px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase', letterSpacing: '.08em', marginRight: '2px' }}>
                APPLICATION:
              </span>
              {[
                { slug: '', label: 'All Pumps & Motors' },
                { slug: 'domestic', label: 'Domestic' },
                { slug: 'agriculture', label: 'Agriculture' },
                { slug: 'industrial', label: 'Industrial' },
              ].map(opt => {
                const isSubSelected = (!opt.slug && !subcategory) || subcategory === opt.slug;
                return (
                  <button
                    key={opt.slug}
                    type="button"
                    onClick={() => update('subcategory', opt.slug)}
                    style={{
                      padding: '5px 12px',
                      fontSize: '11px',
                      fontWeight: 600,
                      background: isSubSelected ? '#ea580c' : '#ffffff',
                      color: isSubSelected ? '#ffffff' : '#475569',
                      border: '1px solid',
                      borderColor: isSubSelected ? '#ea580c' : '#cbd5e1',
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
        </div>

        <div className="results-head"><span><b>{data.total}</b> products</span><label>Sort by <select value={params.get('sort')||'featured'} onChange={e=>update('sort',e.target.value)}><option value="featured">Recommended</option><option value="name">Name</option><option value="newest">Recently added</option></select></label></div>{loading?<div className="loading-state">Loading catalogue…</div>:data.items.length?<div className="product-grid">{data.items.map((p,i)=><ProductCard key={`cat-prod-${p.id||p.slug}-${i}`} product={p}/>)}</div>:<EmptyCatalog/>}{data.pages>1&&<div className="pagination"><button disabled={page<=1} onClick={()=>update('page',String(page-1))}><ChevronLeft size={17}/> Previous</button><span>Page {page} of {data.pages}</span><button disabled={page>=data.pages} onClick={()=>update('page',String(page+1))}>Next <ChevronRight size={17}/></button></div>}</div></div></section></>;
}

export function ProductDetail(){
  const {slug}=useParams(),[p,setP]=useState(null),[loading,setLoading]=useState(true),[image,setImage]=useState(''),[whatsapp,setWhatsapp]=useState('');
  useEffect(()=>{setLoading(true);api.get(`/products/${slug}`).then(r=>{setP(r.data);setImage(assetURL(r.data.images?.[0]?.image_url||r.data.image_url||''));}).catch(()=>{const local=fallbackProduct(slug);setP(local);setImage(assetURL(local?.image_url||''));}).finally(()=>setLoading(false));},[slug]);
  useEffect(()=>{api.get('/settings/public').then(r=>setWhatsapp(r.data.whatsapp_number||'')).catch(()=>{});},[]);
  useEffect(()=>{if(!p)return;document.title=p.seo_title||`${p.name} | Lakshmi Agency Chennai`;const desc=document.querySelector('meta[name="description"]');if(desc)desc.content=(p.seo_description||p.description||`${p.name}${p.brands?` by ${p.brands}`:''} from Lakshmi Agency, Chennai. Ask for product availability and a quotation.`).slice(0,320);let schema=document.getElementById('la-product-schema');if(!schema){schema=document.createElement('script');schema.id='la-product-schema';schema.type='application/ld+json';document.head.append(schema);}schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Product',name:p.name,description:p.description||undefined,category:p.category_name,brand:p.brands?{'@type':'Brand',name:p.brands}:undefined,model:p.model_number||undefined,image:p.images?.map(i=>new URL(assetURL(i.image_url),window.location.origin).href)||undefined,additionalProperty:[...(p.hp_rating?[{'@type':'PropertyValue',name:'Capacity',value:p.hp_rating}]:[]),...(p.phase?[{'@type':'PropertyValue',name:'Phase',value:p.phase}]:[])]});return()=>{document.getElementById('la-product-schema')?.remove();};},[p]);
  if(loading)return <div className="loading-state page-loading">Loading product…</div>;
  if(!p)return <PageTitle eyebrow="PRODUCT" title="Product details unavailable" body="This product may have been updated. Browse the catalogue or contact our team."/>;
  const specs=Array.isArray(p.specifications)?p.specifications:Object.entries(typeof p.specifications==='object'&&p.specifications?p.specifications:{}).map(([name,value])=>({name,value}));
  return <><div className="wrap detail-breadcrumb"><Link to="/">Home</Link> / <Link to="/products">Products</Link> / {p.name}</div><section className="wrap product-detail"><div className="detail-gallery"><div className="detail-main-image"><img src={image||productImageFor(p)} alt={`${p.category_name||'Industrial'} range image for ${p.name}`}/></div>{p.images?.length>1&&<div className="thumb-row">{p.images.map(i=><button key={i.image_url} onClick={()=>setImage(assetURL(i.image_url))}><img src={assetURL(i.image_url)} alt={i.alt_text||p.name}/></button>)}</div>}</div><div className="detail-copy"><span className="eyebrow">{p.category_name}{p.subcategory_name?` / ${p.subcategory_name}`:''}</span><h1>{p.name}</h1><p className="detail-brand">{p.brands||'Brand details available on enquiry'}{p.model_number&&` · Model ${p.model_number}`}</p><div className="detail-status"><CircleCheck size={16}/>{p.availability||'Availability confirmed on enquiry'}</div>{p.description&&<p className="detail-description">{p.description}</p>}<div className="spec-highlight">{p.hp_rating&&<span><small>CAPACITY</small><b>{p.hp_rating}</b></span>}{p.phase&&<span><small>PHASE</small><b>{p.phase}</b></span>}{p.application_type&&<span><small>APPLICATION</small><b>{p.application_type}</b></span>}</div>{specs.length>0&&<div className="spec-table"><h3>Specifications</h3>{specs.map((s,i)=><div key={i}><span>{s.name||s.spec_name}</span><b>{s.value??s.spec_value}</b></div>)}</div>}<div className="detail-actions"><Link className="button button-dark" to={`/quote?product=${encodeURIComponent(p.name)}`}>Request a quotation <ArrowRight size={16}/></Link>{whatsapp&&<a className="button button-outline-dark" href={waLink(whatsapp,productMessage(p))} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>}<Link className="button button-outline-dark" to="/contact">Ask about this product</Link></div>{!image&&<small className="detail-note">Representative category image. Specifications and exact model details are confirmed with our team.</small>}<small className="detail-note">Confirm suitability, price and current availability before ordering.</small></div></section>{p.related?.length>0&&<section className="section"><div className="wrap"><div className="section-head"><div><span className="eyebrow">KEEP EXPLORING</span><h2>Related products</h2></div></div><div className="product-grid">{p.related.map(r=><ProductCard key={r.slug} product={{...r,category_name:p.category_name}}/>)}</div></div></section>}</>;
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
      <div className="brand-detail-hero__copy"><span className="eyebrow">{brand.categories||'PRODUCT RANGE'}</span><h2>{brand.name}</h2><p>{brand.description||'Products listed under this brand in our catalogue. Confirm the exact model and availability with our team.'}</p><Link className="button button-dark" to={`/quote?category=${encodeURIComponent(brand.name)}`}>Ask about this brand <ArrowRight size={16}/></Link></div>
    </div></section>
    <section className="section"><div className="wrap">{brand.products.length?<div className="product-grid">{brand.products.map((p,i)=><ProductCard key={`br-prod-${p.id||p.slug}-${i}`} product={p}/>)}</div>:<EmptyCatalog/>}</div></section></>;
}

export function About(){
  return <>
    <PageTitle eyebrow="ABOUT LAKSHMI AGENCY" title="Your Trusted Destination for Quality Products" body="Welcome to Lakshmi Agency, your one-stop destination for Pumps & Motors, Electrical Products, Pipes, Plumbing Materials and Sanitary Products in Chennai." crumb="About Us"/>
    <section className="section about-section">
      <div className="wrap about-grid">
        <div className="about-image" style={{ height: 'auto', minHeight: '480px' }}>
          <img src="/images/lakshmi-agency-store.jpg" alt="Lakshmi Agency Parrys Store Counter" style={{ objectFit: 'cover', height: '100%', width: '100%' }}/>
          <span className="fab-image-wash"/>
          <span className="image-caption">Angappa Naicken Street · Parrys · Chennai</span>
        </div>
        <div className="about-copy">
          <span className="eyebrow">OUR BUSINESS PROFILE</span>
          <h2>Quality products, wide selection and friendly service.</h2>
          <p>
            Welcome to <strong>Lakshmi Agency</strong>, your one-stop destination for Pumps &amp; Motors, Electrical Products, Pipes, Plumbing Materials and Sanitary Products.
          </p>
          <p>
            We offer a wide selection of products across multiple categories and brands, making it convenient for customers to find their requirements under one roof.
          </p>
          <p style={{ fontStyle: 'italic', borderLeft: '3px solid #ea580c', paddingLeft: '14px', color: '#334155', background: '#f8fafc', padding: '12px 14px' }}>
            "Our focus is on providing quality products, competitive pricing and friendly customer service. Whether you need a single product for your home or bulk quantities for a commercial project, Lakshmi Agency welcomes your enquiry."
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', margin: '24px 0' }}>
            <div style={{ background: '#f8fafc', padding: '16px', border: '1px solid #e2e8f0' }}>
              <b style={{ color: '#ea580c', display: 'block', fontSize: '12px', marginBottom: '6px' }}>OUR MISSION</b>
              <p style={{ fontSize: '12px', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                To provide quality products and reliable customer service while building long-term relationships with our customers.
              </p>
            </div>
            <div style={{ background: '#f8fafc', padding: '16px', border: '1px solid #e2e8f0' }}>
              <b style={{ color: '#ea580c', display: 'block', fontSize: '12px', marginBottom: '6px' }}>OUR VISION</b>
              <p style={{ fontSize: '12px', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                To become a trusted destination in Chennai for Pumps &amp; Motors, Electrical, Plumbing, Pipes and Sanitary Products.
              </p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', margin: '0 0 28px' }}>
            <div style={{ background: '#f8fafc', padding: '16px', border: '1px solid #e2e8f0' }}>
              <b style={{ color: '#0f172a', display: 'block', fontSize: '12px', marginBottom: '8px' }}>WHAT WE OFFER</b>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12px', color: '#475569', lineHeight: 1.7 }}>
                <li>Pumps &amp; Motors</li>
                <li>Electrical Products</li>
                <li>Plumbing Materials</li>
                <li>PVC, CPVC and Other Pipes</li>
                <li>Sanitary Products</li>
                <li>Wholesale &amp; Retail Supply</li>
              </ul>
            </div>
            <div style={{ background: '#f8fafc', padding: '16px', border: '1px solid #e2e8f0' }}>
              <b style={{ color: '#0f172a', display: 'block', fontSize: '12px', marginBottom: '8px' }}>WHY CHOOSE LAKSHMI AGENCY?</b>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12px', color: '#475569', lineHeight: 1.7 }}>
                <li>Multiple product categories under one roof</li>
                <li>Wide range of brands</li>
                <li>Competitive prices</li>
                <li>Retail and wholesale enquiries</li>
                <li>Convenient Parrys, Chennai location</li>
                <li>Customer-focused service</li>
              </ul>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link className="button button-dark" to="/products">Browse Catalogue <ArrowRight size={16}/></Link>
            <Link className="button button-outline-dark" to="/gallery">View Store Gallery <ArrowUpRight size={16}/></Link>
            <Link className="button button-outline-dark" to="/contact">Contact Our Team</Link>
          </div>
        </div>
      </div>
    </section>
    <ContactStrip/>
  </>;
}

export function Services(){const [content,setContent]=useState(null);useEffect(()=>{api.get('/content/services').then(r=>{setContent(r.data);applyPageSeo(r.data,'Services | Lakshmi Agency Chennai');}).catch(()=>{});},[]);return <><PageTitle eyebrow="WHAT WE SUPPLY" title={content?.title||'Product supply across essential categories.'} body={content?.body||'Share your application, preferred specifications and quantity. We can help route your enquiry to the right product category.'}/>
  <section className="services-stage"><div className="wrap services-mosaic">{services.map((s,i)=>{const variant=i<3?'feature':i%5===0?'wide':i%4===0?'tall':'mini';return <Link key={s} to={`/quote?category=${encodeURIComponent(s)}`} className={`svc-card svc-card--${variant}`}>
    <span className="svc-card__image"><img loading="lazy" src={serviceImageFor(s,760)} alt=""/></span>
    <span className="svc-card__body"><small>0{i+1} / SUPPLY</small><b>{s}</b><span>Enquire <ArrowUpRight size={15}/></span></span>
  </Link>})}</div></section>
  <section className="cta-section"><div className="wrap cta-inner"><div><span className="eyebrow">CUSTOM REQUIREMENT?</span><h2>Can't see what you need?</h2><p>Send your product or project details and we'll review the enquiry.</p></div><Link className="button button-amber" to="/quote">Describe your requirement <ArrowRight size={16}/></Link></div></section></>}

export function EnquiryForm({initial={}}){
  const [form,setForm]=useState({customerName:'',companyName:'',mobile:'',email:'',category:initial.category||'',productName:initial.product||'',brandPreference:'',quantity:'',specifications:'',message:''});
  const [status,setStatus]=useState({loading:false,error:'',result:null}),[attachments,setAttachments]=useState([]);
  useEffect(()=>{if(localStorage.getItem('la_customer_token'))api.get('/customer/me').then(({data})=>setForm(f=>({...f,customerName:data.name||f.customerName,companyName:data.company_name||f.companyName,mobile:data.mobile||f.mobile,email:data.email||f.email}))).catch(()=>{});},[]);
  useEffect(()=>setForm(f=>({...f,category:initial.category||f.category,productName:initial.product||f.productName})),[initial.category,initial.product]);
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async e=>{e.preventDefault();setStatus({loading:true,error:'',result:null});try{const body=new FormData();Object.entries(form).forEach(([key,value])=>body.append(key,value));attachments.forEach(file=>body.append('attachments',file));const r=await api.post('/enquiries',body,{headers:{'Content-Type':'multipart/form-data'}});setStatus({loading:false,error:'',result:r.data});}catch(err){setStatus({loading:false,error:err.response?.data?.error||'We could not send the enquiry. Please try again.',result:null});}};
  if(status.result)return <div className="success-panel"><span><CircleCheck size={30}/></span><span className="eyebrow">ENQUIRY RECEIVED</span><h2>Thank you, {form.customerName}.</h2><p>Your enquiry reference is <b>{status.result.reference}</b>. Our team will review your request and contact you.</p>{localStorage.getItem('la_customer_token')?<Link className="button button-dark" to="/account/requests">Track this request <ArrowRight size={16}/></Link>:<button className="button button-dark" onClick={()=>{setStatus({loading:false,error:'',result:null});setForm({...form,customerName:'',mobile:'',email:'',message:''});}}>Send another enquiry</button>}</div>;
  return <form onSubmit={submit} className="enquiry-form"><div className="form-intro"><span className="eyebrow">TELL US WHAT YOU NEED</span><h2>Request a quotation</h2><p>Share a few details and our team will follow up with product and availability information.</p></div>{status.error&&<div className="form-error">{status.error}</div>}<div className="form-grid"><label>Customer name <i>*</i><input required name="customerName" value={form.customerName} onChange={change} placeholder="Your name" minLength="2" maxLength="160"/></label><label>Company name<input name="companyName" value={form.companyName} onChange={change} placeholder="Company or organization"/></label><label>Mobile number <i>*</i><input required name="mobile" value={form.mobile} onChange={change} placeholder="Your contact number"/></label><label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com"/></label><label>Product category<input name="category" value={form.category} onChange={change} placeholder="e.g. Pumps, Electric Motors"/></label><label>Product name<input name="productName" value={form.productName} onChange={change} placeholder="Product or model, if known"/></label><label>Brand preference<input name="brandPreference" value={form.brandPreference} onChange={change} placeholder="Any preferred brand"/></label><label>Quantity<input name="quantity" value={form.quantity} onChange={change} placeholder="Approximate quantity"/></label><label className="field-wide">Required specifications<textarea name="specifications" value={form.specifications} onChange={change} rows="3" placeholder="Capacity, phase, material, dimensions or application"/></label><label className="field-wide">Additional message<textarea name="message" value={form.message} onChange={change} rows="3" placeholder="Tell us more about your requirement"/></label><label className="field-wide">Reference image attachments<input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e=>setAttachments([...e.target.files].slice(0,5))}/><small>Up to 5 JPG, PNG or WebP images · 8 MB each. Useful for custom dimensions or product references.</small></label></div><button disabled={status.loading} className="button button-dark">{status.loading?'Sending…':'Send enquiry'} <ArrowRight size={16}/></button><small className="form-privacy">Your details are used to respond to this enquiry.</small></form>;
}

export function Quote(){const [params]=useSearchParams();return <><PageTitle eyebrow="QUOTATION ENQUIRY" title="Let's discuss your requirement." body="Tell us the product, quantity and specifications you need. Our team will contact you with availability and quotation details."/><section className="section form-section"><div className="wrap form-layout"><EnquiryForm initial={{product:params.get('product')||'',category:params.get('category')||''}}/><aside className="form-aside"><div className="aside-panel navy-panel"><span className="eyebrow">BULK & INDUSTRIAL ORDERS</span><h3>Share the details that help us quote accurately.</h3><p>For a faster response, include product model, capacity, phase, materials, operating requirements and delivery location when available.</p><div><Factory size={18}/><span>Project and maintenance enquiries welcome</span></div></div><div className="aside-contact"><h4>Prefer to speak with us?</h4><a href="tel:+918012772734"><Phone/>80127 72734</a><a href="tel:+914445522370"><Phone/>044-45522370</a><a href="mailto:chennailakshmiagency@gmail.com"><Mail/>chennailakshmiagency@gmail.com</a></div></aside></div></section></>}

export function Contact(){return <><PageTitle eyebrow="CONTACT US" title="Talk with Lakshmi Agency." body="Reach our team for product information, availability, quotations and bulk or industrial purchase enquiries."/><section className="section contact-section"><div className="wrap contact-grid"><div className="contact-details"><span className="eyebrow">VISIT OR GET IN TOUCH</span><h2>We're in the heart of Parrys.</h2><p>Contact us by phone or email, or visit our store on Angappa Naicken Street.</p><div className="contact-card"><span><MapPin/></span><div><small>BUSINESS ADDRESS</small><b>Old No: 99, New No: 203,<br/>Angappa Naicken Street,<br/>Parrys, Chennai – 600001,<br/>Tamil Nadu, India.</b></div></div><div className="contact-card"><span><Phone/></span><div><small>PHONE NUMBERS</small><a href="tel:+918012772734">80127 72734</a><a href="tel:+919787212722">97872 12722</a><a href="tel:+914445522370">044-45522370</a></div></div><div className="contact-card"><span><Mail/></span><div><small>EMAIL</small><a href="mailto:chennailakshmiagency@gmail.com">chennailakshmiagency@gmail.com</a></div></div><div className="contact-gst">GST Registration <b>33CYHPS0640F1ZM</b></div></div><div className="map-wrap"><iframe title="Lakshmi Agency location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Angappa+Naicken+Street,+Parrys,+Chennai+600001&output=embed"/><div className="map-label"><MapPin size={16}/><span><b>Find us in Parrys</b><small>Angappa Naicken Street, Chennai 600001</small></span><a href="https://maps.google.com/?q=Angappa+Naicken+Street,+Parrys,+Chennai+600001" target="_blank" rel="noreferrer"><ArrowUpRight size={16}/></a></div></div></div></section><section className="contact-form-band"><div className="wrap contact-form-grid"><div><span className="eyebrow">SEND AN ENQUIRY</span><h2>Tell us how we can help.</h2><p>Our team can help direct your message to the relevant product enquiry.</p></div><EnquiryForm/></div></section></>}
