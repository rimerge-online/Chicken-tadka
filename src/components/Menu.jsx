import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Menu.css';

const menuCategories = [
  { id: 'starters', name: 'Starters', icon: '🍗' },
  { id: 'main-course', name: 'Main Course', icon: '🍛' },
  { id: 'biryani', name: 'Biryani & Rice', icon: '🍚' },
  { id: 'roti', name: 'Roti & Breads', icon: '🫓' },
  { id: 'veg', name: 'Veg Main Course', icon: '🥘' },
  { id: 'combos', name: 'Special Combos', icon: '⭐' },
];

const menuItems = {
  starters: [
    { name: 'Chilli Chicken', price: '₹140', desc: 'Indo-Chinese style spicy chicken tossed with peppers', tag: 'Bestseller' },
    { name: 'Chicken Tandoori', price: '₹200 / 4PIC', desc: 'Classic tandoor-roasted chicken marinated in spices', tag: 'Popular' },
    { name: 'Chicken Tikka', price: '₹160', desc: 'Boneless chicken chunks grilled in tandoor', tag: '' },
    { name: 'Chicken Lollipop', price: '₹200 / 8PIC', desc: 'Crispy fried chicken wings shaped as lollipops', tag: '' },
    { name: 'Chicken Wings', price: '₹120', desc: 'Juicy deep-fried wings with special seasoning', tag: '' },
    { name: 'Chicken Hyderabadi Tikka', price: '₹160', desc: 'Hyderabadi-style spiced chicken tikka', tag: 'Spicy' },
    { name: 'Chicken Tikka Tangdi', price: '₹280 / 4PIC', desc: 'Whole leg pieces marinated and grilled', tag: '' },
    { name: 'Chicken Tandoori Malai', price: '₹200 / 4PIC', desc: 'Creamy mild tandoori with cream & cheese', tag: 'Chef Special' },
    { name: 'Chicken Fry', price: '₹160 / 500g', desc: 'Deep-fried golden chicken pieces', tag: '' },
    { name: 'Chicken Chaap Fry', price: '₹110 / 500g', desc: 'Crispy fried chicken chaap pieces', tag: '' },
    { name: 'Chicken Fry Papad', price: '₹160 / 1PIC', desc: 'Unique papad-coated chicken fry', tag: '' },
    { name: 'Chicken Shammi Kabab', price: '₹80 / 5PIC', desc: 'Minced chicken patties with aromatic spices', tag: '' },
    { name: 'Paneer Tikka', price: '₹160', desc: 'Grilled cottage cheese with peppers & onions', tag: 'Veg' },
    { name: 'Paneer Sashlik', price: '₹80', desc: 'Skewered paneer with vegetables', tag: 'Veg' },
  ],
  'main-course': [
    { name: 'Butter Chicken', price: '₹280', desc: 'Rich, creamy tomato-based chicken curry', tag: 'Bestseller' },
    { name: 'Kadai Chicken', price: '₹260', desc: 'Spicy chicken cooked in kadai with bell peppers', tag: 'Popular' },
    { name: 'Chicken Masala', price: '₹260', desc: 'Classic chicken in aromatic masala gravy', tag: '' },
    { name: 'Bihari Chicken', price: '₹180', desc: 'Authentic Bihari-style spicy chicken curry', tag: 'Spicy' },
    { name: 'Chicken Curry', price: '₹240', desc: 'Home-style chicken curry with traditional spices', tag: '' },
    { name: 'Chicken Kali Mirch', price: '₹280', desc: 'Black pepper chicken in creamy sauce', tag: '' },
    { name: 'Handi Chicken', price: '₹280', desc: 'Slow-cooked chicken in a traditional handi pot', tag: 'Chef Special' },
    { name: 'Chicken Keema Masala', price: '₹250', desc: 'Minced chicken cooked with spices & peas', tag: '' },
    { name: 'Tadka Curry (Signature)', price: '₹350 / 8PIC', desc: 'Our signature dish with live tadka preparation', tag: '🔥 Signature' },
    { name: 'Egg Curry', price: '₹120', desc: 'Boiled eggs in rich onion-tomato gravy', tag: '' },
  ],
  biryani: [
    { name: 'Chicken Biryani', price: '₹140', desc: 'Fragrant basmati rice layered with spiced chicken', tag: 'Bestseller' },
    { name: 'Egg Biryani', price: '₹100', desc: 'Biryani rice with boiled egg and spices', tag: '' },
    { name: 'Jeera Rice', price: '₹80', desc: 'Cumin-tempered steamed basmati rice', tag: '' },
    { name: 'Plain Rice', price: '₹60', desc: 'Steamed basmati rice', tag: '' },
    { name: 'Dal Chawal', price: '₹80', desc: 'Comforting lentils served with rice', tag: '' },
  ],
  roti: [
    { name: 'Tawa Roti', price: '₹08', desc: 'Fresh whole wheat flatbread on tawa', tag: '' },
    { name: 'Butter Roti', price: '₹10', desc: 'Roti topped with a generous dollop of butter', tag: '' },
    { name: 'Tandoori Roti', price: '₹15', desc: 'Clay oven-baked whole wheat bread', tag: '' },
    { name: 'Butter Naan', price: '₹30', desc: 'Soft naan brushed with butter', tag: 'Popular' },
    { name: 'Garlic Naan', price: '₹40', desc: 'Naan topped with garlic & coriander', tag: '' },
    { name: 'Lachha Paratha', price: '₹25', desc: 'Layered, flaky whole wheat paratha', tag: '' },
  ],
  veg: [
    { name: 'Shahi Paneer', price: '₹150', desc: 'Paneer in rich, creamy cashew gravy', tag: 'Popular' },
    { name: 'Kadai Paneer', price: '₹140', desc: 'Paneer with bell peppers in kadai masala', tag: '' },
    { name: 'Dal Fry', price: '₹100', desc: 'Yellow lentils tempered with aromatic spices', tag: '' },
    { name: 'Mix Veg', price: '₹120', desc: 'Seasonal vegetables in spiced gravy', tag: '' },
    { name: 'Paneer Butter Masala', price: '₹160', desc: 'Paneer in rich buttery tomato sauce', tag: '' },
    { name: 'Egg Bhurji', price: '₹80', desc: 'Scrambled eggs with onion, tomato & spices', tag: '' },
  ],
  combos: [
    { name: 'Chicken Curry + 4 Roti + Biryani', price: '₹140', desc: 'Complete meal deal with curry, rotis & biryani', tag: '🔥 Best Value' },
    { name: 'Anda Curry + 4 Roti + Rice', price: '₹100', desc: 'Egg curry with fresh rotis and steamed rice', tag: 'Value Deal' },
    { name: 'Family Feast (4 People)', price: '₹499', desc: '2 Main courses + 8 Rotis + Rice + Salad', tag: 'Family' },
    { name: 'Starter Platter', price: '₹399', desc: 'Assorted chicken starters - Tikka, Lollipop & Wings', tag: 'Party' },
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
                  <div className="menu-card-header">
                    <h4 className="menu-item-name">{item.name}</h4>
                    {item.tag && (
                      <span className={`menu-tag ${item.tag.includes('Signature') || item.tag.includes('Best') ? 'tag-signature' : item.tag === 'Spicy' ? 'tag-spicy' : item.tag === 'Veg' ? 'tag-veg' : 'tag-popular'}`}>
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="menu-item-desc">{item.desc}</p>
                  <div className="menu-card-footer">
                    <span className="menu-item-price">{item.price}</span>
                    <div className="menu-item-dots" />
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
