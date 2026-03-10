'use client';

import { useEffect, useRef, useState } from 'react';

/* ============================================
   IMAGE CONSTANTS
   ============================================ */
const GALLERY_IMAGES = {
  bridal: [
    '/images/1000182263.jpg.jpeg',
    '/images/1000182264.jpg.jpeg',
    '/images/1000182269.jpg.jpeg',
    '/images/1000182270.jpg.jpeg',
    '/images/1000182283.jpg.jpeg',
    '/images/1000182284.jpg.jpeg',
    '/images/1000182285.jpg.jpeg',
    '/images/1000182286.jpg.jpeg',
  ],
  hair: [
    '/images/1000182287.jpg.jpeg',
    '/images/1000182288.jpg.jpeg',
    '/images/1000182289.jpg.jpeg',
    '/images/1000182303.jpg.jpeg',
    '/images/1000182304.jpg.jpeg',
    '/images/1000182305.jpg.jpeg',
    '/images/1000182306.jpg.jpeg',
    '/images/1000182307.jpg.jpeg',
  ],
  skin: [
    '/images/1000182335.jpg.jpeg',
    '/images/1000182336.jpg.jpeg',
    '/images/1000182337.jpg.jpeg',
    '/images/1000182341.jpg.jpeg',
    '/images/1000182342.jpg.jpeg',
    '/images/1000182343.jpg.jpeg',
    '/images/1000182356.jpg.jpeg',
    '/images/1000182357.jpg.jpeg',
  ],
  academy: [
    '/images/1000182358.jpg.jpeg',
    '/images/1000182380.jpg.jpeg',
    '/images/1000182381.jpg.jpeg',
    '/images/1000182382.jpg.jpeg',
    '/images/1000182437.jpg.jpeg',
    '/images/1000182438.jpg.jpeg',
    '/images/1000200701.jpg.jpeg',
    '/images/1000200702.jpg.jpeg',
  ],
};

const HERO_SLIDES = [
  {
    bg: '/images/hero-bridal.png',
    label: 'Bridal Collection',
    icon: 'fa-gem',
    title: 'Your Perfect <span>Bridal Look</span> Awaits',
    desc: 'Experience the magic of a perfect bridal transformation. Our expert makeup artists bring your dream wedding look to life.',
    cta: 'Book Now',
  },
  {
    bg: '/images/hero-hair.png',
    label: 'Hair Studio',
    icon: 'fa-scissors',
    title: 'Transform Your <span>Hair</span>, Transform Your Confidence',
    desc: 'From trending cuts to luxurious treatments — discover hair services that make you shine every single day.',
    cta: 'Explore Services',
  },
  {
    bg: '/images/hero-academy.png',
    label: 'Academy',
    icon: 'fa-graduation-cap',
    title: 'Learn from the <span>Best</span> — Join Our Beauty Academy',
    desc: 'Start your professional beauty career with hands-on training from industry experts. Enroll now for upcoming batches.',
    cta: 'Enroll Now',
  },
];

const SERVICE_CATEGORIES = [
  { key: 'threading', label: '🧵 Threading & Waxing', icon: 'fa-scissors' },
  { key: 'bleach', label: '✨ Bleach & Clean Up', icon: 'fa-wand-magic-sparkles' },
  { key: 'facials', label: '💆 Facials & Skin Care', icon: 'fa-spa' },
  { key: 'hair', label: '💇 Hair Services', icon: 'fa-scissors' },
  { key: 'nails', label: '💅 Nail & Body Care', icon: 'fa-hand-sparkles' },
  { key: 'makeup', label: '💄 Makeup & Styling', icon: 'fa-paint-brush' },
];

const SERVICES = [
  // Threading & Waxing
  { name: 'Eyebrow Threading', emoji: '🧵', category: 'threading' },
  { name: 'Full Face Threading', emoji: '🧵', category: 'threading' },
  { name: 'Wax – Hand', emoji: '✋', category: 'threading' },
  { name: 'Wax – Leg', emoji: '🦵', category: 'threading' },
  { name: 'Wax – Arms', emoji: '💪', category: 'threading' },
  { name: 'Face Wax', emoji: '🧖‍♀️', category: 'threading' },

  // Bleach & Clean Up
  { name: 'Fruit Bleach', emoji: '🍊', category: 'bleach' },
  { name: 'Gold Bleach', emoji: '✨', category: 'bleach' },
  { name: 'T.Dan Bleach', emoji: '🌿', category: 'bleach' },
  { name: 'Clean Up', emoji: '🧼', category: 'bleach' },
  { name: 'Manicure + Bleach', emoji: '💅', category: 'bleach' },

  // Facials & Skin Care
  { name: 'Fruit Facial', emoji: '🍇', category: 'facials' },
  { name: 'Glow Facial', emoji: '✨', category: 'facials' },
  { name: 'Wine Facial', emoji: '🍷', category: 'facials' },
  { name: 'Whitening Facial', emoji: '🌸', category: 'facials' },
  { name: 'Aroma Magic Glow Facial', emoji: '🌺', category: 'facials' },
  { name: 'Gold Facial', emoji: '👑', category: 'facials' },
  { name: 'O3+ Facial', emoji: '💎', category: 'facials' },
  { name: 'Skin Miracle (Bridal Glow)', emoji: '👰', category: 'facials' },
  { name: 'Diamond Facial', emoji: '💠', category: 'facials' },

  // Hair Services
  { name: 'Hair Wash and Blow Dry', emoji: '💨', category: 'hair' },
  { name: 'Temporary Hair Ironing', emoji: '🔥', category: 'hair' },
  { name: 'Permanent Hair Straightening', emoji: '✨', category: 'hair' },
  { name: 'Hair Spa', emoji: '🧖‍♀️', category: 'hair' },
  { name: 'Hair Dye (Hair Wash)', emoji: '🎨', category: 'hair' },
  { name: 'Hair Colour', emoji: '🌈', category: 'hair' },
  { name: 'Straight Cut', emoji: '✂️', category: 'hair' },
  { name: '"U" Cut', emoji: '✂️', category: 'hair' },
  { name: '"V" Cut', emoji: '✂️', category: 'hair' },
  { name: 'Layer Cut (Hair Wash + ₹100)', emoji: '💇‍♀️', category: 'hair' },
  { name: 'Feather Cut', emoji: '🪶', category: 'hair' },
  { name: 'Baby Cuts (Bob, Mushroom, Dora Cut)', emoji: '👶', category: 'hair' },

  // Nail & Body Care
  { name: 'Pedicure', emoji: '🦶', category: 'nails' },
  { name: 'Manicure', emoji: '💅', category: 'nails' },
  { name: 'Mahanthi (Mehendi)', emoji: '🌿', category: 'nails' },
  { name: 'Ear Piercing', emoji: '👂', category: 'nails' },
  { name: 'Nose Piercing', emoji: '💍', category: 'nails' },
  { name: 'Ear Lobe Piercing', emoji: '✨', category: 'nails' },

  // Makeup & Styling
  { name: 'Child Makeup', emoji: '👧', category: 'makeup' },
  { name: 'Party Makeup', emoji: '🎉', category: 'makeup' },
  { name: 'Saree Drape', emoji: '👗', category: 'makeup' },
  { name: 'Bridal Makeup', emoji: '👰', category: 'makeup' },
];

// WhatsApp booking function
const bookService = (serviceName) => {
  const phone = '918870299548';
  const message = `Hi Kamali Beauty Parlour! I would like to book an appointment for *${serviceName}*. Please confirm availability. 🌸`;
  const encodedMsg = encodeURIComponent(message);
  window.open(`https://wa.me/${phone}?text=${encodedMsg}`, '_blank');
};

const TESTIMONIALS = [
  { name: 'Priya Shanmugam', initial: 'P', role: 'Bride', text: 'Kamali Beauty Parlour made my wedding day absolutely magical! The bridal makeup was flawless and lasted the entire event. I felt like a queen. Highly recommended for any bride looking for perfection!' },
  { name: 'Lakshmi Devi', initial: 'L', role: 'Regular Client', text: 'I\'ve been coming to Kamali for over two years now. Their hair treatments are incredible — my hair has never looked healthier. The staff is always friendly and professional. Simply the best in Thiruthuraipoondi!' },
  { name: 'Anitha Rajendran', initial: 'A', role: 'Academy Student', text: 'Joining the Kamali Beauty Academy was the best decision I made for my career. The hands-on training and expert guidance helped me start my own salon. The certification is well-recognized too!' },
];

/* ============================================
   MAIN PAGE COMPONENT
   ============================================ */
export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [serviceFilter, setServiceFilter] = useState('threading');
  const [galleryFilter, setGalleryFilter] = useState('bridal');
  const [viewMode, setViewMode] = useState('parlour');
  const slideInterval = useRef(null);

  // Hero slider auto-rotation
  useEffect(() => {
    slideInterval.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(slideInterval.current);
  }, []);

  // Fade-in on scroll (IntersectionObserver)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [serviceFilter, galleryFilter, viewMode]);

  // Enhanced Navigation Handler
  const navigateTo = (e, targetId, mode = 'parlour') => {
    e.preventDefault();
    setMobileNavOpen(false);

    if (viewMode !== mode) {
      setViewMode(mode);
      // Small delay to allow DOM to render the other view
      setTimeout(() => {
        const element = document.querySelector(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.querySelector(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // Close mobile nav on link click
  const handleNavClick = () => {
    setMobileNavOpen(false);
  };

  // Go to specific slide
  const goToSlide = (index) => {
    setCurrentSlide(index);
    clearInterval(slideInterval.current);
    slideInterval.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
  };

  // Filter services
  const filteredServices = SERVICES.filter((s) => s.category === serviceFilter);

  // Filter gallery
  const filteredGallery = GALLERY_IMAGES[galleryFilter] || GALLERY_IMAGES.bridal;

  return (
    <>
      {/* ===== 1. ANNOUNCEMENT BAR ===== */}
      <div className="announcement-bar" id="top">
        <span>
          <i className="fas fa-sparkles"></i>
          Welcome to Kamali Beauty Parlour &amp; Academy — Now Accepting Academy Enrollments!
          <i className="fas fa-sparkles"></i>
        </span>
      </div>

      {/* ===== 2. HEADER / NAV ===== */}
      <header className="header">
        <div className="header-top">
          <a href="#top" className="header-logo" onClick={(e) => navigateTo(e, '#top', 'parlour')}>
            <img src="/images/logo.png" alt="Kamali Beauty Parlour Logo" />
            <div className="header-logo-text">
              <h1>Kamali</h1>
              <span>Beauty Parlour &amp; Academy</span>
            </div>
          </a>

          <nav className="header-nav">
            <a href="#top" onClick={(e) => navigateTo(e, '#top', 'parlour')} className={viewMode === 'parlour' ? 'active' : ''}>Home</a>
            <a href="#about" onClick={(e) => navigateTo(e, '#about', 'parlour')}>About</a>
            <a href="#services" onClick={(e) => navigateTo(e, '#services', 'parlour')}>Services</a>
            <a href="#gallery" onClick={(e) => navigateTo(e, '#gallery', 'parlour')}>Gallery</a>
            <a href="#contact" onClick={(e) => navigateTo(e, '#contact', 'parlour')}>Contact</a>
            <a href="#academy" onClick={(e) => navigateTo(e, '#top', 'academy')} className={viewMode === 'academy' ? 'active' : ''}>Academy</a>
          </nav>

          <div className="header-actions">
            <a href="tel:9486336390" className="header-social-link" title="Call Us">
              <i className="fas fa-phone"></i>
            </a>
            <a href="https://wa.me/918870299548" className="header-social-link" target="_blank" rel="noopener noreferrer" title="WhatsApp">
              <i className="fab fa-whatsapp"></i>
            </a>
            <a href="https://www.instagram.com/kamali_beauty_parlour_" className="header-social-link" target="_blank" rel="noopener noreferrer" title="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#booking" className="btn-book-nav">Book Now</a>
            <button
              className={`hamburger ${mobileNavOpen ? 'active' : ''}`}
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              aria-label="Toggle navigation"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <div className={`mobile-nav-overlay ${mobileNavOpen ? 'active' : ''}`} onClick={() => setMobileNavOpen(false)} />
      <nav className={`mobile-nav ${mobileNavOpen ? 'active' : ''}`}>
        <a href="#top" onClick={(e) => navigateTo(e, '#top', 'parlour')}>Home</a>
        <a href="#about" onClick={(e) => navigateTo(e, '#about', 'parlour')}>About</a>
        <a href="#services" onClick={(e) => navigateTo(e, '#services', 'parlour')}>Services</a>
        <a href="#gallery" onClick={(e) => navigateTo(e, '#gallery', 'parlour')}>Gallery</a>
        <a href="#contact" onClick={(e) => navigateTo(e, '#contact', 'parlour')}>Contact</a>
        <a href="#academy" onClick={(e) => navigateTo(e, '#top', 'academy')}>Academy</a>
        <a href="#booking" className="btn-book-nav" onClick={(e) => navigateTo(e, '#booking', 'parlour')}>Book Now</a>
      </nav>

      {/* ===== VIEW SWITCHER ===== */}
      <div className="view-switcher-container fade-in">
        <div className="view-switcher">
          <button
            className={`view-tab ${viewMode === 'parlour' ? 'active' : ''}`}
            onClick={(e) => navigateTo(e, '#top', 'parlour')}
          >
            💅 Parlour
          </button>
          <button
            className={`view-tab ${viewMode === 'academy' ? 'active' : ''}`}
            onClick={(e) => navigateTo(e, '#top', 'academy')}
          >
            🎓 Academy
          </button>
        </div>
      </div>

      {viewMode === 'parlour' ? (
        <>
          {/* ===== 3. HERO SLIDER ===== */}
          <section className="hero">
            {HERO_SLIDES.map((slide, i) => (
              <div className={`hero-slide ${i === currentSlide ? 'active' : ''}`} key={i}>
                <div className="hero-slide-bg" style={{ backgroundImage: `url(${slide.bg})` }} />
                <div className="hero-content">
                  <div className="hero-label">
                    <i className={`fas ${slide.icon}`}></i>
                    {slide.label}
                  </div>
                  <h2 className="hero-title" dangerouslySetInnerHTML={{ __html: slide.title }} />
                  <p className="hero-desc">{slide.desc}</p>
                  <div className="hero-buttons">
                    <a href="#booking" className="btn-primary" onClick={(e) => navigateTo(e, '#booking', 'parlour')}>
                      <i className="fas fa-calendar-check"></i> {slide.cta}
                    </a>
                    <a href="#services" className="btn-outline" onClick={(e) => navigateTo(e, '#services', 'parlour')} style={{ borderColor: 'white', color: 'white' }}>
                      View Services
                    </a>
                  </div>
                </div>
              </div>
            ))}
            <div className="hero-decor hero-decor-1" />
            <div className="hero-decor hero-decor-2" />
            <div className="hero-decor hero-decor-3" />
            <div className="hero-dots">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  className={`hero-dot ${i === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </section>
          {/* ===== 5. OUR SERVICES ===== */}
          <section className="services" id="services">
            <div className="section-container">
              <h2 className="section-title fade-in">Our Services</h2>
              <div className="section-divider" />

              <div className="tab-filters-scroll fade-in">
                <div className="tab-filters">
                  {SERVICE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.key}
                      className={`tab-btn ${serviceFilter === cat.key ? 'active' : ''}`}
                      onClick={() => setServiceFilter(cat.key)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="svc-grid">
                {filteredServices.map((service, i) => (
                  <div
                    className="svc-card fade-in"
                    key={`${service.category}-${i}`}
                    style={{ transitionDelay: `${i * 0.06}s` }}
                    onClick={() => bookService(service.name)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter') bookService(service.name); }}
                  >
                    <div className="svc-card-emoji">{service.emoji}</div>
                    <div className="svc-card-body">
                      <h4 className="svc-card-name">{service.name}</h4>
                      <span className="svc-card-badge">
                        {SERVICE_CATEGORIES.find((c) => c.key === service.category)?.label.replace(/^.\s/, '')}
                      </span>
                    </div>
                    <button
                      className="svc-card-btn"
                      onClick={(e) => { e.stopPropagation(); bookService(service.name); }}
                    >
                      <i className="fab fa-whatsapp"></i> Book Now
                    </button>
                  </div>
                ))}
              </div>

              {/* Bottom CTA */}
              <div className="svc-bottom-cta fade-in">
                <div className="svc-bottom-cta-inner">
                  <div className="svc-bottom-cta-text">
                    <h3>Not sure which service?</h3>
                    <p>Chat with us directly and we&apos;ll help you choose the perfect service!</p>
                  </div>
                  <a
                    href="https://wa.me/918870299548?text=Hi%20Kamali%20Beauty%20Parlour!%20I%20need%20help%20choosing%20a%20service.%20%F0%9F%8C%B8"
                    className="whatsapp-book"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-whatsapp"></i> Chat Now
                  </a>
                </div>
              </div>
            </div>
          </section >

          {/* ===== 6. ABOUT US ===== */}
          <section className="about" id="about">
            <div className="section-container">
              <div className="about-grid">
                <div className="about-left fade-in-left">
                  <h2>About Kamali Beauty Parlour</h2>
                  <div className="gold-line" />
                  <p>
                    Welcome to <strong>Kamali Beauty Parlour &amp; Academy</strong>, your premier destination for beauty and grooming in
                    Thiruthuraipoondi, Tamil Nadu. With years of experience in the beauty industry, we bring you world-class
                    services that blend tradition with modern techniques.
                  </p>
                  <p>
                    Our team of skilled professionals is passionate about making every client look and feel their absolute best.
                    From stunning bridal transformations to everyday grooming, we ensure an unparalleled experience of luxury and care.
                  </p>
                  <p>
                    Located conveniently near ARV Super Market on T.V.R Road, we serve clients across Thiruthuraipoondi and
                    surrounding areas with dedication and excellence.
                  </p>
                  <div className="about-stats">
                    <div className="about-stat">
                      <div className="stat-number">20+</div>
                      <div className="stat-label">Years Experience</div>
                    </div>
                    <div className="about-stat">
                      <div className="stat-number">5000+</div>
                      <div className="stat-label">Happy Clients</div>
                    </div>
                    <div className="about-stat">
                      <div className="stat-number">50+</div>
                      <div className="stat-label">Services</div>
                    </div>
                    <div className="about-stat">
                      <div className="stat-number">200+</div>
                      <div className="stat-label">Students Trained</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== 7. GALLERY ===== */}
          < section className="gallery" id="gallery" >
            <div className="section-container">
              <h2 className="section-title fade-in">Our Gallery</h2>
              <div className="section-divider" />

              <div className="tab-filters fade-in">
                {[
                  { key: 'bridal', label: 'Bridal' },
                  { key: 'hair', label: 'Hair' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    className={`tab-btn ${galleryFilter === tab.key ? 'active' : ''}`}
                    onClick={() => setGalleryFilter(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="gallery-grid">
                {filteredGallery.map((img, i) => (
                  <div className="gallery-item fade-in" key={`${galleryFilter}-${i}`} style={{ transitionDelay: `${i * 0.08}s` }}>
                    <img src={img} alt={`Gallery ${galleryFilter} ${i + 1}`} />
                    <div className="gallery-overlay">
                      <i className="fas fa-search-plus"></i>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section >
          <section className="festival-banner fade-in">
            <h2><i className="fas fa-gift"></i> Special Festival Offers Available!</h2>
            <p>Ask us about our exclusive seasonal discounts on bridal packages, hair treatments, and academy courses.</p>
            <a href="https://wa.me/918870299548?text=Hi%2C%20I%20want%20to%20know%20about%20your%20festival%20offers" className="btn-gold" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-whatsapp"></i> Enquire Now
            </a>
          </section>

          {/* ===== 9. BOOKING ===== */}
          <section className="booking" id="booking">
            <div className="section-container">
              <h2 className="section-title fade-in">Book Your Appointment</h2>
              <div className="section-divider" />

              <div className="booking-grid">
                <form className="booking-form fade-in-left" onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will contact you shortly to confirm your booking.'); }}>
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input type="text" id="name" placeholder="Enter your full name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" placeholder="Enter your phone number" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Select Service</label>
                    <select id="service" required>
                      <option value="">Choose a service...</option>
                      <optgroup label="🧵 Threading & Waxing">
                        <option value="Eyebrow Threading">Eyebrow Threading</option>
                        <option value="Full Face Threading">Full Face Threading</option>
                        <option value="Wax – Hand">Wax – Hand</option>
                        <option value="Wax – Leg">Wax – Leg</option>
                        <option value="Wax – Arms">Wax – Arms</option>
                        <option value="Face Wax">Face Wax</option>
                      </optgroup>
                      <optgroup label="✨ Bleach & Clean Up">
                        <option value="Fruit Bleach">Fruit Bleach</option>
                        <option value="Gold Bleach">Gold Bleach</option>
                        <option value="T.Dan Bleach">T.Dan Bleach</option>
                        <option value="Clean Up">Clean Up</option>
                        <option value="Manicure + Bleach">Manicure + Bleach</option>
                      </optgroup>
                      <optgroup label="💆 Facials & Skin Care">
                        <option value="Fruit Facial">Fruit Facial</option>
                        <option value="Glow Facial">Glow Facial</option>
                        <option value="Wine Facial">Wine Facial</option>
                        <option value="Whitening Facial">Whitening Facial</option>
                        <option value="Aroma Magic Glow Facial">Aroma Magic Glow Facial</option>
                        <option value="Gold Facial">Gold Facial</option>
                        <option value="O3+ Facial">O3+ Facial</option>
                        <option value="Skin Miracle (Bridal Glow)">Skin Miracle (Bridal Glow)</option>
                        <option value="Diamond Facial">Diamond Facial</option>
                      </optgroup>
                      <optgroup label="💇 Hair Services">
                        <option value="Hair Wash and Blow Dry">Hair Wash and Blow Dry</option>
                        <option value="Temporary Hair Ironing">Temporary Hair Ironing</option>
                        <option value="Permanent Hair Straightening">Permanent Hair Straightening</option>
                        <option value="Hair Spa">Hair Spa</option>
                        <option value="Hair Dye">Hair Dye (Hair Wash)</option>
                        <option value="Hair Colour">Hair Colour</option>
                        <option value="Straight Cut">Straight Cut</option>
                        <option value="U Cut">U Cut</option>
                        <option value="V Cut">V Cut</option>
                        <option value="Layer Cut">Layer Cut (Hair Wash + ₹100)</option>
                        <option value="Feather Cut">Feather Cut</option>
                        <option value="Baby Cuts">Baby Cuts (Bob, Mushroom, Dora Cut)</option>
                      </optgroup>
                      <optgroup label="💅 Nail & Body Care">
                        <option value="Pedicure">Pedicure</option>
                        <option value="Manicure">Manicure</option>
                        <option value="Mahanthi (Mehendi)">Mahanthi (Mehendi)</option>
                        <option value="Ear Piercing">Ear Piercing</option>
                        <option value="Nose Piercing">Nose Piercing</option>
                        <option value="Ear Lobe Piercing">Ear Lobe Piercing</option>
                      </optgroup>
                      <optgroup label="💄 Makeup & Styling">
                        <option value="Child Makeup">Child Makeup</option>
                        <option value="Party Makeup">Party Makeup</option>
                        <option value="Saree Drape">Saree Drape</option>
                        <option value="Bridal Makeup">Bridal Makeup</option>
                      </optgroup>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="date">Preferred Date</label>
                      <input type="date" id="date" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="time">Preferred Time</label>
                      <input type="time" id="time" required />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary">
                    <i className="fas fa-calendar-check"></i> Confirm Booking
                  </button>
                </form>

                <div className="booking-info fade-in-right">
                  <h3>Why Choose Kamali?</h3>
                  <p>
                    We combine artistry, expertise, and premium products to deliver exceptional beauty services.
                    Every appointment is a personalized experience tailored just for you.
                  </p>
                  <ul className="booking-perks">
                    <li><i className="fas fa-check-circle"></i> Experienced &amp; certified beauty professionals</li>
                    <li><i className="fas fa-check-circle"></i> Premium, skin-friendly products used</li>
                    <li><i className="fas fa-check-circle"></i> Hygienic and comfortable salon environment</li>
                    <li><i className="fas fa-check-circle"></i> Affordable pricing with no hidden charges</li>
                    <li><i className="fas fa-check-circle"></i> Flexible appointment scheduling</li>
                    <li><i className="fas fa-check-circle"></i> Bridal packages with home-visit option</li>
                  </ul>
                  <a
                    href="https://wa.me/918870299548?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment"
                    className="whatsapp-book"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-whatsapp"></i> Quick Book via WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </section >

          {/* ===== 10. TESTIMONIALS ===== */}
          < section className="testimonials" id="testimonials" >
            <div className="section-container">
              <h2 className="section-title fade-in">What Our Clients Say</h2>
              <div className="section-divider" />

              <div className="testimonials-grid">
                {TESTIMONIALS.map((t, i) => (
                  <div className="testimonial-card fade-in" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
                    <div className="testimonial-stars">
                      {[...Array(5)].map((_, j) => (
                        <i key={j} className="fas fa-star"></i>
                      ))}
                    </div>
                    <p>&ldquo;{t.text}&rdquo;</p>
                    <div className="testimonial-author">
                      <div className="testimonial-avatar">{t.initial}</div>
                      <div className="testimonial-author-info">
                        <h5>{t.name}</h5>
                        <span>{t.role}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="testimonials-cta fade-in">
                <a
                  href="https://share.google/ahgj9W1YPN9MrRzEf"
                  className="btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-google"></i> See All Google Reviews
                </a>
              </div>
            </div>
          </section >

          {/* ===== 11. CONTACT ===== */}
          < section className="contact" id="contact" >
            <div className="section-container">
              <h2 className="section-title fade-in">Contact Us</h2>
              <div className="section-divider" />

              <div className="contact-grid">
                <div className="contact-info fade-in-left">
                  <h3>Get In Touch</h3>

                  <div className="contact-detail">
                    <div className="contact-detail-icon">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div className="contact-detail-text">
                      <h5>Address</h5>
                      <p>Yogam Cycle Mart Building, 45-B, T.V.R Road,<br />Near ARV Super Market, Thiruthuraipoondi – 614713</p>
                    </div>
                  </div>

                  <div className="contact-detail">
                    <div className="contact-detail-icon">
                      <i className="fas fa-phone-alt"></i>
                    </div>
                    <div className="contact-detail-text">
                      <h5>Phone</h5>
                      <p><a href="tel:9486336390">9486336390</a></p>
                    </div>
                  </div>

                  <div className="contact-detail">
                    <div className="contact-detail-icon">
                      <i className="fab fa-whatsapp"></i>
                    </div>
                    <div className="contact-detail-text">
                      <h5>WhatsApp</h5>
                      <p><a href="https://wa.me/918870299548" target="_blank" rel="noopener noreferrer">8870299548</a></p>
                    </div>
                  </div>

                  <div className="contact-detail">
                    <div className="contact-detail-icon">
                      <i className="fab fa-instagram"></i>
                    </div>
                    <div className="contact-detail-text">
                      <h5>Instagram</h5>
                      <p><a href="https://www.instagram.com/kamali_beauty_parlour_" target="_blank" rel="noopener noreferrer">@kamali_beauty_parlour_</a></p>
                    </div>
                  </div>

                  <table className="hours-table">
                    <thead>
                      <tr>
                        <th>Day</th>
                        <th>Working Hours</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Monday – Saturday</td>
                        <td>9:30 AM – 9:30 PM</td>
                      </tr>
                      <tr>
                        <td>Sunday</td>
                        <td>9:30 AM – 7:30 PM</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="contact-map fade-in-right">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d79.64!3d10.53!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDMxJzQ4LjAiTiA3OcKwMzgnMjQuMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Kamali Beauty Parlour Location"
                  />
                </div>
              </div>
            </div>
          </section >
        </>
      ) : (
        <div className="academy-page fade-in">
          {/* ===== ACADEMY HERO ===== */}
          <section className="academy-hero">
            <div className="academy-hero-bg"></div>
            <div className="academy-hero-content section-container">
              <h1 className="fade-in">Kamali Beauty Parlour &amp; Academy</h1>
              <div className="academy-subheading fade-in">Thiruthuraipoondi &middot; Govt. Regd. No. 02136E</div>
              <p className="academy-tagline fade-in">Where Beauty Meets Skill — Learn from the Experts</p>
              <a href="https://wa.me/918870299548?text=Hi%2C%20I%20am%20interested%20in%20enrolling%20in%20the%20Beauty%20Academy" className="btn-pink-pill fade-in" style={{ marginTop: '30px', display: 'inline-block' }} target="_blank" rel="noopener noreferrer">
                Enroll Now
              </a>
            </div>
          </section>

          {/* ===== ACADEMY COURSES ===== */}
          <section className="academy-courses">
            <div className="section-container">
              <h2 className="section-title fade-in">Courses Offered</h2>
              <div className="section-divider" />
              <div className="courses-grid">
                {[
                  { category: 'Beautician', title: 'Beautician Training', desc: 'Comprehensive skin and hair care', img: '/images/beautician-training-user.jpg' },
                  { category: 'Makeup', title: 'Makeup Training', desc: 'Professional bridal and event makeup', img: '/images/makeup-training-user.jpg' },
                  { category: 'Tailoring', title: 'Tailoring Training (Blouse Only)', desc: 'Specialized blouse stitching techniques', img: '/images/course_makeup_new.png' },
                  { category: 'Saree', title: 'Saree Draping Training', desc: 'Professional saree folding and styling', img: '/images/course_beautician_new.png' },
                  { category: 'Aari Work', title: 'Aari Work Training', desc: 'Traditional hand embroidery and blouse design', img: '/images/course_aari_new.jpg' },
                  { category: 'Tattoo Arts', title: 'Tattoo Training', desc: 'Permanent body art and tattooing skills', img: '/images/tattoo-training-user.jpg' },
                ].map((course, i) => (
                  <div className="course-card fade-in" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                    <div className="course-img" style={{ backgroundImage: `url(${course.img})` }}></div>
                    <div className="course-info">
                      <span className="course-badge">{course.category}</span>
                      <h3>{course.title}</h3>
                      <p>{course.desc}</p>
                      <a href={`https://wa.me/918870299548?text=Hi,%20I%20am%20interested%20in%20enrolling%20in%20${encodeURIComponent(course.title)}`} className="btn-pink-pill" target="_blank" rel="noopener noreferrer">
                        Enroll Now
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              <div className="specialization-ribbon fade-in">
                ⭐ Specialization: Aari Blouse Designer &amp; Tailoring
              </div>
            </div>
          </section>

          {/* ===== ACADEMY AARI WORKS ===== */}
          <section className="academy-aari">
            <div className="section-container">
              <div className="aari-header fade-in">
                <h2>Aari &amp; Embroidery Works</h2>
                <p>Kamali Beauty Academy &amp; Parlour</p>
              </div>
              <div className="aari-grid">
                {[
                  { title: 'Bridal Aari Blouses', desc: 'Custom embroidery designs crafted exclusively for wedding attire', icon: '👰' },
                  { title: 'Aari Materials', desc: 'Complete range of tools and supplies for Aari work — available for purchase', icon: '🧵' },
                  { title: 'Aari Training Classes', desc: 'Learn the art of Aari embroidery with hands-on expert guidance', icon: '🎓' },
                ].map((item, i) => (
                  <div className="aari-card fade-in" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                    <div className="aari-icon-emoji">{item.icon}</div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== ACADEMY SAREE SERVICE ===== */}
          <section className="saree-highlight fade-in">
            <div className="section-container saree-highlight-inner">
              <h2>No more worries about wearing a saree! 👘</h2>
              <div className="saree-badge">SAREE PRE-PLEATING &amp; BOX FOLDING SERVICE</div>
              <div className="saree-features">
                <div className="saree-feature">
                  <span className="saree-emoji">📌</span>
                  <div className="saree-feature-text">
                    <strong>Professional Preparation</strong>
                    <p>We will beautifully and neatly prepare your saree with professional pre-pleating and box folding.</p>
                  </div>
                </div>
                <div className="saree-feature">
                  <span className="saree-emoji">👰</span>
                  <div className="saree-feature-text">
                    <strong>Perfect For Everyone</strong>
                    <p>The best choice for brides, bridesmaids, and relatives!</p>
                  </div>
                </div>
              </div>
              <a href="https://wa.me/918870299548?text=Hi,%20I%20want%20to%20book%20the%20Saree%20Pre-Pleating%20Service" className="btn-pink-pill" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-whatsapp"></i> Book This Service
              </a>
            </div>
          </section>

        </div>
      )}

      {/* ===== 12. FOOTER ===== */}
      <footer className="footer">
        <div className="section-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="header-logo-text">
                <h1>Kamali</h1>
                <span>Beauty Parlour &amp; Academy</span>
              </div>
              <p>Your premier destination for beauty services and professional training in Thiruthuraipoondi, Tamil Nadu. Transforming beauty, empowering careers.</p>
            </div>

            <div>
              <h4>Quick Links</h4>
              <div className="footer-links">
                <a href="#top" onClick={(e) => navigateTo(e, '#top', 'parlour')}>Home</a>
                <a href="#about" onClick={(e) => navigateTo(e, '#about', 'parlour')}>About Us</a>
                <a href="#services" onClick={(e) => navigateTo(e, '#services', 'parlour')}>Services</a>
                <a href="#gallery" onClick={(e) => navigateTo(e, '#gallery', 'parlour')}>Gallery</a>
                <a href="#booking" onClick={(e) => navigateTo(e, '#booking', 'parlour')}>Book Now</a>
              </div>
            </div>

            <div>
              <h4>Services</h4>
              <div className="footer-links">
                <a href="#services" onClick={(e) => { navigateTo(e, '#services', 'parlour'); setServiceFilter('makeup'); }}>Bridal Makeup</a>
                <a href="#services" onClick={(e) => { navigateTo(e, '#services', 'parlour'); setServiceFilter('hair'); }}>Hair Services</a>
                <a href="#services" onClick={(e) => { navigateTo(e, '#services', 'parlour'); setServiceFilter('facials'); }}>Skin Care</a>
                <a href="#services" onClick={(e) => { navigateTo(e, '#services', 'parlour'); setServiceFilter('nails'); }}>Nail Art</a>
                <a href="#academy" onClick={(e) => navigateTo(e, '#top', 'academy')}>Academy</a>
              </div>
            </div>

            <div>
              <h4>Connect With Us</h4>
              <div className="footer-links">
                <a href="tel:9486336390"><i className="fas fa-phone-alt" style={{ marginRight: '8px' }}></i>9486336390</a>
                <a href="https://wa.me/918870299548" target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp" style={{ marginRight: '8px' }}></i>8870299548</a>
              </div>
              <div className="footer-social">
                <a href="https://www.instagram.com/kamali_beauty_parlour_" target="_blank" rel="noopener noreferrer" title="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://wa.me/918870299548" target="_blank" rel="noopener noreferrer" title="WhatsApp">
                  <i className="fab fa-whatsapp"></i>
                </a>
                <a href="tel:9486336390" title="Phone">
                  <i className="fas fa-phone-alt"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 <span>Kamali Beauty Parlour &amp; Academy</span>. All Rights Reserved.</p>
        </div>
      </footer>

      {/* ===== FLOATING WHATSAPP ===== */}
      <a
        href="https://wa.me/918870299548"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </>
  );
}
