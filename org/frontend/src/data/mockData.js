import honeyImg from '../images/products/forest_honey.png';
import gheeImg from '../images/products/bilona_ghee.png';
import turmericImg from '../images/products/lakadong_turmeric.png';
import coconutOilImg from '../images/products/coconut_oil.png';
import saltImg from '../images/products/himalayan_salt.png';
import cardamomImg from '../images/products/green_cardamom.png';
import mangoImg from '../images/products/mango_product.png';
import garlicImg from '../images/products/garlic_product.png';

export const products = [
  {
    id: 'organic-1',
    slug: 'wildflower-forest-honey',
    title: 'Wildflower Forest Honey',
    category: 'Honey & Sweeteners',
    price: 12,
    originalPrice: 15,
    rating: 4.9,
    reviews: 342,
    badge: 'RAW & PURE',
    tag: 'bestseller',
    spicyLevel: 'None',
    ingredients: ['100% Raw Forest Honey'],
    description:
      'Unfiltered, cold-extracted amber honey sourced from the deep forests. Retains all natural enzymes and pollen.',
    details:
      'Our wild honey is harvested using sustainable methods that protect the bees. It has a complex, floral flavor profile that changes with the seasons.',
    sizes: [
      { label: '250g', price: 12 },
      { label: '500g', price: 22 },
      { label: '1kg', price: 40 },
    ],
    images: [honeyImg],
  },
  {
    id: 'organic-2',
    slug: 'vedic-bilona-ghee',
    title: 'Vedic Bilona A2 Ghee',
    category: 'Oils & Ghee',
    price: 28,
    originalPrice: 35,
    rating: 5.0,
    reviews: 211,
    badge: 'HAND-CHURNED',
    tag: 'premium',
    spicyLevel: 'None',
    ingredients: ['A2 Desi Cow Milk Fat'],
    description:
      'Hand-churned Vedic Bilona Ghee made from the curd of A2 milk. Slow-cooked over firewood for authentic aroma.',
    details:
      'Rich in fat-soluble vitamins and CLA, our ghee is lactose-free and shelf-stable. Perfect for high-heat cooking or as a finishing touch on warm meals.',
    sizes: [
      { label: '500ml', price: 28 },
      { label: '1L', price: 52 },
    ],
    images: [gheeImg],
  },
  {
    id: 'organic-3',
    slug: 'lakadong-turmeric-powder',
    title: 'High-Curcumin Lakadong Turmeric',
    category: 'Spices & Herbs',
    price: 10,
    originalPrice: 12,
    rating: 4.8,
    reviews: 156,
    badge: '7% CURCUMIN',
    tag: 'essential',
    spicyLevel: 'Mild',
    ingredients: ['Organic Lakadong Turmeric'],
    description:
      'Sourced from the hills of Meghalaya, this turmeric is famous for its exceptionally high curcumin content.',
    details:
      'Our turmeric is sun-dried and ground in small batches to preserve its medicinal properties and deep orange color.',
    sizes: [
      { label: '100g', price: 10 },
      { label: '250g', price: 22 },
    ],
    images: [turmericImg],
  },
  {
    id: 'organic-4',
    slug: 'cold-pressed-coconut-oil',
    title: 'Cold-Pressed Virgin Coconut Oil',
    category: 'Oils & Ghee',
    price: 14,
    originalPrice: 18,
    rating: 4.7,
    reviews: 89,
    badge: 'COLD-PRESSED',
    tag: 'fresh',
    spicyLevel: 'None',
    ingredients: ['100% Virgin Coconut Oil'],
    description:
      'Extracted from fresh coconut milk without any heat or chemicals. Pure, translucent, and highly aromatic.',
    details:
      'Ideal for raw consumption, skincare, or mild cooking. This oil is light, non-greasy, and retains the natural goodness of fresh coconuts.',
    sizes: [
      { label: '500ml', price: 14 },
      { label: '1L', price: 25 },
    ],
    images: [coconutOilImg],
  },
  {
    id: 'organic-5',
    slug: 'himalayan-pink-salt',
    title: 'Mineral-Rich Himalayan Pink Salt',
    category: 'Pantry Essentials',
    price: 6,
    originalPrice: 8,
    rating: 4.6,
    reviews: 112,
    badge: 'UNREFINED',
    tag: 'essential',
    spicyLevel: 'None',
    ingredients: ['Natural Pink Rock Salt'],
    description:
      'Ancient sea salt harvested from the Himalayas. Contains over 84 trace minerals and no added iodine.',
    details:
      'Our salt is hand-mined and crushed to preserve its mineral balance. It has a milder flavor than white table salt and adds a gourmet touch to any dish.',
    sizes: [
      { label: '500g', price: 6 },
      { label: '1kg', price: 10 },
    ],
    images: [saltImg],
  },
  {
    id: 'organic-6',
    slug: 'kerala-green-cardamom',
    title: 'Organic Kerala Green Cardamom',
    category: 'Spices & Herbs',
    price: 16,
    originalPrice: 20,
    rating: 4.9,
    reviews: 78,
    badge: '8mm+ JUMBO',
    tag: 'select',
    spicyLevel: 'Mild',
    ingredients: ['Organic Whole Green Cardamom'],
    description:
      'Hand-picked jumbo pods with a powerful aroma and bright green color. Sourced from organic estates in Idukki.',
    details:
      'These pods are carefully dried at low temperatures to lock in the essential oils. Perfect for desserts, tea, or biryanis.',
    sizes: [
      { label: '50g', price: 16 },
      { label: '100g', price: 30 },
    ],
    images: [cardamomImg],
  },
];

export const categories = [...new Set(products.map((product) => product.category))];

export const banners = [
  {
    id: 'banner-1',
    eyebrow: 'Homemade heritage',
    title: 'Bold organic recipes with a premium storefront feel.',
    description:
      'Explore organic products, warm food-brand styling, and a smooth shopping flow built for modern customers.',
    accent: 'Shop the collection',
    action: '/products',
    image: mangoImg,
  },
  {
    id: 'banner-2',
    eyebrow: 'Sun-cured flavor',
    title: 'Traditional spice, thoughtful UI, easy checkout.',
    description:
      'From product discovery to order confirmation, every step is designed to feel warm, trustworthy, and simple.',
    accent: 'Browse best sellers',
    action: '/products',
    image: honeyImg,
  },
  {
    id: 'banner-3',
    eyebrow: 'Gift-worthy jars',
    title: 'Curated organic combos for everyday meals and festive tables.',
    description:
      'Discover tangy mango, rich garlic, and pure organic products presented with premium visuals and responsive interactions.',
    accent: 'See featured products',
    action: '/products',
    image: garlicImg,
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Aarav Sharma',
    role: 'Weekend buyer',
    quote:
      'The storefront feels like a premium homemade food brand. The product cards and product pages look warm and trustworthy.',
  },
  {
    id: 2,
    name: 'Nyla Parker',
    role: 'Bulk order customer',
    quote:
      'I loved how easy it was to compare products, select sizes, and place an order through WhatsApp.',
  },
  {
    id: 3,
    name: 'Kiara Morgan',
    role: 'Store manager',
    quote:
      'The admin side stays clean while still feeling part of the same handcrafted brand experience.',
  },
];

export const orderStatuses = ['Pending', 'Shipped', 'Delivered'];

export const sampleOrders = [
  {
    id: 'ORD-1048',
    customer: 'Mia Carter',
    customerEmail: 'mia.carter@example.com',
    customerPhone: '+91 98765 43210',
    total: 86,
    status: 'Pending',
    placedAt: '2026-04-13',
    deliveryAddress: {
      addressLine: '123 Marine Drive, Apartment 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400020',
      country: 'India',
    },
    items: [
      {
        productId: 'pickle-2',
        title: 'Royal Garlic Pickle',
        sizeLabel: '250g',
        unitPrice: 22,
        quantity: 1,
      },
      {
        productId: 'pickle-5',
        title: 'Festival Pickle Combo',
        sizeLabel: '500g Set',
        unitPrice: 52,
        quantity: 1,
      },
    ],
  },
  {
    id: 'ORD-1047',
    customer: 'Rohan Patel',
    customerEmail: 'rohan.patel@example.com',
    customerPhone: '+91 98111 22334',
    total: 54,
    status: 'Shipped',
    placedAt: '2026-04-12',
    deliveryAddress: {
      addressLine: '19 Lake View Street',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560034',
      country: 'India',
    },
    items: [
      {
        productId: 'pickle-4',
        title: "Grandma's Mixed Pickle",
        sizeLabel: '250g',
        unitPrice: 26,
        quantity: 2,
      },
    ],
  },
  {
    id: 'ORD-1046',
    customer: 'Sofia Nguyen',
    customerEmail: 'sofia.nguyen@example.com',
    customerPhone: '+91 99000 44556',
    total: 29,
    status: 'Delivered',
    placedAt: '2026-04-10',
    deliveryAddress: {
      addressLine: '44 Residency Road',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600002',
      country: 'India',
    },
    items: [
      {
        productId: 'pickle-6',
        title: 'Kachha Mango Reserve',
        sizeLabel: '250g',
        unitPrice: 29,
        quantity: 1,
      },
    ],
  },
];

export const roleUsers = {
  user: {
    id: 'user-1',
    name: 'Elena Morris',
    email: 'user@gopalpickels.com',
    role: 'user',
    token: 'mock-user-token',
  },
  admin: {
    id: 'admin-1',
    name: 'Daniel Reed',
    email: 'admin@gopalpickels.com',
    role: 'admin',
    token: 'mock-admin-token',
  },
  superadmin: {
    id: 'super-admin-1',
    name: 'Priya Shah',
    email: 'super@gopalpickels.com',
    role: 'superadmin',
    token: 'mock-super-admin-token',
  },
};
