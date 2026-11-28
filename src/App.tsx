import { useState, type FormEvent, type ReactNode } from 'react'

type IconName = 'compass' | 'mapPin' | 'calendar' | 'users' | 'search' | 'arrow' | 'star' | 'clock' | 'spark' | 'shield' | 'check' | 'close' | 'menu' | 'ticket' | 'phone' | 'mail' | 'mountain' | 'sun' | 'camera' | 'heart' | 'chat' | 'chevronRight' | 'arrowUpRight' | 'plus' | 'minus' | 'map' | 'plane' | 'play' | 'wallet' | 'globe'

type TourPackage = {
  id: string
  title: string
  destination: string
  duration: string
  price: number
  image: string
  tag: string
  highlights: string[]
}

type Destination = {
  name: string
  region: string
  tours: string
  image: string
  note: string
}

type Booking = {
  code: string
  packageId: string
  packageTitle: string
  destination: string
  date: string
  travelers: number
  name: string
  contact: string
  total: number
  status: 'Menunggu konfirmasi' | 'Terkonfirmasi' | 'Selesai'
  createdAt: string
}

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
  { name: 'Bali', region: 'Bali', tours: 'Pantai ? Budaya', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85', note: 'Pura, sawah terasering, dan senja di tepi laut.' },
  { name: 'Labuan Bajo', region: 'Nusa Tenggara Timur', tours: 'Island hopping', image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=900&q=85', note: 'Berlayar di antara pulau, lalu bertemu komodo.' },
  { name: 'Raja Ampat', region: 'Papua Barat Daya', tours: 'Wisata bahari', image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=900&q=85', note: 'Laguna biru dan dunia bawah laut yang menakjubkan.' },
  { name: 'Yogyakarta', region: 'Jawa Tengah', tours: 'Budaya ? Kuliner', image: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=900&q=85', note: 'Candi kuno, kuliner malam, dan seni yang hidup.' },
]

const packages: TourPackage[] = [
  { id: 'bali-slow', title: 'Bali, pelan-pelan saja', destination: 'Bali', duration: '4 hari 3 malam', price: 3850000, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85', tag: 'Paling diminati', highlights: ['Ubud & sawah Tegallalang', 'Sunset di Uluwatu', 'Hotel butik & sarapan'] },
  { id: 'komodo-sailing', title: 'Berlayar di Labuan Bajo', destination: 'Labuan Bajo', duration: '3 hari 2 malam', price: 4200000, image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1000&q=85', tag: 'Petualangan laut', highlights: ['Island hopping dengan kapal', 'Trekking Pulau Padar', 'Snorkeling & makan siang'] },
  { id: 'raja-ampat', title: 'Raja Ampat, surga timur', destination: 'Raja Ampat', duration: '5 hari 4 malam', price: 6750000, image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1000&q=85', tag: 'Pilihan editor', highlights: ['Piaynemo & Telaga Bintang', 'Homestay tepi pantai', 'Trip laut bersama pemandu'] },
  { id: 'jogja-culture', title: 'Jejak budaya Yogyakarta', destination: 'Yogyakarta', duration: '3 hari 2 malam', price: 2150000, image: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1000&q=85', tag: 'Budaya & kuliner', highlights: ['Borobudur saat pagi', 'Kampung wisata & batik', 'Jelajah rasa lokal'] },
]

const guides = [
  { id: 'waktu', icon: 'sun' as const, label: 'Rencanakan waktu berangkat', title: 'Kapan waktu terbaik untuk pergi?', copy: 'Sebelum memilih tanggal, cek musim, kondisi jalur, dan kalender acara lokal. Untuk destinasi alam, sisakan waktu cadangan supaya rencana tetap nyaman bila cuaca berubah.', detail: 'Tips: pilih tanggal fleksibel bila bisa, konfirmasi ulang jadwal kapal atau aktivitas luar ruang, dan tanyakan kondisi terkini kepada pemandu lokal sebelum berangkat.' },
  { id: 'persiapan', icon: 'camera' as const, label: 'Persiapan perjalanan', title: 'Bawa barang secukupnya', copy: 'Perjalanan terasa lebih ringan dengan perlengkapan yang sesuai rute. Siapkan dokumen, obat pribadi, pelindung matahari, dan pakaian yang nyaman untuk aktivitas.', detail: 'Simpan salinan dokumen secara terpisah, bawa botol minum isi ulang, dan periksa kembali fasilitas yang sudah termasuk di paket agar tidak membawa barang berlebih.' },
  { id: 'bertanggung-jawab', icon: 'heart' as const, label: 'Wisata bertanggung jawab', title: 'Jelajah dengan lebih peduli', copy: 'Kenali adat setempat, hormati ruang hidup warga, dan ikuti aturan konservasi saat mengunjungi kawasan alam maupun budaya.', detail: 'Gunakan pemandu lokal, kurangi plastik sekali pakai, minta izin sebelum memotret orang, dan jangan mengambil apa pun dari habitat alami.' },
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
    return JSON.parse(window.localStorage.getItem('jelajah-bookings-v1') || '[]') as Booking[]
  } catch {
    return []
  }
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [destinationFilter, setDestinationFilter] = useState('Semua destinasi')
  const [searchBudget, setSearchBudget] = useState('all')
  const [searchDate, setSearchDate] = useState(dateInTwoWeeks)
  const [searchTravelers, setSearchTravelers] = useState('2')
  const [expandedGuide, setExpandedGuide] = useState<string | null>(null)
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null)
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null)
  const [bookingDate, setBookingDate] = useState(today)
  const [bookingTravelers, setBookingTravelers] = useState('2')
  const [bookings, setBookings] = useState<Booking[]>(readBookings)
  const [trackCode, setTrackCode] = useState('')
  const [trackResult, setTrackResult] = useState<Booking | null>(null)
  const [trackSearched, setTrackSearched] = useState(false)
  const [searchNotice, setSearchNotice] = useState('')

  const visiblePackages = packages.filter((item) =>
    (destinationFilter === 'Semua destinasi' || item.destination === destinationFilter) &&
    (searchBudget === 'all' || item.price <= Number(searchBudget))
  )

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

  const submitTripSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setDestinationFilter((event.currentTarget.elements.namedItem('destination') as HTMLSelectElement).value)
    setSearchDate((event.currentTarget.elements.namedItem('departure') as HTMLInputElement).value)
    setSearchTravelers((event.currentTarget.elements.namedItem('travelers') as HTMLSelectElement).value)
    setSearchBudget((event.currentTarget.elements.namedItem('budget') as HTMLSelectElement).value)
    setSearchNotice('Kami menemukan pilihan perjalanan yang cocok untuk rencanamu.')
    document.getElementById('paket')?.scrollIntoView({ behavior: 'smooth' })
  }

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!selectedPackage) return
    const form = new FormData(event.currentTarget)
    const travelers = Math.max(1, Number(form.get('travelers')) || 1)
    const booking: Booking = {
      code: 'JLJ-' + Math.random().toString(36).slice(2, 5).toUpperCase() + '-' + Date.now().toString().slice(-5),
      packageId: selectedPackage.id,
      packageTitle: selectedPackage.title,
      destination: selectedPackage.destination,
      date: String(form.get('date')),
      travelers,
      name: String(form.get('name')).trim(),
      contact: String(form.get('contact')).trim(),
      total: selectedPackage.price * travelers,
      status: 'Menunggu konfirmasi',
      createdAt: new Date().toISOString(),
    }
    const updatedBookings = [booking, ...bookings]
    setBookings(updatedBookings)
    window.localStorage.setItem('jelajah-bookings-v1', JSON.stringify(updatedBookings))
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
    window.setTimeout(() => document.getElementById('lacak')?.scrollIntoView({ behavior: 'smooth' }), 50)
  }

  return <div className="travel-site">
    <main>
      <section className="hero-stage" id="beranda">
        <div className="hero-backdrop"><img src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=2200&q=90" alt=""/></div>
        <div className="hero-glass">
          <header className="site-header">
            <a className="brand" href="#beranda" aria-label="Jelajah Nusantara, beranda"><span className="brand-mark"><Icon name="compass"/></span><span className="brand-name">jelajah<span>.</span><small>NUSANTARA TRAVEL CO.</small></span></a>
            <nav className={mobileMenuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Navigasi utama">
              <a className="nav-active" href="#beranda" onClick={() => setMobileMenuOpen(false)}>Beranda</a>
              <a href="#destinasi" onClick={() => setMobileMenuOpen(false)}>Destinasi</a>
              <a href="#paket" onClick={() => setMobileMenuOpen(false)}>Paket wisata</a>
              <a href="#panduan" onClick={() => setMobileMenuOpen(false)}>Pengalaman</a>
              <a href="#cerita" onClick={() => setMobileMenuOpen(false)}>Tentang</a>
              <a href="#kontak" onClick={() => setMobileMenuOpen(false)}>Kontak</a>
              <a className="nav-mobile-cta" href="#paket" onClick={() => setMobileMenuOpen(false)}>Pesan perjalanan <Icon name="arrow"/></a>
            </nav>
            <button className="header-search" aria-label="Cari perjalanan" onClick={() => document.getElementById('trip-destination')?.focus()}><Icon name="search"/></button>
            <a className="button header-cta" href="#paket">Pesan perjalanan <span><Icon name="arrowUpRight"/></span></a>
            <button className="menu-toggle" aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}><Icon name={mobileMenuOpen ? 'close' : 'menu'}/></button>
          </header>
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow"><span>JELAJAH <i/> EKSPLORASI <i/> PENGALAMAN <i/> CERITA</span></div>
              <h1>Temukan perjalanan<br/><em>melampaui biasa.</em></h1>
              <p className="hero-description">Destinasi istimewa, pengalaman yang terasa dekat. Kami merangkai perjalanan agar setiap langkah punya cerita.</p>
              <div className="hero-actions"><a className="button button-dark" href="#destinasi">Jelajahi destinasi <Icon name="arrow"/></a><a className="watch-link" href="#panduan"><span><Icon name="play"/></span>Tonton panduan</a></div>
            </div>
            <div className="hero-side-note"><span/><p>DESTINASI<br/>ISTIMEWA<br/><b>PENGALAMAN<br/>BERMAKNA</b></p></div>
          </div>
          <form className="trip-search" onSubmit={submitTripSearch}>
            <label className="search-field"><span className="search-icon"><Icon name="plane"/></span><span className="search-copy"><small>Destinasi</small><select id="trip-destination" name="destination" defaultValue="Semua destinasi"><option>Semua destinasi</option>{destinations.map((item) => <option key={item.name}>{item.name}</option>)}</select></span></label>
            <label className="search-field"><span className="search-icon"><Icon name="calendar"/></span><span className="search-copy"><small>Tanggal</small><input name="departure" type="date" min={today()} defaultValue={searchDate}/></span></label>
            <label className="search-field search-guests"><span className="search-icon"><Icon name="users"/></span><span className="search-copy"><small>Wisatawan</small><select name="travelers" defaultValue={searchTravelers}><option value="1">1 orang</option><option value="2">2 orang</option><option value="3">3 orang</option><option value="4">4 orang</option><option value="5">5 orang</option><option value="6">6 orang</option></select></span></label>
            <label className="search-field search-budget"><span className="search-icon"><Icon name="wallet"/></span><span className="search-copy"><small>Anggaran</small><select name="budget" defaultValue="all"><option value="all">Semua anggaran</option><option value="3000000">Hingga Rp3 juta</option><option value="5000000">Hingga Rp5 juta</option></select></span></label>
            <button className="button button-dark search-submit" type="submit"><Icon name="search"/><span>Cari perjalanan</span></button>
          </form>
          <div className="hero-feature-row">
            <article className="hero-featured-card"><img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=85" alt="Pemandangan pulau tropis di Bali"/><span className="featured-shade"/><span className="featured-label">DESTINASI PILIHAN</span><span className="featured-info"><small><Icon name="mapPin"/> INDONESIA</small><strong>Bali, penuh cerita</strong><span>Pantai ? Budaya ? Alam <Icon name="arrowUpRight"/></span></span><button className="featured-heart" aria-label="Pilih destinasi Bali" onClick={() => { setDestinationFilter('Bali'); setSearchNotice('Paket pilihan untuk Bali.'); document.getElementById('paket')?.scrollIntoView({ behavior: 'smooth' }) }}><Icon name="heart"/></button></article>
            <div className="hero-proof-card"><div className="proof-stat-row"><div><span className="proof-icon"><Icon name="globe"/></span><strong>{destinations.length.toString().padStart(2, '0')}</strong><small>Destinasi<br/>pilihan</small></div><div><span className="proof-icon"><Icon name="plane"/></span><strong>{packages.length.toString().padStart(2, '0')}</strong><small>Paket<br/>perjalanan</small></div><div><span className="proof-icon"><Icon name="map"/></span><strong>{guides.length.toString().padStart(2, '0')}</strong><small>Panduan<br/>jelajah</small></div></div><div className="proof-quote"><span>?</span><p>Perjalanan terasa lebih berarti saat kita mengenal ceritanya.</p><small>JELAJAH NUSANTARA ? CATATAN PERJALANAN</small></div></div>
            <a className="hero-story-card" href="#panduan"><img src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=900&q=85" alt="Pulau hijau dan perairan tropis"/><span className="story-shade"/><span className="story-play"><Icon name="play"/></span><span className="story-copy"><small>JURNAL PERJALANAN</small><strong>Tempat nyata.<br/>Cerita yang tinggal.</strong><span>Tonton kisah penjelajah <Icon name="arrowUpRight"/></span></span></a>
          </div>
        </div>
      </section>
      <section className="section destinations-section" id="destinasi">
        <div className="section-heading"><div><p className="section-kicker">PILIHAN UNTUKMU</p><h2>Tempat yang membuat<br/><em>ingin tinggal lebih lama.</em></h2></div><p className="section-intro">Dari pulau yang tenang sampai kota penuh cerita, temukan destinasi yang paling cocok dengan caramu berpetualang.</p></div>
        <div className="destination-grid">{destinations.map((item, index) => <button className={'destination-card destination-card-' + (index + 1)} key={item.name} onClick={() => { setDestinationFilter(item.name); setSearchNotice('Paket pilihan untuk ' + item.name + '.'); document.getElementById('paket')?.scrollIntoView({ behavior: 'smooth' }) }}>
          <img src={item.image} alt={'Pemandangan wisata ' + item.name} loading="lazy"/><span className="destination-shade"/><span className="destination-count">0{index + 1}</span><span className="destination-content"><small>{item.region}</small><strong>{item.name}</strong><span>{item.tours} <Icon name="arrowUpRight"/></span></span><span className="destination-note">{item.note}</span>
        </button>)}</div>
        <div className="center-link"><a className="text-link" href="#paket">Lihat semua destinasi <Icon name="arrow"/></a></div>
      </section>

      <section className="section packages-section" id="paket">
        <div className="section-heading packages-heading"><div><p className="section-kicker">PILIHAN PERJALANAN</p><h2>Jalan-jalan yang sudah<br/><em>kami siapkan untukmu.</em></h2></div><p className="section-intro">Itinerary fleksibel, pemandu lokal, dan detail biaya yang transparan. Pilih satu untuk mulai merencanakan perjalanan.</p></div>
        {searchNotice && <div className="search-notice"><Icon name="check"/>{searchNotice}<button onClick={() => { setDestinationFilter('Semua destinasi'); setSearchNotice('') }}>Tampilkan semua paket</button></div>}
        {visiblePackages.length ? <div className="package-grid">{visiblePackages.map((item) => <article className="package-card" key={item.id}>
          <div className="package-image"><img src={item.image} alt={item.destination + ', Indonesia'} loading="lazy"/><span className="package-tag"><Icon name="spark"/>{item.tag}</span><button className="save-button" aria-label={'Simpan ' + item.title} onClick={(event) => { const button = event.currentTarget; button.classList.toggle('is-saved') }}><Icon name="heart"/></button></div>
          <div className="package-body"><div className="package-meta"><span><Icon name="mapPin"/>{item.destination}</span><span className="curated"><Icon name="compass"/>Kurasi lokal</span></div><h3>{item.title}</h3><div className="package-duration"><Icon name="clock"/>{item.duration}<span>•</span> Grup kecil</div><ul className="package-highlights">{item.highlights.slice(0, 2).map((highlight) => <li key={highlight}><Icon name="check"/>{highlight}</li>)}</ul><div className="package-footer"><div><small>Mulai dari</small><strong>{currency(item.price)}<span> / orang</span></strong></div><button className="button button-primary package-book" onClick={() => startBooking(item)}>Pilih trip <Icon name="arrow"/></button></div></div>
        </article>)}</div> : <div className="empty-packages"><Icon name="compass"/><h3>Paket baru sedang disiapkan</h3><p>Belum ada paket untuk destinasi ini. Coba destinasi lain atau tampilkan semua pilihan.</p><button className="button button-dark" onClick={() => { setDestinationFilter('Semua destinasi'); setSearchNotice('') }}>Tampilkan semua paket</button></div>}
        <div className="package-footnote"><Icon name="shield"/> Harga perkiraan per orang. Ketersediaan dan rincian akhir dikonfirmasi sebelum pembayaran.</div>
      </section>

      <section className="editorial-section" id="cerita">
        <div className="editorial-image"><img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85" alt="Laut tropis Indonesia dilihat dari pesisir" loading="lazy"/><span className="editorial-image-caption"><Icon name="mapPin"/> Pulau Komodo, Nusa Tenggara Timur</span></div>
        <div className="editorial-copy"><p className="section-kicker">LEBIH DARI SEKADAR LIBURAN</p><h2>Kenali tempatnya.<br/><em>Rasakan ceritanya.</em></h2><p>Perjalanan terbaik bukan soal seberapa banyak tempat yang didatangi. Ini tentang cerita yang dibawa pulang, obrolan dengan warga lokal, dan momen sederhana yang terasa istimewa.</p><div className="editorial-stat"><strong>01</strong><span>Temukan destinasi<br/>dan paket perjalanan</span><i/><strong>02</strong><span>Rencanakan, pesan,<br/>lacak dalam satu tempat</span></div><a className="text-link" href="#panduan">Kenali cara kami menjelajah <Icon name="arrow"/></a></div>
      </section>

      <section className="section guide-section" id="panduan">
        <div className="section-heading"><div><p className="section-kicker">CERITA & PANDUAN</p><h2>Bekal kecil untuk<br/><em>perjalanan besar.</em></h2></div><p className="section-intro">Inspirasi dan informasi praktis agar kamu bisa merencanakan perjalanan dengan lebih tenang dan penuh rasa ingin tahu.</p></div>
        <div className="guide-grid">{guides.map((guide, index) => <article className={'guide-card guide-card-' + (index + 1)} key={guide.id}><div className="guide-top"><span className="guide-icon"><Icon name={guide.icon}/></span><span>0{index + 1} / PANDUAN</span></div><p className="guide-label">{guide.label}</p><h3>{guide.title}</h3><p className="guide-copy">{guide.copy}</p>{expandedGuide === guide.id && <p className="guide-detail">{guide.detail}</p>}<button className="guide-link" aria-expanded={expandedGuide === guide.id} onClick={() => setExpandedGuide(expandedGuide === guide.id ? null : guide.id)}>{expandedGuide === guide.id ? 'Tutup panduan' : 'Baca panduan'} <Icon name={expandedGuide === guide.id ? 'minus' : 'arrowUpRight'}/></button></article>)}</div>
      </section>

      <section className="booking-section" id="lacak">
        <div className="booking-copy"><p className="section-kicker">SEMUA RENCANA DALAM GENGGAMAN</p><h2>Sudah pesan?<br/><em>Pantau di sini.</em></h2><p>Masukkan kode pemesanan untuk melihat detail perjalanan dan status terakhirnya.</p><div className="booking-assurance"><span><Icon name="shield"/></span><p><strong>Informasi pemesananmu aman</strong><small>Status tersimpan di perangkat ini dan dapat dicek kapan saja.</small></p></div></div>
        <div className="tracking-card"><div className="tracking-icon"><Icon name="ticket"/></div><h3>Lacak pesananmu</h3><p>Gunakan kode yang kamu terima setelah mengirim permintaan pemesanan.</p><form onSubmit={searchBooking}><label htmlFor="booking-code">Kode pemesanan</label><div className="tracking-input"><Icon name="ticket"/><input id="booking-code" value={trackCode} onChange={(event) => { setTrackCode(event.target.value); setTrackSearched(false); setTrackResult(null) }} placeholder="Contoh: JLJ-ABC-12345" required/><button type="submit" aria-label="Cari status pemesanan"><Icon name="arrow"/></button></div></form>
          {trackSearched && !trackResult && <div className="tracking-feedback tracking-error"><Icon name="search"/><span>Kode belum ditemukan di perangkat ini. Periksa kembali kode atau gunakan browser tempat pemesanan dibuat.</span></div>}
          {trackResult && <div className="tracking-result"><div className="result-top"><span><small>KODE PEMESANAN</small><strong>{trackResult.code}</strong></span><span className="status-pill"><i/>{trackResult.status}</span></div><div className="result-trip"><img src={(packages.find((item) => item.id === trackResult.packageId) || packages[0]).image} alt=""/><span><strong>{trackResult.packageTitle}</strong><small>{trackResult.destination} · {trackResult.travelers} wisatawan</small><small>Berangkat {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(trackResult.date + 'T12:00:00'))}</small></span></div><div className="result-progress"><span className="progress-step active"><i><Icon name="check"/></i><small>Permintaan<br/>diterima</small></span><span className="progress-line"/><span className="progress-step current"><i>2</i><small>Menunggu<br/>konfirmasi</small></span><span className="progress-line"/><span className="progress-step"><i>3</i><small>Perjalanan<br/>siap</small></span></div><p className="result-total">Estimasi total <strong>{currency(trackResult.total)}</strong></p></div>}
          <div className="tracking-help"><Icon name="chat"/><span>Perlu bantuan? <a href="mailto:halo@jelajahnusantara.id">Hubungi tim perjalanan</a></span></div>
        </div>
      </section>

      <section className="closing-cta"><div className="closing-decoration"><Icon name="compass"/></div><p className="section-kicker">WAKTUNYA MEMBUAT CERITA BARU</p><h2>Perjalananmu berikutnya<br/><em>dimulai hari ini.</em></h2><p>Ceritakan apa yang kamu cari. Kami bantu siapkan rencana yang terasa pas untukmu.</p><a className="button button-light" href="#paket">Mulai rencanakan perjalanan <Icon name="arrow"/></a><small>Tim kami siap membantu, tanpa biaya konsultasi.</small></section>
    </main>

    <footer className="site-footer" id="kontak"><div className="footer-main"><div className="footer-brand"><a className="brand brand-light" href="#beranda"><span className="brand-mark"><Icon name="compass"/></span><span className="brand-name">jelajah<span>.</span><small>NUSANTARA TRAVEL CO.</small></span></a><p>Menghubungkanmu dengan tempat, cerita, dan orang-orang baik di seluruh Nusantara.</p><div className="social-links"><a href="mailto:halo@jelajahnusantara.id" aria-label="Email"><Icon name="mail"/></a><a href="tel:+6281234567890" aria-label="Telepon"><Icon name="phone"/></a><a href="#panduan" aria-label="Panduan"><Icon name="compass"/></a></div></div><div className="footer-column"><strong>Jelajahi</strong><a href="#destinasi">Destinasi</a><a href="#paket">Paket wisata</a><a href="#panduan">Cerita & panduan</a></div><div className="footer-column"><strong>Bantuan</strong><a href="#lacak">Lacak pemesanan</a><a href="mailto:halo@jelajahnusantara.id">Hubungi kami</a><a href="#paket">Cara memesan</a></div><div className="footer-contact"><strong>Teman perjalananmu</strong><p>Senin–Sabtu, 09.00–18.00 WIB</p><a href="mailto:halo@jelajahnusantara.id"><Icon name="mail"/> halo@jelajahnusantara.id</a></div></div><div className="footer-bottom"><span>© 2026 Jelajah Nusantara Travel Co.</span><span>Dibuat dengan rasa ingin tahu <Icon name="heart"/></span><a href="#beranda">Kembali ke atas ↑</a></div></footer>

    {selectedPackage && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeBooking() }}><section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title"><button className="modal-close" onClick={closeBooking} aria-label="Tutup pemesanan"><Icon name="close"/></button>{successBooking ? <div className="booking-success"><div className="success-mark"><Icon name="check"/></div><p className="section-kicker">PERMINTAAN TERCATAT</p><h2 id="booking-title">Satu langkah lagi<br/><em>menuju petualangan.</em></h2><p>Permintaan untuk <strong>{successBooking.packageTitle}</strong> sudah tersimpan. Simpan kode ini untuk memantau status perjalananmu.</p><div className="success-code"><small>KODE PEMESANAN</small><strong>{successBooking.code}</strong></div><div className="success-summary"><span>{successBooking.travelers} wisatawan · {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(successBooking.date + 'T12:00:00'))}</span><strong>{currency(successBooking.total)}</strong></div><button className="button button-primary success-track" onClick={() => jumpToTracking(successBooking)}>Lacak pemesanan <Icon name="arrow"/></button><button className="modal-text-button" onClick={closeBooking}>Kembali menjelajah</button><small className="local-save-note">Pemesanan demo disimpan di browser ini. Belum ada pembayaran yang diproses.</small></div> : <><div className="modal-image"><img src={selectedPackage.image} alt={selectedPackage.destination}/><span><Icon name="mapPin"/>{selectedPackage.destination}</span></div><div className="modal-content"><p className="section-kicker">MULAI RENCANAKAN</p><h2 id="booking-title">Pesan perjalananmu</h2><p className="modal-subtitle">Lengkapi detail berikut. Tim kami akan menghubungi untuk konfirmasi.</p><div className="modal-package-summary"><div><strong>{selectedPackage.title}</strong><small><Icon name="clock"/>{selectedPackage.duration}</small></div><span>{currency(selectedPackage.price)}<small>/ orang</small></span></div><form className="booking-form" onSubmit={submitBooking}><label>Nama lengkap<input name="name" autoComplete="name" placeholder="Nama sesuai identitas" required/></label><label>Email atau nomor WhatsApp<input name="contact" autoComplete="email" placeholder="Untuk konfirmasi perjalanan" required/></label><div className="form-row"><label>Tanggal berangkat<input name="date" type="date" min={today()} value={bookingDate} onChange={(event) => setBookingDate(event.target.value)} required/></label><label>Jumlah wisatawan<select name="travelers" value={bookingTravelers} onChange={(event) => setBookingTravelers(event.target.value)}><option value="1">1 orang</option><option value="2">2 orang</option><option value="3">3 orang</option><option value="4">4 orang</option><option value="5">5 orang</option><option value="6">6 orang</option><option value="7">7 orang</option><option value="8">8 orang</option></select></label></div><div className="modal-total"><span>Estimasi total</span><strong>{currency(selectedPackage.price * Number(bookingTravelers))}</strong></div><button className="button button-primary modal-submit" type="submit">Kirim permintaan pemesanan <Icon name="arrow"/></button><p className="form-disclaimer"><Icon name="shield"/> Belum ada pembayaran. Kami akan mengonfirmasi ketersediaan terlebih dahulu.</p></form></div></>}</section></div>}
  </div>
}

export default App
