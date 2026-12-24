const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const money = (n) => `₹${n.toLocaleString("en-IN")}`;

/* Catalogue (sample data — edit here).
   To use a real photo, add img: "assets/name.jpg" to a product. */
const products = [
  { id: "green", name: "Green Leaf Lettuce", cat: "Lettuce", price: 79, unit: "1 head · ~150 g", note: "Soft, frilly all-rounder.", tag: "Bestseller", colors: ["#4f8f1f", "#7cc22f", "#b6e35a"] },
  { id: "romaine", name: "Romaine", cat: "Lettuce", price: 99, unit: "1 head · ~180 g", note: "Crunchy. Made for Caesar.", colors: ["#2f6b23", "#579a33", "#bcd97a"], shape: "tall" },
  { id: "butter", name: "Butterhead", cat: "Lettuce", price: 109, unit: "1 head · ~140 g", note: "Tender, buttery cups.", colors: ["#6a9c2c", "#a6cf4f", "#e3f09a"], shape: "round" },
  { id: "lollo", name: "Lollo Rosso", cat: "Lettuce", price: 119, unit: "1 head · ~130 g", note: "Red, curly, mildly bitter.", colors: ["#5b1d34", "#8e2f4a", "#8fbe45"] },
  { id: "oak", name: "Red Oakleaf", cat: "Lettuce", price: 119, unit: "1 head · ~130 g", note: "Nutty, delicate leaves.", colors: ["#4a2430", "#7d4046", "#9bbf52"], shape: "tall" },
  { id: "ice", name: "Iceberg", cat: "Lettuce", price: 89, unit: "1 head · ~300 g", note: "Cool crunch for burgers.", colors: ["#83b64a", "#b5d97c", "#e8f5c4"], shape: "round" },
  { id: "salad", name: "Mixed Salad Box", cat: "Salad boxes", price: 149, unit: "200 g box", note: "Washed, mixed leaves.", tag: "Ready to eat", colors: ["#2f6b23", "#8e2f4a", "#a6cf4f"] },
  { id: "caesar", name: "Caesar Kit", cat: "Salad boxes", price: 229, unit: "Serves 2", note: "Romaine, dressing, croutons.", colors: ["#3c7a28", "#76ad3c", "#e2d08a"], shape: "tall" },
  { id: "basil", name: "Italian Basil", cat: "Herbs", price: 59, unit: "50 g", note: "Fragrant, for pesto.", colors: ["#1f5c25", "#35873a", "#63b84e"] },
  { id: "mint", name: "Mint", cat: "Herbs", price: 39, unit: "100 g", note: "Fresh for chutneys and drinks.", colors: ["#1c6b45", "#2f9a5f", "#76c98c"] },
  { id: "weekly", name: "Weekly Lettuce Box", cat: "Subscriptions", price: 299, unit: "4 heads · one delivery", note: "Grower's pick of the week.", tag: "Save more", colors: ["#4f8f1f", "#8e2f4a", "#b6e35a"] },
  { id: "monthly", name: "Monthly Greens Plan", cat: "Subscriptions", price: 1099, unit: "16 heads · 4 deliveries", note: "A fresh box every week.", colors: ["#2f6b23", "#6a9c2c", "#e3f09a"], shape: "round" },
];
const areas = ["Banjara Hills", "Jubilee Hills", "Somajiguda", "Begumpet", "Himayatnagar", "Ameerpet"];
const FREE_OVER = 299, FEE = 29;
const stages = ["Order placed", "Harvested", "Packed & chilled", "Out for delivery", "Delivered"];

/* Simple lettuce illustration: rings of ruffled leaves */
function art(p) {
  const tall = p.shape === "tall", round = p.shape === "round";
  let leaves = "";
  p.colors.forEach((color, ring) => {
    const n = 9 - ring * 2, len = 46 - ring * 11, w = (round ? 30 : 23) - ring * 5;
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i + ring * 23;
      const d = `M0 0C${-w} ${-len * 0.25} ${-w} ${-len * 0.8} ${-w * 0.55} ${-len * 0.92}Q${-w * 0.3} ${-len * 1.14} 0 ${-len}Q${w * 0.35} ${-len * 1.16} ${w * 0.6} ${-len * 0.9}C${w} ${-len * 0.75} ${w} ${-len * 0.25} 0 0Z`;
      leaves += `<g transform="rotate(${a})"><path d="${d}" fill="${color}" stroke="#0004"/><path d="M0 0L0 ${-len * 0.75}" stroke="#ffffff44"/></g>`;
    }
  });
  return `<svg viewBox="-60 -60 120 120" aria-hidden="true"><g transform="scale(${tall ? "0.82,1.14" : "1.05,1.05"})">${leaves}</g></svg>`;
}
const picture = (p) => (p.img ? `<img src="${p.img}" alt="">` : art(p));

/* State (saved in this browser) */
const store = (k, v) => (v === undefined ? JSON.parse(localStorage.getItem("fresh-" + k)) : localStorage.setItem("fresh-" + k, JSON.stringify(v)));
let cart = store("cart") || {};
let cat = "All", view = "cart";

const items = () => products.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
const totals = () => {
  const sub = items().reduce((s, i) => s + i.price * i.qty, 0);
  const fee = sub && sub < FREE_OVER ? FEE : 0;
  return { sub, fee, total: sub + fee, count: items().reduce((s, i) => s + i.qty, 0) };
};
const stepper = (id) => `<div class="qty"><button data-id="${id}" data-d="-1" aria-label="Remove one">−</button><span>${cart[id]}</span><button data-id="${id}" data-d="1" aria-label="Add one">+</button></div>`;

function render() {
  const q = $("#search").value.trim().toLowerCase(), sort = $("#sort").value;
  const list = products.filter((p) => (cat === "All" || p.cat === cat) && `${p.name} ${p.cat} ${p.note}`.toLowerCase().includes(q));
  if (sort) list.sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
  $("#title").textContent = q ? `Results for “${q}”` : cat === "All" ? "Fresh today" : cat;
  $("#products").innerHTML = list.map((p) => `<article class="card product">
    <div class="art">${picture(p)}${p.tag ? `<small>${p.tag}</small>` : ""}</div>
    <div class="info"><h4>${p.name}</h4><small>${p.unit}</small><p>${p.note}</p>
    <div class="buy"><strong>${money(p.price)}</strong>${cart[p.id] ? stepper(p.id) : `<button class="add" data-id="${p.id}" data-d="1">ADD +</button>`}</div></div></article>`).join("") || "<p>No greens match that search.</p>";
  const t = totals();
  $("#count").textContent = t.count;
  $("#floating").hidden = !t.count;
  $("#floating").textContent = `${t.count} item${t.count > 1 ? "s" : ""} · ${money(t.sub)} — View cart →`;
}

/* Drawer: cart, tracking, order history */
function renderDrawer(order) {
  const body = $("#drawer-body"), title = $("#drawer-title");
  if (view === "cart") {
    title.textContent = "Your cart";
    const t = totals();
    if (!t.count) return (body.innerHTML = "<p>Your cart is empty. Add some greens.</p>");
    body.innerHTML = items().map((i) => `<div class="line"><span>${i.name}<br><small>${money(i.price)} · ${i.unit}</small></span>${stepper(i.id)}</div>`).join("") +
      `<div class="bill"><div><span>Items</span><span>${money(t.sub)}</span></div><div><span>Delivery</span><span>${t.fee ? money(t.fee) : "Free"}</span></div><div><span>To pay</span><span>${money(t.total)}</span></div></div>
      ${t.fee ? `<p class="mono">Add ${money(FREE_OVER - t.sub)} more for free delivery.</p>` : ""}
      <form id="checkout">
        <label>Name<input name="name" required autocomplete="name"></label>
        <label>Phone<input name="phone" type="tel" required pattern="[0-9+ \\-]{10,15}" title="10–15 digits" autocomplete="tel"></label>
        <label>Address in ${$("#area").value}<textarea name="address" rows="2" required></textarea></label>
        <label>Delivery slot<select name="slot"><option>Tomorrow, 7–9 AM</option><option>Tomorrow, 5–8 PM</option></select></label>
        <label>Payment<select name="pay"><option>Cash on delivery</option></select></label>
        <button class="btn">Place demo order · ${money(t.total)}</button>
      </form>`;
  } else if (view === "track") {
    title.textContent = `Order ${order.id}`;
    // Demo: the status advances one step every 8 seconds
    const step = Math.min(stages.length - 1, Math.floor((Date.now() - order.at) / 8000));
    body.innerHTML = `<p>${esc(order.slot)} · ${esc(order.area)}<br>${money(order.total)} · ${esc(order.pay)}</p>
      <ol class="track">${stages.map((s, i) => `<li class="${i <= step ? "on" : ""}">${s}</li>`).join("")}</ol>
      <p class="mono">Simulated tracking. No real delivery is scheduled.</p>`;
  } else {
    title.textContent = "My orders";
    body.innerHTML = (store("orders") || []).map((o) => `<div class="order"><strong>${o.id}</strong> · ${money(o.total)}<br><span class="mono">${o.summary.map(esc).join(", ")}</span><br><button class="pill" data-track="${o.id}">Track</button></div>`).join("") || "<p>No orders yet.</p>";
  }
}
let current;
function open(v, order) {
  view = v; current = order;
  renderDrawer(order);
  if (!$("#drawer").open) $("#drawer").showModal();
}
setInterval(() => { if (view === "track" && $("#drawer").open) renderDrawer(current); }, 2000);

function change(id, d) {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  store("cart", cart);
  render();
  if ($("#drawer").open) renderDrawer();
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.d) {
    const inDrawer = b.closest("#drawer");
    change(b.dataset.id, +b.dataset.d);
    (inDrawer ? $("#drawer") : $("#products")).querySelector(`[data-id="${b.dataset.id}"]`)?.focus();
  } else if (b.dataset.cat) {
    cat = b.dataset.cat;
    drawCats(); render();
  } else if (b.dataset.track) open("track", store("orders").find((o) => o.id === b.dataset.track));
  else if (b.id === "cart-btn" || b.id === "floating") open("cart");
  else if (b.id === "orders-btn") open("orders");
  else if (b.dataset.open) open(b.dataset.open);
  else if (b.id === "close") $("#drawer").close();
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = Object.fromEntries(new FormData(e.target));
  // Only what tracking needs is kept; name, phone and address are not stored
  const order = { id: "FR-" + Date.now().toString(36).toUpperCase().slice(-6), at: Date.now(), slot: form.slot, pay: form.pay, area: $("#area").value, total: totals().total, summary: items().map((i) => `${i.qty} × ${i.name}`) };
  store("orders", [order, ...(store("orders") || [])]);
  cart = {}; store("cart", cart);
  render(); open("track", order);
});

function drawCats() {
  $("#cats").innerHTML = ["All", ...new Set(products.map((p) => p.cat))].map((c) => `<button class="pill" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join("");
}
$("#area").innerHTML = areas.map((a) => `<option>${a}</option>`).join("");
$("#area").value = store("area") || areas[0];
$("#area").addEventListener("change", (e) => store("area", e.target.value));
$("#search").addEventListener("input", render);
$("#sort").addEventListener("change", render);
drawCats();
render();
