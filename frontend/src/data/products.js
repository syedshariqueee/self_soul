import details from './product-details.json';

const IMAGE_FALLBACKS = {};

function bathImage(title) {
  const fileTitle = IMAGE_FALLBACKS[title] || title;
  return `/bathpro/${encodeURIComponent(`${fileTitle}.png`)}`;
}

export function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function detailKey(value) {
  return value
    .toLowerCase()
    .replace(/eucalume lune/g, 'eucalume essence')
    .replace(/\bbathing\b/g, '')
    .replace(/\bbody\b/g, '')
    .replace(/\bbath\b/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const detailMap = Object.fromEntries(details.map((item) => [detailKey(item.heading), item]));

const FALLBACK_DETAILS = {};

const CATALOG = [
  { title: 'Lavende Lune Soap', price: 250, category: 'SOAP' },
  { title: 'Eucalume Essence Soap', price: 250, category: 'SOAP' },
  { title: 'Roselle Rust Soap', price: 250, category: 'SOAP' },
  { title: 'Marigold Mirage Soap', price: 250, category: 'SOAP' },
  { title: 'Mystic Mogra Muse Soap', price: 250, category: 'SOAP' },
  { title: 'Vanille Mocha Soap', price: 250, category: 'SOAP' },
  { title: 'Lavende Lune Salt', price: 199, category: 'BATHING SALT' },
  { title: 'Eucalume Essence Salt', price: 199, category: 'BATHING SALT' },
  { title: 'Roselle Rust Salt', price: 199, category: 'BATHING SALT' },
  { title: 'Mystic Mogra Muse Salt', price: 199, category: 'BATHING SALT' },
  { title: 'Vanille Mocha Salt', price: 199, category: 'BATHING SALT' },
  { title: 'Marigold Mirage Salt', price: 199, category: 'BATHING SALT' },
  { title: 'Roselle Rust Oil', price: 299, category: 'BATHING OIL' },
  { title: 'Marigold Mirage Oil', price: 299, category: 'BATHING OIL' },
  { title: 'Lavende Lune Oil', price: 299, category: 'BATHING OIL' },
  { title: 'Eucalume Essence Oil', price: 299, category: 'BATHING OIL' },
  { title: 'Vanille Mocha Oil', price: 299, category: 'BATHING OIL' },
  { title: 'Mystic Mogra Muse Oil', price: 299, category: 'BATHING OIL' },
  { title: 'Lavende Lune Scrub', price: 350, category: 'BATHING SCRUB' },
  { title: 'Eucalume Essence Scrub', price: 350, category: 'BATHING SCRUB' },
  { title: 'Vanille Mocha Scrub', price: 350, category: 'BATHING SCRUB' },
  { title: 'Mystic Mogra Muse Scrub', price: 350, category: 'BATHING SCRUB' },
  { title: 'Roselle Rust Scrub', price: 350, category: 'BATHING SCRUB' },
  { title: 'Marigold Mirage Scrub', price: 350, category: 'BATHING SCRUB' },
  { title: 'Lavende Lune Fizz', price: 330, category: 'BATHING FIZZ' },
  { title: 'Eucalume Essence Fizz', price: 330, category: 'BATHING FIZZ' },
  { title: 'Vanille Mocha Fizz', price: 330, category: 'BATHING FIZZ' },
  { title: 'Mystic Mogra Muse Fizz', price: 330, category: 'BATHING FIZZ' },
  { title: 'Roselle Rust Fizz', price: 330, category: 'BATHING FIZZ' },
  { title: 'Marigold Mirage Fizz', price: 330, category: 'BATHING FIZZ' },
  { title: 'Herbal Soak', price: 290, category: 'BATH SOAK' },
  { title: 'Floral Soak', price: 290, category: 'BATH SOAK' },
  { title: 'Herbal Powder', price: 330, category: 'BATH POWDER' },
];

const BADGES = ["People's Fav", null, null];


// Keep this manifest aligned with public/product_per. Public assets are served
// directly by Vite, so listing them here lets each product gallery include all
// images in its own named folder without copying or renaming the original files.
const PRODUCT_IMAGE_FILES = {
  'coffee fizz': ['Coffee Bath fizz 5.png'],
  'coffee bathing salt': ['Coffee Bathing Salt 2.png'],
  'coffee oil': ['Coffee Bathing Oil 3.png'],
  'coffee scrub': ['Coffee Body scrub 1.png', 'Coffee Scrub . 2.png', 'Coffee Scrb 3.png', 'Coffee Scrub. 4.png'],
  'coffee soap': ['Coffee Soap 1.png', 'Coffee Soap2.jpeg', 'Coffee Soap 3.jpeg', 'Coffee Soap 4.jpeg', 'Coffee Soap 5.jpeg', 'Coffee Soap 6.png'],
  'Eucalume Essence Soap': ['Eucalyptus Soap.1.png', 'Eucalyptus Soap.2.png', 'Eucalyptus Soap 3.png', 'Eucalyptus Soap 4.png', 'Eucalyptus Soap.5.png', 'Eucalyptus Soap6.png'],
  'eucaluptus scrub': ['Eucalyptus Body Scrub 1.png', 'Eucalyptus Body Scrub 2.png', 'Eucaluptus Scrub 3.png', 'Eucalyptus Scrb 4.png', 'Eucalyptus Scrub . 5.png'],
  'eucalyptus fizz': ['Eucalyptus Body Fizz  9.png', 'Eucalyptus Body Fizz  10.png', 'Eucalyptus Body Fizz 11.png'],
  'eucalyptus oil': ['Eucalyptus Bathing Oil 1.png', 'Eucalyptus Bathing Oil 2.png'],
  'eucalyptus salt': ['Eucalyptus Bathing Salt 1.png', 'Eucalume Essence Salt 2.png', 'Eucalyptus Bathing Salt 3.png', 'Eucalyptus salt 4.png', 'Eucalyptus Salt  5.png', 'Eucalyptus salt 6.png'],
  'floral soak': ['Floral Soak 1.png', 'Floral Soak 2.png', 'Floral Soak 3.jpg', 'Floral Soak 4.png', 'Floral Soak 5.png'],
  'herbal soak': ['Herbal Soak 1.png', 'Herbal Soak 2.png', 'Herbal Soak 3.png', 'Herbal Soak 4.png', 'Herbal Soak 5.png'],
  Herbal_powder: ['Herbal Powder  1.png', 'Herbal Powder  2.png', 'Herbal Powder  3.png', 'Herbal Powder 4.png'],
  'jasmine fizz': ['Jasmine Bath Fizz 5.png'],
  'jasmine oil': ['Jasmine Bathing oil 2.png'],
  'jasmine salt': ['Jasmine Bath Salt 1 n.png'],
  'jasmine scrub': ['Jasmine Body scrub 4.png'],
  'jasmine soap': ['Jasmine Soap 3.png'],
  'lavender lune fizz': ['Lavender Lune Bath Fizz 1.png', 'Lavender Lune Bath Fizz 2.png'],
  'lavender lune salt': ['Lavender Lune Bathing Salt 1.png', 'Lavender Lune Salt. 2.png', 'Lavender Lune  Salt S3.png', 'Lavender Lune Bating Salt 7.png'],
  'lavender lune scrub': ['Lavender lune body Scrub 1.png', 'Lavender Lune Body Scrub 2.png', 'Lavender Lune Scrub 3.png', 'Lavender Lune Scrb 4.png', 'Lavender Lune  Scrub 5.png'],
  'lavender oil': ['Lavender Lune Bathing oil 5.png', 'Lavender Lune Bathing oil 6.png'],
  lavender_lune_soap: ['Lavender Lune 1.png', 'Lavender Lune Soap 2.png', 'Lavender Lune [3].png', 'Lavender Lune 4.png', 'Lavender Lune 5.png', 'Lavender Lune  Soap 6.png'],
  'marigold bath oil': ['Marigold bath Oil 4.png'],
  'marigold fizz': ['Marigold bath fizz 5 .png'],
  'Marigold Mirage Soap': ['Marigold Soap 1.png', 'MArigold Soap 2.png', 'Marigold bath Soap 3.png', 'Marigold Soap 4.png', 'MArigold Soap 5.png', 'Marigold Soap 6.png'],
  'marigold salt': ['Maeigold  Salt. 1.png', 'Marigold bath Salt 1.png', 'Marigold Salt 3.png'],
  'marigold scrub': ['MArigold Scrub. 1.png', 'Marigold Scrub 2.png', 'Marigold Scrb 3.png', 'MArigold Scrub. 4.png'],
  'mogra salt': ['Mlogra Salt. 1.png', 'Mogra Salt . 2S.png', 'Mogra Salt . s3.png'],
  'mogra scrub': ['Mogra Scrub. 1.png', 'Mystic Mogra Muse Scrub 2.png', 'Mogra Scrb 3.png', 'Mogra Scrub. 4.png'],
  'mogra soap': ['Mogra. Soap 1.png', 'Mogra Soap.2.png', 'Mogra Soap.3.png', 'Mogra Soap.4.png', 'Mogra Soap 5.png'],
  'rose fizz': ['Rose bath Fizz 6.png'],
  'rose oil': ['Rose bathing oil 3.png'],
  'rose salt': ['Rose bath Salt 1.png', 'Rose Salt 2S.png', 'Rose Salt 3s.png', 'ROse Salt. 1S.png'],
  'Rose scrub': ['Rose Scrub 1.png', 'Rose Scrub 2.png', 'Rose Scrub 3.png', 'Rose Scrb 4.png', 'Rose Scrub 5.png'],
  'rose soap': ['Rose bath soap 2.png'],
  'Roselle Rust Soap': ['Rose Soap 1.png', 'Rose Soap 2.png', 'Rose Soap 3.png', 'Rose Soap 4.png', 'Rose Soap 5.png'],
};

function imageFolderFor(title) {
  const type = title.split(' ').at(-1).toLowerCase();
  if (title.startsWith('Lavende Lune')) return type === 'soap' ? 'lavender_lune_soap' : type === 'oil' ? 'lavender oil' : `lavender lune ${type}`;
  if (title.startsWith('Eucalume Essence')) return type === 'soap' ? 'Eucalume Essence Soap' : type === 'scrub' ? 'eucaluptus scrub' : `eucalyptus ${type}`;
  if (title.startsWith('Roselle Rust')) return type === 'soap' ? 'Roselle Rust Soap' : type === 'scrub' ? 'Rose scrub' : `rose ${type}`;
  if (title.startsWith('Marigold Mirage')) return type === 'soap' ? 'Marigold Mirage Soap' : type === 'oil' ? 'marigold bath oil' : type === 'fizz' ? 'marigold fizz' : `marigold ${type}`;
  if (title.startsWith('Mystic Mogra Muse')) return type === 'soap' ? 'mogra soap' : type === 'oil' ? 'jasmine oil' : type === 'fizz' ? 'jasmine fizz' : type === 'salt' ? 'mogra salt' : 'mogra scrub';
  if (title.startsWith('Vanille Mocha')) return `coffee ${type}`;
  if (title === 'Herbal Soak') return 'herbal soak';
  if (title === 'Herbal Powder') return 'Herbal_powder';
  if (title === 'Floral Soak') return 'floral soak';
  return null;
}

function galleryFor(title) {
  if (title === 'Vanille Mocha Salt') return [`/product_per/coffee%20bathing%20salt/${encodeURIComponent(PRODUCT_IMAGE_FILES['coffee bathing salt'][0])}`];
  if (title === 'Mystic Mogra Muse Oil' || title === 'Mystic Mogra Muse Fizz') return [`/product_per/${encodeURIComponent(`${title}.png`)}`];

  const folder = imageFolderFor(title);
  const files = folder ? PRODUCT_IMAGE_FILES[folder] : null;
  if (!files?.length) return [bathImage(title)];
  const imageFolders = [folder];
  let gallery = imageFolders.flatMap((imageFolder) =>
    (PRODUCT_IMAGE_FILES[imageFolder] || []).map(
      (file) => `/product_per/${encodeURIComponent(imageFolder)}/${encodeURIComponent(file)}`,
    ),
  );
  return gallery;
}


export const BATH_PRODUCTS = CATALOG.map((item, index) => {
  const extra = detailMap[detailKey(item.title)] || FALLBACK_DETAILS[detailKey(item.title)] || {};
  const compareAtPrice = Math.round(item.price * 1.25);
  const images = galleryFor(item.title);

  return {
    id: index + 1,
    title: item.title,
    slug: slugify(item.title),
    price: item.price,
    compareAtPrice,
    discountPercent: Math.round((1 - item.price / compareAtPrice) * 100),
    category: item.category,
    rating: extra.review?.rating || 5,
    available: true,
    badge: BADGES[index % BADGES.length],
    image: images[0],
    images,
    subtitle: extra.subtitle || '',
    size: extra.size || '',
    overview: extra.overview || '',
    benefits: extra.benefits || [],
    credentials: extra.credentials || [],
    ingredients: extra.ingredients || '',
    application: extra.application || '',
    review: extra.review || null,
  };
});

// Homepage bestsellers, grouped by the bath categories available in the catalog.
const bySoap   = BATH_PRODUCTS.filter((p) => p.category === 'SOAP');
const bySalt   = BATH_PRODUCTS.filter((p) => p.category === 'BATHING SALT');
const byOil    = BATH_PRODUCTS.filter((p) => p.category === 'BATHING OIL');
const byScrub  = BATH_PRODUCTS.filter((p) => p.category === 'BATHING SCRUB');
const byFizz   = BATH_PRODUCTS.filter((p) => p.category === 'BATHING FIZZ');
const bySoak   = BATH_PRODUCTS.filter((p) => p.category === 'BATH SOAK');

// Show six products from six distinct bath categories in the homepage grid.
export const BESTSELLERS = [
  ...bySoap.slice(0, 1),
  ...bySalt.slice(0, 1),
  ...byOil.slice(0, 1),
  ...byScrub.slice(0, 1),
  ...byFizz.slice(0, 1),
  ...bySoak.slice(0, 1),
];

export const BATH_NAV_CATEGORIES = [
  { label: 'VIEW ALL', query: null, value: null },
  { label: 'BATH SOAPS', query: 'soaps', value: 'SOAP' },
  { label: 'BATH SALTS', query: 'salts', value: 'BATHING SALT' },
  { label: 'BATH OILS', query: 'oils', value: 'BATHING OIL' },
  { label: 'BATH SCRUBS', query: 'scrubs', value: 'BATHING SCRUB' },
  { label: 'BATH FIZZ', query: 'fizz', value: 'BATHING FIZZ' },
  { label: 'BATH SOAKS', query: 'soaks', value: 'BATH SOAK' },
  { label: 'BATH POWDER', query: 'powder', value: 'BATH POWDER' },
];

export function getBathCategoryFilter(query) {
  return BATH_NAV_CATEGORIES.find((item) => item.query === query) || BATH_NAV_CATEGORIES[0];
}

export function getProductBySlug(slug) {
  return (
    BATH_PRODUCTS.find((product) => product.slug === slug) ||
    VALUE_SET_PRODUCTS.find((product) => product.slug === slug) ||
    null
  );
}

const VALUE_SET_CATALOG = [
  // ── Lavender Lune ──────────────────────────────────────────────
  {
    title: 'Lavender Lune Complete Ritual',
    price: 1499,
    compareAtPrice: 2000,
    category: 'BATH',
    badge: "People's Fav",
    image: '/value_set/Lavender Lune bath scrub, soap, oil, salt , fizz 1.png',
  },
  {
    title: 'Lavender Lune Scrub & Oil Duo',
    price: 799,
    compareAtPrice: 1050,
    category: 'BATH',
    badge: 'Best Value',
    image: '/value_set/Lavender Lune Scrub & Oil 2.png',
  },
  {
    title: 'Lavender Lune Salt & Soap Set',
    price: 649,
    compareAtPrice: 850,
    category: 'BATH',
    badge: null,
    image: '/value_set/Lavender Lune Salt & Soap  3.png',
  },
  {
    title: 'Lavender Lune Fizz, Salt & Oil Trio',
    price: 999,
    compareAtPrice: 1350,
    category: 'BATH',
    badge: 'New Arrival',
    image: '/value_set/Lavender Lune Fizz, Salt, oil 4.png',
  },

  // ── Eucalume Essence ───────────────────────────────────────────
  {
    title: 'Eucalume Complete Ritual',
    price: 1499,
    compareAtPrice: 2000,
    category: 'BATH',
    badge: "People's Fav",
    image: '/value_set/Eucalume bath scrub, soap, oil, salt , fizz 4.png',
  },
  {
    title: 'Eucalume Salt & Soap Duo',
    price: 649,
    compareAtPrice: 850,
    category: 'BATH',
    badge: 'Best Seller',
    image: '/value_set/Eucalume Salt & Soap 1.png',
  },
  {
    title: 'Eucalume Fizz, Oil & Salt Trio',
    price: 999,
    compareAtPrice: 1350,
    category: 'BATH',
    badge: null,
    image: '/value_set/Eucalume Fizz , oil, Salt 2 (1).png',
  },
  {
    title: 'Eucalume Scrub & Oil Duo',
    price: 799,
    compareAtPrice: 1050,
    category: 'BATH',
    badge: 'New Arrival',
    image: '/value_set/Eucalume Scrub & Oil 3.png',
  },

  // ── Rose ───────────────────────────────────────────────────────
  {
    title: 'Rose Complete Ritual',
    price: 1499,
    compareAtPrice: 2000,
    category: 'BATH',
    badge: "People's Fav",
    image: '/value_set/Rose bath scrub, soap, oil, salt , fizz4.png',
  },
  {
    title: 'Rose Scrub & Oil Duo',
    price: 799,
    compareAtPrice: 1050,
    category: 'BATH',
    badge: 'Best Value',
    image: '/value_set/Rose bath Scrub and oil 1.png',
  },
  {
    title: 'Rose Salt, Fizz & Oil Trio',
    price: 999,
    compareAtPrice: 1350,
    category: 'BATH',
    badge: 'Best Seller',
    image: '/value_set/Rose bath Salt, fizz,Oil 2.png',
  },
  {
    title: 'Rose Salt & Soap Set',
    price: 649,
    compareAtPrice: 850,
    category: 'BATH',
    badge: null,
    image: '/value_set/Rose Salt & soap 3.png',
  },

  // ── Marigold Mirage ────────────────────────────────────────────
  {
    title: 'Marigold Complete Ritual',
    price: 1499,
    compareAtPrice: 2000,
    category: 'BATH',
    badge: "People's Fav",
    image: '/value_set/Marigold bath scrub, soap, oil, salt , fizz 2.png',
  },
  {
    title: 'Marigold Scrub & Oil Duo',
    price: 799,
    compareAtPrice: 1050,
    category: 'BATH',
    badge: 'New Arrival',
    image: '/value_set/Marigold  Scrub & Oil 1.png',
  },
  {
    title: 'Marigold Fizz, Oil & Salt Trio',
    price: 999,
    compareAtPrice: 1350,
    category: 'BATH',
    badge: null,
    image: '/value_set/Marigold Fizz, oil,Salt 3.png',
  },
  {
    title: 'Marigold Salt & Soap Set',
    price: 649,
    compareAtPrice: 850,
    category: 'BATH',
    badge: 'Best Seller',
    image: '/value_set/Marigold Salt & Soap 4.png',
  },

  // ── Mystic Mogra ───────────────────────────────────────────────
  {
    title: 'Mogra Complete Ritual',
    price: 1499,
    compareAtPrice: 2000,
    category: 'BATH',
    badge: "People's Fav",
    image: '/value_set/Mogra bath scrub, soap, oil, salt , fizz 3n.png',
  },
  {
    title: 'Mogra Scrub & Oil Duo',
    price: 799,
    compareAtPrice: 1050,
    category: 'BATH',
    badge: 'Best Value',
    image: '/value_set/MOgra Scrub & Oil 1.png',
  },
  {
    title: 'Mogra Fizz, Salt & Oil Trio',
    price: 999,
    compareAtPrice: 1350,
    category: 'BATH',
    badge: null,
    image: '/value_set/MOgra Fizz, Salt, Oil  2n.png',
  },
  {
    title: 'Mogra Soap & Salt Set',
    price: 649,
    compareAtPrice: 850,
    category: 'BATH',
    badge: 'New Arrival',
    image: '/value_set/Mogra Soap & Salt 4.png',
  },

  // ── Coffee (Vanille Mocha) ─────────────────────────────────────
  {
    title: 'Coffee Complete Ritual',
    price: 1499,
    compareAtPrice: 2000,
    category: 'BATH',
    badge: "People's Fav",
    image: '/value_set/Coffee bath scrub, soap, oil, salt , fizz 4.png',
  },
  {
    title: 'Coffee Soap & Salt Duo',
    price: 649,
    compareAtPrice: 850,
    category: 'BATH',
    badge: 'Best Seller',
    image: '/value_set/Coffee Soap & Salt 1.png',
  },
  {
    title: 'Coffee Fizz, Salt & Oil Trio',
    price: 999,
    compareAtPrice: 1350,
    category: 'BATH',
    badge: null,
    image: '/value_set/Coffee Fizz, Salt, Oil 2.png',
  },
  {
    title: 'Coffee Scrub & Oil Duo',
    price: 799,
    compareAtPrice: 1050,
    category: 'BATH',
    badge: 'New Arrival',
    image: '/value_set/Coffee Scrub & Oil 3.png',
  },
];

// New value set galleries are ordered exactly as numbered in public/final value sets.
const NEW_VALUE_SET_GALLERIES = [
  { brand: 'Eucalume Essence', name: 'Eucalyptus Escape', folder: 'Eucalume Essence/Eucalyptus Escape', files: 'FIZZ, OIL, SALT 1.jpg|2.jpeg|3.jpeg|4.jpg|5.jpg|6.jpg|7.jpg|8.jpg' },
  { brand: 'Eucalume Essence', name: 'Eucalyptus Essence', folder: 'Eucalume Essence/Eucalyptus Essence', files: '1.jpeg|2.jpeg|3.jpeg|4.jpg' },
  { brand: 'Eucalume Essence', name: 'Forest Reverie', folder: 'Eucalume Essence/Forest Reverie', files: '1.jpg|2.jpg|3.jpg|4.jpg|5.jpg' },
  { brand: 'Eucalume Essence', name: 'Equcalume complete ritual', folder: 'Eucalume Essence/Eucalyptus Elixir/Equcalume complete ritual', files: '1.jpg|2.jpeg|3.jpg|4.jpg|5.jpg|6.jpg|7.jpeg|8.jpg|9.jpg|10.jpg|11.jpg' },
  { brand: 'Lavende Lune', name: 'Lavender Alchemy', folder: 'Lavende Lune/Lavender Alchemy', files: '1.webp|2.jpg|3.jpg|4.jpg|5.jpg|6.webp|7.webp|8.jpg' },
  { brand: 'Lavende Lune', name: 'Lavender Soothe Ritual', folder: 'Lavende Lune/Lavender Soothe Ritual', files: '1.jpg|2.webp|3.jpg|4.jpg|5.jpg|6.jpg|7.jpg|8.webp|9.webp|10.webp|11.jpg|12.jpg' },
  { brand: 'Lavende Lune', name: 'Serenity Ritual', folder: 'Lavende Lune/Serenity Ritual', files: '1.webp|2.jpg|3.jpg|4.jpg|5.jpg' },
  { brand: 'Lavende Lune', name: 'Velvet Calm Ritual', folder: 'Lavende Lune/Velvet Calm Ritual', files: '1.webp|2.webp|3.jpg|4.webp|5.webp' },
  { brand: 'Marigold Mirage', name: 'Golden Bloom Ritual', folder: 'Marigold Mirage/Golden Bloom Ritual', files: '1.webp|2.webp|3.webp|4.jpg|5.jpg|6.webp|7.webp|8.jpg' },
  { brand: 'Marigold Mirage', name: 'Marigold mirage ritual set', folder: 'Marigold Mirage/Marigold mirage ritual set', files: '1.webp|2.webp|3.jpg|4.webp|5.jpg|6.webp|7.jpg|8.jpg|9.webp|10.webp|11.jpg|12.jpg' },
  { brand: 'Marigold Mirage', name: 'Marigold Reverie', folder: 'Marigold Mirage/Marigold Reverie', files: '1.webp|2.jpg|3.webp|4.jpg|5.jpg' },
  { brand: 'Marigold Mirage', name: 'Sunlit Serenity', folder: 'Marigold Mirage/Sunlit Serenity', files: '1.webp|2.webp|3.webp|4.jpg|5.webp' },
  { brand: 'Mystic Mogra Muse', name: 'Blooming Serenity', folder: 'Mystic Mogra Muse/Blooming Serenity', files: '1.jpg|2.jpg|3.jpeg|4.webp|5.jpg' },
  { brand: 'Mystic Mogra Muse', name: 'Eternal Bloom Ritual', folder: 'Mystic Mogra Muse/Eternal Bloom Ritual', files: '1.webp|2.jpg|3.jpg|4.webp|5.jpg' },
  { brand: 'Mystic Mogra Muse', name: 'Mogra bath ritual', folder: 'Mystic Mogra Muse/Mogra bath ritual', files: '1.webp|2.jpg|3.jpg|4.jpg|5.jpg|6.jpeg|7.webp|8.jpg|9.webp|10.jpg|11.webp|12.webp' },
  { brand: 'Mystic Mogra Muse', name: 'White Blossom Ritual', folder: 'Mystic Mogra Muse/White Blossom Ritual', files: '1.webp|2.jpg|3.jpg|4.jpg|5.webp|6.webp|7.webp|8.webp' },
  { brand: 'Roselle rust', name: 'Divine Bloom Ritual', folder: 'Roselle rust/Divine Bloom Ritual', files: '1.webp|2.jpeg|3.jpeg|4.jpeg|5.jpg' },
  { brand: 'Roselle rust', name: 'Rose & Earth Ritual', folder: 'Roselle rust/Rose & Earth Ritual', files: '1.webp|2.jpg|3.webp|4.webp|5.webp' },
  { brand: 'Roselle rust', name: 'Rosewood Reverie', folder: 'Roselle rust/Rosewood Reverie', files: '1.webp|2.jpg|3.jpeg|4.jpeg|5.webp|6.webp|7.webp|8.webp|9.webp|10.jpg|11.webp|12.jpeg' },
  { brand: 'Roselle rust', name: 'Sacred Rose Ritual', folder: 'Roselle rust/Sacred Rose Ritual', files: '1.webp|2.webp|3.jpeg|4.webp|5.webp|6.webp|7.jpeg|8.webp' },
  { brand: 'Vanille Mocha', name: 'Espresso Glow', folder: 'Vanille Mocha/Espresso Glow', files: '1.jpg|2.jpg|3.jpg|4.jpg' },
  { brand: 'Vanille Mocha', name: 'Mocha brew', folder: 'Vanille Mocha/Mocha brew', files: '1.jpg|2.jpg|3.jpeg|4.jpg|5.jpg' },
  { brand: 'Vanille Mocha', name: 'Vanilla Unwind', folder: 'Vanille Mocha/Vanilla Unwind', files: '1.jpg (1).jpeg|2.jpg|3.jpg|4.jpeg|5.jpg|6.jpg|7.jpg|8.jpg' },
  { brand: 'Vanille Mocha', name: 'Mocha Body Polish Ritual', folder: 'Vanille Mocha/Mocha Body Polish Ritual/Mocha Body Polish Ritual', files: '1.jpg|2.jpg|3.jpg|4.jpeg|5.jpg|6.jpg|7.jpg|8.jpg|9.jpg|10.jpg|11.jpg' },
].map((set) => {
  const images = set.files.split('|').map((file) => `/final value sets/${set.folder}/${file}`);
  return {
    brand: set.brand,
    title: set.name,
    price: 1499,
    compareAtPrice: 2000,
    category: 'BATH',
    badge: null,
    image: images[0],
    images,
  };
});

const VALUE_SET_COMPONENT_IMAGES = {
  'Lavender Lune': {
    Soap: '/product_per/lavender_lune_soap/Lavender Lune 1.png',
    Oil: '/product_per/lavender oil/Lavender Lune Bathing oil 5.png',
    Scrub: '/product_per/lavender lune scrub/Lavender Lune  Scrub . 1.png',
    Salt: '/product_per/lavender lune salt/Lavender Lune  Salt S3.png',
    Fizz: '/product_per/lavender lune fizz/Lavender Lune Bath Fizz 1.png',
  },
  Eucalume: {
    Soap: '/product_per/Eucalume Essence Soap/Eucalyptus Soap.1.png',
    Oil: '/product_per/eucalyptus oil/Eucalyptus Bathing Oil 3.png',
    Scrub: '/product_per/eucaluptus scrub/Eucaluptus Scrub 2.png',
    Salt: '/product_per/eucalyptus salt/Eucalyptus Bathing Salt 1.png',
    Fizz: '/product_per/eucalyptus fizz/Eucalyptus Body Fizz  10.png',
  },
  Rose: {
    Soap: '/product_per/Roselle Rust Soap/Rose Soap 1.png',
    Oil: '/product_per/rose oil/Rose bathing oil 3.png',
    Scrub: '/product_per/Rose scrub/Rose Scrb 3.png',
    Salt: '/product_per/rose salt/Rose bath Salt 1.png',
    Fizz: '/product_per/rose fizz/Rose bath Fizz 6.png',
  },
  Marigold: {
    Soap: '/product_per/Marigold Mirage Soap/Marigold Soap 1.png',
    Oil: '/product_per/marigold bath oil/Marigold bath Oil 4.png',
    Scrub: '/product_per/marigold scrub/Marigold Scrb 3.png',
    Salt: '/product_per/marigold salt/Maeigold  Salt. 1.png',
    Fizz: '/product_per/marigold fizz/Marigold bath fizz 5 .png',
  },
  Mogra: {
    Soap: '/product_per/mogra soap/Mogra. Soap 1.png',
    Oil: '/product_per/jasmine oil/Jasmine Bathing oil 2.png',
    Scrub: '/product_per/mogra scrub/Mogra Scrb 3.png',
    Salt: '/product_per/mogra salt/Mlogra Salt. 1.png',
    Fizz: '/product_per/jasmine fizz/Jasmine Bath Fizz 5.png',
  },
  Coffee: {
    Soap: '/product_per/coffee soap/Coffee Soap 1.png',
    Oil: '/product_per/coffee oil/Coffee Bathing Oil 3.png',
    Scrub: '/product_per/coffee scrub/Coffee Body scrub 4.png',
    Salt: '/product_per/coffee fizz/Coffee Bathing Salt 2.png',
    Fizz: '/product_per/coffee fizz/Coffee Bath fizz 5.png',
  },
};

function getValueSetComponentImages(title) {
  const collection = Object.keys(VALUE_SET_COMPONENT_IMAGES).find((name) => title.startsWith(name));
  if (!collection) return [];

  const setName = title.slice(collection.length);
  const componentTypes = /complete ritual/i.test(setName)
    ? ['Scrub', 'Soap', 'Oil', 'Salt', 'Fizz']
    : [...setName.matchAll(/\b(Scrub|Soap|Oil|Salt|Fizz)\b/gi)].map((match) => match[1]);

  return componentTypes.map((type) => VALUE_SET_COMPONENT_IMAGES[collection][type]).filter(Boolean);
}


export const VALUE_SET_PRODUCTS = NEW_VALUE_SET_GALLERIES.map((item, index) => {
  const discountPercent = Math.round((1 - item.price / item.compareAtPrice) * 100);
  const componentImages = getValueSetComponentImages(item.title);
  return {
    id: `vs-${index + 1}`,
    title: item.title,
    collectionName: item.brand,
    slug: slugify(item.title),
    price: item.price,
    compareAtPrice: item.compareAtPrice,
    discountPercent,
    category: item.category,
    rating: 5,
    available: true,
    badge: item.badge,
    image: item.image,
    images: item.images?.length ? item.images : [...new Set([item.image, ...componentImages])],
    catalogPath: '/value-sets',
    subtitle: 'Curated value set with complementary Self Soul favourites',
    size: 'Value Set',
    overview:
      'A thoughtfully paired value set that brings together complementary Self Soul rituals at a better price. Formulated with a minimum of 98% natural ingredients and suitable for everyday care.',
    benefits: [
      'Better value than buying each product separately.',
      'Complementary formulas for a complete ritual.',
      'Minimum 98% natural ingredients.',
      'Suitable for everyday use.',
    ],
    credentials: [
      'Dermatologically Tested.',
      'Free from Parabens & Sulphates.',
      'No Harsh Chemicals.',
      'Cruelty Free.',
    ],
    ingredients: 'See individual product packaging for full ingredient lists.',
    application: 'Use each product as directed on its packaging. Ideal for gifting or building a complete bath and skincare ritual.',
    review: {
      rating: 5,
      text: 'Love this combo — great value and everything smells and feels beautiful together.',
    },
  };
});

export const VALUE_SET_NAV_CATEGORIES = [
  { label: 'VIEW ALL', query: null, value: null },
  { label: 'BATH', query: 'bath', value: 'BATH' },
];


export function getValueSetCategoryFilter(query) {
  return VALUE_SET_NAV_CATEGORIES.find((item) => item.query === query) || VALUE_SET_NAV_CATEGORIES[0];
}

export function getValueSetBySlug(slug) {
  return VALUE_SET_PRODUCTS.find((product) => product.slug === slug) || null;
}
