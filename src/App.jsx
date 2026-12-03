import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, ChevronDown, Minus, Plus, Menu as MenuIcon, Search,
  ShoppingBag, Star, MapPin, Phone, Clock3, X, Bike, Store, MessageCircle
} from 'lucide-react'
import { menuCategories, menuItems } from './menuData'
import './App.css'
const currentYear = new Date().getFullYear()
const heroContentVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
}
const heroItemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.58, ease: 'easeOut' } },
}
const unavailableImage = (event) => {
  event.currentTarget.onerror = null
  event.currentTarget.src = '/food-image-unavailable.svg'
  event.currentTarget.alt = 'Product photo unavailable'
}

function formatPrice(price) {
  return `£${price.toFixed(2)}`
}

const categoryIcons = {
  BURGERS: '🍔',
  'PERI PERI CHICKEN': '🍗',
  'PERI PERI BOX MEALS': '🍱',
  'MEAL DEALS': '🍱',
  'CHICKEN STRIPS': '🍗',
  'SPICY WINGS': '🍗',
  'PERI PERI PLATTERS': '🍽️',
  'KIDS MEALS': '🧒',
  'SIDE ORDERS': '🍟',
  'DONER SPECIALS': '🥙',
  DIPS: '🥫',
  'FULL HOUSE': '🎉',
  'FRIED CHICKEN': '🍗',
  PIZZAS: '🍕',
  DRINKS: '🥤',
  'DOUBLE PIZZA OFFERS': '🍕',
  'PERI PERI BURGERS, WRAPS & PITAS': '🌯',
  'DESSERTS & ICE CREAM': '🍨',
  BUCKETS: '🪣',
  'SPECIAL OFFERS': '⭐',
  MILKSHAKES: '🥤',
  'DELICIOUS COMBO BUCKETS': '🍱',
  'PERI PERI SALADS': '🥗',
  WRAPS: '🌯',
  'BBQ WINGS': '🍗',
  'SPECIAL WINGS DEAL': '🍗',
  'BONELESS BUCKET': '🍗',
}

export default function App() {
  const reduceMotion = useReducedMotion()
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('tdc-cart-v2')) || [] } catch { return [] }
  })
  const [cartOpen, setCartOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [modalQuantity, setModalQuantity] = useState(1)
  const [activeCategory, setActiveCategory] = useState(menuCategories[0])
  const [showAllMenu, setShowAllMenu] = useState(false)
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [orderMode, setOrderMode] = useState('Delivery')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    localStorage.setItem('tdc-cart-v2', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const filteredItems = useMemo(() => menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.description.toLowerCase().includes(search.toLowerCase())
    if (search) return matchesSearch
    return item.category === activeCategory
  }), [activeCategory, search])
  const visibleItems = showAllMenu ? filteredItems : filteredItems.slice(0, 12)

  const addToCart = (item, quantity = 1) => {
    setCart((current) => {
      const found = current.find((entry) => entry.id === item.id)
      if (found) return current.map((entry) => entry.id === item.id ? { ...entry, quantity: entry.quantity + quantity } : entry)
      return [...current, { ...item, quantity }]
    })
  }

  const updateQuantity = (id, delta) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0))
  }

  const scrollToMenu = (category) => {
    if (category) setActiveCategory(category)
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>GET 10% OFF</span>
        <b>Use code: DIXIE10</b>
      </div>

      <header className={`header ${scrolled ? 'header-solid' : ''}`}>
        <motion.a
          className="brand"
          href="#"
          aria-label="Top Dixie Chicken home"
          initial={reduceMotion ? false : { opacity: 0, x: -18 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <motion.img
            src="/logo.png"
            alt="Top Dixie Chicken"
            animate={reduceMotion ? undefined : { rotate: [0, -3, 3, 0], scale: [1, 1.04, 1] }}
            transition={{ duration: 1.8, delay: 0.7, repeat: Infinity, repeatDelay: 4.5 }}
          />
          <span>TOP DIXIE<br /><b>CHICKEN</b></span>
        </motion.a>
        <nav className={`nav ${mobileOpen ? 'nav-open' : ''}`} aria-label="Primary navigation">
          <a href="#" onClick={() => setMobileOpen(false)}>Home</a>
          <a href="#menu" onClick={() => setMobileOpen(false)}>Menu</a>
          <a href="#deals" onClick={() => setMobileOpen(false)}>Deals</a>
          <a href="#story" onClick={() => setMobileOpen(false)}>About Us</a>
          <a href="#location" onClick={() => setMobileOpen(false)}>Locations</a>
          <a href="#location" onClick={() => setMobileOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <button className="cart-button" aria-label={`Cart with ${cartCount} items`} onClick={() => setCartOpen(true)}>
            <ShoppingBag size={20} /><span>{cartCount}</span>
          </button>
          <motion.a
            className="order-button order-pulse"
            href="https://www.topdixiechicken.com/"
            target="_blank"
            rel="noreferrer"
            animate={reduceMotion ? undefined : { y: [0, -3, 0], scale: [1, 1.04, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
            whileHover={reduceMotion ? undefined : { scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.96 }}
          >
            Order Now
          </motion.a>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMobileOpen((value) => !value)}>
            {mobileOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-backdrop"></div>
          <div className="hero-food" aria-hidden="true">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/menu/photo-1568901346375-23c9450c58cd.jpg"
            >
              <source src="/video/herosection.mp4" type="video/mp4" />
            </video>
          </div>
          <motion.div className="hero-content" variants={heroContentVariants} initial={reduceMotion ? 'visible' : 'hidden'} animate="visible">
            <motion.div className="eyebrow" variants={heroItemVariants}>FRESH & CRISPY</motion.div>
            <motion.h1 variants={heroItemVariants}>BIG FLAVOUR.<br /><span>SERIOUS CRAVINGS.</span></motion.h1>
            <motion.p variants={heroItemVariants}>Your favourite chicken, burgers and more. Made for your cravings.</motion.p>
            <motion.div className="hero-buttons" variants={heroItemVariants}>
              <motion.a
                className="button button-primary order-pulse"
                href="https://www.topdixiechicken.com/"
                target="_blank"
                rel="noreferrer"
                animate={reduceMotion ? undefined : { scale: [1, 1.035, 1] }}
                transition={{ duration: 1.45, repeat: Infinity, repeatDelay: 0.9, ease: 'easeInOut' }}
                whileHover={reduceMotion ? undefined : { scale: 1.06, y: -4 }}
                whileTap={{ scale: 0.96 }}
              >
                ORDER NOW <ArrowRight size={19} />
              </motion.a>
              <button className="button button-outline" onClick={() => scrollToMenu()}>EXPLORE MENU</button>
            </motion.div>
            <motion.div className="offer-chip" variants={heroItemVariants}><Star size={15} fill="currentColor" /> GET 10% OFF · USE CODE DIXIE10</motion.div>
          </motion.div>
          <div className="delivery-badge"><span>ORDER FOR</span><strong>DELIVERY<br />OR PICKUP</strong></div>
          <a className="scroll-cue" href="#categories" aria-label="Scroll to categories"><span></span></a>
        </section>

        <section className="menu-section section" id="menu">
          <div className="menu-heading">
            <div><span className="kicker">OUR MENU</span><h2>CHOOSE YOUR CRAVING</h2></div>
            <div className="search-box"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search menu" aria-label="Search menu" /></div>
          </div>
          <div className="category-strip" id="categories" aria-label="Menu categories">
            {menuCategories.map((category) => (
              <button key={category} className={`category-pill ${activeCategory === category && !search ? 'active' : ''}`} onClick={() => { setActiveCategory(category); setSearch(''); setShowAllMenu(false) }}>
                <span aria-hidden="true">{categoryIcons[category] || '🍽️'}</span><b>{category}</b>
              </button>
            ))}
          </div>
          <motion.div className="product-grid" layout>
            <AnimatePresence>
              {visibleItems.map((item) => (
                <motion.article className="product-card" key={item.id} layout initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .96 }}>
                  <button className="product-image" onClick={() => { setSelected(item); setModalQuantity(1) }} aria-label={`View ${item.name}`}>
                    {item.badge && <span className="product-badge">{item.badge}</span>}
                    <span className="image-note-badge">Sample photo</span>
                    <img src={item.image} alt={item.name} loading="lazy" onError={unavailableImage} />
                  </button>
                  <div className="product-copy">
                    <div className="product-title"><h3>{item.name}</h3><strong>{formatPrice(item.price)}</strong></div>
                    <p>{item.description}</p>
                    <div className="product-actions">
                      <button className="quick-view" onClick={() => { setSelected(item); setModalQuantity(1) }}>Quick view</button>
                      <button className="add-button" onClick={() => addToCart(item)} aria-label={`Add ${item.name} to cart`}><Plus size={18} /> Add</button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
          {filteredItems.length > 12 && (
            <button className="menu-more" onClick={() => setShowAllMenu((value) => !value)}>{showAllMenu ? 'Show fewer items' : 'Show more favourites'} <ChevronDown size={16} className={showAllMenu ? 'turned' : ''} /></button>
          )}
          {filteredItems.length === 0 && (
            <div className="menu-empty">
              <h3>{search ? 'No matching menu items' : `Browse ${activeCategory.toLowerCase()} on our live menu`}</h3>
              <p>{search ? 'Try another search, or explore the full live menu from Flipdish.' : `This preview does not have a verified ${activeCategory.toLowerCase()} item list. Check the live ordering menu for current options.`}</p>
              <a className="button button-primary" href="https://www.topdixiechicken.com/" target="_blank" rel="noreferrer">OPEN LIVE MENU <ArrowRight size={17} /></a>
            </div>
          )}
        </section>

        <section className="combo-section section" id="deals">
          <div className="combo-banner">
            <motion.div
              className="combo-copy"
              initial={reduceMotion ? false : { opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
            >
              <motion.span
                className="kicker"
                animate={reduceMotion ? undefined : { scale: [1, 1.06, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.8 }}
              >
                A LITTLE EXTRA FLAVOUR
              </motion.span>
              <motion.h2
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.58, delay: 0.12 }}
              >
                10% OFF<br />YOUR ORDER
              </motion.h2>
              <motion.p
                initial={reduceMotion ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: 0.24 }}
              >
                Use code <b>DIXIE10</b> when ordering through our official online ordering site.
              </motion.p>
              <motion.a
                className="button button-yellow"
                href="https://www.topdixiechicken.com/"
                target="_blank"
                rel="noreferrer"
                whileHover={reduceMotion ? undefined : { scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
              >
                ORDER ONLINE <ArrowRight size={18} />
              </motion.a>
            </motion.div>
            <div className="deal-video">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/menu/photo-1626082927389-6cd097cdc6ec.jpg"
              >
                <source src="/video/deal-section.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </section>

        <section className="story-section section" id="story">
          <motion.div
            className="story-image"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, x: -24 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/menu/photo-1626082927389-6cd097cdc6ec.jpg"
              aria-label="Top Dixie Chicken food preparation"
            >
              <source src="/video/about-section.mp4" type="video/mp4" />
            </video>
          </motion.div>
          <motion.div className="story-copy" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="kicker">TOP DIXIE CHICKEN</span>
            <h2>MADE FOR THE<br />MOMENTS YOU CRAVE.</h2>
            <p>Big burgers, crispy chicken and satisfying meal boxes—all brought together for the hungry moments that need more flavour.</p>
            <p>Find us at 59 Gold Street in Northampton for collection or delivery.</p>
            <a className="text-link" href="#location">Plan your visit <ArrowRight size={17} /></a>
          </motion.div>
        </section>

        <section className="reviews-section section" aria-labelledby="reviews-heading">
          <div className="reviews-heading">
            <span className="kicker">LOCAL FEEDBACK</span>
            <h2 id="reviews-heading">READ CUSTOMER REVIEWS</h2>
          </div>
          <div className="review-grid">
            <a className="review-card" href="https://www.google.com/search?q=Top+Dixie+Chicken+Northampton" target="_blank" rel="noreferrer">
              <strong>Google Reviews</strong>
              <span>Read customer feedback on Google</span>
              <span className="review-arrow"><ArrowRight size={20} /></span>
            </a>
            <a className="review-card" href="https://www.google.com/maps/search/Top+Dixie+Chicken+Northampton" target="_blank" rel="noreferrer">
              <strong>View on Google Maps</strong>
              <span>See photos, directions and latest reviews</span>
              <span className="review-arrow"><ArrowRight size={20} /></span>
            </a>
          </div>
        </section>

        <section className="location-section section" id="location">
          <div className="location-card">
            <div className="location-copy">
              <span className="kicker">COME HUNGRY</span>
              <h2>Find Top Dixie Chicken</h2>
              <div className="detail-row"><MapPin /><div><b>Address</b><p>59 Gold Street, Northampton NN1 1RA</p></div></div>
              <div className="detail-row"><Phone /><div><b>Phone</b><a href="tel:+441604913664">+44 1604 913664</a></div></div>
              <div className="detail-row"><Clock3 /><div><b>Opening hours</b><p>Mon–Thu: 2PM–5AM<br />Fri–Sat: 2PM–5:30AM<br />Sun: 4PM–5AM</p></div></div>
              <a className="button button-primary" href="https://www.google.com/maps/dir/?api=1&destination=59+Gold+Street,+Northampton+NN1+1RA" target="_blank" rel="noreferrer">GET DIRECTIONS <ArrowRight size={18} /></a>
            </div>
            <div className="map-frame"><iframe title="Top Dixie Chicken location" src="https://www.google.com/maps?q=59%20Gold%20Street,%20Northampton%20NN1%201RA&output=embed" loading="lazy"></iframe></div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div className="footer-brand"><img src="/logo.png" alt="Top Dixie Chicken" /><p>Bold flavour, satisfying meals and favourites for every craving.</p></div>
          <div><h3>Explore</h3><a href="#">Home</a><a href="#menu">Menu</a><a href="#deals">Deals</a><a href="#story">About Us</a><a href="#location">Locations & Contact</a></div>
          <div><h3>Visit</h3><p>59 Gold Street<br />Northampton NN1 1RA</p><a href="tel:+441604913664">+44 1604 913664</a></div>
          <div><h3>Order online</h3><a href="https://www.topdixiechicken.com/" target="_blank" rel="noreferrer">Delivery or Collection</a><a href="https://www.topdixiechicken.com/terms" target="_blank" rel="noreferrer">Terms & Conditions</a><a href="https://www.topdixiechicken.com/privacy" target="_blank" rel="noreferrer">Privacy Policy</a><a href="https://www.topdixiechicken.com/cookiepolicy" target="_blank" rel="noreferrer">Cookie Policy</a></div>
        </div>
        <div className="footer-bottom"><span>© {currentYear} Top Dixie Chicken</span><span>Online ordering powered by Flipdish</span></div>
      </footer>

      <AnimatePresence>
        {selected && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setSelected(null)}>
            <motion.div className="product-modal" role="dialog" aria-modal="true" aria-label={selected.name} initial={{ opacity: 0, y: 30, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} onMouseDown={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><X /></button>
              <img src={selected.image} alt={selected.name} onError={unavailableImage} />
              <div className="modal-copy">
                <span className="kicker">{selected.category}</span>
                <h2>{selected.name}</h2>
                <p>{selected.description || 'Available from the Top Dixie Chicken menu.'}</p>
                {selected.imageNote && <small className="image-note">Matching product photo — verify with the restaurant.</small>}
                <div className="modal-price">
                  <strong>{formatPrice(selected.price * modalQuantity)}</strong>
                  <div className="modal-quantity" aria-label="Quantity">
                    <button onClick={() => setModalQuantity((quantity) => Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
                    <span>{modalQuantity}</span>
                    <button onClick={() => setModalQuantity((quantity) => quantity + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
                  </div>
                  <button className="add-button" onClick={() => { addToCart(selected, modalQuantity); setSelected(null); setCartOpen(true) }}><Plus size={18} /> Add to cart</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} />
            <motion.aside className="cart-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 280 }} aria-label="Shopping cart">
              <div className="drawer-header"><div><span>Your order</span><h2>{cartCount} {cartCount === 1 ? 'item' : 'items'}</h2></div><button onClick={() => setCartOpen(false)} aria-label="Close cart"><X /></button></div>
              {cart.length === 0 ? (
                <div className="empty-cart"><ShoppingBag size={42} /><h3>Your cart is empty</h3><p>Add a favourite and make it a meal.</p><button className="button button-primary" onClick={() => { setCartOpen(false); scrollToMenu() }}>Browse menu</button></div>
              ) : (
                <>
                  <div className="order-mode"><button className={orderMode === 'Delivery' ? 'active' : ''} onClick={() => setOrderMode('Delivery')}><Bike size={17} /> Delivery</button><button className={orderMode === 'Collection' ? 'active' : ''} onClick={() => setOrderMode('Collection')}><Store size={17} /> Collection</button></div>
                  <div className="cart-items">
                    {cart.map((item) => (
                      <div className="cart-item" key={item.id}>
                        <img src={item.image} alt="" onError={unavailableImage} />
                        <div>
                          <h3>{item.name}</h3>
                          <strong>{formatPrice(item.price)}</strong>
                          <div className="quantity">
                            <button onClick={() => updateQuantity(item.id, -1)} aria-label={`Decrease ${item.name}`}><Minus size={14} /></button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} aria-label={`Increase ${item.name}`}><Plus size={14} /></button>
                          </div>
                        </div>
                        <button className="remove-cart-item" onClick={() => setCart((current) => current.filter((entry) => entry.id !== item.id))} aria-label={`Remove ${item.name}`}><X size={16} /></button>
                      </div>
                    ))}
                  </div>
                  <div className="cart-footer"><div className="subtotal"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><a className="button button-primary checkout-button" href="https://www.topdixiechicken.com/" target="_blank" rel="noreferrer">ORDER ON FLIPDISH <ArrowRight size={18} /></a><small>This preview cart does not transfer to Flipdish. Re-add your items on the live ordering site to complete your order.</small></div>
                </>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <a
        className="whatsapp-button"
        href="https://wa.me/441604913664?text=Hi%20Top%20Dixie%20Chicken%2C%20I%20have%20a%20question."
        target="_blank"
        rel="noreferrer"
        aria-label="Message Top Dixie Chicken on WhatsApp"
      >
        <MessageCircle size={21} />
        <span>WhatsApp us</span>
      </a>

      <nav className="mobile-order-bar" aria-label="Quick actions">
        <button onClick={() => scrollToMenu()}><MenuIcon size={19} /><span>Menu</span></button>
        <button className="mobile-cart" onClick={() => setCartOpen(true)}><ShoppingBag size={19} /><span>Cart</span><b>{cartCount}</b></button>
        <motion.a
          className="order-pulse"
          href="https://www.topdixiechicken.com/"
          target="_blank"
          rel="noreferrer"
          animate={reduceMotion ? undefined : { scale: [1, 1.035, 1] }}
          transition={{ duration: 1.35, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }}
          whileTap={{ scale: 0.94 }}
        >
          Order now
        </motion.a>
      </nav>
    </div>
  )
}
