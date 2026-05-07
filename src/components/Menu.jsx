import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Menu.css';

const menuCategories = [
  { id: 'starters', name: 'Starters', icon: '🍗' },
  { id: 'main-course', name: 'Main Course', icon: '🍛' },
  { id: 'veg', name: 'Veg Specials', icon: '🥘' },
  { id: 'roti', name: 'Roti & Breads', icon: '🫓' },
  { id: 'rolls', name: 'Rolls & Specials', icon: '🌯' },
  { id: 'combos', name: 'Best Combos', icon: '⭐' },
];

const menuItems = {
  starters: [
    { name: 'Chilli Chicken', price: '₹100 / ₹170', desc: 'Indo-Chinese style spicy chicken tossed with peppers', tag: 'Bestseller' },
    { name: 'Chicken Noodles', price: '₹140', desc: 'Stir-fried noodles with chicken and vegetables', tag: '' },
    { name: 'Chicken Biryani', price: '₹70 / ₹120', desc: 'Fragrant basmati rice layered with spiced chicken', tag: 'Popular' },
    { name: 'Chicken Tikka', price: '₹110 / ₹200', desc: 'Boneless chicken chunks grilled in tandoor', tag: '' },
    { name: 'Chicken Tangdi', price: '₹150 (3P) / ₹270 (6P)', desc: 'Whole leg pieces marinated and grilled', tag: '' },
    { name: 'Chicken Lollipop', price: '₹110 (5P) / ₹200 (10P)', desc: 'Crispy fried chicken wings shaped as lollipops', tag: '' },
    { name: 'Fish Fry', price: '₹110 / ₹220', desc: 'Crispy deep-fried fish (250g / 500g)', tag: '' },
    { name: 'Chicken Fry', price: '₹100 / ₹200', desc: 'Golden deep-fried chicken (250g / 500g)', tag: '' },
    { name: 'Boneless Chicken', price: '₹110 / ₹210', desc: 'Tender boneless chicken fry (250g / 500g)', tag: '' },
    { name: 'Pathri Kaleji', price: '₹80 / ₹160', desc: 'Spiced kaleji fry (250g / 500g)', tag: '' },
    { name: 'Chicken Wings', price: '₹110', desc: 'Juicy deep-fried wings with seasoning', tag: '' },
    { name: 'Chicken Shami Kabab', price: '₹80 (5P)', desc: 'Minced chicken patties with aromatic spices', tag: '' },
  ],
  'main-course': [
    { name: 'Butter Chicken', price: '₹200 / ₹350', desc: 'Rich, creamy tomato-based chicken curry', tag: 'Bestseller' },
    { name: 'Chicken Masala', price: '₹170 / ₹310', desc: 'Classic chicken in aromatic masala gravy', tag: 'Popular' },
    { name: 'Kadai Chicken', price: '₹200 / ₹310', desc: 'Spicy chicken cooked in kadai with peppers', tag: '' },
    { name: 'Kaleji Masala', price: '₹110 / ₹200', desc: 'Kaleji cooked in rich spicy masala', tag: '' },
    { name: 'Chicken Curry', price: '₹140 / ₹270', desc: 'Home-style chicken curry with traditional spices', tag: '' },
    { name: 'Chicken Tikka Masala', price: '₹190 / ₹350', desc: 'Grilled tikka pieces in rich gravy', tag: 'Chef Special' },
    { name: 'Egg Curry', price: '₹70 (2P) / ₹120 (4P)', desc: 'Boiled eggs in rich onion-tomato gravy', tag: '' },
    { name: 'Fish Curry', price: '₹160 / ₹310', desc: 'Traditional fish curry with coastal spices', tag: '' },
    { name: 'Mutton Curry', price: '₹250 / ₹450', desc: 'Slow-cooked tender mutton in rich gravy', tag: 'Premium' },
  ],
  veg: [
    { name: 'Sev Tamatar', price: '₹50 / ₹100', desc: 'Spicy tomato gravy topped with sev', tag: '' },
    { name: 'Butter Paneer', price: '₹120 / ₹220', desc: 'Paneer in rich buttery tomato sauce', tag: 'Veg Special' },
    { name: 'Matar Paneer', price: '₹110 / ₹200', desc: 'Cottage cheese and peas in spiced gravy', tag: '' },
    { name: 'Dal Fry', price: '₹50 / ₹100', desc: 'Yellow lentils tempered with aromatic spices', tag: '' },
    { name: 'Plain Rice', price: '₹60', desc: 'Steamed basmati rice', tag: '' },
    { name: 'Jeera Rice', price: '₹100', desc: 'Cumin-tempered steamed basmati rice', tag: '' },
  ],
  roti: [
    { name: 'Rumali Roti', price: '₹07', desc: 'Paper-thin traditional bread', tag: 'Signature' },
    { name: 'Tandoori Roti', price: '₹10', desc: 'Clay oven-baked whole wheat bread', tag: '' },
    { name: 'Tandoori Butter Roti', price: '₹15', desc: 'Oven-baked roti with butter', tag: '' },
    { name: 'Plain Naan', price: '₹30', desc: 'Soft clay-oven baked bread', tag: '' },
    { name: 'Butter Naan', price: '₹45', desc: 'Naan brushed with extra butter', tag: 'Popular' },
  ],
  rolls: [
    { name: 'Chicken Tikka Roll', price: '₹150', desc: 'Spicy chicken tikka wrapped in fresh roti', tag: 'New' },
    { name: 'Chicken Roll', price: '₹120', desc: 'Classic chicken wrap with onions and spices', tag: '' },
  ],
  combos: [
    { name: 'Chicken Curry + 4 Roti + Biryani', price: '₹170', desc: 'A complete hearty meal with our bestsellers', tag: 'Best Value' },
    { name: 'Egg Curry + 4 Roti + Rice', price: '₹130', desc: 'Satisfying combo for egg lovers', tag: 'Value Deal' },
  ],
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('starters');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="menu" className="menu-section" ref={ref}>
      {/* Background Decorative Elements */}
      <div className="menu-bg-pattern" />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header-wrapper"
        >
          <div className="watermark-bg">चिकन तड़का</div>
          <div className="section-header">
            <p className="section-subtitle">Delicious Offerings</p>
            <h2 className="section-title">Our Menu</h2>
            <div className="section-divider" />
          </div>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="menu-tabs"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              className={`menu-tab ${activeCategory === cat.id ? 'menu-tab-active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className="tab-icon">{cat.icon}</span>
              <span className="tab-name">{cat.name}</span>
              {activeCategory === cat.id && (
                <motion.div
                  className="tab-indicator"
                  layoutId="menuTab"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="menu-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {menuItems[activeCategory]?.map((item, index) => (
              <motion.div
                key={item.name}
                className="menu-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="menu-card-content">
                  <div className="menu-item-top">
                    <h4 className="menu-item-name">{item.name}</h4>
                  </div>
                  <p className="menu-item-desc">{item.desc}</p>
                  <div className="menu-item-bottom">
                    <div className="menu-item-tags">
                      {item.tag && (
                        <span className={`menu-tag ${item.tag.includes('Signature') || item.tag.includes('Best') ? 'tag-signature' : item.tag === 'Spicy' ? 'tag-spicy' : item.tag === 'Veg' ? 'tag-veg' : 'tag-popular'}`}>
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <span className="menu-item-price">{item.price}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
