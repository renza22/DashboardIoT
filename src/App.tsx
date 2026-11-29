import { useState, type FormEvent, type ReactNode } from 'react'

type IconName = 'compass' | 'mapPin' | 'calendar' | 'users' | 'search' | 'arrow' | 'star' | 'clock' | 'spark' | 'shield' | 'check' | 'close' | 'menu' | 'ticket' | 'phone' | 'mail' | 'mountain' | 'sun' | 'camera' | 'heart' | 'chat' | 'chevronRight' | 'arrowUpRight' | 'plus' | 'minus' | 'map' | 'plane' | 'play' | 'wallet' | 'globe'

type TourPackage = { id: string; title: string; destination: string; duration: string; price: number; image: string; tag: string; highlights: string[] }
type Destination = { name: string; region: string; category: string; image: string; note: string; packageId: string }
type Experience = { title: string; description: string; image: string; packageId: string }
type Booking = { code: string; packageId: string; packageTitle: string; destination: string; date: string; travelers: number; name: string; contact: string; total: number; status: 'Pending confirmation' | 'Confirmed' | 'Completed'; createdAt: string }

const iconPaths: Record<IconName, ReactNode> = {
  compass: <><circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.5 5.1-5.1 2.5 2.5-5.1 5.1-2.5Z"/></>,
  mapPin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  spark: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></>,
  shield: <><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  ticket: <><path d="M2 9a3 3 0 0 0 0 6v4h20v-4a3 3 0 0 1 0-6V5H2v4Z"/><path d="M13 5v2m0 4v2m0 4v2"/></>,
  phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 1.8L7.7 9.6a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.8-.6l2.8.5a2 2 0 0 1 1.7 2.7Z"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  mountain: <><path d="m3 20 7-13 4 7 2-3 5 9H3Z"/><path d="m8 11 2 2 2-2"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2m10-10h-2M4 12H2m17.1-7.1-1.4 1.4M6.3 17.7l-1.4 1.4m14.2 0-1.4-1.4M6.3 6.3 4.9 4.9"/></>,
  camera: <><path d="M14 5h-4l-2 2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4l-2-2Z"/><circle cx="12" cy="13" r="3"/></>,
  heart: <path d="M20.8 8.8c0 5.5-8.8 11-8.8 11S3.2 14.3 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"/>,
  chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></>,
  chevronRight: <path d="m9 18 6-6-6-6"/>,
  arrowUpRight: <><path d="M7 17 17 7M7 7h10v10"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  minus: <path d="M5 12h14"/>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/></>,
  plane: <><path d="m2 16 20-5-6-2-3-7-2 1 1 7-6 2-3-3-2 1 2 4-2 2 1 1Z"/></>,
  play: <><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4V8Z"/></>,
  wallet: <><rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18m-5 5h2"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18"/></>,
}

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return <svg className={'icon ' + className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>
}

const destinations: Destination[] = [
  { name: 'Amalfi Coast', region: 'Italy', category: 'Coastal escapes', image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1100&q=88', note: 'Cliffside villages, slow lunches and the Mediterranean.', packageId: 'amalfi' },
  { name: 'Bali', region: 'Indonesia', category: 'Island living', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=88', note: 'Temple mornings, green valleys and warm ocean air.', packageId: 'bali' },
  { name: 'Petra', region: 'Jordan', category: 'Ancient wonders', image: 'https://images.unsplash.com/photo-1579606032821-4e6161c81bd3?auto=format&fit=crop&w=900&q=88', note: 'Rose-red canyons and stories carved in stone.', packageId: 'petra' },
  { name: 'Banff', region: 'Canada', category: 'Wild horizons', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=88', note: 'Alpine lakes, mountain trails and crisp air.', packageId: 'banff' },
  { name: 'Phuket', region: 'Thailand', category: 'Island time', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=88', note: 'Longtail boats, limestone islands and slow sunsets.', packageId: 'phuket' },
]
const packages: TourPackage[] = [
  { id: 'amalfi', title: 'The Amalfi Coast, unhurried', destination: 'Amalfi Coast', duration: '5 days · 4 nights', price: 18900000, image: destinations[0].image, tag: 'Slow escape', highlights: ['Coastal villages and hidden coves', 'Boutique stay with breakfast', 'Private local host'] },
  { id: 'bali', title: 'A softer side of Bali', destination: 'Bali', duration: '5 days · 4 nights', price: 7200000, image: destinations[1].image, tag: 'Island living', highlights: ['Ubud and the rice terraces', 'Sunset by the coast', 'Boutique stay with breakfast'] },
  { id: 'petra', title: 'Petra, beyond the Treasury', destination: 'Petra', duration: '4 days · 3 nights', price: 14600000, image: destinations[2].image, tag: 'Culture close-up', highlights: ['Petra by candlelight', 'Wadi Rum desert camp', 'Private local guide'] },
  { id: 'banff', title: 'A wild week in Banff', destination: 'Banff', duration: '6 days · 5 nights', price: 22400000, image: destinations[3].image, tag: 'Wild horizons', highlights: ['Lake Louise and Moraine Lake', 'Small-group mountain hikes', 'Cabin stay in the Rockies'] },
  { id: 'phuket', title: 'Phuket, island by island', destination: 'Phuket', duration: '5 days · 4 nights', price: 9800000, image: destinations[4].image, tag: 'Island time', highlights: ['Longtail boat island day', 'Old Town food walk', 'Beachside boutique stay'] },
]

const experiences: Experience[] = [
  { title: 'Slow escapes', description: 'Unwind in beautiful, meaningful places at your own pace.', image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1100&q=88', packageId: 'amalfi' },
  { title: 'Wild horizons', description: 'Chase nature, adventure and unforgettable views.', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=88', packageId: 'banff' },
  { title: 'Culture close-up', description: 'Meet people, traditions and stories that stay with you.', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=88', packageId: 'petra' },
]

const currency = (amount: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount)
const dateInputValue = (date: Date) => new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
const today = () => dateInputValue(new Date())
const dateInTwoWeeks = () => {
  const departure = new Date()
  departure.setDate(departure.getDate() + 14)
  return dateInputValue(departure)
}

function readBookings(): Booking[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(window.localStorage.getItem('trodeo-bookings-v1') || '[]') as Booking[]
  } catch {
    return []
  }
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [destinationFilter, setDestinationFilter] = useState('All destinations')
  const [searchTab, setSearchTab] = useState<'destinations' | 'experiences' | 'dates' | 'travelers'>('destinations')
  const [searchDate, setSearchDate] = useState(dateInTwoWeeks)
  const [searchTravelers, setSearchTravelers] = useState('2')
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null)
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null)
  const [bookingDate, setBookingDate] = useState(today)
  const [bookingTravelers, setBookingTravelers] = useState('2')
  const [bookings, setBookings] = useState<Booking[]>(readBookings)
  const [trackCode, setTrackCode] = useState('')
  const [trackResult, setTrackResult] = useState<Booking | null>(null)
  const [trackSearched, setTrackSearched] = useState(false)
  const [searchNotice, setSearchNotice] = useState('')

  const visibleDestinations = destinationFilter === 'All destinations'
    ? destinations
    : destinations.filter((item) => item.name === destinationFilter)

  const startBooking = (item: TourPackage) => {
    setSelectedPackage(item)
    setSuccessBooking(null)
    setBookingDate(searchDate >= today() ? searchDate : today())
    setBookingTravelers(searchTravelers)
  }

  const closeBooking = () => {
    setSelectedPackage(null)
    setSuccessBooking(null)
  }

  const focusSearch = (tab: typeof searchTab, elementId: string) => {
    setSearchTab(tab)
    window.setTimeout(() => document.getElementById(elementId)?.focus(), 0)
  }

  const submitTripSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const destination = String(form.get('destination') || 'All destinations')
    setDestinationFilter(destination)
    setSearchDate(String(form.get('departure') || dateInTwoWeeks()))
    setSearchTravelers(String(form.get('travelers') || '2'))
    setSearchNotice(destination === 'All destinations' ? 'A few places to get your story started.' : 'A little inspiration for ' + destination + '.')
    document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })
  }

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!selectedPackage) return
    const form = new FormData(event.currentTarget)
    const travelers = Math.max(1, Number(form.get('travelers')) || 1)
    const booking: Booking = {
      code: 'TRD-' + Math.random().toString(36).slice(2, 5).toUpperCase() + '-' + Date.now().toString().slice(-5),
      packageId: selectedPackage.id,
      packageTitle: selectedPackage.title,
      destination: selectedPackage.destination,
      date: String(form.get('date')),
      travelers,
      name: String(form.get('name')).trim(),
      contact: String(form.get('contact')).trim(),
      total: selectedPackage.price * travelers,
      status: 'Pending confirmation',
      createdAt: new Date().toISOString(),
    }
    const updatedBookings = [booking, ...bookings]
    setBookings(updatedBookings)
    window.localStorage.setItem('trodeo-bookings-v1', JSON.stringify(updatedBookings))
    setSuccessBooking(booking)
  }

  const searchBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const match = bookings.find((item) => item.code.toLowerCase() === trackCode.trim().toLowerCase()) || null
    setTrackResult(match)
    setTrackSearched(true)
  }

  const jumpToTracking = (booking: Booking) => {
    setTrackCode(booking.code)
    setTrackResult(booking)
    setTrackSearched(true)
    closeBooking()
    window.setTimeout(() => document.getElementById('manage-booking')?.scrollIntoView({ behavior: 'smooth' }), 50)
  }

  const bookDestination = (destination: Destination) => {
    const tour = packages.find((item) => item.id === destination.packageId)
    if (tour) startBooking(tour)
  }

  const selectedTour = (id: string) => packages.find((item) => item.id === id) || packages[0]

  return (
    <div className="travel-site">
      <main>
        <section className="hero-section" id="home">
          <img className="hero-image" src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=2200&q=92" alt="" fetchPriority="high"/>
          <div className="hero-tint"/>
          <header className="site-header">
            <a className="brand" href="#home" aria-label="Trodeo home"><span className="brand-mark"><Icon name="spark"/></span><span className="brand-name">TRODEO</span></a>
            <nav className={mobileMenuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
              <a href="#destinations" onClick={() => setMobileMenuOpen(false)}>Destinations</a>
              <a href="#experiences" onClick={() => setMobileMenuOpen(false)}>Experiences</a>
              <a href="#story" onClick={() => setMobileMenuOpen(false)}>Our Story</a>
              <a href="#journal" onClick={() => setMobileMenuOpen(false)}>Journal</a>
            </nav>
            <button className="header-search" aria-label="Focus destination search" onClick={() => focusSearch('destinations', 'trip-destination')}><Icon name="search"/></button>
            <a className="button header-cta" href="#trip-search">Plan Your Trip <Icon name="arrow"/></a>
            <button className="menu-toggle" aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}><Icon name={mobileMenuOpen ? 'close' : 'menu'}/></button>
          </header>

          <div className="hero-content">
            <div className="hero-copy">
              <p className="hero-eyebrow"><span/>TRAVEL BEYOND ORDINARY</p>
              <h1>THE WORLD,<br/><em>WIDER.</em></h1>
              <p className="hero-description">Journeys shaped around the<br className="desktop-break"/> way you want to feel.</p>
              <div className="hero-benefits">
                <span><Icon name="compass"/>Iconic<br/>Destinations</span>
                <span><Icon name="users"/>Authentic<br/>Experiences</span>
                <span><Icon name="heart"/>Thoughtful<br/>Planning</span>
              </div>
              <a className="hero-scroll" href="#destinations"><span>SCROLL<br/>TO EXPLORE</span><i><Icon name="arrow"/></i></a>
            </div>
            <div className="hero-script">Good People<br/><em>Brighter Places</em></div>
            <svg className="hero-flight" viewBox="0 0 180 90" aria-hidden="true"><path d="M5 76C55 78 47 20 105 27S150 57 165 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 5"/><path d="m147 11 18-7-5 19-4-8-9-4Z" fill="currentColor"/></svg>
            <div className="hero-side-copy">MORE THAN TRAVEL<br/><strong>REAL CONNECTIONS</strong></div>
          </div>

          <form className="trip-search" id="trip-search" onSubmit={submitTripSearch}>
            <div className="search-tabs" role="tablist" aria-label="Choose a trip detail">
              <button className={searchTab === 'destinations' ? 'active' : ''} type="button" onClick={() => focusSearch('destinations', 'trip-destination')}><Icon name="mapPin"/> Destinations</button>
              <button className={searchTab === 'experiences' ? 'active' : ''} type="button" onClick={() => focusSearch('experiences', 'trip-destination')}><Icon name="spark"/> Experiences</button>
              <button className={searchTab === 'dates' ? 'active' : ''} type="button" onClick={() => focusSearch('dates', 'trip-date')}><Icon name="calendar"/> Dates</button>
              <button className={searchTab === 'travelers' ? 'active' : ''} type="button" onClick={() => focusSearch('travelers', 'trip-travelers')}><Icon name="users"/> Travelers</button>
            </div>
            <div className="search-fields">
              <label className="search-field"><Icon name="mapPin"/><select id="trip-destination" name="destination" value={destinationFilter} onChange={(event) => setDestinationFilter(event.target.value)}><option>All destinations</option>{destinations.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
              <label className="search-field"><Icon name="calendar"/><input id="trip-date" name="departure" type="date" min={today()} value={searchDate} onChange={(event) => setSearchDate(event.target.value)}/></label>
              <label className="search-field"><Icon name="users"/><select id="trip-travelers" name="travelers" value={searchTravelers} onChange={(event) => setSearchTravelers(event.target.value)}><option value="1">1 Traveler</option><option value="2">2 Travelers</option><option value="3">3 Travelers</option><option value="4">4 Travelers</option><option value="5">5 Travelers</option><option value="6">6 Travelers</option></select></label>
              <button className="search-submit" type="submit" aria-label="Search journeys"><Icon name="search"/></button>
            </div>
          </form>
        </section>

        <section className="section destinations-section" id="destinations">
          <div className="featured-layout">
            <div className="featured-intro">
              <p className="section-kicker"><span/> FEATURED DESTINATIONS</p>
              <h2>Extraordinary<br/>Places, Real Stories.</h2>
              <p>From sun-soaked coasts to misty mountains, vibrant cities to timeless traditions — explore a world of destinations designed to inspire a richer way of traveling.</p>
              {searchNotice && <div className="search-notice">{searchNotice}<button onClick={() => { setDestinationFilter('All destinations'); setSearchNotice('') }}>View all</button></div>}
              <button className="outline-link" onClick={() => { setDestinationFilter('All destinations'); setSearchNotice('') }}>Explore All Destinations <Icon name="arrow"/></button>
            </div>
            <div className="destination-grid">{visibleDestinations.map((item, index) => <button className={'destination-card destination-card-' + (index + 1)} key={item.name} onClick={() => bookDestination(item)}>
              <img src={item.image} alt={item.name + ', ' + item.region} loading="lazy"/><span className="destination-shade"/><span className="destination-content"><span className="destination-title"><Icon name="mapPin"/><strong>{item.name}</strong></span><small>{item.region.toUpperCase()}</small></span><span className="destination-hover">{item.note}<i><Icon name="arrowUpRight"/></i></span>
            </button>)}</div>
          </div>
        </section>

        <section className="section experiences-section" id="experiences">
          <div className="section-heading experience-heading"><div><p className="section-kicker"><span/> CURATED EXPERIENCES</p><h2>Not just places.<br/>Perspectives.</h2></div><div className="experience-intro"><p>Travel is more than a destination.<br/>It’s a different way of seeing the world — and yourself.</p><a className="outline-link" href="#story">View All Experiences <Icon name="arrow"/></a></div></div>
          <div className="experience-grid">{experiences.map((item) => <button className="experience-card" key={item.title} onClick={() => startBooking(selectedTour(item.packageId))}><img src={item.image} alt={item.title} loading="lazy"/><span className="experience-shade"/><span className="experience-copy"><strong>{item.title}</strong><small>{item.description}</small></span><span className="experience-arrow"><Icon name="arrow"/></span></button>)}</div>
        </section>
        <section className="editorial-section" id="story">
          <div className="editorial-copy"><p className="section-kicker"><span/> FEATURE STORY</p><h2>Take the<br/>scenic route.</h2><p>Some of the best stories aren’t found at the destination, but in the journey itself. Discover iconic train routes, coastal drives and hidden paths that turn travel time into unforgettable time.</p><button className="outline-link" onClick={() => startBooking(selectedTour('banff'))}>Explore Scenic Journeys <Icon name="arrow"/></button></div>
          <div className="route-visual"><img src="https://images.unsplash.com/photo-1568607601585-53706badcc53?auto=format&fit=crop&w=1500&q=88" alt="Scenic train crossing a mountain landscape" loading="lazy"/><div className="route-wash"/><svg className="route-path" viewBox="0 0 600 240" aria-hidden="true"><path d="M35 173C120 197 115 119 210 142S293 192 370 132s106-39 190-95" fill="none" stroke="#eb542d" strokeWidth="3" strokeDasharray="7 7"/></svg><span className="route-script">Different<br/><em>Routes</em><br/>Brighter<br/>Stories</span><span className="route-label route-label-1"><i/>Mountains</span><span className="route-label route-label-2"><i/>Rivers</span><span className="route-label route-label-3"><i/>Small Towns</span><span className="route-label route-label-4"><i/>New Perspectives</span></div>
        </section>

        <section className="traveler-stories" id="journal">
          <div className="traveler-heading"><p className="section-kicker"><span/> TRAVELERS’ STORIES</p><h2>Real people.<br/>Meaningful journeys.</h2><div className="story-avatars"><span>AM</span><span>JR</span><span>SK</span><span>+</span><button aria-label="Previous story"><Icon name="arrow"/></button><button aria-label="Next story"><Icon name="arrow"/></button></div></div>
          <blockquote className="traveler-quote"><span className="quote-mark">“</span><div><p>The journey felt thoughtfully planned, but every day still had room for surprise. It was a different way to see the world.</p><footer><span className="quote-avatar">S</span><span><strong>A note from the road</strong><small>Traveled with Trodeo</small></span></footer></div></blockquote>
          <div className="story-values"><div><Icon name="globe"/><span>Global<br/>Destinations</span></div><div><Icon name="compass"/><span>Curated<br/>Experiences</span></div><div><Icon name="heart"/><span>Travelers<br/>Who Inspire Us</span></div></div>
        </section>

        <section className="closing-cta">
          <img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2000&q=88" alt="" loading="lazy"/><span className="closing-shade"/>
          <div className="closing-copy"><p className="section-kicker"><span/> LET’S PLAN TOGETHER</p><h2>Your next story<br/>starts here.</h2><p>Tell us what inspires you. We’ll craft a journey that fits your style, your pace and your purpose.</p><button className="button cta-button" onClick={() => startBooking(selectedTour('amalfi'))}>Design your journey <Icon name="arrow"/></button></div>
          <div className="closing-perks"><span><Icon name="map"/>Personalized<br/>Itineraries</span><span><Icon name="users"/>Expert<br/>Guidance</span><span><Icon name="shield"/>Support<br/>Every Step</span></div>
        </section>

        <section className="booking-section" id="manage-booking">
          <div className="booking-copy"><p className="section-kicker"><span/> YOUR JOURNEY, IN ONE PLACE</p><h2>Already planned<br/>a trip?</h2><p>Enter your booking code to see the latest status and your trip details.</p></div>
          <div className="tracking-card"><div className="tracking-icon"><Icon name="ticket"/></div><h3>Manage your booking</h3><p>Use the code from your booking confirmation.</p><form onSubmit={searchBooking}><label htmlFor="booking-code">Booking code</label><div className="tracking-input"><Icon name="ticket"/><input id="booking-code" value={trackCode} onChange={(event) => { setTrackCode(event.target.value); setTrackSearched(false); setTrackResult(null) }} placeholder="Example: TRD-ABC-12345" required/><button type="submit" aria-label="Search booking"><Icon name="arrow"/></button></div></form>
            {trackSearched && !trackResult && <div className="tracking-feedback tracking-error"><Icon name="search"/><span>We couldn’t find that code in this browser. Check the code and try again.</span></div>}
            {trackResult && <div className="tracking-result"><div className="result-top"><span><small>BOOKING CODE</small><strong>{trackResult.code}</strong></span><span className="status-pill"><i/>{trackResult.status}</span></div><div className="result-trip"><img src={(packages.find((item) => item.id === trackResult.packageId) || packages[0]).image} alt=""/><span><strong>{trackResult.packageTitle}</strong><small>{trackResult.destination} · {trackResult.travelers} travelers</small><small>Departure {new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(trackResult.date + 'T12:00:00'))}</small></span></div><div className="result-progress"><span className="progress-step active"><i><Icon name="check"/></i><small>Request<br/>received</small></span><span className="progress-line"/><span className="progress-step current"><i>2</i><small>Pending<br/>confirmation</small></span><span className="progress-line"/><span className="progress-step"><i>3</i><small>Journey<br/>ready</small></span></div><p className="result-total">Estimated total <strong>{currency(trackResult.total)}</strong></p></div>}
            <div className="tracking-help"><Icon name="chat"/><span>Need help? <a href="mailto:hello@trodeo.example">Talk to our travel team</a></span></div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="footer"><div className="footer-main"><div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark"><Icon name="spark"/></span><span className="brand-name">TRODEO</span></a><p>Travel beyond ordinary. Find the places, people and moments that stay with you.</p><a className="footer-email" href="mailto:hello@trodeo.example"><Icon name="mail"/> hello@trodeo.example</a></div><div className="footer-column"><strong>Explore</strong><a href="#destinations">Destinations</a><a href="#experiences">Experiences</a><a href="#story">Our story</a><a href="#journal">Journal</a></div><div className="footer-column"><strong>Plan</strong><a href="#trip-search">Plan your trip</a><a href="#manage-booking">Manage booking</a><a href="#destinations">Travel inspiration</a></div><div className="footer-news"><strong>A little inspiration, now and then.</strong><p>Thoughtful journeys and stories from the road.</p><a href="#trip-search">Start exploring <Icon name="arrow"/></a></div></div><div className="footer-bottom"><span>© 2026 Trodeo Travel</span><span>Made for the way you want to feel.</span><a href="#home">Back to top ↑</a></div></footer>

      {selectedPackage && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeBooking() }}><section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title"><button className="modal-close" onClick={closeBooking} aria-label="Close booking form"><Icon name="close"/></button>{successBooking ? <div className="booking-success"><div className="success-mark"><Icon name="check"/></div><p className="section-kicker"><span/> REQUEST RECEIVED</p><h2 id="booking-title">Your next story<br/>is taking shape.</h2><p>Your request for <strong>{successBooking.packageTitle}</strong> has been saved. Keep this code to check your trip status.</p><div className="success-code"><small>BOOKING CODE</small><strong>{successBooking.code}</strong></div><div className="success-summary"><span>{successBooking.travelers} travelers · {new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(successBooking.date + 'T12:00:00'))}</span><strong>{currency(successBooking.total)}</strong></div><button className="button cta-button success-track" onClick={() => jumpToTracking(successBooking)}>Manage booking <Icon name="arrow"/></button><button className="modal-text-button" onClick={closeBooking}>Keep exploring</button><small className="local-save-note">Demo bookings are saved in this browser. No payment is processed.</small></div> : <><div className="modal-image"><img src={selectedPackage.image} alt={selectedPackage.destination}/><span><Icon name="mapPin"/>{selectedPackage.destination}</span></div><div className="modal-content"><p className="section-kicker"><span/> START PLANNING</p><h2 id="booking-title">Design your journey</h2><p className="modal-subtitle">Share a few details and our team can help shape the trip.</p><div className="modal-package-summary"><div><strong>{selectedPackage.title}</strong><small><Icon name="clock"/>{selectedPackage.duration}</small></div><span>{currency(selectedPackage.price)}<small>/ traveler · estimate</small></span></div><form className="booking-form" onSubmit={submitBooking}><label>Full name<input name="name" autoComplete="name" placeholder="Name as shown on ID" required/></label><label>Email or WhatsApp<input name="contact" autoComplete="email" placeholder="Where we can reach you" required/></label><div className="form-row"><label>Departure date<input name="date" type="date" min={today()} value={bookingDate} onChange={(event) => setBookingDate(event.target.value)} required/></label><label>Travelers<select name="travelers" value={bookingTravelers} onChange={(event) => setBookingTravelers(event.target.value)}><option value="1">1 traveler</option><option value="2">2 travelers</option><option value="3">3 travelers</option><option value="4">4 travelers</option><option value="5">5 travelers</option><option value="6">6 travelers</option><option value="7">7 travelers</option><option value="8">8 travelers</option></select></label></div><div className="modal-total"><span>Estimated total</span><strong>{currency(selectedPackage.price * Number(bookingTravelers))}</strong></div><button className="button cta-button modal-submit" type="submit">Send trip request <Icon name="arrow"/></button><p className="form-disclaimer"><Icon name="shield"/> No payment is taken. We’ll confirm availability first.</p></form></div></>}</section></div>}
    </div>
  )
}

export default App
