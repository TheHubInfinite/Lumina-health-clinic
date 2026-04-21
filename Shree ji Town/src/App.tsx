import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, ChevronRight, Menu as MenuIcon, X, MapPin, Phone, Instagram, Facebook, Utensils } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-luxury-black text-stone-200">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-luxury-black/90 backdrop-blur-md py-4 border-b border-gold/10' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-serif font-bold tracking-widest text-gold">SHREE JI TOWN</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-widest uppercase">
            <a href="#" className="nav-link text-gold">Home</a>
            <a href="#" className="nav-link">Menu</a>
            <a href="#" className="nav-link">Gallery</a>
            <a href="#" className="nav-link">About</a>
            <a href="#" className="nav-link">Contact</a>
            <button className="bg-gold text-luxury-black px-6 py-2.5 rounded-none font-bold hover:bg-saffron transition-colors duration-300">
              BOOK TABLE
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-gold" onClick={() => setIsMobileMenuOpen(true)}>
            <MenuIcon size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-luxury-black flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-gold">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col space-y-8 mt-12 text-2xl font-serif">
              <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-gold">Home</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Menu</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Gallery</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>About</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
              <button className="bg-gold text-luxury-black px-6 py-4 font-bold text-lg mt-4">
                BOOK TABLE
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7c1b?auto=format&fit=crop&q=80&w=2670" 
            alt="Hero Background" 
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/60 to-transparent" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col items-center justify-center text-center">
          {/* Hero Content (Center Aligned) */}
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <h2 className="text-gold font-serif italic text-xl md:text-2xl mb-2">Welcome to</h2>
              <h1 className="text-6xl md:text-9xl font-serif font-bold text-white mb-6 leading-tight select-none">
                Shree Ji <br />
                <span className="text-gold">Town</span>
              </h1>
              <p className="text-stone-300 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-8">
                Experience Royal Dining with Tradition in a modern sanctuary of luxury and authentic flavors.
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <a href="#menu" className="bg-gold text-luxury-black px-10 py-4 font-bold tracking-widest uppercase hover:bg-saffron transition-all flex items-center justify-center gap-2">
                  Explore Menu <ChevronRight size={18} />
                </a>
                <button className="border border-stone-500 text-white px-10 py-4 font-bold tracking-widest uppercase hover:bg-white/10 transition-all">
                  Our Story
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold opacity-50 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 md:py-32 px-6" id="about">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          {/* Image Container */}
          <div className="lg:w-1/2 relative group">
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-gold/30 z-10" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-gold/30 z-10" />
            <div className="overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=1036" 
                alt="Restaurant Interior" 
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute bottom-8 right-8 glass-morphism p-6 text-center shadow-xl">
              <span className="block text-4xl font-serif text-gold">25+</span>
              <span className="text-[10px] uppercase tracking-widest text-stone-400">Years of Luxury</span>
            </div>
          </div>

          {/* Content Container */}
          <div className="lg:w-1/2">
            <div className="space-y-6">
              <div className="inline-block px-4 py-1 border border-gold/20 text-gold text-[10px] uppercase tracking-[0.4em] font-bold">
                Royal Heritage
              </div>
              <h2 className="text-4xl md:text-6xl font-serif text-white">Welcome to <br /><span className="text-gold italic font-normal">Shree Ji Town</span></h2>
              
              <div className="w-20 h-1 bg-gold/50" />
              
              <p className="text-stone-400 text-lg font-light leading-relaxed">
                Shree Ji Town is more than just a restaurant; it's a celebration of Indian heritage blended with the sophistication of modern luxury. Our culinary artisans bring centuries-old recipes to life, served in an ambiance of regal splendor.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-gold/5 flex items-center justify-center text-gold">
                    <Utensils size={24} />
                  </div>
                  <h4 className="font-serif text-white text-lg">Authentic Indian Cuisine</h4>
                  <p className="text-stone-500 text-xs leading-relaxed">Traditional spices and recipes passed through generations.</p>
                </div>
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-gold/5 flex items-center justify-center text-gold">
                    <MapPin size={24} />
                  </div>
                  <h4 className="font-serif text-white text-lg">Luxury Dining Experience</h4>
                  <p className="text-stone-500 text-xs leading-relaxed">Fine dining aesthetics with world-class hospitality.</p>
                </div>
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-gold/5 flex items-center justify-center text-gold">
                    <Clock size={24} />
                  </div>
                  <h4 className="font-serif text-white text-lg">Fresh & Hygienic</h4>
                  <p className="text-stone-500 text-xs leading-relaxed">Top-tier ingredients prepared with meticulous care.</p>
                </div>
              </div>

              <div className="pt-10">
                <button className="group text-gold font-bold uppercase tracking-widest text-xs flex items-center gap-3 hover:translate-x-2 transition-transform">
                  Learn more about our heritage <div className="w-10 h-px bg-gold group-hover:w-14 transition-all" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-24 md:py-32 px-6 bg-[#080605]" id="menu">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-1 border border-gold/20 text-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-4">
              Our Specials
            </div>
            <h2 className="text-4xl md:text-6xl font-serif text-white">The Royal <span className="text-gold italic font-normal">Menu</span></h2>
            <div className="w-20 h-1 bg-gold/50 mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { 
                title: "Paneer Tikka Angare", 
                price: "₹450", 
                desc: "Clay oven charcoal grilled cottage cheese, marinated with fiery spices and heavy cream.",
                img: "https://images.unsplash.com/photo-1596797038583-18a68a637391?auto=format&fit=crop&q=80&w=800"
              },
              { 
                title: "Dal-e-Shree Ji", 
                price: "₹380", 
                desc: "Our signature black lentils, slow-cooked for 24 hours with butter and vine-ripened tomatoes.",
                img: "https://images.unsplash.com/photo-1603894584202-9ca82d3ca787?auto=format&fit=crop&q=80&w=800"
              },
              { 
                title: "Murgh Makhani", 
                price: "₹520", 
                desc: "Classic pulled chicken tandoori in a rich, mild, tomato and fenugreek based gravy.",
                img: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&q=80&w=800"
              },
              { 
                title: "Lucknowi Dum Biryani", 
                price: "₹480", 
                desc: "Fragrant basmati rice layered with delicate spices and choice of meat, cooked in sealed pots.",
                img: "https://images.unsplash.com/photo-1631515223360-569a52727ae3?auto=format&fit=crop&q=80&w=800"
              },
              { 
                title: "Nawabi Malai Kofta", 
                price: "₹420", 
                desc: "Cottage cheese dumplings stuffed with dry fruits, served in a luscious golden gravy.",
                img: "https://images.unsplash.com/photo-1548946522-4ad313e8e72b?auto=format&fit=crop&q=80&w=800"
              },
              { 
                title: "Royal Shahi Tukda", 
                price: "₹280", 
                desc: "A heritage dessert of crisp bread soaked in saffron rabri and garnished with silver leaf.",
                img: "https://images.unsplash.com/photo-1589110477657-f81e63a1a018?auto=format&fit=crop&q=80&w=800"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                className="flex gap-6 items-center p-6 bg-white/[0.02] border border-white/5 transition-colors"
              >
                <div className="w-24 h-24 flex-shrink-0 overflow-hidden border border-gold/20">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-baseline mb-2">
                    <h4 className="font-serif text-white text-xl">{item.title}</h4>
                    <span className="text-gold font-bold">{item.price}</span>
                  </div>
                  <p className="text-stone-500 text-xs leading-relaxed font-light">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-20">
             <button className="border border-stone-500 text-white px-10 py-4 font-bold tracking-widest uppercase hover:bg-white/10 transition-all">
                View Full Menu
              </button>
          </div>
        </div>
      </section>

      {/* Basic Footer for context */}
      <footer className="bg-stone-950 py-16 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-serif font-bold tracking-widest text-gold opacity-50">SHREE JI TOWN</div>
          
          <div className="flex space-x-8 text-stone-500 uppercase text-[10px] tracking-widest font-bold">
            <a href="#" className="hover:text-gold transition-colors">Instagram</a>
            <a href="#" className="hover:text-gold transition-colors">Facebook</a>
            <a href="#" className="hover:text-gold transition-colors">TripAdvisor</a>
          </div>

          <div className="text-stone-600 text-[10px] tracking-widest uppercase">
            &copy; 2026 Shree Ji Town. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
