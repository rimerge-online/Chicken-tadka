import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './Gallery.css';

const galleryImages = [
  { src: '/images/gallery-11.png', title: 'Kitchen View', category: 'Behind Scenes' },
  { src: '/images/gallery-12.png', title: 'Table Setup', category: 'Dining' },
  { src: '/images/gallery-13.png', title: 'Festive Lights', category: 'Ambience' },
  { src: '/images/gallery-14.png', title: 'Waiting Area', category: 'Interior' },
  { src: '/images/gallery-15.png', title: 'Event Space', category: 'Dining' },
  { src: '/images/gallery-16.png', title: 'Customer Smiles', category: 'Ambience' },
  { src: '/images/gallery-17.png', title: 'Spice Display', category: 'Decor' },
  { src: '/images/gallery-18.png', title: 'Traditional Setup', category: 'Interior' },
  { src: '/images/gallery-19.png', title: 'Evening Vibes', category: 'Ambience' },
  { src: '/images/gallery-20.png', title: 'Couple Table', category: 'Dining' },
  { src: '/images/gallery-21.png', title: 'Group Seating', category: 'Interior' },
  { src: '/images/gallery-22.png', title: 'Chef at Work', category: 'Behind Scenes' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const openLightbox = (index) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const nextImage = () => setLightbox((prev) => (prev + 1) % galleryImages.length);
  const prevImage = () => setLightbox((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);

  return (
    <section id="gallery" className="gallery-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header-wrapper"
        >
          <div className="watermark-bg">चिकन तड़का</div>
          <div className="section-header">
            <p className="section-subtitle">Visual Feast</p>
            <h2 className="section-title">Our Gallery</h2>
            <div className="section-divider" />
          </div>
        </motion.div>

        <div className="gallery-grid">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              className={`gallery-item ${[0, 5, 8].includes(index) ? 'gallery-item-large' : ''}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => openLightbox(index)}
            >
              <img src={img.src} alt={img.title} className="gallery-image" />
              <div className="gallery-overlay">
                <span className="gallery-category">{img.category}</span>
                <h4 className="gallery-title">{img.title}</h4>
                <div className="gallery-zoom-icon">🔍</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button className="lightbox-close" onClick={closeLightbox}>
              <FiX />
            </button>
            <button className="lightbox-nav lightbox-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }}>
              <FiChevronLeft />
            </button>
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[lightbox].src}
                alt={galleryImages[lightbox].title}
                className="lightbox-image"
              />
              <div className="lightbox-info">
                <span className="lightbox-category">{galleryImages[lightbox].category}</span>
                <h3 className="lightbox-title">{galleryImages[lightbox].title}</h3>
              </div>
            </motion.div>
            <button className="lightbox-nav lightbox-next" onClick={(e) => { e.stopPropagation(); nextImage(); }}>
              <FiChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
