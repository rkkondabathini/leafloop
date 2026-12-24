const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const pad = (n) => String(n).padStart(2, "0");

/* ---------- Content (edit here) ---------- */

// To show a real drawing: put the image in assets/ and set src, e.g. src: "assets/site-plan.jpg"
const drawings = [
  { title: "Site Plan", type: "Plans", note: "Site layout, access and orientation", src: "" },
  { title: "Ground Floor Plan", type: "Plans", note: "Cultivation, processing and cold-chain zoning", src: "" },
  { title: "Zoning Diagram", type: "Plans", note: "Clean, cold and logistics zones", src: "" },
  { title: "Section A–A", type: "Sections", note: "Through the NFT cultivation hall", src: "" },
  { title: "Section B–B", type: "Sections", note: "Through processing and cold storage", src: "" },
  { title: "Concept Sketch", type: "Sketches", note: "Early idea of the seed-to-dispatch loop", src: "" },
];

const problems = [
  ["Operational inefficiency", "Disconnected growing and packing blocks delay harvest.", "Single-envelope linear zoning from NFT hall to processing and pre-cooling.", "Harvest-to-pre-cooling distance and cycle time."],
  ["Cross-contamination", "Paths for workers, inputs, produce and waste cross.", "Hygiene lobby, airlocks, washable drained floors and an isolated waste route.", "Zero circulation intersections across five zones."],
  ["Thermal & cooling loss", "Hyderabad's semi-arid heat stresses crops and cold rooms.", "Insulated cold-zone cluster, shaded west facades and passive ventilation.", "Simulated cooling load, U-values and energy intensity."],
  ["Water & nutrient waste", "Open systems waste water and destabilise pH/EC.", "Recirculating NFT, rainwater harvesting and IoT nutrient dosing.", "Water recovery rate and stability within target bands."],
];

const objectives = [
  ["Recirculating NFT systems", "Compare NFT (primary) with Deep Water Culture for structural load, thermal sensitivity and multi-tier yields.", "big"],
  ["Lettuce production cycles", "Understand production cycles, harvesting and post-harvest management for 5,000 plants."],
  ["Functional zoning", "Five zones: growing, transition, clean, cold and dark-store dispatch."],
  ["Efficient circulation", "Separate routes for workers, inputs, produce and waste."],
  ["Climate-responsive design", "A modular envelope suited to Hyderabad's climate and leased land."],
  ["Water & energy", "Closed-loop water recycling, rainwater harvesting, energy efficiency and renewables.", "wide"],
  ["IoT monitoring", "Track pH, EC, temperature, humidity and reservoir level."],
  ["Site & evaluation", "Fix a Central Hyderabad site and validate through AutoCAD / Revit BIM."],
];

// name, zone, description, points, uses water loop
const stages = [
  ["Nursery", "Growing zone", "Seeds are germinated and raised as seedlings in controlled trays before moving to the channels.", ["Germination and seedling trays", "Controlled light and humidity", "Direct link to the cultivation hall"], true],
  ["NFT Cultivation", "Growing zone", "Lettuce grows in sloped channels where a thin nutrient film recirculates from closed-loop reservoirs.", ["Sloped recirculating channels", "Chillers and backup pump", "IoT dosing units"], true],
  ["Harvest", "Transition zone", "Heads are cut and staged in crates along a short, direct transfer corridor.", ["Crate staging", "Short transfer route", "Isolated from organic waste exit"]],
  ["Processing", "Clean zone", "Washing, trimming and grading on FSSAI-compliant lines.", ["Entry only through sanitation lobby and airlock", "Washable, drained floors", "Waste leaves by its own route"]],
  ["Pre-cooling", "Cold zone", "Field heat is removed rapidly to protect freshness and shelf life.", ["Rapid heat-removal chamber", "Shares insulated walls with cold rooms", "Next to the plant room"]],
  ["Packaging", "Clean zone", "Food-grade packing of graded produce.", ["Food-grade packing lines", "Hygienic handling", "Flows straight into cold storage"]],
  ["Cold Storage", "Cold zone", "NCCD-compliant cold rooms hold packed lettuce until dispatch.", ["Clustered insulated envelope", "Adjacent plant room", "Temperature monitoring"]],
  ["Dispatch", "Logistics & admin", "Dark-store order staging and sealed loading bays supply nearby Central Hyderabad hubs.", ["Third-party refrigerated vans", "Sealed loading bays", "QC lab and admin"]],
];

const phases = [
  ["Research", "Problem & Gaps", "Define the gaps in integrating cultivation, post-harvest and distribution in one facility."],
  ["Research", "Standards Review", "BIS IS 18806:2024, FAO, UC Davis, FSSAI and NCCD 2025."],
  ["Research", "NFT vs. DWC Study", "Compare Nutrient Film Technique with Deep Water Culture."],
  ["Research", "Multi-Site Case Studies", "Document benchmarks in Hyderabad and Bangalore."],
  ["Analysis", "Site Selection & Climate Analysis", "Fix a leased-land plot by road access, water and power, solar exposure and regulations."],
  ["Analysis", "5,000-Plant Crop & MEP Sizing", "Size crop capacity, equipment, water and cold loads."],
  ["Design", "Five-Zone Programming", "Build the area programme and hygienic zoning."],
  ["Design", "Modular Massing", "Develop a demountable, climate-responsive massing."],
  ["Design", "AutoCAD Working Drawings", "Plans and Sections A-A and B-B."],
  ["Design", "Revit BIM, Solar & IoT Logic", "Coordinate the model, solar study and sensor logic."],
  ["Validation", "Validation Scorecard", "Assess workflow, hygiene, environment, water and energy."],
  ["Validation", "Thesis Portfolio", "Present the complete LEAFLOOP proposal."],
];

const strategies = [
  ["Climate-responsive planning", "North–south solar orientation, shaded west facades and high-albedo roofing."],
  ["Water recycling", "Closed-loop NFT recirculation keeps nutrient solution in use."],
  ["Rainwater harvesting", "Roof run-off from the monsoon supports the facility's water supply."],
  ["Energy efficiency", "A clustered cold-chain core cuts unnecessary cooling load."],
  ["Demountable construction", "Lightweight steel and insulated panels suited to leased land."],
];

const references = [
  ["Bureau of Indian Standards — IS 18806:2024", "https://www.services.bis.gov.in/tmp/FAD11923575_16082024_1.pdf"],
  ["FAO — Commercial Lettuce Hydroponic Production", "https://www.fao.org/family-farming/detail/en/c/1613788/"],
  ["UC Davis — Lettuce Postharvest Management", "https://postharvest.ucdavis.edu/produce-facts-sheets/lettuce-romaine"],
  ["FSSAI — Hygiene Requirements", "https://www.fssai.gov.in/inspection/hygiene-requirements"],
  ["NCCD — Engineering Guidelines & Minimum System Standards, 2025", "https://nhb.gov.in/writereaddata/284825054851ENGINEERING%20GUIDELINES-2025.pdf"],
  ["Zeptogreens — Hydroponic Farm Case Study, Hyderabad", "https://zeptogreens.com/projects-2/"],
  ["City Greens — Hydroponic Farming & Automation, Bangalore", "https://www.citygreens.ai/hydroponic-farming"],
  ["Sri Aranyaka Farms — DWC Hydroponic Documentation", "https://5.imimg.com/data5/SELLER/Doc/2021/7/BH/YA/ZO/107083624/hydroponic-consultancy-services.pdf"],
];

/* ---------- Static lists ---------- */

const words = ["Hydroponic cultivation", "Post-harvest management", "Cold-chain infrastructure", "Distribution", "Climate-responsive", "Water recycling", "Hygienic zoning"];
$("#marquee").innerHTML = [...words, ...words].map((w) => `<span>${w}</span>`).join("");

$("#problems").innerHTML = problems.map(([t, p, fix, measure], i) =>
  `<article><small>${pad(i + 1)}</small><h3>${t}</h3><p>${p}</p><dl><dt>Intervention</dt><dd>${fix}</dd><dt>Measured by</dt><dd>${measure}</dd></dl></article>`).join("");

$("#bento").innerHTML = objectives.map(([t, p, size = ""], i) =>
  `<article class="card ${size}"><small>OBJ / ${pad(i + 1)}</small><h3>${t}</h3><p>${p}</p></article>`).join("");

$("#refs").innerHTML = references.map(([t, url], i) =>
  `<li><a href="${url}" target="_blank" rel="noopener"><span class="mono">[${i + 1}]</span>${t}</a></li>`).join("");

/* ---------- Workflow ---------- */

let stage = 0;
$("#pipeline").innerHTML = stages.map(([n, z], i) =>
  `<li><button data-i="${i}"><b>${pad(i + 1)}</b><span>${n}</span><small>${z}</small></button></li>`).join("");
// U-shaped plan: stages 1–4 left to right, 5–8 right to left
$("#rooms").innerHTML = [0, 1, 2, 3, 7, 6, 5, 4].map((i) =>
  `<button data-i="${i}" class="${stages[i][4] ? "wet" : ""}">${pad(i + 1)} ${stages[i][0]}</button>`).join("");

function showStage(i) {
  stage = i;
  const [name, zone, text, points] = stages[i];
  $("#detail").innerHTML = `<small class="kicker">● ${zone}</small><h3>${name}</h3><p>${text}</p>
    <ul>${points.map((p) => `<li>${p}</li>`).join("")}</ul>
    <div class="arrows"><button data-step="-1" aria-label="Previous stage" ${i === 0 ? "disabled" : ""}>←</button><button data-step="1" aria-label="Next stage" ${i === stages.length - 1 ? "disabled" : ""}>→</button></div>
    <span class="num" aria-hidden="true">${pad(i + 1)}</span>`;
  $$("#pipeline button, #rooms button").forEach((b) => b.toggleAttribute("aria-current", +b.dataset.i === i));
}
$("#workflow").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.i) showStage(+b.dataset.i);
  else if (b.dataset.step) {
    showStage(stage + +b.dataset.step);
    $(`#detail [data-step="${b.dataset.step}"]:not(:disabled)`)?.focus();
  } else if (b.id === "water") {
    const on = $("#workflow").classList.toggle("water");
    b.setAttribute("aria-pressed", on);
    b.textContent = on ? "Hide water loop" : "Show water loop";
  }
});
showStage(0);

/* ---------- IoT demo (simulated values) ---------- */

const sensors = [
  { name: "Nutrient pH", unit: "", min: 5.5, max: 6.5, v: 6.0, step: 0.04, d: 2 },
  { name: "EC", unit: "mS/cm", min: 1.0, max: 1.8, v: 1.42, step: 0.025, d: 2 },
  { name: "Water temp", unit: "°C", min: 18, max: 24, v: 21, step: 0.18, d: 1 },
  { name: "Air temp", unit: "°C", min: 18, max: 28, v: 25, step: 0.25, d: 1 },
  { name: "Humidity", unit: "%", min: 50, max: 75, v: 62, step: 1, d: 0 },
  { name: "Reservoir", unit: "%", min: 60, max: 100, v: 86, step: 0.4, d: 0 },
];
let night = false;
sensors.forEach((s) => { s.base = s.v; s.history = Array(30).fill(s.v); });
$("#sensors").innerHTML = sensors.map((s) =>
  `<div class="sensor"><small>${s.name}</small><output></output><svg viewBox="0 0 100 30" preserveAspectRatio="none"><polyline vector-effect="non-scaling-stroke"/></svg><small>Band ${s.min}–${s.max}</small></div>`).join("");

function tick() {
  const bad = [];
  sensors.forEach((s, i) => {
    let target = s.base;
    if (night && s.name === "Air temp") target -= 4;
    if (night && s.name === "Water temp") target -= 1.5;
    if (night && s.name === "Humidity") target += 8;
    s.v += (target - s.v) * 0.12 + (Math.random() - 0.5) * s.step;
    s.history = [...s.history.slice(1), s.v];
    const el = $("#sensors").children[i];
    const out = s.v < s.min || s.v > s.max;
    if (out) bad.push(s.name);
    el.classList.toggle("warn", out);
    el.querySelector("output").innerHTML = `${s.v.toFixed(s.d)} <small>${s.unit}</small>`;
    el.querySelector("polyline").setAttribute("points", s.history.map((v, x) =>
      `${(x / 29) * 100},${Math.max(1, Math.min(29, 29 - ((v - s.min) / (s.max - s.min)) * 28))}`).join(" "));
  });
  const msg = bad.length ? `⚠ Out of band: ${bad.join(", ")}` : "All parameters within band.";
  if ($("#alert").textContent !== msg) $("#alert").textContent = msg;
}
tick();
setInterval(tick, 1200);

$("#daynight").addEventListener("click", (e) => {
  night = !night;
  $("#iot").classList.toggle("night", night);
  e.target.textContent = night ? "☾ Night cycle" : "☀ Day cycle";
});
// Dosing pushes EC up and pH down, which then settle back
$("#dose").addEventListener("click", () => { sensors[0].v -= 0.25; sensors[1].v += 0.3; tick(); });

/* ---------- Filters, timeline, drawings ---------- */

function filters(box, names, onPick) {
  box.innerHTML = names.map((n, i) => `<button class="pill" aria-pressed="${!i}">${n}</button>`).join("");
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    [...box.children].forEach((c) => c.setAttribute("aria-pressed", c === b));
    onPick(b.textContent);
  });
}

$("#timeline").innerHTML = phases.map(([phase, title, text], i) =>
  `<details data-n="${pad(i + 1)}" data-phase="${phase}" ${i ? "" : "open"}><summary><small>${phase} · ${i < 4 ? "Mini" : "Major"} project</small>${title}</summary><p>${text}</p></details>`).join("");
filters($("#method-filters"), ["All", "Research", "Analysis", "Design", "Validation"], (f) =>
  $$("#timeline details").forEach((d) => (d.hidden = f !== "All" && d.dataset.phase !== f)));

function showDrawings(f) {
  $("#drawing-grid").innerHTML = drawings.map((d, i) => ({ ...d, i }))
    .filter((d) => f === "All" || d.type === f)
    .map((d) => `<button class="drawing" data-i="${d.i}" ${d.src ? "" : "disabled"}>
      <div class="sheet">${d.src ? `<img src="${d.src}" alt="${d.title}">` : "DRAWING TO BE ADDED"}</div>
      <div><small>DWG / ${pad(d.i + 1)} · ${d.type}</small><h4>${d.title}</h4><p>${d.note}</p></div></button>`).join("");
}
filters($("#drawing-filters"), ["All", "Plans", "Sections", "Sketches"], showDrawings);
showDrawings("All");

const zoom = $("#zoom");
$("#drawing-grid").addEventListener("click", (e) => {
  const d = drawings[e.target.closest("button")?.dataset.i];
  if (!d) return;
  zoom.querySelector("img").src = d.src;
  zoom.querySelector("img").alt = d.title;
  zoom.querySelector("p").textContent = d.title;
  zoom.showModal();
});
zoom.addEventListener("click", (e) => { if (e.target === zoom || e.target.tagName === "BUTTON") zoom.close(); });

/* ---------- Sustainability ---------- */

$("#strategies").innerHTML = strategies.map(([t, p], i) =>
  `<button data-i="${i}"><small>${pad(i + 1)}</small>${t}<p>${p}</p></button>`).join("");
function showStrategy(i) {
  $$("#strategies button").forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  $("#strategy-n").textContent = `Strategy ${pad(i + 1)}`;
  $("#strategy-t").textContent = strategies[i][0];
}
$("#strategies").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) showStrategy(+b.dataset.i);
});
showStrategy(0);

/* ---------- Nav & scroll ---------- */

const burger = $(".burger"), menu = $("#menu");
function setMenu(open) { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); }
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });

const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) $$("#menu a").forEach((a) => a.classList.toggle("on", a.hash === "#" + en.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
$$("main section[id]").forEach((s) => spy.observe(s));

const reveal = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add("in"); reveal.unobserve(en.target); }
}), { threshold: 0.1 });
$$("section:not(.hero) .wrap > *").forEach((el) => {
  if (el.classList.contains("split")) return; // tall / sticky layouts stay static
  el.classList.add("reveal");
  reveal.observe(el);
});
