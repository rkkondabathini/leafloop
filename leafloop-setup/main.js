const $ = (s) => document.querySelector(s);
const pad = (n) => String(n).padStart(2, "0");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* Content (edit here) */
// Add your real details; a button appears for each one that is filled in
const contact = { phone: "", whatsapp: "", email: "" }; // e.g. phone: "+91…", whatsapp: "91…" (digits only)
// Add only real customers who agreed to be named: { name: "", place: "", quote: "" }
const stories = [];
const steps = [
  ["Site survey", "We check sunlight, water, power and load capacity."],
  ["Design", "Layout, system size, crop plan and a written quote."],
  ["Installation", "Channels, reservoirs, pumps, dosing and sensors."],
  ["Training", "Hands-on sessions for you and your staff."],
  ["First harvest & support", "We guide the first crop cycle and stay on call."],
];
const packs = [
  { name: "Home & Rooftop", from: "₹45,000", img: "dwc.jpg", alt: "Young plants in a compact hydroponic planter", size: "100–600 sq ft", max: 600, items: ["Compact NFT racks", "pH & EC testing kit", "Seed and nutrient starter pack", "1-day training"] },
  { name: "Commercial Starter", from: "₹6 lakh", img: "leaves.jpg", alt: "Dense green lettuce crop", size: "600–2,000 sq ft", max: 2000, hot: true, items: ["Multi-tier NFT channels", "Automated nutrient dosing", "IoT sensor dashboard", "3-day staff training"] },
  { name: "Full Facility", from: "₹25 lakh", img: "lettuce.jpg", alt: "A full head of green leaf lettuce", size: "2,000+ sq ft", max: Infinity, items: ["Nursery and NFT hall", "Post-harvest and cold room planning", "IoT monitoring and alerts", "Full staff training with SOPs"] },
];
const modules = [
  ["Hydroponics basics", "How NFT works, parts of the system and daily routine."],
  ["Seeding & nursery", "Germination trays, seedling care and transplanting."],
  ["Nutrients, pH & EC", "Mixing, testing and correcting. Target pH 5.5–6.5 and EC 1.0–1.8 mS/cm."],
  ["Pests & hygiene", "Clean-zone habits, scouting and prevention."],
  ["Harvest & post-harvest", "Cutting, washing, pre-cooling, packing and storage."],
  ["Troubleshooting & records", "Pump failures, heat stress, alerts and crop logs."],
];
const faqs = [
  ["Do I need farming experience?", "No. Training starts from the basics and continues through your first crop cycle."],
  ["What space do I need?", "A rooftop, room, polyhouse or open plot with water and reliable power. The site visit confirms it."],
  ["What can I grow?", "Lettuce is our main crop. Leafy greens and herbs also suit NFT."],
  ["How much does it cost?", "Packages show a sample starting price. Your written quote depends on size, site and automation."],
  ["What returns can I expect?", "We don't promise a return. It depends on your yield, selling price, running costs and losses. Try the calculator with cautious numbers."],
  ["Will you buy my harvest?", "Not as a guarantee today. Plan your buyers before you build."],
];

$("#steps").innerHTML = steps.map(([t, p], i) => `<li class="card"><small>${pad(i + 1)}</small><h3>${t}</h3><p>${p}</p></li>`).join("");
$("#packs").innerHTML = packs.map((p) => `<article class="card pack ${p.hot ? "hot" : ""}">
  <img src="assets/${p.img}" alt="${p.alt}" loading="lazy"><small class="kicker">${p.size}</small><h3>${p.name}</h3><p class="from">From <strong>${p.from}</strong> <span class="sample">Sample</span></p><ul>${p.items.map((i) => `<li>${i}</li>`).join("")}</ul>
  <a class="btn sm" href="#book" data-pack="${p.name}">Book this package</a></article>`).join("");
$("#modules").innerHTML = modules.map(([t, p], i) => `<details data-n="${pad(i + 1)}" ${i ? "" : "open"}><summary><small>Module ${i + 1}</small>${t}</summary><p>${p}</p></details>`).join("");
$("#faqs").innerHTML = faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
$("#pack").innerHTML = ["Not sure yet", ...packs.map((p) => p.name)].map((n) => `<option>${n}</option>`).join("");
$("#packs").addEventListener("click", (e) => { if (e.target.dataset.pack) $("#pack").value = e.target.dataset.pack; });

const inr = (n) => (n < 0 ? "−₹" : "₹") + Math.abs(Math.round(n)).toLocaleString("en-IN");
function estimate() {
  const a = +$("#area").value, price = +$("#price").value, cost = +$("#cost").value, loss = +$("#loss").value;
  const grown = (a * 2 * 30) / 35, sold = Math.round(grown * (1 - loss / 100));
  $("#area-v").textContent = `${a.toLocaleString("en-IN")} sq ft`;
  $("#price-v").textContent = inr(price);
  $("#cost-v").textContent = inr(cost);
  $("#loss-v").textContent = `${loss}%`;
  $("#heads").textContent = sold.toLocaleString("en-IN");
  $("#revenue").textContent = inr(sold * price);
  $("#running").textContent = inr(grown * cost); // every head grown costs money, sold or not
  $("#surplus").textContent = inr(sold * price - grown * cost);
  $("#surplus").classList.toggle("neg", sold * price < grown * cost);
  $("#fit").textContent = packs.find((p) => a <= p.max).name;
}
["#area", "#price", "#cost", "#loss"].forEach((id) => $(id).addEventListener("input", estimate));
estimate();

$("#from").textContent = packs[0].from;

const links = [
  contact.phone && [`tel:${contact.phone}`, "Call us"],
  contact.whatsapp && [`https://wa.me/${contact.whatsapp}`, "WhatsApp"],
  contact.email && [`mailto:${contact.email}`, "Email"],
].filter(Boolean);
$("#contacts").innerHTML = links.length
  ? links.map(([href, t]) => `<a class="pill" href="${href}">${t}</a>`).join("")
  : `<p class="mono">Phone, WhatsApp and email buttons will appear here once added.</p>`;

if (stories.length) $("#stories").innerHTML = `<h3 class="stories-title">From our growers</h3><div class="money">${stories.map((t) =>
  `<blockquote class="card"><p>“${esc(t.quote)}”</p><small>${esc(t.name)} · ${esc(t.place)}</small></blockquote>`).join("")}</div>`;

/* Help me choose */
const help = $("#help");
$("#choices").innerHTML = [["Up to 600 sq ft", packs[0].name], ["600–2,000 sq ft", packs[1].name], ["More than 2,000 sq ft", packs[2].name], ["I'm not sure", "Not sure yet"]]
  .map(([label, pack]) => `<button type="button" class="pill" data-choice="${pack}">${label}</button>`).join("");
document.querySelectorAll("[data-help]").forEach((b) => b.addEventListener("click", () => help.showModal()));
help.addEventListener("click", (e) => {
  if (e.target.dataset.choice) {
    $("#pack").value = e.target.dataset.choice;
    help.close();
    $("#book").scrollIntoView();
  } else if (e.target === help || e.target.classList.contains("x")) help.close();
});

/* Booking (stored in this browser only) */
const KEY = "leafloop-bookings";
const load = () => JSON.parse(localStorage.getItem(KEY) || "[]");
function renderMine() {
  const list = load();
  $("#mine").innerHTML = list.length ? `<small class="kicker">Your requests</small>` + list.map((b) =>
    `<article><span>${esc(b.id)} · ${esc(b.pack)}</span><span class="mono">${esc(b.date)}</span></article>`).join("") : "";
}
const now = new Date();
$("[name=date]").min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  data.id = "LL-" + Date.now().toString(36).toUpperCase().slice(-6);
  localStorage.setItem(KEY, JSON.stringify([data, ...load()]));
  e.target.hidden = true;
  $("#done").hidden = false;
  $("#done").innerHTML = `<small class="kicker">Request ${data.id}</small><h3>Thanks, ${esc(data.name)}.</h3>
    <p>Your visit request for ${esc(data.date)} (${esc(data.pack)}, ${esc(data.staff)} to train) is saved in this demo.</p>
    <button class="pill" id="again">Make another request</button>`;
  renderMine();
});
$("#done").addEventListener("click", (e) => {
  if (e.target.id !== "again") return;
  $("#form").reset(); $("#form").hidden = false; $("#done").hidden = true;
});
renderMine();

const burger = $(".burger"), menu = $("#menu");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
menu.addEventListener("click", () => menu.classList.remove("open"));
