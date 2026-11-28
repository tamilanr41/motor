import { assetURL } from '../services/api.js';

const unsplash = (id, width = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=85`;

/* Real Lakshmi Agency store photographs for core categories */
export const categoryImages = {
  pumps: '/products/crompton-monobloc-centrifugal-pump.jpg',
  'electric-motors': '/products/cast-iron-b5-flange-industrial-induction-motor.jpg',
  'plumbing-hardware': '/products/waterflo-cpvc-pipes-fittings-range.jpg',
  'sanitary-ware': '/products/floor-mounted-ceramic-european-water-closet.png',
  'home-appliances': '/products/industrial-air-curtain.jpg',
  fans: '/products/crompton-high-speed-ceiling-fan.jpg',
  lights: '/products/200w-ip66-industrial-led-flood-light.jpg',
  engines: '/products/diesel-engine-driven-trolley-water-pump-set.jpg',
  'electrical-goods': '/products/crompton-armor-submersible-pump-control-panel.jpg',
  'gear-boxes': '/products/rotary-gear-oil-transfer-pump-unit.jpg',
  'power-tools': '/products/bosch-gws-professional-angle-grinder.jpg',
  generators: '/products/vertical-chemical-sump-pump.png',
  'air-compressors': '/products/suguna-pneumatics-air-compressor.jpg',
  default: '/products/btali-portable-high-pressure-washer.jpg',
};

/* Editorial imagery used by the homepage and account/admin screens. */
export const editorialImages = {
  hero: '/products/multistage-booster-pump-coupled-motor.jpg',
  about: '/products/diesel-engine-driven-trolley-water-pump-set.jpg',
  process: '/products/aspee-htp-triplex-power-sprayer-motor-unit.jpg',
  brief: '/products/rotary-gear-oil-transfer-pump-unit.jpg',
  guidePumps: '/products/crompton-monobloc-centrifugal-pump.jpg',
  guideMotors: '/products/vertical-flange-mounted-agitator-pump-motor.jpg',
  guidePlumbing: '/products/green-heavy-duty-pvc-suction-hose-pipe.jpg',
  login: '/products/ambilin-single-phase-digital-pump-control-panel.jpg',
  dashboard: '/products/bosch-professional-cordless-drill-driver.jpg',
  account: '/products/bosch-angle-grinder-polishing-sanding-kit.jpg',
  welcome: '/products/almonard-industrial-pedestal-fan.jpg',
};

export const services = [
  'Water Pump Supply', 'Diesel Pump Supply', 'Oil and Grease Pumps', 'Sewage Pumps', 'RO Pumps', 'Pressure Pumps',
  'Air Compressors', 'Electric Motors', 'Customized Motor Covers', 'Water Flow Meters', 'Diesel and Petrol Engines',
  'Generators', 'Plumbing Goods', 'Electrical Goods', 'Water Level Controllers', 'Panel Boards', 'Sanitary Fittings', 'Water Heaters',
];

/* Verified photographs used to give every brand, service and product a distinct image. */
const photoPool = [
  '1581092160562-40aa08e78837', '1567789884554-0b844b597180', '1621905251189-08b45d6a269e',
  '1584622650111-993a426fbf0a', '1556911220-e15b29be8c8f', '1590725140246-20acdee442be',
  '1540932239986-30128078f3c5', '1586864387967-d02ef85d93e8', '1518770660439-4636190af475',
  '1581092918056-0c4c3acd3789', '1504148455328-c376907d081c', '1581093450021-4a7360e9a6b5',
  '1581091226825-a6a2a5aee158', '1565043589221-1a6fd9ae45c7', '1504917595217-d4dc5ebe6122',
  '1565008447742-97f6f38c985c', '1513828583688-c52646db42da', '1504307651254-35680f356dfd',
  '1621905252507-b35492cc74b4', '1530124566582-a618bc2615dc', '1581094794329-c8112a89af12',
  '1487958449943-2429e8be8625', '1552321554-5fefe8c9ef14', '1541888946425-d81bb19240f5',
  '1532094349884-543bc11b234d', '1581092334651-ddf26d9a09d0', '1621905251918-48416bd8575a',
  '1620626011761-996317b8d101', '1507473885765-e6ed057f782c', '1581092580497-e0d23cbdf1dc',
  '1581092160607-ee22621dd758', '1497366754035-f200968a6e72',
];

const hashValue = (value) => String(value || '').split('').reduce((total, char) => ((total * 31) + char.charCodeAt(0)) >>> 0, 7);

export const brandLogoMap = {
  cri: '/images/brands/cri.png',
  kirloskar: '/images/brands/kirloskar.png',
  texmo: '/images/brands/texmo.png',
  finolex: '/images/brands/finolex.png',
  supreme: '/images/brands/supreme.png',
  'v-guard': '/images/brands/v-guard.png',
  vguard: '/images/brands/v-guard.png',
  crompton: '/images/brands/crompton.png',
  ashirvad: '/images/brands/ashirvad.png',
  suguna: '/images/brands/suguna.jpg',
  ramesh: '/images/brands/ramesh.png',
};

export const brandImageFor = (brand, width = 620) => {
  const slug = String(brand?.slug || brand?.name || '').toLowerCase().replace(/[^a-z0-9]/g, '-');
  for (const [key, path] of Object.entries(brandLogoMap)) {
    if (slug.includes(key)) return path;
  }
  return brand?.logo_url || unsplash(photoPool[hashValue(brand?.slug || brand?.name) % photoPool.length], width);
};
export const serviceImageFor = (name, width = 760) => unsplash(photoPool[hashValue(name) % photoPool.length], width);
const fallbackProductPools = {
  pumps: [
    '/products/self-priming-regenerative-domestic-water-pump.jpg',
    '/products/crompton-monobloc-centrifugal-pump.jpg',
    '/products/stainless-steel-ss304-centrifugal-monobloc-pump.jpg',
    '/products/heavy-duty-end-suction-bare-shaft-pump.jpg',
    '/products/multistage-booster-pump-coupled-motor.jpg',
    '/products/submersible-borewell-pump-series.jpg',
    '/products/industrial-submersible-pump-range.jpg',
    '/products/submersible-sewage-aerator-pump.jpg',
    '/products/dev-engineers-gear-pump-motor.jpg',
    '/products/vertical-chemical-sump-pump.png',
    '/products/monoblock-vacuum-pump-compressor.jpg',
    '/products/belt-driven-vacuum-pump-unit.jpg',
    '/products/heavy-duty-triplex-plunger-car-washer-unit.jpg',
    '/products/btali-portable-high-pressure-washer.jpg',
    '/products/btali-brass-manifold-pressure-washer.jpg',
    '/products/aspee-htp-triplex-power-sprayer-motor-unit.jpg',
    '/products/heavy-duty-triplex-plunger-power-sprayer.jpg',
    '/products/htp-triplex-power-sprayer-pump-head.jpg',
    '/products/lubi-vertical-coolant-immersion-pump.jpg',
    '/products/floating-submersible-surface-aerator-pump.png',
  ],
  'electric-motors': [
    '/products/impel-flange-mounted-electric-motor.png',
    '/products/industrial-foot-mounted-electric-motor.jpg',
    '/products/b5-flange-electric-motor-extended-shaft.jpg',
    '/products/submersible-pump-thrust-washers.jpg',
    '/products/dev-engineers-gear-pump-motor.jpg',
  ],
  'air-compressors': [
    '/products/three-cylinder-air-compressor-unit.jpg',
    '/products/suguna-pneumatics-air-compressor.jpg',
    '/products/btali-oil-free-silent-air-compressor.jpg',
  ],
  fans: [
    '/products/crompton-high-speed-ceiling-fan.jpg',
    '/products/almonard-airstorm-wall-fan.jpg',
    '/products/heavy-duty-exhaust-fan.jpg',
    '/products/almonard-industrial-pedestal-fan.jpg',
    '/products/heavy-duty-wall-mounting-fan.jpg',
    '/products/industrial-air-curtain.jpg',
  ],
  'plumbing-hardware': [
    '/products/waterflo-cpvc-pipes-fittings-range.jpg',
    '/products/supreme-submersible-borewell-upvc-column-pipes.jpg',
    '/products/cast-iron-wafer-butterfly-valve.jpg',
    '/products/canvas-rrl-fire-delivery-hose-roll.jpg',
    '/products/braided-pvc-delivery-hose-pipe.jpg',
    '/products/borewell-column-pipe-clamps.jpg',
    '/products/hydro-pneumatic-pressure-tank.png',
  ],
  'sanitary-ware': [
    '/products/floor-mounted-ceramic-european-water-closet.png',
    '/products/parryware-slimline-bathroom-flush-tank.jpg',
    '/products/chrome-plated-brass-health-faucet-spray.jpg',
    '/products/hydro-pneumatic-pressure-tank.png',
    '/products/waterflo-cpvc-pipes-fittings-range.jpg',
  ],
  engines: [
    '/products/diesel-engine-driven-trolley-water-pump-set.jpg',
    '/products/kirloskar-style-diesel-engine-centrifugal-pump-set.jpg',
    '/products/honda-umk435-brush-cutter-engine.jpg',
    '/products/lifan-petrol-engine-driven-concrete-vibrator.png',
  ],
  'power-tools': [
    '/products/bosch-gws-professional-angle-grinder.jpg',
    '/products/bosch-angle-grinder-polishing-sanding-kit.jpg',
    '/products/bosch-professional-cordless-drill-driver.jpg',
    '/products/electric-impact-drill-machine-with-bit-set.jpg',
    '/products/rajlaxmi-bench-grinder-polisher.jpg',
  ],
  'electrical-goods': [
    '/products/crompton-armor-submersible-pump-control-panel.jpg',
    '/products/ambilin-single-phase-digital-pump-control-panel.jpg',
    '/products/hitech-electronic-motor-starter-pump-controller.jpg',
    '/products/automatic-liquid-level-float-switch.jpg',
    '/products/danfoss-kp36-industrial-pressure-switch.jpg',
  ],
  lights: [
    '/products/200w-ip66-industrial-led-flood-light.jpg',
  ],
  'gear-boxes': [
    '/products/rotary-gear-oil-transfer-pump-unit.jpg',
    '/products/dev-engineers-gear-pump-motor.jpg',
  ],
};

export const productImageFor = (product, width = 900) => {
  if (product?.image_url) return assetURL(product.image_url);
  if (product?.images?.[0]?.image_url) return assetURL(product.images[0].image_url);
  const pool = fallbackProductPools[product?.category_slug] || fallbackProductPools.pumps;
  if (pool && pool.length > 0) {
    const key = `${product?.slug || product?.name || product?.id || ''}`;
    return pool[hashValue(key) % pool.length];
  }
  return categoryImages[product?.category_slug] || categoryImages.default;
};

export const brandPalette = [
  { tint: '#fff1ed', accent: '#fa4729' },
  { tint: '#eef1ff', accent: '#181d4e' },
  { tint: '#fff6e8', accent: '#b5651d' },
  { tint: '#eaf6f2', accent: '#17705c' },
];

export const waLink = (number, message) => {
  const clean = String(number || '').replace(/\D/g, '');
  return clean ? `https://wa.me/${clean}?text=${encodeURIComponent(message)}` : '#';
};

export function productMessage(product = {}) {
  return `Hello Lakshmi Agency,\n\nI would like to enquire about:\n\nProduct: ${product.name || ''}\nBrand: ${product.brands || product.brand || ''}\nSpecification: ${product.hp_rating || product.specification || ''}\nQuantity: \n\nPlease share the quotation and availability details.`;
}
