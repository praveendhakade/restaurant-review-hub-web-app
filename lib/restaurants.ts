export const CATEGORIES = [
  'All',
  'Family Dining',
  'Non-Veg & Lounges',
  'Trendy Cafés',
  'Street Food & South Indian',
] as const

export type Category = (typeof CATEGORIES)[number]

export type SortKey = 'rating' | 'reviews' | 'price'

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'rating', label: 'Highest Rated' },
  { value: 'reviews', label: 'Most Reviewed' },
  { value: 'price', label: 'Price: Low to High' },
]

export type Restaurant = {
  id: string
  name: string
  category: Exclude<Category, 'All'>
  locality: string
  image: string
  imageAlt: string
  rating: number
  reviews: number
  costMin: number
  costMax: number
  pureVeg: boolean
  closesAt: string
  lateNight: boolean
  topPick: boolean
  cuisine: string
  bestFor: string
  parking: string
  seating: string
  mustTry: string[]
  verdict: string
  tradeoff: string
  scores: {
    food: number
    service: number
    ambiance: number
    value: number
  }
  pros: string[]
  cons: string[]
  tips: string[]
}

export const SCORE_LABELS: Record<keyof Restaurant['scores'], string> = {
  food: 'Food Quality',
  service: 'Service Speed',
  ambiance: 'Ambiance',
  value: 'Value for Money',
}

export const restaurants: Restaurant[] = [
  {
    id: 'jevan',
    name: 'Jevan Family Restaurant',
    category: 'Family Dining',
    locality: 'NH-47, Kosmi',
    image: '/images/jevan.png',
    imageAlt: 'Vegetarian thali with paneer butter masala, dal makhani, rice and naan',
    rating: 4.7,
    reviews: 135,
    costMin: 300,
    costMax: 500,
    pureVeg: true,
    closesAt: '10:30 PM',
    lateNight: false,
    topPick: true,
    cuisine: 'North Indian · Pure Veg',
    bestFor: 'Family Dinner',
    parking: 'Large highway lot, free',
    seating: '120 seats, AC family hall',
    mustTry: ['Paneer Butter Masala', 'Dal Makhani', 'Butter Naan'],
    verdict: 'The most dependable family dinner in town — rich gravies, generous portions.',
    tradeoff: 'Weekend waits of 20–30 min after 8 PM.',
    scores: { food: 9.2, service: 7.8, ambiance: 8.0, value: 8.6 },
    pros: [
      'Consistently rich, well-balanced gravies',
      'Spacious AC hall that handles big groups',
      'Easy highway parking',
    ],
    cons: ['Long weekend waits', 'Desserts are average'],
    tips: [
      'Arrive before 7:45 PM on weekends to skip the queue.',
      'Ask for the unlimited thali on weekday lunches.',
      'Call ahead for groups of 10+.',
    ],
  },
  {
    id: 'laziz',
    name: 'Laziz Family Veg & Non-Veg',
    category: 'Non-Veg & Lounges',
    locality: 'Chakkar Rd',
    image: '/images/laziz.png',
    imageAlt: 'Chicken biryani in a copper handi with tandoori chicken',
    rating: 4.5,
    reviews: 212,
    costMin: 400,
    costMax: 700,
    pureVeg: false,
    closesAt: '11:30 PM',
    lateNight: true,
    topPick: false,
    cuisine: 'Mughlai · Veg & Non-Veg',
    bestFor: 'Late Night',
    parking: 'Street parking, can be tight',
    seating: '70 seats, separate family section',
    mustTry: ['Chicken Dum Biryani', 'Tandoori Chicken', 'Mutton Rogan Josh'],
    verdict: 'Best biryani on Chakkar Rd, and it stays open late.',
    tradeoff: 'Parking is a struggle during peak hours.',
    scores: { food: 9.0, service: 7.5, ambiance: 7.0, value: 8.2 },
    pros: ['Fragrant, well-layered biryani', 'Open till 11:30 PM', 'Mixed groups can order veg and non-veg'],
    cons: ['Limited parking', 'Service slows on Friday nights'],
    tips: [
      'Order the full handi biryani — it serves three.',
      'Park near the petrol pump and walk two minutes.',
    ],
  },
  {
    id: 'keiken',
    name: 'Keiken Cafe & Restaurant',
    category: 'Trendy Cafés',
    locality: 'Link Rd',
    image: '/images/keiken.png',
    imageAlt: 'Modern cafe interior with plants, cold coffee and loaded nachos',
    rating: 4.6,
    reviews: 168,
    costMin: 350,
    costMax: 600,
    pureVeg: false,
    closesAt: '11:00 PM',
    lateNight: false,
    topPick: true,
    cuisine: 'Continental · Cafe',
    bestFor: 'Date Night',
    parking: 'Basement parking, paid',
    seating: '45 seats, indoor + balcony',
    mustTry: ['Hazelnut Cold Coffee', 'Loaded Nachos', 'Peri Peri Pasta'],
    verdict: 'Prettiest room in town with drinks that live up to the decor.',
    tradeoff: 'Mains are pricey for the portion size.',
    scores: { food: 8.2, service: 8.4, ambiance: 9.4, value: 7.0 },
    pros: ['Beautiful, photo-friendly interiors', 'Excellent coffee and shakes', 'Attentive staff'],
    cons: ['Small portions on mains', 'Balcony is hot in summer afternoons'],
    tips: [
      'Book a balcony table after 7 PM for the best light.',
      'Stick to drinks and starters for the best value.',
    ],
  },
  {
    id: 'syndicate',
    name: 'The Syndicate Prodigy',
    category: 'Non-Veg & Lounges',
    locality: 'Civil Lines',
    image: '/images/syndicate.png',
    imageAlt: 'Dimly lit lounge with chicken tikka and mocktails on a dark table',
    rating: 4.3,
    reviews: 94,
    costMin: 600,
    costMax: 1000,
    pureVeg: false,
    closesAt: '12:30 AM',
    lateNight: true,
    topPick: false,
    cuisine: 'Multi-cuisine · Lounge',
    bestFor: 'Late Night',
    parking: 'Valet available',
    seating: '90 seats, lounge + private room',
    mustTry: ['Chicken Tikka Platter', 'Virgin Mojito', 'Crispy Corn'],
    verdict: 'The only proper late-night lounge in town — come for the vibe.',
    tradeoff: 'Loud music makes conversation hard after 10 PM.',
    scores: { food: 7.8, service: 8.0, ambiance: 9.0, value: 6.6 },
    pros: ['Open past midnight', 'Valet parking', 'Private room for celebrations'],
    cons: ['Expensive for the area', 'Very loud on weekends'],
    tips: [
      'Reserve the private room for birthdays — it is free with a minimum order.',
      'Visit before 9 PM if you want quieter seating.',
    ],
  },
  {
    id: 'ayodhya',
    name: 'Ayodhya Restaurant',
    category: 'Family Dining',
    locality: 'Station Rd',
    image: '/images/ayodhya.png',
    imageAlt: 'Chole bhature and malai kofta with a glass of lassi',
    rating: 4.4,
    reviews: 241,
    costMin: 200,
    costMax: 400,
    pureVeg: true,
    closesAt: '10:00 PM',
    lateNight: false,
    topPick: false,
    cuisine: 'North Indian · Pure Veg',
    bestFor: 'Family Lunch',
    parking: 'Small private lot',
    seating: '60 seats, non-AC + AC',
    mustTry: ['Chole Bhature', 'Malai Kofta', 'Sweet Lassi'],
    verdict: 'Honest, home-style veg food at prices that feel like 2019.',
    tradeoff: 'Dated interiors and a noisy lunch rush.',
    scores: { food: 8.4, service: 8.2, ambiance: 6.4, value: 9.4 },
    pros: ['Excellent value', 'Fast service even when busy', 'Great for elderly family members'],
    cons: ['Basic decor', 'Closes early'],
    tips: ['Sit in the AC section — it is only ₹20 extra per head.', 'Chole bhature sells out by 2 PM on Sundays.'],
  },
  {
    id: 'chaat-adda',
    name: 'Chaat ADDA',
    category: 'Street Food & South Indian',
    locality: 'Gandhi Chowk',
    image: '/images/chaat.png',
    imageAlt: 'Pani puri, dahi puri and aloo tikki chaat on leaf plates',
    rating: 4.6,
    reviews: 310,
    costMin: 100,
    costMax: 250,
    pureVeg: true,
    closesAt: '11:30 PM',
    lateNight: true,
    topPick: true,
    cuisine: 'Street Food · Pure Veg',
    bestFor: 'Evening Snack',
    parking: 'Two-wheeler only',
    seating: 'Standing + 12 stools',
    mustTry: ['Pani Puri', 'Dahi Puri', 'Aloo Tikki Chaat'],
    verdict: 'The crispiest puris and the tangiest pani in town, served fast.',
    tradeoff: 'No real seating — this is an eat-and-go stop.',
    scores: { food: 9.0, service: 8.8, ambiance: 5.8, value: 9.6 },
    pros: ['Unbeatable prices', 'Filtered water used for pani', 'Open late'],
    cons: ['Very little seating', 'Car parking is impossible'],
    tips: ['Ask for the “teekha” pani if you like heat.', 'Come after 9 PM when the evening rush clears.'],
  },
  {
    id: 'annam',
    name: 'Annam South Indian Kitchen',
    category: 'Street Food & South Indian',
    locality: 'Link Rd',
    image: '/images/annam.png',
    imageAlt: 'Masala dosa with sambar, coconut chutney, idli and filter coffee',
    rating: 4.5,
    reviews: 187,
    costMin: 200,
    costMax: 350,
    pureVeg: true,
    closesAt: '10:30 PM',
    lateNight: false,
    topPick: false,
    cuisine: 'South Indian · Pure Veg',
    bestFor: 'Breakfast',
    parking: 'Shared mall parking',
    seating: '40 seats, quick-service',
    mustTry: ['Ghee Masala Dosa', 'Filter Coffee', 'Rava Idli'],
    verdict: 'Authentic dosas with proper sambar — the breakfast benchmark.',
    tradeoff: 'Limited menu after 4 PM.',
    scores: { food: 8.8, service: 9.0, ambiance: 7.0, value: 9.0 },
    pros: ['Crisp, ghee-roasted dosas', 'Strong filter coffee', 'Opens at 7 AM'],
    cons: ['Evening menu is limited', 'Can feel cramped'],
    tips: ['Visit before 10 AM for fresh-batch idlis.', 'The ghee podi idli is an off-menu ask.'],
  },
  {
    id: 'busy-beans',
    name: 'Busy Beans',
    category: 'Trendy Cafés',
    locality: 'College Square',
    image: '/images/busy-beans.png',
    imageAlt: 'Latte art cappuccino with a croissant and brownie on a cafe counter',
    rating: 4.2,
    reviews: 76,
    costMin: 250,
    costMax: 400,
    pureVeg: true,
    closesAt: '11:45 PM',
    lateNight: true,
    topPick: false,
    cuisine: 'Cafe · Bakery · Pure Veg',
    bestFor: 'Working / Study',
    parking: 'Street parking',
    seating: '28 seats, power outlets',
    mustTry: ['Cappuccino', 'Walnut Brownie', 'Butter Croissant'],
    verdict: 'The best place to work with a laptop and a good cappuccino.',
    tradeoff: 'Food menu is thin beyond bakes and sandwiches.',
    scores: { food: 7.4, service: 8.2, ambiance: 8.4, value: 8.0 },
    pros: ['Free Wi-Fi and plenty of outlets', 'Consistent espresso', 'Quiet on weekdays'],
    cons: ['Small menu', 'Gets crowded with students in the evening'],
    tips: ['Weekday mornings are the quietest.', 'The brownie is baked fresh at 4 PM.'],
  },
]

export function formatCost(r: Pick<Restaurant, 'costMin' | 'costMax'>) {
  return `₹${r.costMin}–₹${r.costMax}`
}

export function isBudget(r: Restaurant) {
  return r.costMax <= 400
}
