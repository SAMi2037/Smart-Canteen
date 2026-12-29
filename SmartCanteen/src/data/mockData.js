// Mock data for SmartCanteen Landing Page

export const MENU_ITEMS = [
  {
    id: 'food-1',
    name: 'Crispy Gourmet Chicken Burger',
    category: 'Snacks',
    price: 240,
    rating: 4.9,
    reviews: 142,
    prepTime: '8-10 min',
    calories: '520 kcal',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy buttermilk chicken breast, fresh crisp lettuce, sharp cheddar, and house special smoked paprika mayo on a brioche bun.',
    availability: 'In Stock',
    availabilityType: 'in-stock', // 'in-stock' | 'preparing' | 'low-stock'
    badge: "Chef's Special",
    dietary: 'Halal',
  },
  {
    id: 'food-2',
    name: 'Artisan Wood-Fired Margherita Pizza',
    category: 'Meals',
    price: 420,
    rating: 4.8,
    reviews: 98,
    prepTime: '12-15 min',
    calories: '680 kcal',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
    description: 'Hand-stretched sourdough crust, slow-simmered San Marzano tomato sauce, fresh mozzarella curd, and sweet garden basil.',
    availability: 'In Stock',
    availabilityType: 'in-stock',
    badge: 'Popular',
    dietary: 'Vegetarian',
  },
  {
    id: 'food-3',
    name: 'Savory Wok-Tossed Fried Rice',
    category: 'Meals',
    price: 280,
    rating: 4.9,
    reviews: 215,
    prepTime: '10 min',
    calories: '540 kcal',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
    description: 'Fragrant jasmine rice wok-charred with tender chicken chunks, scrambled farm eggs, spring onions, and garlic sesame sauce.',
    availability: 'In Stock',
    availabilityType: 'in-stock',
    badge: 'Best Seller',
    dietary: 'Halal',
  },
  {
    id: 'food-4',
    name: 'Grilled Chicken Club Sandwich',
    category: 'Snacks',
    price: 190,
    rating: 4.7,
    reviews: 84,
    prepTime: '6-8 min',
    calories: '430 kcal',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    description: 'Triple-decker toasted bread filled with herb-marinated grilled chicken breast, fresh sliced tomatoes, fried egg, and herb cream.',
    availability: 'In Stock',
    availabilityType: 'in-stock',
    badge: 'Quick Bite',
    dietary: 'Halal',
  },
  {
    id: 'food-5',
    name: 'Creamy Alfredo Truffle Pasta',
    category: 'Meals',
    price: 350,
    rating: 4.8,
    reviews: 112,
    prepTime: '12 min',
    calories: '610 kcal',
    image: '/creamy-alfredo-truffle-pasta.webp',
    description: 'Al dente fettuccine pasta tossed in a rich garlic parmesan alfredo cream sauce with sautéed mushrooms, fragrant truffle oil, and garden parsley.',
    availability: 'Preparing Next Batch',
    availabilityType: 'preparing',
    badge: 'Fresh Batch (6 min)',
    dietary: 'Vegetarian',
  },
  {
    id: 'food-6',
    name: 'Fresh Cold-Pressed Mango & Mint Juice',
    category: 'Drinks',
    price: 110,
    rating: 4.9,
    reviews: 178,
    prepTime: '3 min',
    calories: '140 kcal',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
    description: '100% pure seasonal Rajshahi mango puree blended with chilled garden mint leaves, a squeeze of fresh lime, and pink rock salt.',
    availability: 'In Stock',
    availabilityType: 'in-stock',
    badge: '100% Organic',
    dietary: 'Vegan',
  },
  {
    id: 'food-7',
    name: 'Decadent Warm Chocolate Lava Cake',
    category: 'Desserts',
    price: 180,
    rating: 5.0,
    reviews: 160,
    prepTime: '7 min',
    calories: '390 kcal',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    description: 'Rich dark Belgian chocolate sponge cake with a molten chocolate center, dusted with powdered sugar.',
    availability: 'In Stock',
    availabilityType: 'in-stock',
    badge: 'Must Try',
    dietary: 'Vegetarian',
  },
  {
    id: 'food-8',
    name: 'Chilled Matcha Iced Latte',
    category: 'Drinks',
    price: 160,
    rating: 4.8,
    reviews: 91,
    prepTime: '4 min',
    calories: '180 kcal',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    description: 'Ceremonial grade Japanese green tea whisked with cold milk and sweet agave nectar over crystal ice cubes.',
    availability: 'In Stock',
    availabilityType: 'in-stock',
    badge: 'Popular',
    dietary: 'Vegetarian',
  },
  {
    id: 'food-9',
    name: 'Fiery Crispy Buffalo Wings (6 pcs)',
    category: 'Snacks',
    price: 260,
    rating: 4.9,
    reviews: 134,
    prepTime: '9 min',
    calories: '480 kcal',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80',
    description: 'Golden fried chicken wings coated in a spicy tangy cayenne glaze, served with cool ranch dipping sauce.',
    availability: 'In Stock',
    availabilityType: 'in-stock',
    badge: 'Spicy',
    dietary: 'Halal',
  },
  {
    id: 'food-10',
    name: 'Crispy Hot Spiced Singara',
    category: 'Snacks',
    price: 10,
    rating: 4.9,
    reviews: 320,
    prepTime: '2-3 min',
    calories: '95 kcal',
    image: '/crispy-hot-singara.jpg',
    description: 'Crispy golden triangular pastry stuffed with spiced potatoes, cauliflower florets, roasted peanuts, and fragrant toasted cumin. Served with sweet-tangy chutney and green chilies.',
    availability: 'In Stock',
    availabilityType: 'in-stock',
    badge: 'Campus Favorite',
    dietary: 'Vegetarian',
  },
  {
    id: 'food-11',
    name: 'Tea',
    category: 'Drinks',
    price: 20,
    rating: 3,
    reviews: 45,
    prepTime: '2-3 min',
    calories: '80 kcal',
    image: '/the-noob-tea.jpg',
    description: 'Freshly brewed hot milk tea served warm in our signature The_NooB eco cup—perfect for quick campus study breaks and hospital shifts.',
    availability: 'In Stock',
    availabilityType: 'in-stock',
    badge: 'Hot Brew',
    dietary: 'Vegetarian',
  }
];

export const TABLES = ['Table 4', 'Table 8', 'Table 12', 'Table 14', 'Table 18', 'Table 22'];

export const CATEGORIES = ['All', 'Snacks', 'Meals', 'Drinks', 'Desserts'];

export const PROBLEMS = [
  {
    id: 'prob-1',
    title: 'Long Queues at Food Counters',
    description: 'Students, doctors, and cafeteria staff waste 20 to 30 minutes of their tight lunch window simply waiting in line to place an order.',
    stat: '25 min',
    statLabel: 'Average time wasted per meal',
    icon: 'Clock'
  },
  {
    id: 'prob-2',
    title: 'No Real-Time Food Availability',
    description: 'Customers only find out their favorite meal or dish is sold out after reaching the front of the line, causing frustration and delayed orders.',
    stat: '38%',
    statLabel: 'Counter order disappointment rate',
    icon: 'AlertCircle'
  },
  {
    id: 'prob-3',
    title: 'Confusion About Order Preparation',
    description: 'Loud counter announcements, lost paper tokens, wrong food handoffs, and cold meals waiting on trays while customers wander around.',
    stat: '1 in 5',
    statLabel: 'Orders delayed or mixed up',
    icon: 'Users'
  }
];

export const SOLUTIONS = [
  {
    id: 'sol-1',
    title: 'Order Directly from Your Table',
    description: 'Simply scan the unique QR code sticker placed on your table. Browse the digital menu, customize condiments, and order in under 60 seconds.',
    stat: '< 45s',
    statLabel: 'Time to place an order',
    icon: 'QrCode'
  },
  {
    id: 'sol-2',
    title: 'Check Real-Time Availability',
    description: 'Live sync with cafeteria kitchen inventory shows exact item status: available, cooking next batch, or temporarily sold out.',
    stat: '100%',
    statLabel: 'Accurate menu visibility',
    icon: 'Sparkles'
  },
  {
    id: 'sol-3',
    title: 'Track Your Order Preparation',
    description: 'Follow every stage right on your phone from "Order Received" to "Chef Cooking" to "Ready & Delivered" without leaving your seat.',
    stat: '0 min',
    statLabel: 'Time spent standing in line',
    icon: 'CheckCircle2'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Scan the QR Code',
    description: 'Scan the secure QR code placed on your cafeteria table using your phone camera. No app download or account signup required.',
    icon: 'ScanLine',
    color: 'from-emerald-500 to-teal-600',
    highlight: 'Instant Web Launch'
  },
  {
    step: '02',
    title: 'Choose & Order',
    description: 'Explore mouth-watering food photos, check live prices in BDT (৳), customize your meal options, and place your order straight to the kitchen display.',
    icon: 'UtensilsCrossed',
    color: 'from-emerald-600 to-green-700',
    highlight: 'Live Stock & Add-ons'
  },
  {
    step: '03',
    title: 'Receive & Pay',
    description: 'Watch live cooking progress updates on your phone. Hot meals are served directly to your numbered table, and you pay conveniently upon delivery.',
    icon: 'Receipt',
    color: 'from-green-600 to-emerald-800',
    highlight: 'Pay After Serving'
  }
];

export const SMART_FEATURES = [
  {
    id: 'feat-1',
    title: 'QR Code Ordering',
    description: 'Table-specific dynamic QR codes open an instant, lightweight progressive web menu. Zero friction, zero app install needed.',
    icon: 'QrCode',
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    id: 'feat-2',
    title: 'Live Food Availability',
    description: 'Real-time kitchen inventory sync shows available, preparing, and out-of-stock items so no customer ever orders a sold-out dish.',
    icon: 'Activity',
    accent: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  {
    id: 'feat-3',
    title: 'Online Order Tracking',
    description: 'Follow your order through transparent stages: Received → In Kitchen → Plating → Ready for Table Delivery.',
    icon: 'Compass',
    accent: 'bg-amber-50 text-amber-700 border-amber-200'
  },
  {
    id: 'feat-4',
    title: 'Pay After Serving',
    description: 'Customers pay only after receiving their warm, delicious meal via bKash, Nagad, cards, or cash to the table attendant.',
    icon: 'WalletCards',
    accent: 'bg-teal-50 text-teal-700 border-teal-200'
  },
  {
    id: 'feat-5',
    title: 'Smart Inventory',
    description: 'Automated threshold alerts notify kitchen managers when key ingredients are running low before peak lunch rushes hit.',
    icon: 'Boxes',
    accent: 'bg-indigo-50 text-indigo-700 border-indigo-200'
  },
  {
    id: 'feat-6',
    title: 'Admin Dashboard',
    description: 'Comprehensive web console to manage digital menus, adjust pricing, monitor queue times, and analyze daily revenue trends.',
    icon: 'LayoutDashboard',
    accent: 'bg-purple-50 text-purple-700 border-purple-200'
  }
];

export const DASHBOARD_ORDERS = [
  {
    id: '#SC-1048',
    table: 'Table 14',
    items: '1x Crispy Burger, 1x Mango Juice',
    amount: '৳350',
    status: 'Preparing',
    time: '2 min ago',
    type: 'Dining',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300'
  },
  {
    id: '#SC-1047',
    table: 'Table 08',
    items: '2x Margherita Pizza, 2x Matcha Latte',
    amount: '৳1,160',
    status: 'Ready',
    time: '5 min ago',
    type: 'Dining',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300'
  },
  {
    id: '#SC-1046',
    table: 'Table 03',
    items: '1x Wok Fried Rice, 1x Club Sandwich',
    amount: '৳470',
    status: 'Served',
    time: '9 min ago',
    type: 'Dining',
    badgeColor: 'bg-slate-100 text-slate-700 border-slate-300'
  },
  {
    id: '#SC-1045',
    table: 'Table 21',
    items: '2x Truffle Pasta, 1x Lava Cake',
    amount: '৳880',
    status: 'Completed',
    time: '14 min ago',
    type: 'Dining',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300'
  }
];

export const INVENTORY_STATUS = [
  { item: 'Chicken Patty Fillets', stock: 86, total: 100, unit: 'pcs', status: 'Optimal', color: 'bg-emerald-500' },
  { item: 'Artisan Mozzarella', stock: 92, total: 100, unit: 'kg', status: 'Optimal', color: 'bg-emerald-500' },
  { item: 'Basmati Long Rice', stock: 65, total: 100, unit: 'kg', status: 'Good', color: 'bg-teal-500' },
  { item: 'Fresh Mango Pulp', stock: 18, total: 100, unit: 'L', status: 'Low Stock Alert', color: 'bg-rose-500' },
];

export const FAQS = [
  {
    q: 'Do students or hospital visitors need to install a mobile app?',
    a: 'Not at all! SmartCanteen operates directly in any standard mobile browser (Chrome, Safari, Firefox). Customers simply point their phone camera at the QR code on the cafeteria table, and the menu loads instantly.'
  },
  {
    q: 'How does payment work with "Pay After Serving"?',
    a: 'To maximize speed and trust, customers order food to their table. When the meal is served by cafeteria staff, customers pay via cash or cashless methods such as bKash, Nagad, or credit/debit card. Digital pre-pay options can also be toggled.'
  },
  {
    q: 'Can our cafeteria staff update menu items when something runs out?',
    a: 'Yes, with one click on the kitchen tablet or admin portal, staff can mark any dish as "Sold Out" or "Preparing Next Batch (X mins)". It updates on all customer screens in real-time.'
  },
  {
    q: 'Can SmartCanteen handle high-volume lunch rushes in universities?',
    a: 'Yes! SmartCanteen distributes order entry across hundreds of tables at once, eliminating counter lines. Kitchen staff receive cleanly prioritized order tickets on their kitchen display screen.'
  }
];
