
// Kunci penyimpanan data
const STORAGE_KEY = "catatanPesananWarung_v1";

// Menu contoh awal
const sampleMenus = [
  { id: "m1", name: "Nasi Goreng", price: 15000 },
  { id: "m2", name: "Mie Goreng", price: 12000 },
  { id: "m3", name: "Es Teh", price: 5000 }
];

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

const el = (id) => document.getElementById(id);
let menus = [];
let orders = [];
let toastTimer;

// Membaca data dari penyimpanan browser
function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.menus) && Array.isArray(saved.orders)) {
      menus = saved.menus;
      orders = saved.orders;
    } else {
      menus = [...sampleMenus];
      orders = [];
      saveData();
    }
  } catch (error) {
    menus = [...sampleMenus];
    orders = [];
    saveData();
  }
}

// Menyimpan data
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ menus, orders }));
}

function makeId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function showToast(message) {
  const toast = el("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

// Mendapatkan tanggal hari ini
function todayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(date = new Date()) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  }).format(date);
}

function todayOrders() {
  return orders.filter((order) => order.date === todayKey());
}

// Menampilkan pilihan menu
function renderMenuOptions() {
  const select = el("order-menu");
  const previousValue = select.value;
  select.innerHTML = '<option value="">-- Pilih menu --</option>';

  menus.forEach((menu) => {
    const option = document.createElement("option");
    option.value = menu.id;
    option.textContent = `${menu.name} — ${rupiah.format(menu.price)}`;
    select.appendChild(option);
  });

  if (menus.some((menu) => menu.id === previousValue)) {
    select.value = previousValue;
  }
  updateOrderTotal();
}

// Menampilkan daftar menu
function renderMenus() {
  const list = el("menu-list");
  list.replaceChildren();

  if (menus.length === 0) {
    list.innerHTML = '<div class="empty-state">Belum ada menu. Tambahkan menu jualan Anda di atas.</div>';
    return;
  }

  menus.forEach((menu) => {
    const item = document.createElement("div");
    item.className = "menu-item";

    const main = document.createElement("div");
    main.className = "item-main";

    const name = document.createElement("span");
    name.className = "item-name";
    name.textContent = menu.name;

    const price = document.createElement("span");
    price.className = "item-detail";
    price.textContent = rupiah.format(menu.price);

    main.append(name, price);

    const actions = document.createElement("div");
    actions.className = "item-actions";

    const editButton = document.createElement("button");
    editButton.className = "small-button";
    editButton.type = "button";
    editButton.textContent = "Ubah";
    editButton.addEventListener("click", () => startEditMenu(menu.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "small-button delete";
    deleteButton.type = "button";
    deleteButton.textContent = "Hapus";
    deleteButton.addEventListener("click", () => deleteMenu(menu.id));

    actions.append(editButton, deleteButton);
    item.append(main, actions);
    list.appendChild(item);
  });
}

// Menampilkan riwayat pesanan hari ini
function renderOrders() {
  const list = el("order-list");
  const dailyOrders = todayOrders();
  const income = dailyOrders.reduce((sum, order) => sum + order.total, 0);

  list.replaceChildren();

  if (dailyOrders.length === 0) {
    list.innerHTML = '<div class="empty-state">Belum ada pesanan hari ini.<br>Pesanan yang disimpan akan muncul di sini.</div>';
  } else {
    [...dailyOrders].reverse().forEach((order) => {
      const item = document.createElement("div");
      item.className = "order-item";

      const main = document.createElement("div");
      main.className = "item-main";

      const name = document.createElement("span");
      name.className = "item-name";
      name.textContent = order.menuName;

      const detail = document.createElement("span");
      detail.className = "item-detail";
      detail.textContent = `${order.quantity} × ${rupiah.format(order.unitPrice)} · ${order.time}`;

      main.append(name, detail);

      const right = document.createElement("div");
      right.className = "order-right";

      const price = document.createElement("span");
      price.className = "item-price";
      price.textContent = rupiah.format(order.total);

      const deleteButton = document.createElement("button");
      deleteButton.className = "small-button delete";
      deleteButton.type = "button";
      deleteButton.textContent = "Hapus";
      deleteButton.setAttribute("aria-label", `Hapus pesanan ${order.menuName}`);
      deleteButton.addEventListener("click", () => deleteOrder(order.id));

      right.append(price, deleteButton);
      item.append(main, right);
      list.appendChild(item);
    });
  }

  el("today-income").textContent = rupiah.format(income);
  el("history-income").textContent = rupiah.format(income);
  el("today-order-count").textContent = dailyOrders.length;
}

function renderAll() {
  renderMenuOptions();
  renderMenus();
  renderOrders();
  el("today-date").textContent = formatDate();
}

// Menghitung total harga otomatis
function updateOrderTotal() {
  const menu = menus.find((item) => item.id === el("order-menu").value);
  const quantity = Number(el("order-quantity").value);

  const total = menu && Number.isInteger(quantity) && quantity > 0
    ? menu.price * quantity : 0;

  el("order-total").textContent = rupiah.format(total);
}

// Menambah atau mengubah menu
el("menu-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = el("menu-name").value.trim();
  const price = Number(el("menu-price").value);
  const editingId = el("menu-id").value;

  if (!name) {
    showToast("Nama menu tidak boleh kosong.");
    el("menu-name").focus();
    return;
  }

  if (!Number.isFinite(price) || price <= 0 || !Number.isInteger(price)) {
    showToast("Harga harus berupa angka lebih dari 0.");
    el("menu-price").focus();
    return;
  }

  if (editingId) {
    const menu = menus.find((item) => item.id === editingId);
    if (menu) {
      menu.name = name;
      menu.price = price;
      showToast("Menu berhasil diubah.");
    }
  } else {
    menus.push({ id: makeId(), name, price });
    showToast("Menu berhasil ditambahkan.");
  }

  saveData();
  resetMenuForm();
  renderAll();
});

// Mengisi form saat menu akan diubah
function startEditMenu(id) {
  const menu = menus.find((item) => item.id === id);
  if (!menu) return;

  el("menu-id").value = menu.id;
  el("menu-name").value = menu.name;
  el("menu-price").value = menu.price;
  el("save-menu-button").textContent = "Simpan Perubahan";
  el("cancel-edit-button").classList.remove("hidden");
  el("menu-name").focus();
}

function resetMenuForm() {
  el("menu-form").reset();
  el("menu-id").value = "";
  el("save-menu-button").textContent = "＋ Tambah Menu";
  el("cancel-edit-button").classList.add("hidden");
}

el("cancel-edit-button").addEventListener("click", resetMenuForm);

// Menghapus menu
function deleteMenu(id) {
  const menu = menus.find((item) => item.id === id);
  if (!menu) return;

  if (!confirm(`Hapus menu "${menu.name}" dari daftar menu? Riwayat pesanan lama tidak ikut terhapus.`)) return;

  menus = menus.filter((item) => item.id !== id);

  if (el("menu-id").value === id) resetMenuForm();

  saveData();
  renderAll();
  showToast("Menu berhasil dihapus.");
}

// Menyimpan pesanan
el("order-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const menu = menus.find((item) => item.id === el("order-menu").value);
  const quantity = Number(el("order-quantity").value);

  if (!menu) {
    showToast("Silakan pilih menu terlebih dahulu.");
    return;
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    showToast("Jumlah harus berupa angka bulat lebih dari 0.");
    el("order-quantity").focus();
    return;
  }

  const now = new Date();

  orders.push({
    id: makeId(),
    menuId: menu.id,
    menuName: menu.name,
    unitPrice: menu.price,
    quantity,
    total: menu.price * quantity,
    date: todayKey(),
    time: now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit"
    })
  });

  saveData();
  el("order-quantity").value = "1";
  updateOrderTotal();
  renderOrders();
  showToast("Pesanan berhasil disimpan.");
});

// Menghapus pesanan dengan konfirmasi
function deleteOrder(id) {
  const order = orders.find((item) => item.id === id);
  if (!order) return;

  if (!confirm(`Hapus pesanan ${order.menuName} (${order.quantity} porsi) senilai ${rupiah.format(order.total)}?`)) return;

  orders = orders.filter((item) => item.id !== id);
  saveData();
  renderOrders();
  showToast("Pesanan berhasil dihapus.");
}

// Tombol dan input jumlah pesanan
el("order-menu").addEventListener("change", updateOrderTotal);
el("order-quantity").addEventListener("input", updateOrderTotal);

el("decrease-quantity").addEventListener("click", () => {
  const input = el("order-quantity");
  input.value = Math.max(1, (Number(input.value) || 1) - 1);
  updateOrderTotal();
});

el("increase-quantity").addEventListener("click", () => {
  const input = el("order-quantity");
  input.value = Math.max(1, Number(input.value) || 1) + 1;
  updateOrderTotal();
});

// Menjalankan aplikasi
loadData();
renderAll();
