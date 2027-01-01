import { useState } from "react";
import {
  BarChart3,
  Check,
  ChevronDown,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  Menu,
  Package,
  Plus,
  Search,
  Settings,
  Store,
  Trash2,
  Users,
  X,
} from "lucide-react";
import type { Role } from "../../App";

type Shop = {
  id: number;
  name: string;
  admin: string;
  status: "Aktif" | "Nonaktif";
  products: number;
  orders: number;
};
type Food = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "Aktif" | "Nonaktif";
};
type Order = {
  id: string;
  buyer: string;
  shop: string;
  items: string;
  total: number;
  method: "COD" | "Transfer";
  status: string;
};
const initialShops: Shop[] = [
  {
    id: 1,
    name: "Koperasi SMAN 5",
    admin: "Rina Amelia",
    status: "Aktif",
    products: 18,
    orders: 42,
  },
  {
    id: 2,
    name: "Kantin Sehat",
    admin: "Budi Santoso",
    status: "Aktif",
    products: 12,
    orders: 28,
  },
  {
    id: 3,
    name: "Koperasi Harapan",
    admin: "Siti Nur",
    status: "Nonaktif",
    products: 8,
    orders: 16,
  },
];
const initialFoods: Food[] = [
  {
    id: 1,
    name: "Nasi Ayam Teriyaki",
    category: "Makanan berat",
    price: 18000,
    stock: 8,
    status: "Aktif",
  },
  {
    id: 2,
    name: "Roti Isi Cokelat",
    category: "Roti & camilan",
    price: 8000,
    stock: 12,
    status: "Aktif",
  },
  {
    id: 3,
    name: "Nasi Goreng Spesial",
    category: "Makanan berat",
    price: 16000,
    stock: 10,
    status: "Aktif",
  },
  {
    id: 4,
    name: "Air Mineral",
    category: "Minuman",
    price: 5000,
    stock: 0,
    status: "Nonaktif",
  },
];
const initialOrders: Order[] = [
  {
    id: "FH-102841",
    buyer: "Alya Putri",
    shop: "Koperasi SMAN 5",
    items: "Nasi Ayam Teriyaki × 2",
    total: 36000,
    method: "Transfer",
    status: "Menunggu verifikasi",
  },
  {
    id: "FH-102842",
    buyer: "Rafi Akbar",
    shop: "Koperasi SMAN 5",
    items: "Roti Isi Cokelat × 1",
    total: 8000,
    method: "COD",
    status: "Menunggu pembayaran",
  },
  {
    id: "FH-102843",
    buyer: "Nadia Zahra",
    shop: "Kantin Sehat",
    items: "Es Teh Lemon × 2",
    total: 14000,
    method: "Transfer",
    status: "Lunas",
  },
  {
    id: "FH-102844",
    buyer: "Dimas Pratama",
    shop: "Koperasi SMAN 5",
    items: "Nasi Goreng Spesial × 1",
    total: 16000,
    method: "COD",
    status: "Lunas",
  },
];
const money = (n: number) => `Rp${n.toLocaleString("id-ID")}`;
type Tab =
  | "overview"
  | "foods"
  | "orders"
  | "payments"
  | "shops"
  | "admins"
  | "settings";

export default function Dashboard({ role }: { role: Role }) {
  const superadmin = role === "superadmin";
  const [tab, setTab] = useState<Tab>("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [shops, setShops] = useState(initialShops);
  const [foods, setFoods] = useState(initialFoods);
  const [orders, setOrders] = useState(initialOrders);
  const [modal, setModal] = useState<"shop" | "food" | null>(null);
  const [name, setName] = useState("");
  const [extra, setExtra] = useState("");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const nav: { id: Tab; label: string; icon: typeof LayoutDashboard }[] =
    superadmin
      ? [
          { id: "overview", label: "Ringkasan", icon: LayoutDashboard },
          { id: "shops", label: "Toko & koperasi", icon: Store },
          { id: "admins", label: "Akun admin", icon: Users },
          { id: "orders", label: "Semua pesanan", icon: ClipboardList },
          { id: "settings", label: "Pengaturan", icon: Settings },
        ]
      : [
          { id: "overview", label: "Ringkasan", icon: LayoutDashboard },
          { id: "foods", label: "Kelola makanan", icon: Package },
          { id: "orders", label: "Pesanan", icon: ClipboardList },
          { id: "payments", label: "Pembayaran", icon: CreditCard },
          { id: "settings", label: "Pengaturan toko", icon: Settings },
        ];
  const title = nav.find((x) => x.id === tab)?.label || "Ringkasan";
  const shownOrders = superadmin
    ? orders
    : orders.filter((o) => o.shop === "Koperasi SMAN 5");
  function notify(message: string) {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  }
  function updateOrder(id: string, status: string) {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    notify(`Pesanan ${id}: ${status}`);
  }
  function save() {
    if (!name.trim()) return;
    if (modal === "shop")
      setShops((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: name.trim(),
          admin: extra.trim() || "Belum ditetapkan",
          status: "Aktif",
          products: 0,
          orders: 0,
        },
      ]);
    if (modal === "food")
      setFoods((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: name.trim(),
          category: "Makanan berat",
          price: Number(extra) || 0,
          stock: 0,
          status: "Aktif",
        },
      ]);
    notify(`${modal === "shop" ? "Toko" : "Makanan"} berhasil ditambahkan`);
    setModal(null);
    setName("");
    setExtra("");
  }
  function openModal(kind: "shop" | "food") {
    setModal(kind);
    setName("");
    setExtra("");
  }
  return (
    <div className="dash">
      <aside className={`dash-sidebar ${menuOpen ? "is-open" : ""}`}>
        <div className="dash-brand">
          <span>
            <img src="/icons/food-heroes-logo.png" alt="" />
          </span>
          <strong>
            food<span>heroes</span>
          </strong>
          <button
            className="sidebar-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Tutup menu"
          >
            <X size={20} />
          </button>
        </div>
        <div className="dash-role">
          <small>MODE TAMPILAN</small>
          <strong>{superadmin ? "Superadmin" : "Admin Koperasi"}</strong>
          <span>{superadmin ? "Kelola seluruh toko" : "Koperasi SMAN 5"}</span>
        </div>
        <div className="dash-nav-label">MENU UTAMA</div>
        <nav className="dash-nav">
          {nav.map((item) => (
            <button
              key={item.id}
              className={tab === item.id ? "selected" : ""}
              onClick={() => {
                setTab(item.id);
                setMenuOpen(false);
                setSearch("");
              }}
            >
              <item.icon size={18} />
              {item.label}
              {item.id === "payments" && <b>1</b>}
            </button>
          ))}
        </nav>
        <div className="dash-sidebar-bottom">
          <div className="dash-avatar">{superadmin ? "SA" : "RA"}</div>
          <div>
            <strong>{superadmin ? "Super Admin" : "Rina Amelia"}</strong>
            <small>
              {superadmin ? "Pengelola platform" : "Admin koperasi"}
            </small>
          </div>
          <ChevronDown size={16} />
        </div>
      </aside>
      {menuOpen && (
        <button
          className="dash-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Tutup menu"
        />
      )}
      <div className="dash-content">
        <header className="dash-header">
          <button
            className="dash-menu"
            onClick={() => setMenuOpen(true)}
            aria-label="Buka menu"
          >
            <Menu size={23} />
          </button>
          <div className="dash-breadcrumb">
            Dashboard <span>/</span> <strong>{title}</strong>
          </div>
          <div className="dash-header-right">
            <span className="dash-demo-pill">● Data demo</span>
            <div className="dash-avatar">{superadmin ? "SA" : "RA"}</div>
          </div>
        </header>
        <main className="dash-main">
          <div className="dash-page-head">
            <div>
              <span className="dash-eyebrow">
                {superadmin ? "PANEL SUPERADMIN" : "PANEL ADMIN KOPERASI"}
              </span>
              <h1>
                {tab === "overview"
                  ? `Selamat datang, ${superadmin ? "Super Admin" : "Rina"} 👋`
                  : title}
              </h1>
              <p>
                {tab === "overview"
                  ? `Berikut aktivitas ${superadmin ? "seluruh toko" : "koperasi"} hari ini.`
                  : `Kelola ${title.toLowerCase()} Food Heroes dari halaman ini.`}
              </p>
            </div>
            {tab === "shops" && (
              <button
                className="dash-primary"
                onClick={() => openModal("shop")}
              >
                <Plus size={17} /> Tambah toko
              </button>
            )}
            {tab === "foods" && (
              <button
                className="dash-primary"
                onClick={() => openModal("food")}
              >
                <Plus size={17} /> Tambah makanan
              </button>
            )}
          </div>
          {tab === "overview" && (
            <>
              <div className="metric-grid">
                <Metric
                  label={superadmin ? "Total toko" : "Total makanan"}
                  value={
                    superadmin ? String(shops.length) : String(foods.length)
                  }
                  icon={superadmin ? Store : Package}
                  trend="Aktif saat ini"
                />
                <Metric
                  label="Pesanan hari ini"
                  value={String(shownOrders.length)}
                  icon={ClipboardList}
                  trend="Semua metode bayar"
                />
                <Metric
                  label="Menunggu tindakan"
                  value={String(
                    shownOrders.filter((o) => o.status.startsWith("Menunggu"))
                      .length,
                  )}
                  icon={CreditCard}
                  trend="Perlu diperiksa"
                />
                <Metric
                  label="Total penjualan"
                  value={money(shownOrders.reduce((a, b) => a + b.total, 0))}
                  icon={BarChart3}
                  trend="Data simulasi"
                />
              </div>
              <div className="dash-two-col">
                <section className="dash-card">
                  <div className="dash-card-head">
                    <div>
                      <h2>Pesanan terbaru</h2>
                      <p>Pantau transaksi yang baru masuk</p>
                    </div>
                    <button onClick={() => setTab("orders")}>
                      Lihat semua →
                    </button>
                  </div>
                  <OrderList
                    orders={shownOrders.slice(0, 3)}
                    onAction={updateOrder}
                    showShop={superadmin}
                  />
                </section>
                <section className="dash-card">
                  <div className="dash-card-head">
                    <div>
                      <h2>{superadmin ? "Toko terdaftar" : "Stok makanan"}</h2>
                      <p>
                        {superadmin
                          ? "Status koperasi dan kantin"
                          : "Perlu diperhatikan hari ini"}
                      </p>
                    </div>
                  </div>
                  {superadmin
                    ? shops.map((s) => (
                        <div className="side-list" key={s.id}>
                          <div className="mini-icon">
                            <Store size={18} />
                          </div>
                          <div>
                            <strong>{s.name}</strong>
                            <small>{s.admin}</small>
                          </div>
                          <span
                            className={
                              s.status === "Aktif" ? "pill green" : "pill gray"
                            }
                          >
                            {s.status}
                          </span>
                        </div>
                      ))
                    : foods
                        .filter((f) => f.stock <= 10)
                        .map((f) => (
                          <div className="side-list" key={f.id}>
                            <div className="mini-icon">
                              <Package size={18} />
                            </div>
                            <div>
                              <strong>{f.name}</strong>
                              <small>{f.category}</small>
                            </div>
                            <span
                              className={
                                f.stock === 0 ? "pill red" : "pill amber"
                              }
                            >
                              {f.stock} stok
                            </span>
                          </div>
                        ))}
                </section>
              </div>
            </>
          )}
          {tab === "shops" && (
            <section className="dash-card">
              <TableToolbar
                search={search}
                setSearch={setSearch}
                placeholder="Cari nama toko..."
              />
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>Toko / koperasi</th>
                      <th>Admin</th>
                      <th>Produk</th>
                      <th>Pesanan</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shops
                      .filter((s) =>
                        s.name.toLowerCase().includes(search.toLowerCase()),
                      )
                      .map((s) => (
                        <tr key={s.id}>
                          <td>
                            <div className="table-name">
                              <span className="mini-icon">
                                <Store size={17} />
                              </span>
                              <strong>{s.name}</strong>
                            </div>
                          </td>
                          <td>{s.admin}</td>
                          <td>{s.products}</td>
                          <td>{s.orders}</td>
                          <td>
                            <span
                              className={
                                s.status === "Aktif"
                                  ? "pill green"
                                  : "pill gray"
                              }
                            >
                              {s.status}
                            </span>
                          </td>
                          <td>
                            <button
                              className="table-action"
                              onClick={() =>
                                setShops((prev) =>
                                  prev.map((x) =>
                                    x.id === s.id
                                      ? {
                                          ...x,
                                          status:
                                            x.status === "Aktif"
                                              ? "Nonaktif"
                                              : "Aktif",
                                        }
                                      : x,
                                  ),
                                )
                              }
                            >
                              {s.status === "Aktif"
                                ? "Nonaktifkan"
                                : "Aktifkan"}
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          {tab === "foods" && (
            <section className="dash-card">
              <TableToolbar
                search={search}
                setSearch={setSearch}
                placeholder="Cari makanan..."
              />
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>Nama makanan</th>
                      <th>Kategori</th>
                      <th>Harga</th>
                      <th>Stok</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {foods
                      .filter((f) =>
                        f.name.toLowerCase().includes(search.toLowerCase()),
                      )
                      .map((f) => (
                        <tr key={f.id}>
                          <td>
                            <div className="table-name">
                              <span className="mini-icon">
                                <Package size={17} />
                              </span>
                              <strong>{f.name}</strong>
                            </div>
                          </td>
                          <td>{f.category}</td>
                          <td>{money(f.price)}</td>
                          <td>{f.stock}</td>
                          <td>
                            <span
                              className={
                                f.status === "Aktif"
                                  ? "pill green"
                                  : "pill gray"
                              }
                            >
                              {f.status}
                            </span>
                          </td>
                          <td>
                            <button
                              className="table-action"
                              onClick={() =>
                                setFoods((prev) =>
                                  prev.map((x) =>
                                    x.id === f.id
                                      ? {
                                          ...x,
                                          stock: x.stock + 1,
                                          status: "Aktif",
                                        }
                                      : x,
                                  ),
                                )
                              }
                            >
                              + Stok
                            </button>
                            <button
                              className="table-icon"
                              aria-label={`Hapus ${f.name}`}
                              onClick={() =>
                                setFoods((prev) =>
                                  prev.filter((x) => x.id !== f.id),
                                )
                              }
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          {(tab === "orders" || tab === "payments") && (
            <section className="dash-card">
              <div className="dash-card-head">
                <div>
                  <h2>
                    {tab === "payments"
                      ? "Verifikasi pembayaran"
                      : "Daftar pesanan"}
                  </h2>
                  <p>
                    {tab === "payments"
                      ? "Periksa transfer manual atau konfirmasi COD"
                      : "Semua transaksi yang tercatat"}
                  </p>
                </div>
              </div>
              <OrderList
                orders={
                  tab === "payments"
                    ? shownOrders.filter((o) => o.status.startsWith("Menunggu"))
                    : shownOrders
                }
                onAction={updateOrder}
                showShop={superadmin}
              />
            </section>
          )}
          {tab === "admins" && (
            <section className="dash-card">
              <div className="dash-card-head">
                <div>
                  <h2>Admin toko</h2>
                  <p>Akun pengelola setiap koperasi dan kantin</p>
                </div>
              </div>
              {shops.map((s) => (
                <div className="admin-row" key={s.id}>
                  <div className="dash-avatar">
                    {s.admin
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <strong>{s.admin}</strong>
                    <small>{s.name}</small>
                  </div>
                  <span
                    className={
                      s.status === "Aktif" ? "pill green" : "pill gray"
                    }
                  >
                    {s.status}
                  </span>
                </div>
              ))}
            </section>
          )}
          {tab === "settings" && (
            <section className="dash-card settings-card">
              <div className="dash-card-head">
                <div>
                  <h2>
                    {superadmin ? "Pengaturan platform" : "Profil koperasi"}
                  </h2>
                  <p>Contoh informasi yang dapat dikelola nanti</p>
                </div>
              </div>
              <label>
                Nama {superadmin ? "aplikasi" : "toko"}
                <input
                  defaultValue={superadmin ? "Food Heroes" : "Koperasi SMAN 5"}
                />
              </label>
              <label>
                {superadmin ? "Email kontak" : "Nomor rekening transfer"}
                <input
                  defaultValue={
                    superadmin ? "admin@foodheroes.id" : "123456789012 (BRI)"
                  }
                />
              </label>
              <button
                className="dash-primary"
                onClick={() => notify("Pengaturan demo tersimpan")}
              >
                Simpan perubahan
              </button>
            </section>
          )}
        </main>
      </div>
      {modal && (
        <div className="dash-modal-backdrop" onClick={() => setModal(null)}>
          <div className="dash-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-x"
              onClick={() => setModal(null)}
              aria-label="Tutup"
            >
              <X size={20} />
            </button>
            <h2>Tambah {modal === "shop" ? "toko / koperasi" : "makanan"}</h2>
            <p>Lengkapi informasi dasar untuk data demo.</p>
            <label>
              Nama {modal === "shop" ? "toko" : "makanan"}
              <input
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={
                  modal === "shop"
                    ? "Contoh: Koperasi Sekolah"
                    : "Contoh: Nasi Goreng"
                }
              />
            </label>
            <label>
              {modal === "shop" ? "Nama admin" : "Harga (Rp)"}
              <input
                value={extra}
                type={modal === "food" ? "number" : "text"}
                onChange={(e) => setExtra(e.target.value)}
                placeholder={modal === "shop" ? "Nama pengelola" : "15000"}
              />
            </label>
            <button
              className="dash-primary"
              onClick={save}
              disabled={!name.trim()}
            >
              <Check size={17} /> Simpan
            </button>
          </div>
        </div>
      )}
      {toast && (
        <div className="dash-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
function Metric({
  label,
  value,
  icon: Icon,
  trend,
}: {
  label: string;
  value: string;
  icon: typeof Store;
  trend: string;
}) {
  return (
    <div className="metric">
      <div className="metric-top">
        <span>{label}</span>
        <i>
          <Icon size={20} />
        </i>
      </div>
      <strong>{value}</strong>
      <small>{trend}</small>
    </div>
  );
}
function TableToolbar({
  search,
  setSearch,
  placeholder,
}: {
  search: string;
  setSearch: (s: string) => void;
  placeholder: string;
}) {
  return (
    <label className="dash-search">
      <Search size={18} />
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}
function OrderList({
  orders,
  onAction,
  showShop,
}: {
  orders: Order[];
  onAction: (id: string, status: string) => void;
  showShop: boolean;
}) {
  return (
    <div className="orders-list">
      {orders.length === 0 && (
        <p className="no-orders">Tidak ada pesanan saat ini.</p>
      )}
      {orders.map((o) => (
        <div className="order-row" key={o.id}>
          <div className="order-main">
            <strong>{o.id}</strong>
            <small>
              {o.buyer} • {o.items}
              {showShop ? ` • ${o.shop}` : ""}
            </small>
          </div>
          <div className="order-value">
            <strong>{money(o.total)}</strong>
            <small>{o.method}</small>
          </div>
          <span
            className={
              o.status === "Lunas"
                ? "pill green"
                : o.status === "Bukti ditolak"
                  ? "pill red"
                  : "pill amber"
            }
          >
            {o.status}
          </span>
          {o.status.startsWith("Menunggu") && (
            <div className="order-actions">
              <button onClick={() => onAction(o.id, "Lunas")}>
                Konfirmasi lunas
              </button>
              {o.method === "Transfer" && (
                <button onClick={() => onAction(o.id, "Bukti ditolak")}>
                  Tolak bukti
                </button>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
