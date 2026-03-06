// ============================================================
//  RESTAURANT APP — SHARED DATA & HELPER FUNCTIONS
//  Komunikasi antar web app menggunakan localStorage
// ============================================================

const STORAGE_KEY = 'restaurant_orders';

// ---- DATA MENU ----
const MENU = {
  makanan: [
    { id: 'f1', nama: 'Nasi Goreng Spesial', harga: 25000, emoji: '🍳', desc: 'Dengan telur, ayam, dan kerupuk' },
    { id: 'f2', nama: 'Mie Ayam Bakso', harga: 20000, emoji: '🍜', desc: 'Mie kenyal dengan topping bakso & ayam' },
    { id: 'f3', nama: 'Ayam Bakar', harga: 35000, emoji: '🍗', desc: 'Ayam kampung bakar dengan sambal kecap' },
    { id: 'f4', nama: 'Soto Ayam', harga: 22000, emoji: '🥣', desc: 'Kuah bening dengan suwiran ayam kampung' },
    { id: 'f5', nama: 'Gado-Gado', harga: 18000, emoji: '🥗', desc: 'Sayuran segar dengan bumbu kacang' },
    { id: 'f6', nama: 'Rendang Daging', harga: 40000, emoji: '🥩', desc: 'Daging sapi empuk dengan rempah pilihan' },
  ],
  minuman: [
    { id: 'd1', nama: 'Es Teh Manis', harga: 5000, emoji: '🧋', desc: 'Teh manis dingin segar' },
    { id: 'd2', nama: 'Es Jeruk', harga: 8000, emoji: '🍊', desc: 'Jeruk peras segar dengan es batu' },
    { id: 'd3', nama: 'Jus Alpukat', harga: 15000, emoji: '🥑', desc: 'Alpukat pilihan, susu, dan gula aren' },
    { id: 'd4', nama: 'Kopi Hitam', harga: 10000, emoji: '☕', desc: 'Robusta Flores diseduh panas' },
    { id: 'd5', nama: 'Air Mineral', harga: 5000, emoji: '💧', desc: 'Botol 600ml' },
    { id: 'd6', nama: 'Teh Tarik', harga: 12000, emoji: '🍵', desc: 'Teh susu khas kafe' },
  ]
};

// ---- STATUS ORDER ----
// menunggu → dimasak → selesai_masak → dibayar
const STATUS = {
  MENUNGGU: 'menunggu',
  DIMASAK: 'dimasak',
  SELESAI_MASAK: 'selesai_masak',
  DIBAYAR: 'dibayar',
};

const STATUS_LABEL = {
  menunggu: { label: 'Menunggu', color: '#f59e0b' },
  dimasak: { label: 'Sedang Dimasak', color: '#3b82f6' },
  selesai_masak: { label: 'Siap Disajikan', color: '#10b981' },
  dibayar: { label: 'Selesai / Dibayar', color: '#6b7280' },
};

// ---- HELPER FUNCTIONS ----

function getOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function addOrder(orderData) {
  const orders = getOrders();
  const newOrder = {
    id: 'ORD-' + Date.now(),
    timestamp: new Date().toISOString(),
    meja: orderData.meja,
    items: orderData.items,
    total: orderData.total,
    status: STATUS.MENUNGGU,
    catatan: orderData.catatan || '',
  };
  orders.push(newOrder);
  saveOrders(orders);
  return newOrder;
}

function updateOrderStatus(orderId, newStatus) {
  const orders = getOrders();
  const idx = orders.findIndex(o => o.id === orderId);
  if (idx !== -1) {
    orders[idx].status = newStatus;
    orders[idx].updatedAt = new Date().toISOString();
    saveOrders(orders);
    return true;
  }
  return false;
}

function deleteOrder(orderId) {
  const orders = getOrders().filter(o => o.id !== orderId);
  saveOrders(orders);
}

function clearAllOrders() {
  localStorage.removeItem(STORAGE_KEY);
}

function getSalesReport() {
  const orders = getOrders();
  const paid = orders.filter(o => o.status === STATUS.DIBAYAR);
  const totalPendapatan = paid.reduce((sum, o) => sum + o.total, 0);
  return { totalPesanan: orders.length, totalSelesai: paid.length, totalPendapatan, orders };
}

function formatRupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}

function formatTime(isoString) {
  if (!isoString) return '-';
  const d = new Date(isoString);
  return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function formatDate(isoString) {
  if (!isoString) return '-';
  const d = new Date(isoString);
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
}

function getTableParam() {
  const params = new URLSearchParams(window.location.search);
  return params.get('meja') || '?';
}
