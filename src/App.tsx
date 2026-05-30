/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, useRef, RefObject } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  Menu, 
  X, 
  Search, 
  Utensils, 
  Sparkles, 
  ChevronRight, 
  Heart,
  Share2
} from 'lucide-react';

// Fictional but realistic high-fidelity menu items for Wong's Chinese Restaurant in Willows, CA
interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: string;
  description: string;
  spicy?: boolean;
  popular?: boolean;
  vegetarian?: boolean;
}

const MENU_ITEMS: MenuItem[] = [
  // Appetizers
  {
    id: 'app-1',
    name: 'Award-Winning Egg Rolls (2 pcs)',
    price: '4.95',
    category: 'Appetizers',
    description: 'Crispy blistered wrappers packed with fresh garlic, seasoned shredded cabbage, carrots, and savory roast pork. Hand-rolled daily.',
    popular: true
  },
  {
    id: 'app-2',
    name: 'Crab Rangoon (6 pcs)',
    price: '8.95',
    category: 'Appetizers',
    description: 'Deep-fried golden pastry pockets filled with a rich cream cheese mix, tender minced real crab meat, and green onions.',
    popular: true
  },
  {
    id: 'app-3',
    name: 'Handmade Pot Stickers (6 pcs)',
    price: '9.95',
    category: 'Appetizers',
    description: 'Fresh pan-fried pork and ginger-cabbage dumplings, crisped on one side. Served with our signature house ginger garlic-soy dip.'
  },
  {
    id: 'app-4',
    name: 'Crispy Fried Wontons (10 pcs)',
    price: '7.50',
    category: 'Appetizers',
    description: 'Crispy golden wonton shells served with a side of house-simmered tangy Sweet & Sour dipping sauce.'
  },

  // Soups
  {
    id: 'soup-1',
    name: 'Double-Strained Wonton Soup',
    price: '9.95',
    category: 'Soups',
    description: 'Silky delicate shrimp & pork wontons, sliced BBQ Pork tenderloin and fresh garden spinach in our 12-hour clear chicken bone broth.',
    popular: true
  },
  {
    id: 'soup-2',
    name: 'Traditional Hot & Sour Soup',
    price: '9.50',
    category: 'Soups',
    description: 'Thick, peppery vinegar broth filled with bamboo slivers, ear wood mushrooms, soft tofu, and whipped golden egg ribbons.',
    spicy: true
  },
  {
    id: 'soup-3',
    name: 'Classic Egg Drop Soup',
    price: '8.95',
    category: 'Soups',
    description: 'Vibrant golden broth with velvet folded egg blossoms, sweet white corn, and a hint of white pepper.',
    vegetarian: true
  },

  // Fried Rice & Noodles
  {
    id: 'rice-1',
    name: 'Wok-Kissed Shrimp Chow Mein',
    price: '15.95',
    category: 'Fried Rice & Noodles',
    description: 'Plump, wild-caught shrimp stir-fried with traditional soft noodles, tossed with fresh Napa cabbage, sweet onion, and crisp local bean sprouts.',
    popular: true
  },
  {
    id: 'rice-2',
    name: "Wong's Special Supreme Fried Rice",
    price: '14.95',
    category: 'Fried Rice & Noodles',
    description: 'Fluffy jasmine rice wok-tossed over extreme heat with savory BBQ Pork, tender white meat chicken, baby shrimp, peas, carrots, and sweet farm egg.',
    popular: true
  },
  {
    id: 'rice-3',
    name: 'Savory Beef Chow Fun',
    price: '15.50',
    category: 'Fried Rice & Noodles',
    description: 'Thick, flat hor fun rice noodles flash-seared with tender flank beef strips, sweet onion, scallions, and concentrated dark soy.'
  },
  {
    id: 'rice-4',
    name: 'Stir-Fried Chicken Lo Mein',
    price: '13.95',
    category: 'Fried Rice & Noodles',
    description: 'Classic yellow wheat noodles tossed with shredded chicken breast, organic julienned carrots, celery, and savory brown reduction.'
  },

  // BBQ & Roasted
  {
    id: 'bbq-1',
    name: 'Sliced Honey Char Siu BBQ Pork',
    price: '13.95',
    category: 'BBQ & Roasted',
    description: 'Signature honey-glazed pork shoulder tenderloins marinated in Five-Spice nectar and roasted to an outer char. Dusted with sesame seeds.',
    popular: true
  },
  {
    id: 'bbq-2',
    name: 'Five-Spice Roasted Spareribs (4 pcs)',
    price: '15.95',
    category: 'BBQ & Roasted',
    description: 'Juicy, fall-off-the-bone pork ribs slow-braised then flame-roasted in a traditional caramelized maltose-soy syrup.',
  },

  // Beef
  {
    id: 'beef-1',
    name: 'Sizzling Mongolian Beef',
    price: '16.95',
    category: 'Beef',
    description: 'Premium flank steak speed-seared in the wok with caramelized scallions, scorched dry red chilis, and sweet garden onions.',
    spicy: true,
    popular: true
  },
  {
    id: 'beef-2',
    name: 'Classic Garlic Beef with Broccoli',
    price: '16.50',
    category: 'Beef',
    description: 'Succulent marinated beef strips wok-tossed with fresh, deep green broccoli florets and crisp young bamboo shoots in rich oyster garlic glaze.'
  },
  {
    id: 'beef-3',
    name: 'Szechuan Gong Bao Beef (Kung Pao)',
    price: '16.95',
    category: 'Beef',
    description: 'Stir-fried sliced beef with hand-cut celery stalks, zucchini chunks, red bell peppers, dry red lantern chilis, and toasted skin-on peanuts.',
    spicy: true
  },

  // Chicken
  {
    id: 'chicken-1',
    name: "General Tso's Dark Flame Chicken",
    price: '15.50',
    category: 'Chicken',
    description: 'Crispy batter-dipped chicken chunks glazed in a sweet, sour, and fiery garlic-infused Szechuan chili sauce. Ringed with fresh steamed broccoli.',
    spicy: true,
    popular: true
  },
  {
    id: 'chicken-2',
    name: 'Zesty California Orange Chicken',
    price: '14.95',
    category: 'Chicken',
    description: 'Crispy tempura-crusted chicken glazed in a luscious reduction of caramelized orange peel, wild ginger, fresh orange juice, and a hint of honey.',
    popular: true
  },
  {
    id: 'chicken-3',
    name: 'Wok-Toasted Cashew Chicken',
    price: '14.95',
    category: 'Chicken',
    description: 'Tender tenderloin chicken cubes wok-cooked with sliced button mushrooms, green bell peppers, fresh celery, and warm roasted whole cashews.'
  },
  {
    id: 'chicken-4',
    name: 'Sweet & Sour Glazed Chicken',
    price: '14.95',
    category: 'Chicken',
    description: 'Crisp tempura chicken breast spheres loaded with sweet candied pineapples, bell peppers, and white onions in our timeless sweet & sour reduction.'
  },

  // Seafood
  {
    id: 'sea-1',
    name: 'Signature Honey Walnut Shrimp',
    price: '18.50',
    category: 'Seafood',
    description: 'Crispy jumbo ocean tiger prawns blanketed in our signature cream-glaze and tossed with buttery, golden caramelized candied walnuts.',
    popular: true
  },
  {
    id: 'sea-2',
    name: 'Fiery Szechuan Kung Pao Shrimp',
    price: '17.95',
    category: 'Seafood',
    description: 'Wok-charred jumbo shrimp stir-fried with diced bell peppers, sweet zucchini cubes, celery, dry red chili skins, and crunchy roasted peanuts.',
    spicy: true
  },
  {
    id: 'sea-3',
    name: 'Imperial Shrimp in Lobster Sauce',
    price: '17.95',
    category: 'Seafood',
    description: 'Jumbo prawns folded gently with sweet garden peas, organic water chestnuts, and straw mushrooms in a savory, garlic-scented egg-white cream sauce.'
  },

  // Lamb
  {
    id: 'lamb-1',
    name: 'The Legendary Ginger Lamb',
    price: '17.95',
    category: 'Lamb',
    description: 'Extremely tender sliced local young lamb stir-fried under explosive flame with sweet caramelized garlic cloves, thick green onions, and fresh slivered ginger root.',
    popular: true
  },
  {
    id: 'lamb-2',
    name: 'Imperial Fire Cumin Spicy Lamb',
    price: '17.95',
    category: 'Lamb',
    description: 'Slow-marinated lamb strips tossed with toasted cumin seeds, wild Szechuan peppercorns, green scallions, dry red chilies, and bell peppers.',
    spicy: true
  },

  // Vegetable
  {
    id: 'veg-1',
    name: 'Silken Braised Ma Po Tofu',
    price: '13.50',
    category: 'Vegetable',
    description: 'Soft cubes of silken organic tofu simmered in a dense, fiery-red chili paste sauce with roasted garlic, Sichuan peppercorns, and clean minced green onion.',
    spicy: true,
    vegetarian: true
  },
  {
    id: 'veg-2',
    name: "Classic Buddha's Feast (Mixed Veggies)",
    price: '12.95',
    category: 'Vegetable',
    description: 'A crisp combination of broccoli florets, baby bok choy, snow peas, orange carrots, mushrooms, water chestnuts, and baby corn in a clear garlic sauce.',
    vegetarian: true
  },
  {
    id: 'veg-3',
    name: 'High-Flame Wok Stir-Fried Garlic Green Beans',
    price: '13.50',
    category: 'Vegetable',
    description: 'Vibrant local green beans snapped fresh and lightning speed-fried with toasted crushed garlic cloves, scallions, and dark soy infusion.',
    vegetarian: true
  },

  // Combo Plates
  {
    id: 'combo-1',
    name: 'Dinner Combo Plate A',
    price: '16.25',
    category: 'Combo Plates',
    description: 'A massive traditional feast of Sweet & Sour Pork, classic Garlic Beef with Broccoli, freshly tossed Chicken Fried Rice, and a golden crispy Egg Roll.',
    popular: true
  },
  {
    id: 'combo-2',
    name: 'Dinner Combo Plate B',
    price: '17.25',
    category: 'Combo Plates',
    description: 'The traveler favorite: crispy golden imperial Butterfly Shrimp, Cantonese Almond Chicken, spicy Kung Pao sliced Beef, Pork Fried Rice, and a crispy Egg Roll.',
    spicy: true
  }
];

const CATEGORIES = [
  'All',
  'Appetizers',
  'Soups',
  'Fried Rice & Noodles',
  'BBQ & Roasted',
  'Beef',
  'Chicken',
  'Seafood',
  'Lamb',
  'Vegetable',
  'Combo Plates'
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [businessStatus, setBusinessStatus] = useState({ open: false, nextClosureOrOpening: '' });

  // Refs for tracking sections for smooth activation
  const homeRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const reviewsRef = useRef<HTMLElement>(null);
  const locationRef = useRef<HTMLElement>(null);

  // Core background Feast Image loaded from user's assets
  const mainHeroFeastImage = '/src/assets/images/wongs_hero_feast_1780179724364.png';

  // Live Status calculator logic for Willows (America/Los_Angeles timezone)
  useEffect(() => {
    const checkStoreStatus = () => {
      try {
        const d = new Date();
        // Convert client time to Pacific Time (Willows, CA Location)
        const formatter = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Los_Angeles',
          weekday: 'long',
          hour: 'numeric',
          minute: 'numeric',
          hour12: false
        });
        
        const formattedString = formatter.format(d); // e.g., "Saturday, 15:45"
        const matches = formattedString.match(/^([A-Za-z]+),\s+(\d+):(\d+)$/);
        
        if (!matches) return;
        
        const [, weekday, hourStr, minuteStr] = matches;
        const currentHour = parseInt(hourStr, 10);
        const currentMinute = parseInt(minuteStr, 10);
        const timeInMinutes = currentHour * 60 + currentMinute;
        
        const openTimeInMinutes = 11 * 60; // 11:00 AM
        const closeTimeInMinutes = 21 * 60; // 9:00 PM

        if (weekday === 'Monday') {
          setBusinessStatus({
            open: false,
            nextClosureOrOpening: 'Closed today. Reopens tomorrow Tuesday at 11:00 AM'
          });
        } else {
          if (timeInMinutes >= openTimeInMinutes && timeInMinutes < closeTimeInMinutes) {
            setBusinessStatus({
              open: true,
              nextClosureOrOpening: 'Open! Serving hot food until 9:00 PM tonight'
            });
          } else {
            const isLateNight = timeInMinutes >= closeTimeInMinutes;
            const openDayText = weekday === 'Sunday' ? 'Tuesday' : 'tomorrow';
            setBusinessStatus({
              open: false,
              nextClosureOrOpening: `Closed. We open ${isLateNight ? openDayText : 'today'} at 11:00 AM`
            });
          }
        }
      } catch (err) {
        // Safe robust fallback
        setBusinessStatus({
          open: true,
          nextClosureOrOpening: 'Open Tue–Sun: 11:00 AM – 9:00 PM'
        });
      }
    };

    checkStoreStatus();
    const interval = setInterval(checkStoreStatus, 60000); // Check once a minute
    return () => clearInterval(interval);
  }, []);

  // Set up scroll observer to fade sections in and highlight active nav items
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Update navbar hash active marker
          if (entry.target.id) {
            setActiveSection(entry.target.id);
          }
        }
      });
    }, {
      root: null,
      threshold: 0.15,
      rootMargin: '-80px 0px 0px 0px' // adjust for sticky header height
    });

    const sections = [homeRef, aboutRef, menuRef, reviewsRef, locationRef];
    sections.forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      sections.forEach(ref => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, []);

  // Filter Menu Items by Category and Search keywords
  const filteredMenuItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = searchQuery.trim() === '' || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Handle smooth scroll clicks
  const handleScrollToSection = (ref: RefObject<HTMLElement | null>, id: string) => {
    setMobileMenuOpen(false);
    if (ref.current) {
      window.scrollTo({
        top: ref.current.offsetTop - 80, // account for header height
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  const copyAddressToClipboard = () => {
    navigator.clipboard.writeText("456 N Humboldt Ave, Willows, CA 95988");
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-[#f5efe6] font-sans antialiased relative selection:bg-amber-gold selection:text-deep-charcoal">
      {/* BACKGROUND GRAPHIC MOTIF DECORATION (Editorial Vibe) */}
      <div className="absolute inset-0 bg-[radial-gradient(#c8832a_0.5px,transparent_0.5px)] [background-size:24px_24px] pointer-events-none opacity-5 mix-blend-overlay z-0" />
      
      {/* 1. HEADER (STIKCY NAVBAR WITH EMBOSSED LOGO) */}
      <header className="fixed top-0 left-0 right-0 h-20 bg-deep-charcoal/95 border-b border-amber-gold/20 backdrop-blur-md z-50 flex items-center justify-between px-4 sm:px-8 xl:px-16 transition-all duration-300 shadow-xl">
        {/* LOGO */}
        <div 
          onClick={() => handleScrollToSection(homeRef, 'home')} 
          className="flex items-center gap-3 cursor-pointer group"
          id="logo-container"
        >
          {/* Stylized 'W' Monogram Signet */}
          <div className="w-11 h-11 border-2 border-amber-gold/80 flex items-center justify-center font-serif text-2xl font-bold text-amber-gold bg-deep-charcoal relative overflow-hidden transition-all duration-300 group-hover:border-amber-gold group-hover:shadow-[0_0_12px_rgba(200,131,42,0.4)]">
            <span className="relative z-10 transition-transform duration-300 group-hover:scale-110">W</span>
            <div className="absolute inset-0 bg-amber-gold/5 transform translate-y-full hover:translate-y-0 text-center transition-all duration-300" />
          </div>
          <div>
            <span className="font-serif text-lg tracking-wider block uppercase leading-none font-bold">
              Wong's
            </span>
            <span className="text-[10px] uppercase font-light tracking-[0.22em] text-amber-gold/80 block mt-1">
              Chinese Restaurant
            </span>
          </div>
        </div>

        {/* DESKTOP NAV LINKS */}
        <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.18em] font-medium">
          {[
            { label: 'Home', ref: homeRef, id: 'home' },
            { label: 'About Our Roots', ref: aboutRef, id: 'about' },
            { label: 'Menu Specials', ref: menuRef, id: 'menu' },
            { label: 'Reviews', ref: reviewsRef, id: 'reviews' },
            { label: 'Location & Hours', ref: locationRef, id: 'location' },
          ].map((navItem) => (
            <button
              key={navItem.id}
              onClick={() => handleScrollToSection(navItem.ref, navItem.id)}
              className={`relative py-2 text-left transition-colors duration-300 cursor-pointer ${
                activeSection === navItem.id 
                  ? 'text-amber-gold font-bold' 
                  : 'text-brand-cream/80 hover:text-amber-gold'
              }`}
              id={`nav-link-${navItem.id}`}
            >
              {navItem.label}
              {activeSection === navItem.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-gold" />
              )}
            </button>
          ))}
        </nav>

        {/* QUICK CALL ACTION CTA */}
        <div className="hidden md:flex items-center gap-4">
          {/* Live Status indicator */}
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${businessStatus.open ? 'bg-emerald-500 animate-pulse' : 'bg-crimson-red'}`} />
            <span className="text-xs font-mono text-brand-cream/60">
              {businessStatus.open ? 'OPEN NOW' : 'CLOSED'}
            </span>
          </div>
          
          <a 
            href="tel:5309344344"
            className="flex items-center gap-2 bg-amber-gold text-deep-charcoal border border-amber-gold/20 px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider hover:bg-transparent hover:text-amber-gold hover:border-amber-gold transition-all duration-300 shadow-md transform hover:-translate-y-0.5 active:translate-y-0"
            id="header-call-cta"
          >
            <Phone size={14} className="animate-bounce" />
            <span>(530) 934-4344</span>
          </a>
        </div>

        {/* MOBILE HAMBURGER TOGGLE */}
        <button 
          onClick={() => setMobileMenuOpen(prev => !prev)}
          className="lg:hidden p-2 text-brand-cream hover:text-amber-gold transition-colors"
          aria-label="Toggle Side Navigation Menu"
          id="mobile-menu-burger"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </header>

      {/* MOBILE NAV DRAWER (FULL SCREEN BLUR OVERLAY) */}
      <div 
        className={`fixed inset-0 bg-deep-charcoal/98 z-40 transform transition-transform duration-500 ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:hidden flex flex-col justify-center px-10`}
        id="mobile-drawer-overlay"
      >
        <div className="absolute top-10 right-10 opacity-10 pointer-events-none">
          <div className="w-24 h-32 bg-crimson-red rounded-lg border-x-4 border-amber-gold relative shadow-xl">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-3 bg-amber-gold" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-3 bg-amber-gold" />
          </div>
        </div>
        
        <div className="space-y-8 flex flex-col items-center">
          {[
            { label: 'Home', ref: homeRef, id: 'home' },
            { label: 'About Our Roots', ref: aboutRef, id: 'about' },
            { label: 'Menu Specials', ref: menuRef, id: 'menu' },
            { label: 'Reviews', ref: reviewsRef, id: 'reviews' },
            { label: 'Location & Hours', ref: locationRef, id: 'location' },
          ].map((navItem) => (
            <button
              key={navItem.id}
              onClick={() => handleScrollToSection(navItem.ref, navItem.id)}
              className={`text-2xl font-serif tracking-widest uppercase transition-colors ${
                activeSection === navItem.id ? 'text-amber-gold font-bold' : 'text-brand-cream/80'
              }`}
              id={`drawer-link-${navItem.id}`}
            >
              {navItem.label}
            </button>
          ))}

          <div className="h-px w-32 bg-amber-gold/20 my-4" />

          {/* Current Live indicator on Drawer */}
          <div className="flex flex-col items-center text-center gap-1">
            <div className="flex items-center gap-2">
              <span className={`w-3.5 h-3.5 rounded-full ${businessStatus.open ? 'bg-emerald-500 animate-pulse' : 'bg-crimson-red'}`} />
              <span className="text-sm font-mono tracking-widest uppercase font-bold text-brand-cream">
                {businessStatus.open ? 'OPEN NOW' : 'CLOSED NOW'}
              </span>
            </div>
            <p className="text-xs text-brand-cream/60 max-w-xs">{businessStatus.nextClosureOrOpening}</p>
          </div>

          <a 
            href="tel:5309344344"
            className="flex items-center gap-3 bg-amber-gold text-deep-charcoal font-bold px-8 py-4 rounded-3xl tracking-widest text-sm uppercase shadow-xl hover:shadow-amber-gold/20"
            id="mobile-drawer-call-btn"
          >
            <Phone size={18} />
            <span>(530) 934-4344</span>
          </a>
          
          <p className="text-xs text-brand-cream/30 text-center font-mono">
            456 N Humboldt Ave, Willows, CA
          </p>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section 
        id="home" 
        ref={homeRef}
        className="fade-in-section is-visible relative min-h-screen pt-20 flex flex-col justify-center items-center overflow-hidden"
      >
        {/* Background Image Overlay with cinematic fade mask */}
        <div className="absolute inset-0 bg-black z-0">
          <img 
            src={mainHeroFeastImage} 
            alt="Wongs Chinese Feast" 
            className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity filter brightness-75 scale-105 transition-all duration-1000"
            onError={(e) => {
              // Graceful fallback to dark golden linear backdrop in case of load constraints
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Elegant Dark Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/70 to-[#1a1a1a]/90" />
        </div>

        {/* LANTERN DECORATIVE DRAWING (CSS + SVG) - Swaying sways with CSS class */}
        <div className="absolute hidden sm:block top-28 right-8 md:right-16 xl:right-32 z-10 lantern-sway cursor-pointer group" title="Wong's traditional blessing of prosperity">
          <div className="w-1.5 h-16 bg-amber-gold/60 mx-auto" />
          <div className="w-14 h-18 bg-crimson-red rounded-2xl border-x-4 border-amber-gold relative shadow-[0_0_20px_rgba(155,35,53,0.5)] flex flex-col justify-between items-center py-2">
            <span className="font-serif text-[10px] text-amber-gold font-bold pointer-events-none select-none tracking-normal">吉</span>
            <span className="font-serif text-[10px] text-amber-gold font-bold pointer-events-none select-none tracking-normal">祥</span>
            
            {/* Soft inner glow of lantern */}
            <div className="absolute inset-2 bg-radial-gradient(ellipse_at_center,rgba(251,191,36,0.3)_0%,transparent_70%) pointer-events-none animate-pulse" />
          </div>
          <div className="w-10 h-2 bg-amber-gold/90 mx-auto rounded-sm -mt-0.5" />
          <div className="w-1 h-8 bg-amber-gold/70 mx-auto relative">
            <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 flex gap-[2px]">
              <span className="w-[1.5px] h-6 bg-amber-gold/80 block mt-1" />
              <span className="w-[1.5px] h-6 bg-amber-gold block mt-2" />
              <span className="w-[1.5px] h-6 bg-amber-gold/80 block mt-1" />
            </div>
          </div>
        </div>

        {/* HERO CONTENT CONTAINER */}
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 pt-10 pb-16 flex flex-col items-center">
          {/* Multi-Badge Row */}
          <div className="inline-flex flex-wrap justify-center items-center gap-2 sm:gap-4 mb-6 bg-deep-charcoal/80 px-4 py-2 border border-amber-gold/30 rounded-full md:rounded-lg shadow-lg">
            <span className="text-[10px] font-mono tracking-widest text-amber-gold uppercase">DINE-IN</span>
            <span className="text-amber-gold/40 text-xs">•</span>
            <span className="text-[10px] font-mono tracking-widest text-amber-gold uppercase">TAKEOUT</span>
            <span className="text-amber-gold/40 text-xs">•</span>
            <span className="text-[10px] font-mono tracking-widest text-amber-gold uppercase">DELIVERY</span>
          </div>

          {/* Main Title Banner */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-brand-cream mb-4 drop-shadow-lg">
            Wong's <span className="text-amber-gold font-light block sm:inline-block font-serif sm:mx-2 m-0 leading-none">|</span> Chinese
          </h1>

          {/* Tagline */}
          <p className="font-serif text-lg sm:text-2xl italic tracking-wide text-brand-cream/90 max-w-2xl mb-8 leading-relaxed drop-shadow">
            "Homestyle Chinese, Willows' Favorite Since Forever"
          </p>

          {/* Operating hours status live badge */}
          <div className="mb-10 bg-deep-charcoal/90 border-l-4 border-amber-gold p-4 rounded-r shadow-xl max-w-md text-left transition-transform hover:scale-[1.02] duration-300">
            <div className="flex items-center gap-2 mb-1.5ClassName">
              <Clock size={16} className="text-amber-gold" />
              <span className="font-serif text-xs font-bold uppercase tracking-widest text-amber-gold">
                Today's Live Status
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${businessStatus.open ? 'bg-emerald-500/25 text-emerald-400' : 'bg-crimson-red/25 text-red-400'}`}>
                {businessStatus.open ? 'OPEN NOW' : 'CLOSED NOW'}
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed tracking-wide text-brand-cream/80 italic">
              "{businessStatus.nextClosureOrOpening}"
            </p>
            <p className="text-[10px] text-brand-cream/40 font-mono mt-1">
              Store Hours: Tue–Sun: 11:00 AM – 9:00 PM | Mon: Closed
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
            <a 
              href="tel:5309344344"
              className="w-full sm:w-auto bg-amber-gold hover:bg-transparent text-deep-charcoal hover:text-amber-gold border-2 border-amber-gold px-8 py-4 font-bold text-sm uppercase tracking-widest rounded-sm flex items-center justify-center gap-3 transition-all duration-300 shadow-2xl hover:shadow-[0_0_25px_rgba(200,131,42,0.5)] transform hover:-translate-y-0.5 active:translate-y-0"
              id="hero-call-to-order-cta"
            >
              <Phone size={18} />
              <span>Order by Phone</span>
            </a>

            <button 
              onClick={() => handleScrollToSection(menuRef, 'menu')}
              className="w-full sm:w-auto bg-transparent hover:bg-brand-cream/5 text-brand-cream border-2 border-brand-cream/20 hover:border-amber-gold px-8 py-4 font-bold text-sm uppercase tracking-widest rounded-sm flex items-center justify-center gap-2 transition-all duration-300"
              id="hero-browse-menu-cta"
            >
              <span>Explore The Menu</span>
              <ChevronRight size={18} className="text-amber-gold" />
            </button>
          </div>

          {/* Stats Badge */}
          <div className="mt-12 flex items-center gap-2.5">
            <div className="flex text-amber-gold">
              {[...Array(4)].map((_, i) => <Star key={i} size={15} fill="currentColor" />)}
              <Star size={15} fill="currentColor" className="opacity-80" />
            </div>
            <span className="text-[13px] tracking-widest text-brand-cream/60 uppercase font-mono">
              4.0 Stars rating on Google (231+ Reviews)
            </span>
          </div>
        </div>

        {/* Ambient Arrow Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-300" onClick={() => handleScrollToSection(aboutRef, 'about')}>
          <span className="text-[9px] uppercase tracking-[0.3em] font-mono text-brand-cream/50">Details</span>
          <div className="w-1 h-3 border-r border-b border-amber-gold transform rotate-45 animate-bounce mt-1" />
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section 
        id="about" 
        ref={aboutRef}
        className="fade-in-section py-24 sm:py-32 relative bg-[#151515] overflow-hidden"
      >
        {/* Subtle Diagonal Section Pattern Background */}
        <div className="absolute inset-0 lattice-pattern pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Story Editorial Copy */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-gold block">
                  A WILLOWS INSTITUTION SINCE FOREVER
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-brand-cream leading-tight">
                  Homestyle Culinary Craft,<br />
                  <span className="text-amber-gold italic font-serif">Served with Love.</span>
                </h2>
                <div className="w-20 h-[3px] bg-crimson-red mt-4" />
              </div>

              <div className="space-y-6 text-base sm:text-lg text-brand-cream/80 font-light leading-relaxed">
                <p>
                  Established as are the historic tracks along <strong className="text-amber-gold font-normal font-serif">Interstate 5</strong>, 
                  Wong’s Chinese Restaurant has been the beloved heart of northern California road travelers and close-knit Willows communities alike. 
                  We specialize in crafting authentic, Cantonese-inspired Chinese-American comfort classics where the recipes have remained unchanged, pristine, and family-guarded.
                </p>
                <p>
                  We are celebrated across Glenn County for three core practices: <strong className="text-amber-gold font-serif font-normal">exceptionally huge portions</strong>, 
                  extremely rapid service that gets weary highway drivers back on their transit satisfied, and pricing that welcomes large family gatherings. 
                  Our warm, clean, and quiet dine-in room is a peaceful oasis of hospitality. 
                </p>
                <p className="italic font-serif border-l-2 border-amber-gold pl-4 text-brand-cream/70 text-base">
                  "Whether you are popping in from our nearby local agricultural ranches, staying at the local Best Western, or just charging your vehicle and looking for homestyle pan-seared standards, we save you a table."
                </p>
              </div>

              {/* Accoutrements Badge Row */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-brand-cream/10">
                <div>
                  <h4 className="font-serif text-2xl font-bold text-amber-gold block">100%</h4>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-brand-cream/50">Fresh Ingredients</span>
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-bold text-amber-gold block">Massive</h4>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-brand-cream/50">Portions Guaranteed</span>
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-bold text-[#9b2335] block">Char Char</h4>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-brand-cream/50">Wok-Kissed Taste</span>
                </div>
              </div>
            </div>

            {/* Right Column: Decorative Accent / Lattice Frame Mockup */}
            <div className="lg:col-span-5 relative flex justify-center">
              {/* Outer decorative box */}
              <div className="w-full max-w-sm aspect-square border-2 border-amber-gold/30 p-4 relative bg-deep-charcoal shadow-2xl">
                
                {/* Vintage corners decoration */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-amber-gold" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-amber-gold" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-amber-gold" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-amber-gold" />

                {/* Inner Content overlay card representing the iconic taste of Wong's */}
                <div className="w-full h-full bg-[#1e1e1e] border border-amber-gold/10 p-6 flex flex-col justify-between relative overflow-hidden">
                  
                  {/* Watermark character */}
                  <span className="absolute right-[-10px] bottom-[-20px] font-serif text-[180px] leading-none text-amber-gold/5 pointer-events-none select-none">
                    福
                  </span>

                  <div className="space-y-4">
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#9b2335] font-bold">
                      Local Specialty Recommendation
                    </span>
                    <h3 className="font-serif text-2xl text-brand-cream">
                      The Famous Ginger Lamb
                    </h3>
                    <p className="text-xs text-brand-cream/70 leading-relaxed font-light">
                      A local treasure in Willows. Very tender, finely-cut flank cuts of lamb speed-seared over maximum heat with massive quantities of fresh aromatic ginger root, garlic crowns, and crisp emerald scallions.
                    </p>
                  </div>

                  <div className="border-t border-amber-gold/20 pt-4 mt-8 flex justify-between items-center relative z-10">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-brand-cream/40 block">Wok Plate Price</span>
                      <span className="font-mono text-amber-gold text-lg">$17.95</span>
                    </div>
                    <button 
                      onClick={() => handleScrollToSection(menuRef, 'menu')}
                      className="text-xs uppercase font-bold text-brand-cream hover:text-amber-gold inline-flex items-center gap-1 transition-colors"
                      id="about-ginger-lamb-view-cta"
                    >
                      <span>Menu Listing</span>
                      <ChevronRight size={14} className="text-amber-gold" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. MENU SECTION */}
      <section 
        id="menu" 
        ref={menuRef}
        className="fade-in-section py-24 sm:py-32 relative bg-[#1a1a1a]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-16 relative">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#9b2335] block font-bold">
                PRISTINE RECIPES · FULL FLAVORS
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-brand-cream">
                Explore Our <span className="text-amber-gold">Wok Menu</span>
              </h2>
              <p className="text-xs sm:text-sm text-brand-cream/60 max-w-sm">
                Authentic, hand-rolled, and speed-fried standards constructed for ultimate sharing.
              </p>
            </div>

            {/* Menu Search Field */}
            <div className="relative w-full md:w-80">
              <input 
                type="text" 
                placeholder="Search dish (e.g., BBQ Pork, Lamb)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-deep-charcoal text-brand-cream text-sm border border-amber-gold/30 hover:border-amber-gold focus:border-amber-gold px-4 py-2.5 pl-10 rounded-sm focus:outline-none transition-colors placeholder:text-brand-cream/30"
                id="menu-search-input"
              />
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-gold/60" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-cream/40 hover:text-brand-cream transition-colors text-xs"
                  id="menu-search-clear"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Categories Tab Selector (Horizontal Scrollable Row) */}
          <div className="mb-10 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-thin">
            <div className="flex gap-2 min-w-max">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 border rounded-full text-xs uppercase tracking-widest font-mono transition-all duration-300 cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-amber-gold text-deep-charcoal border-amber-gold font-bold shadow-lg'
                      : 'bg-deep-charcoal text-brand-cream/80 border-amber-gold/20 hover:border-amber-gold/55 hover:text-amber-gold'
                  }`}
                  id={`menu-cat-tab-${category.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* ACTIVE CATEGORY FEEDBACK */}
          {searchQuery && (
            <div className="mb-6 bg-deep-charcoal/40 border border-amber-gold/10 p-3 rounded text-xs text-brand-cream/60">
              Showing search hits for: <span className="text-amber-gold font-medium">"{searchQuery}"</span> 
              <button onClick={() => setSearchQuery('')} className="ml-2 underline hover:text-amber-gold transition-colors text-xs">Clear Search</button>
            </div>
          )}

          {/* MENU GRID CONTENT LAYOUT */}
          {filteredMenuItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 lg:gap-x-12 lg:gap-y-8" id="menu-items-grid">
              {filteredMenuItems.map((item) => (
                <div 
                  key={item.id}
                  className="group relative bg-deep-charcoal/40 hover:bg-[#1f1f1f] border border-amber-gold/10 hover:border-amber-gold/40 p-5 sm:p-6 transition-all duration-300 shadow-lg hover:shadow-2xl rounded-sm flex flex-col justify-between"
                  id={`menu-item-card-${item.id}`}
                >
                  <div>
                    {/* Item title row */}
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-serif text-base sm:text-lg text-brand-cream group-hover:text-amber-gold transition-colors block">
                        {item.name}
                      </h3>
                      <span className="font-mono text-amber-gold font-bold text-sm sm:text-base border-b border-dashed border-amber-gold/30 pb-0.5 whitespace-nowrap">
                        ${item.price}
                      </span>
                    </div>

                    {/* Item Description block */}
                    <p className="text-xs sm:text-sm text-brand-cream/60 leading-relaxed font-light mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Badges footer row of grid */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-brand-cream/5">
                    {/* Category Label badge */}
                    <span className="text-[9px] uppercase tracking-wider font-mono bg-amber-gold/5 text-amber-gold/70 px-2 py-0.5 rounded">
                      {item.category}
                    </span>

                    {/* Item specific indicators */}
                    {item.popular && (
                      <span className="text-[9px] uppercase tracking-wider font-mono bg-crimson-red/25 text-red-300 border border-crimson-red/45 px-2 py-0.5 rounded flex items-center gap-0.5">
                        <Sparkles size={8} /> Local Favorite
                      </span>
                    )}
                    {item.spicy && (
                      <span className="text-[9px] uppercase tracking-wider font-mono bg-red-950/40 text-rose-400 border border-red-900/30 px-2 py-0.5 rounded">
                        🌶️ Mild Spicy
                      </span>
                    )}
                    {item.vegetarian && (
                      <span className="text-[9px] uppercase tracking-wider font-mono bg-emerald-950/30 text-emerald-400 border border-emerald-900/20 px-2 py-0.5 rounded">
                        Vegetarian
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border border-dashed border-amber-gold/20 bg-deep-charcoal/20 rounded" id="menu-not-found">
              <Utensils size={36} className="mx-auto text-amber-gold/40 mb-3" />
              <p className="font-serif text-lg text-brand-cream/80">No dishes match your explore filter.</p>
              <button 
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }} 
                className="mt-4 text-xs font-mono uppercase bg-amber-gold text-deep-charcoal px-4 py-2 rounded-sm font-bold active:scale-95 transition-transform"
                id="reset-menu-filters-btn"
              >
                Show All Menu Dishes
              </button>
            </div>
          )}

          {/* Traveler Choice Editorial Banner Callout */}
          <div className="mt-16 p-6 sm:p-8 bg-[#1e1e1e] border-l-4 border-amber-gold shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-gold font-mono block">
                🚨 ROAD TRAVELLER NOTICE
              </span>
              <h4 className="font-serif text-lg text-brand-cream font-bold">
                Massive traditional portions constructed to share!
              </h4>
              <p className="text-xs text-brand-cream/60 leading-normal max-w-xl">
                Visiting from the Interstate 5 Willows exit? Simply dial our order desk, and your order will be fresh, steaming hot, and waiting at the counter in 15 minutes!
              </p>
            </div>

            <a 
              href="tel:5309344344"
              className="px-6 py-3 bg-amber-gold text-deep-charcoal border border-amber-gold font-bold font-mono text-xs uppercase rounded hover:bg-transparent hover:text-amber-gold transition-colors tracking-widest block text-center whitespace-nowrap active:scale-95"
              id="traveler-banner-call-btn"
            >
              Order Hot Takeout Now
            </a>
          </div>

        </div>
      </section>

      {/* 5. REVIEWS SECTION */}
      <section 
        id="reviews" 
        ref={reviewsRef}
        className="fade-in-section py-24 sm:py-32 bg-[#151515] relative overflow-hidden"
      >
        {/* Subtle background element */}
        <div className="absolute inset-0 lattice-pattern pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-16 relative z-10">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#9b2335] block font-bold">
              HEART-WARMING LOCAL FEEDBACK
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-brand-cream">
              Review Sentiments
            </h2>
            <p className="text-xs sm:text-sm text-brand-cream/60 leading-relaxed">
              Drawn from our exact local travelers and residents who visit us off Humboldt Avenue in Willows, California.
            </p>
            <div className="w-16 h-1 bg-amber-gold mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="customer-reviews-grid">
            
            {/* Review 1 */}
            <div className="bg-deep-charcoal border border-amber-gold/10 hover:border-amber-gold/40 p-6 shadow-2xl rounded flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1" id="review-card-1">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex text-amber-gold">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#9b2335] font-bold">Verified Diner</span>
                </div>
                
                <h4 className="font-serif italic text-base text-brand-cream leading-relaxed">
                  "The portions were absolutely massive! We had enough to feed a family of four and still had leftovers."
                </h4>
              </div>

              <div className="border-t border-brand-cream/10 pt-4 mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-gold/10 flex items-center justify-center font-serif text-amber-gold font-bold text-sm">
                  R
                </div>
                <div>
                  <span className="text-xs font-bold text-brand-cream block">Rachel M.</span>
                  <span className="text-[10px] text-brand-cream/40 uppercase tracking-widest block font-mono">
                    Road Traveler (I-5 Exit)
                  </span>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-deep-charcoal border border-amber-gold/10 hover:border-amber-gold/40 p-6 shadow-2xl rounded flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1" id="review-card-2">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex text-amber-gold">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#9b2335] font-bold">Local Resident</span>
                </div>
                
                <h4 className="font-serif italic text-base text-brand-cream leading-relaxed">
                  "Wong's has been a staple in Willows forever. The family that runs it is so kind and always remembers my order."
                </h4>
              </div>

              <div className="border-t border-brand-cream/10 pt-4 mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-gold/10 flex items-center justify-center font-serif text-amber-gold font-bold text-sm">
                  D
                </div>
                <div>
                  <span className="text-xs font-bold text-brand-cream block">David K.</span>
                  <span className="text-[10px] text-brand-cream/40 uppercase tracking-widest block font-mono">
                    Willows Resident
                  </span>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-deep-charcoal border border-amber-gold/10 hover:border-amber-gold/40 p-6 shadow-2xl rounded flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1" id="review-card-3">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex text-amber-gold">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#9b2335] font-bold">Local Guide</span>
                </div>
                
                <h4 className="font-serif italic text-base text-brand-cream leading-relaxed">
                  "A quiet, clean, and extremely peaceful dine-in experience. Highly recommend the crab rangoon!"
                </h4>
              </div>

              <div className="border-t border-brand-cream/10 pt-4 mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-gold/10 flex items-center justify-center font-serif text-amber-gold font-bold text-sm">
                  J
                </div>
                <div>
                  <span className="text-xs font-bold text-brand-cream block">Jessica T.</span>
                  <span className="text-[10px] text-brand-cream/40 uppercase tracking-widest block font-mono">
                    Glenn County Guide
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. HOURS & LOCATION SECTION */}
      <section 
        id="location" 
        ref={locationRef}
        className="fade-in-section py-24 sm:py-32 bg-[#1a1a1a] relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Box: Timing and Coordinates details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-gold block">
                  FAST DINE-IN · EASY HIGHWAY ACCESSIBILITY
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl text-brand-cream">
                  Find & Call Us
                </h2>
                <div className="w-16 h-[3px] bg-amber-gold mt-4" />
              </div>

              {/* LIVE OPERATION BANNER BOX */}
              <div className="bg-[#1f1f1f] border border-amber-gold/15 p-5 rounded shadow-lg">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className={`w-3 h-3 rounded-full ${businessStatus.open ? 'bg-emerald-500 animate-pulse' : 'bg-crimson-red'}`} />
                  <span className="font-serif text-xs font-bold uppercase tracking-widest text-brand-cream">
                    {businessStatus.open ? 'OPEN FOR BUSINESS NOW' : 'WE ARE CLOSED NOW'}
                  </span>
                </div>
                <p className="text-xs text-brand-cream/70 leading-normal font-light">
                  {businessStatus.nextClosureOrOpening}. We answer and serve until 9:00 PM nightly (Closed Mondays for family kitchen maintenance).
                </p>
              </div>

              {/* TABLE OF WEEKLY HOURS */}
              <div className="border border-brand-cream/10 rounded overflow-hidden shadow-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-deep-charcoal border-b border-brand-cream/10">
                      <th className="p-3 text-[10px] uppercase font-mono tracking-widest text-[#9b2335] font-bold">Week Days</th>
                      <th className="p-3 text-[10px] uppercase font-mono tracking-widest text-[#9b2335] font-bold text-right">Dine & Carry Shift</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-cream/5 text-sm">
                    <tr className="hover:bg-brand-cream/5">
                      <td className="p-3 font-medium">Tuesday</td>
                      <td className="p-3 text-right font-mono text-amber-gold">11:00 AM – 9:00 PM</td>
                    </tr>
                    <tr className="hover:bg-brand-cream/5">
                      <td className="p-3 font-medium">Wednesday</td>
                      <td className="p-3 text-right font-mono text-amber-gold">11:00 AM – 9:00 PM</td>
                    </tr>
                    <tr className="hover:bg-brand-cream/5">
                      <td className="p-3 font-medium">Thursday</td>
                      <td className="p-3 text-right font-mono text-amber-gold">11:00 AM – 9:00 PM</td>
                    </tr>
                    <tr className="hover:bg-brand-cream/5">
                      <td className="p-3 font-medium">Friday</td>
                      <td className="p-3 text-right font-mono text-amber-gold">11:00 AM – 9:00 PM</td>
                    </tr>
                    <tr className="hover:bg-brand-cream/5">
                      <td className="p-3 font-medium">Saturday</td>
                      <td className="p-3 text-right font-mono text-amber-gold">11:00 AM – 9:00 PM</td>
                    </tr>
                    <tr className="hover:bg-brand-cream/5">
                      <td className="p-3 font-medium">Sunday</td>
                      <td className="p-3 text-right font-mono text-amber-gold">11:00 AM – 9:00 PM</td>
                    </tr>
                    <tr className="bg-crimson-red/10 text-red-300">
                      <td className="p-3 font-bold">Monday</td>
                      <td className="p-3 text-right font-mono font-bold uppercase tracking-wider">Kitchen Closed</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* CONTACT DETAILS WITH ACTIONS */}
              <div className="space-y-4 pt-4 border-t border-brand-cream/10">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-gold/10 rounded text-amber-gold mt-1">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-brand-cream/40 block">Restaurant Address</span>
                    <p className="text-base font-serif font-bold text-brand-cream leading-tight">
                      456 N Humboldt Ave
                    </p>
                    <p className="text-sm text-brand-cream/60 leading-normal">
                      Willows, CA 95988
                    </p>
                    <div className="flex gap-3 mt-2">
                      <button 
                        onClick={copyAddressToClipboard}
                        className="text-xs text-amber-gold hover:underline cursor-pointer flex items-center font-bold"
                        id="location-copy-address"
                      >
                        {copiedAddress ? 'Address Copied! ✓' : 'Copy Address Clipboard'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-gold/10 rounded text-amber-gold mt-1">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-brand-cream/40 block">Official Ordering Line</span>
                    <a 
                      href="tel:5309344344"
                      className="text-2xl font-serif font-bold text-brand-cream hover:text-amber-gold block transition-colors mt-0.5"
                      id="location-phone-link"
                    >
                      (530) 934-4344
                    </a>
                    <span className="text-xs text-brand-cream/50 font-light block mt-1 leading-normal">
                      Click standard to dial. Available for table holds or carries.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Embedded Map representation */}
            <div className="lg:col-span-7 w-full h-full min-h-[400px] lg:min-h-[500px] bg-deep-charcoal border border-amber-gold/20 p-2 sm:p-4 rounded-sm shadow-2xl relative">
              
              {/* Outer map layout container */}
              <div className="w-full h-full min-h-[400px] lg:min-h-[464px] bg-[#1a1a1a] relative overflow-hidden" id="map-frame-container">
                <iframe 
                  title="Wong's Chinese Restaurant Google Map location at 456 N Humboldt Ave, Willows, CA"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3080.3533967812233!2d-122.2143527!3d39.5251708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8083050467554a15%3A0x5b4fe1561ce02446!2sWong's%20%7C%20Chinese%20Restaurant!5e0!3m2!1sen!2sus!4v1717112000000!5m2!1sen!2sus"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.1) brightness(0.9)', minHeight: '400px', height: '100%' }} 
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  id="google-maps-embed-iframe"
                />
              </div>

              {/* Floating Quick Action Overlay */}
              <div className="absolute top-8 left-8 right-8 bg-[#1a1a1a]/95 border border-amber-gold/30 p-4 rounded shadow-xl flex items-center justify-between gap-4 backdrop-blur-md">
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-mono tracking-wider text-[#9b2335] font-bold block">ROAD TOUR NAVIGATION</span>
                  <p className="text-xs text-brand-cream/80 leading-normal">
                    Just 1 minute off the <strong className="text-amber-gold">I-5 Freeway Exit 603</strong> on Humboldt Ave.
                  </p>
                </div>
                <a 
                  href="https://www.google.com/maps/place/Wong's+%7C+Chinese+Restaurant/@39.5251667,-122.2117778,16z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-gold hover:bg-amber-gold/80 hover:text-deep-charcoal text-deep-charcoal border border-amber-gold px-3.5 py-1.5 rounded-sm text-[10px] font-bold font-mono uppercase tracking-widest whitespace-nowrap active:scale-95 transition-all block text-center"
                  id="map-external-directions-btn"
                >
                  Get Directions
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="bg-deep-charcoal border-t border-amber-gold/30 text-brand-cream/60 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 items-start mb-12">
            
            {/* Column 1: Monogram brand logo */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 border-2 border-amber-gold flex items-center justify-center font-serif text-xl font-bold text-amber-gold bg-[#1a1a1a]">
                  W
                </div>
                <div>
                  <span className="font-serif text-base tracking-widest block uppercase text-brand-cream font-bold">WONG'S</span>
                  <span className="text-[9px] uppercase font-light tracking-[0.22em] text-amber-gold block -mt-0.5">CHINESE</span>
                </div>
              </div>
              <p className="text-xs text-brand-cream/40 leading-relaxed font-light">
                Serving the finest, hand-seared traditional Chinese classics in Glen County, California, since forever. A beloved roadside sanctuary.
              </p>
            </div>

            {/* Column 2: Easy Quick anchors */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-[#9b2335] font-mono font-bold">Quick Links</h4>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => handleScrollToSection(homeRef, 'home')} className="hover:text-amber-gold transition-colors text-left py-0.5">Home Entrance</button></li>
                <li><button onClick={() => handleScrollToSection(aboutRef, 'about')} className="hover:text-amber-gold transition-colors text-left py-0.5">Our Restaurant History</button></li>
                <li><button onClick={() => handleScrollToSection(menuRef, 'menu')} className="hover:text-amber-gold transition-colors text-left py-0.5">Specialty Wok Menu</button></li>
                <li><button onClick={() => handleScrollToSection(reviewsRef, 'reviews')} className="hover:text-amber-gold transition-colors text-left py-0.5">Customer Reviews</button></li>
                <li><button onClick={() => handleScrollToSection(locationRef, 'location')} className="hover:text-amber-gold transition-colors text-left py-0.5">Find Us</button></li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-[#9b2335] font-mono font-bold font-bold">Contact Station</h4>
              <ul className="space-y-2 text-xs font-light">
                <li className="flex items-center gap-2"><MapPin size={10} className="text-amber-gold" /> 456 N Humboldt Ave, Willows</li>
                <li className="flex items-center gap-2"><Phone size={10} className="text-amber-gold" /> (530) 934-4344</li>
                <li className="flex items-center gap-2 text-rose-300 font-bold"><Clock size={10} /> Tue–Sun: 11:00 AM – 9:00 PM</li>
              </ul>
            </div>

            {/* Column 4: Newsletter / Social aesthetic hold */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-[#9b2335] font-mono font-bold">Aesthetic Seal</h4>
              <p className="text-xs text-brand-cream/40 leading-relaxed font-light">
                Dine-in with our clean table sets or call for robust takeaways. We sustain standard family safety practices across every steam-broth or stir-fry.
              </p>
              <div className="flex gap-2">
                <span className="px-2.5 py-1 bg-amber-gold/10 rounded border border-amber-gold/20 text-[10px] text-amber-gold hover:bg-amber-gold/20 transition-all font-bold tracking-widest">PROSPERITY</span>
                <span className="px-2.5 py-1 bg-amber-gold/10 rounded border border-amber-gold/20 text-[10px] text-amber-gold hover:bg-amber-gold/20 transition-all font-bold tracking-widest">HEALTH</span>
              </div>
            </div>

          </div>

          {/* Bottom Row Credits */}
          <div className="border-t border-brand-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-brand-cream/30 font-mono">
            <p>© 2026 Wong's Chinese Restaurant. All private culinary rights served locally in Willows, CA.</p>
            <div className="flex gap-4">
              <span>Google Verified Platform</span>
              <span>•</span>
              <span>4.0 Stars (231+ Reviews)</span>
            </div>
          </div>
        </div>
      </footer>

      {/* 8. MOBILE STICKY FLOATING FOOTER CALL BLOCK */}
      <div 
        className="md:hidden fixed bottom-5 right-5 z-40"
        id="mobile-floating-dock"
      >
        <a 
          href="tel:5309344344"
          className="w-14 h-14 bg-amber-gold text-deep-charcoal hover:bg-brand-cream hover:text-amber-gold rounded-full flex items-center justify-center shadow-2xl scale-100 hover:scale-105 active:scale-95 transition-transform duration-300 border-2 border-amber-gold/50 cursor-pointer animate-pulse"
          aria-label="Speed Call to Order Desk"
          id="mobile-only-quick-call"
        >
          <Phone size={24} />
        </a>
      </div>

    </div>
  );
}
