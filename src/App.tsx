/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  MapPin, 
  ChevronRight, 
  Star, 
  Clock, 
  Phone, 
  User, 
  Mail, 
  Users, 
  Calendar,
  Instagram,
  Facebook,
  Twitter,
  Menu as MenuIcon,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants ---
const PRIMARY_RED = "#E31837";

interface MenuItem {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Chick-fil-A® Chicken Sandwich",
    price: 5.49,
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=600",
    category: "Sandwiches"
  },
  {
    id: 2,
    name: "Chick-fil-A® Nuggets (8-count)",
    price: 5.65,
    image: "https://images.unsplash.com/photo-1562967914-608f1562913f?auto=format&fit=crop&q=80&w=600",
    category: "Nuggets"
  },
  {
    id: 3,
    name: "Waffle Potato Fries®",
    price: 2.85,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600",
    category: "Sides"
  },
  {
    id: 4,
    name: "Hand-Spun Milkshake",
    price: 4.95,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600",
    category: "Treats"
  }
];

const TESTIMONIALS = [
  { id: 1, name: "Sarah J.", text: "Best chicken sandwich ever. The service is always so fast and friendly!", rating: 5 },
  { id: 2, name: "Mike R.", text: "Ordering catering for our office was a breeze. Everything arrived hot and delicious.", rating: 5 },
  { id: 3, name: "Danielle T.", text: "Chick-fil-A One rewards make every visit special. Got a free brownie today!", rating: 5 }
];

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Form states
  const [orderForm, setOrderForm] = useState({ type: 'pickup', item: '1', quantity: '1', name: '', phone: '' });
  const [loyaltyForm, setLoyaltyForm] = useState({ email: '', phone: '' });
  const [cateringForm, setCateringForm] = useState({ name: '', email: '', date: '', guests: '' });

  const addToCart = (item: MenuItem) => {
    setCartCount(prev => prev + 1);
    setCartTotal(prev => prev + item.price);
    // Simple console log for demo as requested
    console.log(`Added ${item.name} to order. Total: $${(cartTotal + item.price).toFixed(2)}`);
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const item = MENU_ITEMS.find(i => i.id === parseInt(orderForm.item))?.name;
    alert(`Order Placed!\nType: ${orderForm.type}\nItem: ${item}\nQty: ${orderForm.quantity}\nName: ${orderForm.name}\nPhone: ${orderForm.phone}`);
    setOrderForm({ type: 'pickup', item: '1', quantity: '1', name: '', phone: '' });
  };

  const handleLoyaltySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks for joining Chick-fil-A One!\nEmail: ${loyaltyForm.email}`);
    setLoyaltyForm({ email: '', phone: '' });
  };

  const handleCateringSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Catering Request Received!\nEvent Date: ${cateringForm.date}\nGuests: ${cateringForm.guests}\nWe will contact ${cateringForm.email} shortly.`);
    setCateringForm({ name: '', email: '', date: '', guests: '' });
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-stone-800">
      {/* --- Navigation --- */}
      <nav className="sticky top-0 z-50 bg-white border-b border-stone-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex items-center cursor-pointer" onClick={() => scrollTo('hero')}>
              <h1 className="text-3xl font-extrabold tracking-tighter" style={{ color: PRIMARY_RED }}>
                Chick-fil-A<span className="text-stone-900 font-normal">®</span>
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollTo('menu')} className="text-stone-600 font-medium hover:text-[#E31837] transition-colors">Menu</button>
              <button onClick={() => scrollTo('rewards')} className="text-stone-600 font-medium hover:text-[#E31837] transition-colors">Rewards</button>
              <button onClick={() => scrollTo('catering')} className="text-stone-600 font-medium hover:text-[#E31837] transition-colors">Catering</button>
              <button 
                onClick={() => scrollTo('order')}
                className="flex items-center space-x-2 bg-[#E31837] text-white px-6 py-2.5 rounded-full font-bold hover:bg-[#c41530] transition-all transform hover:scale-105"
              >
                <ShoppingBag size={18} />
                <span>Order Now</span>
                {cartCount > 0 && (
                  <span className="bg-white text-[#E31837] rounded-full w-5 h-5 flex items-center justify-center text-xs ml-1">
                    {cartCount}
                  </span>
                )}
              </button>
              <button onClick={() => scrollTo('locations')} className="flex items-center space-x-1 text-stone-600 border border-stone-300 px-4 py-2 rounded-full hover:bg-stone-50 transition-colors">
                <MapPin size={16} />
                <span className="text-sm font-medium">Find a Store</span>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-stone-600 p-2"
              >
                {isMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-stone-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-4 shadow-lg">
                <button onClick={() => scrollTo('menu')} className="block w-full text-left py-3 text-lg font-medium border-b border-stone-50">Menu</button>
                <button onClick={() => scrollTo('rewards')} className="block w-full text-left py-3 text-lg font-medium border-b border-stone-50">Rewards</button>
                <button onClick={() => scrollTo('catering')} className="block w-full text-left py-3 text-lg font-medium border-b border-stone-50">Catering</button>
                <button onClick={() => scrollTo('order')} className="block w-full text-left py-3 text-lg font-bold text-[#E31837]">Order Now</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- Hero Section --- */}
      <section id="hero" className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover brightness-[0.7]"
            alt="Chick-fil-A Spread"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6 tracking-tight">
              Craving Chick-fil-A?<br/><span className="text-[#E31837]">Get it faster.</span>
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-stone-100 font-medium">
              Order ahead for pickup, delivery, or drive-thru. We have your favorites ready when you are.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <button 
                onClick={() => scrollTo('order')}
                className="bg-orange-500 text-white px-10 py-5 rounded-full text-xl font-bold shadow-xl hover:bg-orange-600 transition-all transform hover:scale-105"
              >
                Order Now
              </button>
              <button 
                onClick={() => scrollTo('rewards')}
                className="bg-white text-stone-900 px-10 py-5 rounded-full text-xl font-bold shadow-lg hover:bg-stone-100 transition-all transform hover:scale-105"
              >
                Join Chick-fil-A One®
              </button>
            </div>
          </motion.div>
        </div>
        
        {/* Subtle scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white opacity-60"
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* --- Menu Highlights --- */}
      <section id="menu" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-black mb-16 tracking-tight">Menu Highlights</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MENU_ITEMS.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group cursor-default"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-left">
                  <span className="text-xs font-bold text-[#E31837] uppercase tracking-widest">{item.category}</span>
                  <h4 className="text-xl font-bold mt-1 mb-2 line-clamp-1">{item.name}</h4>
                  <p className="text-lg font-bold text-stone-900">${item.price.toFixed(2)}</p>
                  <button 
                    onClick={() => addToCart(item)}
                    className="w-full mt-6 bg-stone-900 text-white py-3 rounded-xl font-bold hover:bg-[#E31837] transform active:scale-95 transition-all"
                  >
                    Add to Order
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Online Ordering Widget --- */}
      <section id="order" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-stone-50 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-inner border border-stone-100">
            <div className="lg:w-1/2 p-12 lg:p-20">
              <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Fast. Fresh. <br/><span className="text-[#E31837]">Ready for You.</span></h3>
              <p className="text-xl text-stone-600 mb-12">
                Skip the line and order your favorites in seconds. Select your order type and let us handle the rest.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-white p-3 rounded-2xl shadow-sm"><Clock className="text-[#E31837]" /></div>
                  <div>
                    <h5 className="font-bold text-lg leading-tight">Average Pickup Time</h5>
                    <p className="text-stone-500">5-10 minutes from order</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-white p-3 rounded-2xl shadow-sm"><MapPin className="text-[#E31837]" /></div>
                  <div>
                    <h5 className="font-bold text-lg leading-tight">Smart Pickup</h5>
                    <p className="text-stone-500">We'll alert you when it's hot</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 bg-white p-12 lg:p-20 flex flex-col justify-center border-l border-stone-100">
              <form onSubmit={handleOrderSubmit} className="space-y-6">
                <div className="flex bg-stone-100 p-1 rounded-2xl">
                  <button 
                    type="button"
                    onClick={() => setOrderForm({...orderForm, type: 'pickup'})}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${orderForm.type === 'pickup' ? 'bg-[#E31837] text-white shadow-md' : 'text-stone-500'}`}
                  >
                    Pickup
                  </button>
                  <button 
                    type="button"
                    onClick={() => setOrderForm({...orderForm, type: 'delivery'})}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${orderForm.type === 'delivery' ? 'bg-[#E31837] text-white shadow-md' : 'text-stone-500'}`}
                  >
                    Delivery
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-stone-400 tracking-wider">Favorite Item</label>
                    <select 
                      value={orderForm.item}
                      onChange={(e) => setOrderForm({...orderForm, item: e.target.value})}
                      className="w-full bg-stone-100 border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-[#E31837] outline-none font-medium"
                    >
                      {MENU_ITEMS.map(item => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-stone-400 tracking-wider">Quantity</label>
                    <input 
                      type="number" 
                      min="1"
                      value={orderForm.quantity}
                      onChange={(e) => setOrderForm({...orderForm, quantity: e.target.value})}
                      className="w-full bg-stone-100 border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-[#E31837] outline-none font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-stone-400 tracking-wider">Your Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    <input 
                      type="text" 
                      required
                      placeholder="Enter your name"
                      value={orderForm.name}
                      onChange={(e) => setOrderForm({...orderForm, name: e.target.value})}
                      className="w-full bg-stone-100 border-none rounded-xl pl-12 pr-4 py-3.5 focus:ring-2 focus:ring-[#E31837] outline-none font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-stone-400 tracking-wider">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    <input 
                      type="tel" 
                      required
                      placeholder="(555) 000-0000"
                      value={orderForm.phone}
                      onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})}
                      className="w-full bg-stone-100 border-none rounded-xl pl-12 pr-4 py-3.5 focus:ring-2 focus:ring-[#E31837] outline-none font-medium"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#E31837] text-white py-5 rounded-2xl text-xl font-bold shadow-stone-200 shadow-lg hover:bg-[#c41530] transition-all transform active:scale-95"
                >
                  Place Order Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- Chick-fil-A One Rewards --- */}
      <section id="rewards" className="py-24 bg-[#E31837] text-white relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl -ml-48 -mb-48"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-5xl font-black mb-8 leading-tight tracking-tight">Your loyalty <br/>looks delicious.</h3>
              <p className="text-xl text-white/90 mb-12 max-w-lg leading-relaxed">
                Join Chick-fil-A One® to earn points on every purchase. Redeem them for your favorite food items, enjoy a birthday reward, and receive member-exclusive surprises.
              </p>
              
              <ul className="space-y-6 mb-12">
                <li className="flex items-center space-x-4">
                  <div className="bg-white/20 p-2 rounded-full"><ChevronRight size={20} /></div>
                  <span className="text-lg font-bold">10 points for every $1 spent</span>
                </li>
                <li className="flex items-center space-x-4">
                  <div className="bg-white/20 p-2 rounded-full"><ChevronRight size={20} /></div>
                  <span className="text-lg font-bold">Exclusive free treats throughout the year</span>
                </li>
                <li className="flex items-center space-x-4">
                  <div className="bg-white/20 p-2 rounded-full"><ChevronRight size={20} /></div>
                  <span className="text-lg font-bold">Free menu item on your birthday</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-[2.5rem] p-10 text-stone-900 shadow-2xl">
              <h4 className="text-2xl font-black mb-6 text-center">Start earning today</h4>
              <form onSubmit={handleLoyaltySubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-stone-400 block tracking-wider">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    <input 
                      type="email" 
                      required
                      placeholder="name@email.com"
                      value={loyaltyForm.email}
                      onChange={(e) => setLoyaltyForm({...loyaltyForm, email: e.target.value})}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-[#E31837] focus:border-transparent outline-none font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-stone-400 block tracking-wider">Phone number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    <input 
                      type="tel" 
                      required
                      placeholder="(555) 000-0000"
                      value={loyaltyForm.phone}
                      onChange={(e) => setLoyaltyForm({...loyaltyForm, phone: e.target.value})}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-[#E31837] focus:border-transparent outline-none font-medium"
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-stone-900 text-white py-4 rounded-xl text-lg font-bold hover:bg-stone-800 transition-all shadow-md mt-4"
                >
                  Join Rewards Program
                </button>
                <p className="text-center text-xs text-stone-500 mt-4 leading-relaxed">
                  By joining, you agree to our Terms of Use and Privacy Policy. Points may vary by location.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- Catering Section --- */}
      <section id="catering" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=1200" 
                alt="Catering Platter" 
                className="w-full h-full object-cover rounded-[3rem] shadow-xl"
              />
            </div>
            
            <div className="lg:w-1/2 flex flex-col justify-center px-4">
              <h3 className="text-4xl font-black mb-6 tracking-tight">Catering for any occasion.</h3>
              <p className="text-xl text-stone-600 mb-10 leading-relaxed">
                From office meetings to birthday parties, let us handle the food. Our catering trays are packed with flavor and ready to serve.
              </p>
              
              <form onSubmit={handleCateringSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-10 rounded-[2rem] shadow-sm border border-stone-100">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-stone-400 tracking-tighter">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={cateringForm.name}
                    onChange={(e) => setCateringForm({...cateringForm, name: e.target.value})}
                    className="w-full border-b border-stone-200 py-2 focus:border-[#E31837] outline-none transition-colors font-medium"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-stone-400 tracking-tighter">Email</label>
                  <div className="flex items-center border-b border-stone-200 focus-within:border-[#E31837] transition-colors">
                    <Mail size={14} className="text-stone-300 mr-2" />
                    <input 
                      type="email" 
                      required
                      value={cateringForm.email}
                      onChange={(e) => setCateringForm({...cateringForm, email: e.target.value})}
                      className="w-full py-2 outline-none font-medium"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-stone-400 tracking-tighter">Event Date</label>
                  <div className="flex items-center border-b border-stone-200 focus-within:border-[#E31837] transition-colors">
                    <Calendar size={14} className="text-stone-300 mr-2" />
                    <input 
                      type="date" 
                      required
                      value={cateringForm.date}
                      onChange={(e) => setCateringForm({...cateringForm, date: e.target.value})}
                      className="w-full py-2 outline-none font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-stone-400 tracking-tighter">Guest Count</label>
                  <div className="flex items-center border-b border-stone-200 focus-within:border-[#E31837] transition-colors">
                    <Users size={14} className="text-stone-300 mr-2" />
                    <input 
                      type="number" 
                      min="10"
                      required
                      value={cateringForm.guests}
                      onChange={(e) => setCateringForm({...cateringForm, guests: e.target.value})}
                      className="w-full py-2 outline-none font-medium"
                      placeholder="Min. 10 guests"
                    />
                  </div>
                </div>
                <div className="md:col-span-2 pt-4">
                  <button 
                    type="submit"
                    className="w-full bg-[#E31837] text-white py-4 rounded-xl font-bold hover:bg-[#c41530] transition-all transform active:scale-95"
                  >
                    Request Quote
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-black mb-16 tracking-tight">Our Guests Say It Best</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-stone-50 p-10 rounded-[2.5rem] text-left relative">
                <div className="flex text-yellow-400 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-lg italic text-stone-600 mb-8 leading-relaxed">"{t.text}"</p>
                <p className="font-black text-stone-900">— {t.name}</p>
                {/* Decoration */}
                <div className="absolute top-6 right-8 text-stone-100 font-serif text-8xl leading-none pointer-events-none">”</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Locations & Hours --- */}
      <section id="locations" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-xl flex flex-col md:row-reverse lg:flex-row-reverse">
            {/* Map Placeholder */}
            <div className="lg:w-1/2 h-96 lg:h-auto bg-stone-200">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3316.271171801211!2d-84.391741!3d33.774438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f504620f4b3e83%3A0x6b876353d2d0b04c!2sChick-fil-A!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '400px' }} 
                allowFullScreen={true} 
                loading="lazy"
              ></iframe>
            </div>
            
            <div className="lg:w-1/2 p-12 lg:p-20">
              <h3 className="text-4xl font-black mb-8 tracking-tight">Visit Us.</h3>
              <div className="space-y-8">
                <div className="flex items-center space-x-4">
                  <div className="bg-stone-100 p-3 rounded-2xl"><MapPin className="text-[#E31837]" /></div>
                  <p className="text-lg font-bold">123 Georgia Tech Blvd, Atlanta, GA 30332</p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-stone-100 p-3 rounded-2xl"><Clock className="text-[#E31837]" /></div>
                  <div>
                    <h5 className="font-bold text-lg">Hours of Operation</h5>
                    <ul className="text-stone-600 mt-1">
                      <li>Mon - Sat: 6:30 AM - 10:00 PM</li>
                      <li className="text-[#E31837] font-bold mt-2 flex items-center">
                        <span className="w-1.5 h-1.5 bg-[#E31837] rounded-full mr-2"></span>
                        Sunday: Closed
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-stone-100 p-3 rounded-2xl"><Phone className="text-[#E31837]" /></div>
                  <p className="text-lg font-bold">(404) 555-1212</p>
                </div>
                <button className="w-full mt-6 border-2 border-stone-200 text-stone-900 py-4 rounded-2xl font-bold hover:bg-stone-50 transition-all flex items-center justify-center space-x-2">
                  <span>Find nearest store</span>
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-stone-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <h1 className="text-3xl font-extrabold tracking-tighter text-white mb-6">
                Chick-fil-A<span className="text-stone-400 font-normal">®</span>
              </h1>
              <p className="text-stone-400 leading-relaxed mb-8">
                We believe in serving great food with even better service. Join us at your neighborhood restaurant.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="bg-stone-800 p-3 rounded-full hover:bg-[#E31837] transition-colors"><Instagram size={20} /></a>
                <a href="#" className="bg-stone-800 p-3 rounded-full hover:bg-[#E31837] transition-colors"><Facebook size={20} /></a>
                <a href="#" className="bg-stone-800 p-3 rounded-full hover:bg-[#E31837] transition-colors"><Twitter size={20} /></a>
              </div>
            </div>
            
            <div>
              <h5 className="font-bold text-lg mb-6">Company</h5>
              <ul className="space-y-4 text-stone-400">
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Nutrition</a></li>
                <li><a href="#" className="hover:text-white transition-colors">News Room</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Diversity</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-lg mb-6">Support</h5>
              <ul className="space-y-4 text-stone-400">
                <li><a href="#" className="hover:text-white transition-colors">Customer Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">App Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-lg mb-6">Stay Updated</h5>
              <p className="text-stone-400 mb-6 font-medium">Get the latest offers delivered to your inbox.</p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="name@email.com"
                  className="w-full bg-stone-800 border-none rounded-xl py-4 pl-4 pr-12 text-sm outline-none focus:ring-1 focus:ring-[#E31837]"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-[#E31837] font-bold p-2"><ChevronRight /></button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-sm text-stone-500 gap-4">
            <p>© 2026 CFA Properties, Inc. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-white transition-colors">CA Privacy Rights</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

