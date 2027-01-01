import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BadgeCheck, Check, ChevronDown, Clock3, CreditCard, Heart, MapPin, Menu, Minus, Plus, Search, ShoppingBag, SlidersHorizontal, Store, Trash2, X } from 'lucide-react'
import CheckoutPage from './payment/CheckoutPage'

type Product = { id: number; name: string; category: string; store: string; price: number; oldPrice?: number; image: string; badge?: string; stock: number; description: string }
type View = 'home' | 'cart' | 'checkout' | 'success' | 'orders'
type Payment = 'cod' | 'transfer'

const products: Product[] = [
  { id: 1, name: 'Nasi Ayam Teriyaki', category: 'Makanan berat', store: 'Koperasi SMAN 5', price: 18000, oldPrice: 22000, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=85', badge: 'Favorit', stock: 8, description: 'Nasi hangat dengan ayam teriyaki dan sayuran segar.' },
  { id: 2, name: 'Roti Isi Cokelat', category: 'Roti & camilan', store: 'Koperasi SMAN 5', price: 8000, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=85', stock: 12, description: 'Roti lembut dengan isian cokelat yang manis.' },
  { id: 3, name: 'Es Teh Lemon', category: 'Minuman', store: 'Kantin Sehat', price: 7000, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=900&q=85', badge: 'Segar', stock: 20, description: 'Teh lemon dingin yang segar untuk menemani makan siang.' },
  { id: 4, name: 'Sandwich Telur', category: 'Roti & camilan', store: 'Kantin Sehat', price: 14000, oldPrice: 17000, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900&q=85', stock: 6, description: 'Sandwich telur dengan sayuran dan saus spesial.' },
  { id: 5, name: 'Nasi Goreng Spesial', category: 'Makanan berat', store: 'Koperasi SMAN 5', price: 16000, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=900&q=85', stock: 10, description: 'Nasi goreng gurih dengan telur dan pilihan pelengkap.' },
  { id: 6, name: 'Donat Gula', category: 'Roti & camilan', store: 'Kantin Sehat', price: 6000, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=900&q=85', stock: 9, description: 'Donat empuk dengan taburan gula halus.' },
]
const categories = ['Semua menu', 'Makanan berat', 'Roti & camilan', 'Minuman']
const money = (value: number) => `Rp${value.toLocaleString('id-ID')}`

export default function CustomerApp({ signedIn, onLogin }: { signedIn: boolean; onLogin: () => void }) {
  const [view, setView] = useState<View>('home')
  const [category, setCategory] = useState('Semua menu')
  const [store, setStore] = useState('Semua toko')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<Record<number, number>>({})
  const [selected, setSelected] = useState<Product | null>(null)
  const [payment, setPayment] = useState<Payment>('cod')
  const [proof, setProof] = useState<File | null>(null)
  const [orderNumber, setOrderNumber] = useState('')
  const [notice, setNotice] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)

  const items = products.filter(p => cart[p.id] > 0)
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const total = items.reduce((sum, p) => sum + p.price * cart[p.id], 0)
  const activeStore = items[0]?.store
  const filtered = useMemo(() => products.filter(p =>
    (category === 'Semua menu' || p.category === category) &&
    (store === 'Semua toko' || p.store === store) &&
    `${p.name} ${p.store}`.toLowerCase().includes(search.toLowerCase())
  ), [category, store, search])

  function add(p: Product) {
    if (activeStore && activeStore !== p.store) { setNotice('Satu pesanan hanya dapat berisi makanan dari satu toko. Selesaikan pesanan sebelumnya terlebih dahulu.'); return }
    if ((cart[p.id] || 0) >= p.stock) return
    setCart(prev => ({ ...prev, [p.id]: (prev[p.id] || 0) + 1 }))
    setNotice(`${p.name} ditambahkan ke keranjang`)
    setTimeout(() => setNotice(''), 3200)
  }
  function change(id: number, delta: number) {
    const p = products.find(x => x.id === id)!
    setCart(prev => ({ ...prev, [id]: Math.max(0, Math.min(p.stock, (prev[id] || 0) + delta)) }))
  }
  function submitOrder() {
    if (!items.length || (payment === 'transfer' && !proof)) return
    if (!signedIn) { onLogin(); return }
    setOrderNumber(`FH-${String(Math.floor(100000 + Math.random() * 900000))}`)
    setView('success')
    setCart({})
  }
  function navigate(next: View) { setView(next); setMobileMenu(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return <div className="app-shell">
    <div className="topline"><span>🌿 Belanja enak, praktis, dan dekat dari kamu</span><span>Food Heroes • Demo tampilan</span></div>
    <header className="header"><div className="container header-inner">
      <button className="brand" onClick={() => navigate('home')} aria-label="Beranda Food Heroes"><span className="brand-icon"><img src="/icons/food-heroes-logo.png" alt="" /></span><span>food<span>heroes</span><small>Save Food, Save Money, Save Earth!</small></span></button>
      <nav className={mobileMenu ? 'nav open' : 'nav'}><button className={view === 'home' ? 'active' : ''} onClick={() => navigate('home')}>Beranda</button><button onClick={() => { navigate('home'); document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' }) }}>Jelajahi Menu</button><button className={view === 'orders' ? 'active' : ''} onClick={() => signedIn ? navigate('orders') : onLogin()}>Pesanan Saya</button></nav>
      <div className="header-actions"><span className="location"><MapPin size={17}/> Parepare, Sulawesi Selatan <ChevronDown size={15}/></span><button className="icon-button cart-link" onClick={() => navigate('cart')} aria-label={`Keranjang ${count} item`}><ShoppingBag size={21}/>{count > 0 && <b>{count}</b>}</button><button className="avatar" onClick={onLogin} title={signedIn ? 'Akun demo' : 'Masuk'}>{signedIn ? 'RA' : 'Masuk'}</button><button className="icon-button menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Buka menu"><Menu size={22}/></button></div>
    </div></header>

    {view === 'home' && <main>
      <section className="hero"><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow"><span className="sparkle">✦</span> SELAMAT DATANG DI FOOD HEROES</div><h1>Lebih <em>hemat</em> untukmu, <br/> lebih baik untuk bumi.</h1><p>Temukan menu lezat dari koperasi dan kantin di sekitarmu. Pilih, pesan, dan bayar dengan cara yang paling nyaman.</p><button className="primary-button" onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}>Jelajahi makanan <ArrowRight size={18}/></button><div className="hero-stats"><div><strong>20+</strong><span>Pilihan menu</span></div><i/><div><strong>2</strong><span>Toko tersedia</span></div><i/><div><strong>100%</strong><span>Mudah dipesan</span></div></div></div><div className="hero-visual"><div className="hero-blob"></div><img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=90" alt="Aneka makanan segar"/><div className="floating-card"><span>⭐</span><div><strong>Menu pilihan hari ini</strong><small>Segar & siap dipesan</small></div></div><div className="leaf-doodle">✳</div></div></div></section>
      <section className="benefits container"><div><span className="benefit-icon"><Store size={22}/></span><div><strong>Dari toko terdekat</strong><small>Menu pilihan koperasi dan kantin</small></div></div><div><span className="benefit-icon"><Clock3 size={22}/></span><div><strong>Pesan lebih cepat</strong><small>Tak perlu bingung cari makanan</small></div></div><div><span className="benefit-icon"><CreditCard size={22}/></span><div><strong>Bayar dengan mudah</strong><small>COD atau transfer manual</small></div></div></section>
      <section id="catalog" className="catalog container"><div className="section-head"><div><span className="section-kicker">PILIHAN UNTUKMU</span><h2>Temukan yang kamu suka <span>✳</span></h2><p>Lagi ingin makan apa hari ini? Semuanya ada di sini.</p></div><div className="store-filter"><Store size={18}/><select value={store} onChange={e => setStore(e.target.value)} aria-label="Pilih toko"><option>Semua toko</option><option>Koperasi SMAN 5</option><option>Kantin Sehat</option></select><ChevronDown size={16}/></div></div><div className="catalog-toolbar"><div className="chips">{categories.map(c => <button key={c} className={category === c ? 'chip selected' : 'chip'} onClick={() => setCategory(c)}>{c}</button>)}</div><label className="search-box"><Search size={19}/><input placeholder="Cari makanan favoritmu..." value={search} onChange={e => setSearch(e.target.value)}/><SlidersHorizontal size={18}/></label></div><div className="product-grid">{filtered.map(p => <article className="product-card" key={p.id}><button className="product-image" onClick={() => setSelected(p)} aria-label={`Lihat ${p.name}`}><img src={p.image} alt={p.name}/>{p.badge && <span className="badge">✦ {p.badge}</span>}</button><button className="heart" onClick={() => setNotice('Fitur favorit akan tersedia nanti')} aria-label="Simpan favorit"><Heart size={19}/></button><div className="product-body"><div className="product-store"><Store size={14}/>{p.store}</div><button className="product-title" onClick={() => setSelected(p)}>{p.name}</button><div className="product-meta"><span>{p.category}</span><span>•</span><span>Stok {p.stock}</span></div><div className="product-bottom"><div className="price"><strong>{money(p.price)}</strong>{p.oldPrice && <del>{money(p.oldPrice)}</del>}</div><button className="add-button" onClick={() => add(p)} aria-label={`Tambah ${p.name}`}><Plus size={21}/></button></div></div></article>)}</div>{filtered.length === 0 && <div className="empty-state"><Search size={40}/><h3>Menu tidak ditemukan</h3><p>Coba kata kunci atau kategori lain.</p></div>}</section>
      <section className="promo container"><div className="promo-icon"><img src="/icons/food-heroes-logo.png" alt="" /></div><div><span>FOOD HEROES</span><h2>Lebih mudah pilih makan,<br/>lebih seru setiap hari.</h2><p>Jelajahi menu dari toko sekitar dalam satu tempat.</p></div><button onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}>Lihat semua menu <ArrowRight size={18}/></button></section>
    </main>}

    {view === 'cart' && <main className="page container"><button className="back-link" onClick={() => navigate('home')}><ArrowLeft size={18}/> Lanjut belanja</button><div className="page-heading"><span className="section-kicker">PESANANMU</span><h1>Keranjang belanja <span>({count})</span></h1><p>Periksa pilihanmu sebelum melanjutkan.</p></div>{items.length ? <div className="checkout-layout"><div className="panel"><div className="panel-title"><ShoppingBag size={20}/> Makanan pilihanmu <span>{activeStore}</span></div>{items.map(p => <div className="cart-item" key={p.id}><img src={p.image} alt=""/><div className="cart-item-main"><small>{p.store}</small><h3>{p.name}</h3><strong>{money(p.price)}</strong></div><div className="qty"><button onClick={() => change(p.id, -1)} aria-label="Kurangi"><Minus size={16}/></button><span>{cart[p.id]}</span><button onClick={() => change(p.id, 1)} aria-label="Tambah"><Plus size={16}/></button></div><button className="remove" onClick={() => setCart(prev => ({...prev, [p.id]: 0}))} aria-label="Hapus"><Trash2 size={18}/></button></div>)}</div><aside className="summary panel"><h3>Ringkasan pesanan</h3><div><span>Subtotal ({count} item)</span><strong>{money(total)}</strong></div><div><span>Biaya layanan</span><strong>Rp0</strong></div><hr/><div className="summary-total"><span>Total pembayaran</span><strong>{money(total)}</strong></div><button className="primary-button full" onClick={() => navigate('checkout')}>Lanjut ke pembayaran <ArrowRight size={18}/></button><p><BadgeCheck size={15}/> Pesanan aman dan mudah dipantau</p></aside></div> : <div className="empty-state"><ShoppingBag size={44}/><h3>Keranjangmu masih kosong</h3><p>Yuk, cari makanan yang kamu suka.</p><button className="primary-button" onClick={() => navigate('home')}>Jelajahi menu <ArrowRight size={17}/></button></div>}</main>}

    {view === 'checkout' && <CheckoutPage items={items} quantities={cart} store={activeStore} total={total} payment={payment} setPayment={setPayment} proof={proof} setProof={setProof} onBack={() => navigate('cart')} onSubmit={submitOrder} onError={setNotice} />}

    {view === 'success' && <main className="page container success-wrap"><div className="success-icon"><Check size={46}/></div><span className="section-kicker">PESANAN BERHASIL DIBUAT</span><h1>Terima kasih sudah memesan!</h1><p>Nomor pesanan <strong>{orderNumber}</strong> telah tercatat.</p><div className="success-info"><strong>{payment === 'cod' ? 'Menunggu pembayaran COD' : 'Menunggu verifikasi transfer'}</strong><span>{payment === 'cod' ? 'Silakan bayar langsung kepada koperasi.' : 'Bukti transfermu akan diperiksa oleh admin koperasi.'}</span></div><button className="primary-button" onClick={() => navigate('home')}>Kembali ke beranda <ArrowRight size={18}/></button></main>}

    {view === 'orders' && <main className="page container"><div className="page-heading"><span className="section-kicker">AKTIVITASMU</span><h1>Pesanan saya</h1><p>Pantau pesanan yang sudah kamu buat.</p></div>{orderNumber ? <div className="panel order-card"><div><strong>{orderNumber}</strong><small>Pesanan terakhir • {payment === 'cod' ? 'COD' : 'Transfer manual'}</small></div><span className="status">{payment === 'cod' ? 'Menunggu pembayaran' : 'Menunggu verifikasi'}</span></div> : <div className="empty-state"><ShoppingBag size={44}/><h3>Belum ada pesanan</h3><p>Pesanan pertamamu akan muncul di sini.</p><button className="primary-button" onClick={() => navigate('home')}>Mulai belanja <ArrowRight size={17}/></button></div>}</main>}

    <footer className="footer"><div className="container footer-inner"><div className="footer-brand"><span className="brand-icon"><img src="/icons/food-heroes-logo.png" alt="" /></span><strong>food<span>heroes</span></strong><p>Makanan favorit, hanya beberapa klik.</p></div><span>© 2027 Food Heroes. Prototipe tampilan.</span></div></footer>
    {count > 0 && view === 'home' && <button className="mobile-cart" onClick={() => navigate('cart')}><span><ShoppingBag size={19}/> Lihat keranjang ({count})</span><strong>{money(total)} <ArrowRight size={18}/></strong></button>}
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="product-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Tutup"><X size={21}/></button><img src={selected.image} alt={selected.name}/><div className="modal-content"><small><Store size={15}/>{selected.store}</small><h2>{selected.name}</h2><p>{selected.description}</p><span className="stock-note">Tersedia {selected.stock} porsi</span><div><strong>{money(selected.price)}</strong><button className="primary-button" onClick={() => { add(selected); setSelected(null) }}>Tambah ke keranjang <Plus size={18}/></button></div></div></div></div>}
    {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Tutup"><X size={16}/></button></div>}
  </div>
}
