const PASSWORD = "EMC2016";
const STORAGE_KEY = "emcCommandCenter.v1";
const DATE_MIN = "2026-07-01";
const DATE_MAX = "2036-07-01";
const RECOVERY_EMAIL = "subratadutta66666@gmail.com";

const pages = [
  ["dashboard", "Dashboard"],
  ["notification", "General Notification"],
  ["production", "Machinery Library"],
  ["stock", "Raw Material Stock"],
  ["formulation", "Formulation"],
  ["activity", "Activity Log"],
  ["tomorrow", "Tomorrow's Plan"],
  ["ideas", "Suggestions"],
  ["grn", "Incoming / Outgoing GRN"],
  ["mesh", "Mesh Conversion"],
  ["audit", "Audit Log"]
];

const machineCategories = ["Sieving machine", "Grinding machine", "Blending machine", "Material handling equipments"];

const productSeeds = [
  ["FEBRIBRIDGE", "FBG"], ["AURABRIDGE XC", "ABG XC"], ["AURABRIDGE C", "ABG C"],
  ["BOREMAT C", "BMT C"], ["BOREMAT M", "BMT M"], ["AURACOAT XC 8", "ACXC 8"],
  ["AURACOAT XC 10", "ACXC 10"], ["AURACOAT XC 14", "ACXC 14"], ["AURACOAT C", "ACC"],
  ["AURACOAT MC", "ACMC"], ["AURACOAT M", "ACM"], ["AURACOAT F", "ACF"],
  ["AURACOAT UF", "ACUF"], ["AURAFIX UF", "AFUF"]
];

const meshSeed = [
  [3, 6730, 0.2650, 6.730], [4, 4760, 0.1870, 4.760], [5, 4000, 0.1570, 4.000],
  [6, 3360, 0.1320, 3.360], [7, 2830, 0.1110, 2.830], [8, 2380, 0.0937, 2.380],
  [10, 2000, 0.0787, 2.000], [12, 1680, 0.0661, 1.680], [14, 1410, 0.0555, 1.410],
  [16, 1190, 0.0469, 1.190], [18, 1000, 0.0394, 1.000], [20, 841, 0.0331, 0.841],
  [25, 707, 0.0280, 0.707], [30, 595, 0.0232, 0.595], [35, 500, 0.0197, 0.500],
  [40, 400, 0.0165, 0.400], [45, 354, 0.0138, 0.354], [50, 297, 0.0117, 0.297],
  [60, 250, 0.0098, 0.250], [70, 210, 0.0083, 0.210], [80, 177, 0.0070, 0.177],
  [100, 149, 0.0059, 0.149], [120, 125, 0.0049, 0.125], [140, 105, 0.0041, 0.105],
  [170, 88, 0.0035, 0.088], [200, 74, 0.0029, 0.074], [230, 63, 0.0024, 0.063],
  [270, 53, 0.0021, 0.053], [325, 44, 0.0017, 0.044], [400, 37, 0.0015, 0.037]
];

const stockSeeds = [
  ["UNP materials", "TNC raw grit", 50000], ["UNP materials", "MLP raw grit", 10000],
  ["UNP materials", "Fibre cnt TNC", 5000], ["UNP materials", "UNP ECR", 4000],
  ["UNP materials", "TNC 100#", 20000], ["LCM raw", "TNC 8/10#", 0],
  ["LCM raw", "TNC 10/14#", 0], ["LCM raw", "TNC 16/18#", 1200],
  ["LCM raw", "TNC 16/20", 400], ["LCM raw", "TNC 18/25#", 2000],
  ["LCM raw", "TNC 14/16#", 800], ["LCM raw", "TNC 20/25#", 1500],
  ["LCM raw", "TNC 25/30", 300], ["LCM raw", "TNC 30/40#", 3500],
  ["NIF raw", "RLP 40/200#", 4695], ["NIF raw", "UFDP", 12000]
];

const psdMeshDefault = ["8#", "10#", "14#", "18#", "30#", "40#", "60#", "Pan"];
const formulationReference = {
  title: "ACMC Formulation calculation and Stock Calculation",
  targetTotal: 26000,
  targetBatch: 1800,
  components: [
    { name: "Delta", stock: 15000, percent: 20, psd: { 50: 0.29, 60: 19.45, 70: 43.1, 80: 34.38, 100: 2.11, 120: 0.64, 200: 0, Pan: 0 } },
    { name: "CNC 60/120", stock: 3500, percent: 5, psd: { 50: 0, 60: 62, 70: 33, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "EMC 60/100", stock: 4500, percent: 15, psd: { 50: 0, 60: 8, 70: 58, 80: 34, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "Imported Component", stock: 11000, percent: 6, psd: { 50: 0, 60: 0, 70: 0, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "Delta 60/100#", stock: 0, percent: 0, psd: { 50: 0, 60: 0, 70: 0, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "CNC 60/120", stock: 0, percent: 0, psd: { 50: 0, 60: 0, 70: 0, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "Walnut 60/80", stock: 2000, percent: 5, psd: { 50: 0, 60: 62, 70: 33, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "EMC Factory100-200", stock: 7000, percent: 15, psd: { 50: 0, 60: 0, 70: 0, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "Poplar", stock: 5000, percent: 5, psd: { 50: 0, 60: 0, 70: 0, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } }
  ],
  meshes: [
    { mesh: 50, ideal: "<1.5" },
    { mesh: 60, ideal: "13-15" },
    { mesh: 70, ideal: "18-20" },
    { mesh: 80, ideal: "18-20" },
    { mesh: 100, ideal: "15-17" },
    { mesh: 120, ideal: "10-12" },
    { mesh: 200, ideal: "10-12" },
    { mesh: "Pan", ideal: "3-5" }
  ]
};

let state = migrateState(loadState());
let user = JSON.parse(sessionStorage.getItem("emcUser") || "null");
let activePage = "dashboard";

function freshState() {
  const products = productSeeds.map(([name, short], idx) => ({
    id: id(), name, short, meshProduct: "", d90: "", d50: "", d10: "", targetKg: 2000,
    specs: psdMeshDefault.map((mesh, i) => ({ mesh, min: i < 2 ? 0 : "", max: i < 2 ? 10 : "", ideal: [2, 8, 24, 30, 10, 10, 8, 8][i] || 0 })),
    blend: defaultBlend(short),
    formulation: defaultFormulation(short)
  }));
  return {
    products,
    stockVariants: stockSeeds.map(([category, name, opening]) => ({ id: id(), category, name, rawOf: "", psd: {}, opening })),
    stockDays: {},
    machines: [
      { id: id(), name: "CFS 1", screens: 2 },
      { id: id(), name: "MTR 2", screens: 3 },
      { id: id(), name: "MTR 1", screens: 3 }
    ],
    machineDays: {},
    breakdowns: {},
    activity: {},
    ideas: [],
    grn: [],
    mesh: meshSeed.map(([mesh, microns, inches, millimeters]) => ({ id: id(), mesh, microns, inches, millimeters })),
    skm: { text: "General notice: Add staff leave, visitor, safety, dispatch, or urgent plant information here.", receipts: [] },
    audit: [],
    online: {}
  };
}

function defaultFormulation(short) {
  const clone = JSON.parse(JSON.stringify(formulationReference));
  clone.title = `${short} Formulation calculation and Stock Calculation`;
  clone.components = clone.components.map(c => ({ id: id(), ...c }));
  return clone;
}

function migrateState(existing) {
  const s = existing || freshState();
  s.products ||= [];
  s.stockVariants ||= [];
  s.stockDays ||= {};
  s.machines ||= [];
  s.machines = s.machines.map(m => ({ ...m, category: normalizeMachineCategory(m.category || "Sieving machine") }));
  s.machineDays ||= {};
  s.breakdowns ||= {};
  s.activity ||= {};
  s.ideas ||= [];
  s.ideas = s.ideas.map(i => ({ details: "", attachmentName: "", attachmentData: "", ...i }));
  s.grn ||= [];
  s.mesh ||= meshSeed.map(([mesh, microns, inches, millimeters]) => ({ id: id(), mesh, microns, inches, millimeters }));
  s.skm ||= { text: "SKM instruction: Keep PSD updated for every produced batch and verify closing stock before shift handover.", receipts: [] };
  if (String(s.skm.text || "").startsWith("SKM instruction:")) {
    s.skm.text = "General notice: Add staff leave, visitor, safety, dispatch, or urgent plant information here.";
    s.skm.receipts = [];
  }
  s.audit ||= [];
  s.online ||= {};
  s.products.forEach(p => {
    p.formulation ||= defaultFormulation(p.short || p.name || "Product");
    p.formulation.components ||= defaultFormulation(p.short || p.name).components;
    p.formulation.meshes ||= defaultFormulation(p.short || p.name).meshes;
  });
  stockSeeds.forEach(([category, name, opening], i) => {
    const existing = s.stockVariants.find(v => v.category === category && v.name === name) || s.stockVariants[i];
    if (existing && !existing.name) {
      existing.category = category;
      existing.name = name;
      existing.opening = existing.opening || opening;
    }
    if (!s.stockVariants.some(v => v.category === category && v.name === name)) {
      s.stockVariants.push({ id: id(), category, name, rawOf: "", psd: {}, opening });
    }
  });
  s.machines.forEach(m => {
    m.outputs ||= "";
    m.outputNames ||= Array.from({ length: Number(m.screens || 1) + 1 }, (_, i) => `Output ${i + 1}`);
    m.photo ||= "";
    m.currentSetup ||= Array(m.screens || 1).fill("").join(", ");
    m.spares ||= [
      { id: id(), part: "Screen clamp", specification: "", stock: 0, reorder: 2 },
      { id: id(), part: "Bearing", specification: "", stock: 0, reorder: 1 }
    ];
    m.spares.forEach(s => s.specification ||= "");
  });
  return s;
}

function defaultBlend(productShort) {
  const materials = ["TNC 10/14#", "TNC 16/20", "TNC 20/25#", "TNC 30/40#", "RLP 40/200#"];
  return materials.map((name, i) => ({
    id: id(), name, stock: stockSeeds.find(s => s[1] === name)?.[2] || 1000,
    percent: [25, 25, 20, 15, 15][i],
    psd: psdMeshDefault.reduce((acc, mesh, j) => {
      acc[mesh] = Math.max(0, Math.min(100, ([0, 5, 20, 30, 20, 15, 8, 2][j] || 0) + i * (j % 3)));
      return acc;
    }, {})
  }));
}

function id() { return Math.random().toString(36).slice(2, 10); }
function today() { return new Date().toISOString().slice(0, 10); }
function clampDate(value) { return value < DATE_MIN ? DATE_MIN : value > DATE_MAX ? DATE_MAX : value; }
function money(n) { return `${Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 1 })} kg`; }
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function loadState() { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || freshState(); }
function q(sel) { return document.querySelector(sel); }
function qa(sel) { return [...document.querySelectorAll(sel)]; }

function audit(action, target, detail) {
  state.audit.unshift({ id: id(), at: new Date().toISOString(), by: user?.name || "Unknown", action, target, detail });
  state.audit = state.audit.slice(0, 500);
  saveState();
}

function requireUser() {
  if (!user) return false;
  q("#loginView").classList.add("hidden");
  q("#appView").classList.remove("hidden");
  q("#userBadge").textContent = `${user.name} signed in`;
  heartbeat();
  return true;
}

function init() {
  setDateLimits();
  q("#loginBtn").onclick = login;
  q("#logoutBtn").onclick = logout;
  q("#exportBtn").onclick = exportData;
  q("#masterSearch").oninput = render;
  q("#clearSearchBtn").onclick = () => { q("#masterSearch").value = ""; q("#auditFilter").value = ""; render(); };
  buildNav();
  bindActions();
  if (requireUser()) render();
}

function setDateLimits() {
  qa('input[type="date"]').forEach(input => {
    input.min = DATE_MIN;
    input.max = DATE_MAX;
    input.value = clampDate(today());
  });
}

function login() {
  const name = q("#loginName").value.trim();
  const pass = q("#loginPassword").value;
  if (!name || pass !== PASSWORD) {
    q("#loginError").textContent = `Enter your name and the correct password. Recovery email: ${RECOVERY_EMAIL}`;
    return;
  }
  user = { id: id(), name, loginAt: new Date().toISOString() };
  sessionStorage.setItem("emcUser", JSON.stringify(user));
  audit("login", "access", "Secure link opened");
  requireUser();
  render();
}

function logout() {
  if (user) delete state.online[user.id];
  saveState();
  sessionStorage.removeItem("emcUser");
  location.reload();
}

function heartbeat() {
  if (!user) return;
  state.online[user.id] = { name: user.name, at: Date.now() };
  for (const [key, entry] of Object.entries(state.online)) {
    if (Date.now() - entry.at > 90000) delete state.online[key];
  }
  saveState();
  renderOnline();
  setTimeout(heartbeat, 20000);
}

function buildNav() {
  q("#nav").innerHTML = pages.map(([key, label]) => `<button data-page="${key}">${label}</button>`).join("");
  q("#nav").onclick = e => {
    const btn = e.target.closest("button[data-page]");
    if (!btn) return;
    activePage = btn.dataset.page;
    render();
  };
}

function bindActions() {
  q("#machineSelect").onchange = renderProduction;
  q("#addMachineBtn").onclick = addMachine;
  q("#saveMachineBtn").onclick = saveMachineLibrary;
  q("#addSpareBtn").onclick = addSpare;
  q("#addBreakdownBtn").onclick = addBreakdown;
  q("#stockDate").onchange = renderStock;
  q("#stockCategory").onchange = renderStock;
  q("#addVariantBtn").onclick = addVariant;
  q("#saveStockBtn").onclick = saveStockDay;
  q("#productSelect").onchange = renderFormulation;
  q("#addProductBtn").onclick = addProduct;
  q("#addBlendMaterialBtn").onclick = addBlendMaterial;
  q("#addMeshTopBtn").onclick = addMeshRow;
  q("#autoBlendBtn").onclick = autoBlend;
  q("#saveFormulationBtn").onclick = saveProduct;
  q("#exportFormulationBtn").onclick = exportCurrentFormulation;
  q("#activityDate").onchange = renderActivity;
  q("#addActivityRowBtn").onclick = addActivityRow;
  q("#saveActivityBtn").onclick = saveActivity;
  q("#planDate").onchange = renderTomorrow;
  q("#addPlanRowBtn").onclick = addPlanRow;
  q("#savePlanBtn").onclick = saveTomorrow;
  q("#addIdeaBtn").onclick = addIdea;
  q("#saveIdeasBtn").onclick = saveIdeas;
  q("#saveSkmBtn").onclick = saveSkm;
  q("#addGrnBtn").onclick = addGrn;
  q("#saveGrnBtn").onclick = saveGrn;
  const saveMeshBtn = q("#saveMeshBtn");
  if (saveMeshBtn) saveMeshBtn.onclick = saveMesh;
  q("#auditFilter").onchange = renderAudit;
  q("#dashDate").onchange = renderDashboard;
}

function render() {
  qa(".page").forEach(p => p.classList.toggle("active", p.id === activePage));
  qa("#nav button").forEach(b => b.classList.toggle("active", b.dataset.page === activePage));
  q("#pageTitle").textContent = pages.find(p => p[0] === activePage)?.[1] || "Dashboard";
  renderOnline();
  renderDashboard();
  if (activePage === "production") renderProduction();
  if (activePage === "stock") renderStock();
  if (activePage === "formulation") renderFormulation();
  if (activePage === "activity") renderActivity();
  if (activePage === "tomorrow") renderTomorrow();
  if (activePage === "notification") renderNotification();
  if (activePage === "ideas") renderIdeas();
  if (activePage === "grn") renderGrn();
  if (activePage === "mesh") renderMesh();
  if (activePage === "audit") renderAudit();
  renderMasterSearch();
}

function renderOnline() {
  const online = Object.values(state.online).filter(x => Date.now() - x.at < 90000);
  q("#onlineUsers").textContent = `${online.length} online`;
  q("#onlineList").innerHTML = online.map(x => `<span class="chip">${escapeHtml(x.name)}</span>`).join("") || "<p>No active users.</p>";
}

function renderDashboard() {
  const date = q("#dashDate").value || clampDate(today());
  const allRows = state.stockVariants.map(v => stockRowFor(v, date));
  const total = allRows.reduce((sum, row) => sum + row.closing, 0);
  const low = allRows.filter(row => row.closing < 1000).length;
  const machineAttention = state.machines.filter(m => machineRisk(m).level !== "Stable").length;
  q("#metricStock").textContent = money(total);
  q("#metricLow").textContent = low;
  q("#metricMachines").textContent = machineAttention;
  q("#metricIdeas").textContent = state.ideas.filter(i => i.status !== "Approved").length;
  const receipt = state.skm.receipts.find(r => r.userId === user?.id);
  q("#skmNotice").innerHTML = `${escapeHtml(state.skm.text)}<small>${receipt ? `Read by you on ${new Date(receipt.at).toLocaleString()}` : '<button id="markReadBtn" class="ghost">Mark as read</button>'}</small>`;
  const mark = q("#markReadBtn");
  if (mark) mark.onclick = markSkmRead;
  const machines = state.machines.map(m => `${m.name}: ${cleanSetup(m.currentSetup) || "No current setup"} (${machineRisk(m).level})`);
  q("#dashSummary").innerHTML = [
    `<div class="summary-item"><strong>${date}</strong><br>Total variants: ${state.stockVariants.length}; low stock: ${low}</div>`,
    `<div class="summary-item"><strong>Machinery library</strong><br>${machines.join("<br>") || "No machinery saved."}</div>`
  ].join("");
  const currentDay = today();
  q("#dashTodayActivity").innerHTML = dashboardActivityHtml(currentDay, "work", "No activity log saved for today.");
  q("#dashTomorrowPlan").innerHTML = dashboardActivityHtml(dateOffset(currentDay, 1), "plan", "No tomorrow plan saved.");
  q("#recentAudit").innerHTML = state.audit.slice(0, 5).map(a => `<div class="summary-item"><strong>${escapeHtml(a.action)}</strong> ${escapeHtml(a.target)}<br>${escapeHtml(a.by)} - ${new Date(a.at).toLocaleString()}</div>`).join("") || "<p>No audit yet.</p>";
}

function dashboardActivityHtml(date, type, emptyText) {
  const rows = (state.activity[`${date}|All`]?.[type] || []).filter(r => String(r.text || "").trim());
  return rows.slice(0, 6).map(r => `<div class="summary-item"><strong>${escapeHtml(r.shift || "")} - ${escapeHtml(r.person || "")}</strong><br>${escapeHtml(r.text || "")}</div>`).join("") || `<p>${emptyText}</p>`;
}

function dateOffset(date, days) {
  const d = new Date(`${date}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function renderProduction() {
  const selected = q("#machineSelect").value;
  q("#machineSelect").innerHTML = state.machines.map(m => `<option value="${m.id}">${escapeHtml(m.name)}</option>`).join("");
  if (selected && state.machines.some(m => m.id === selected)) q("#machineSelect").value = selected;
  const machine = state.machines.find(m => m.id === q("#machineSelect").value) || state.machines[0];
  if (!machine) return;
  q("#machineSelect").value = machine.id;
  const risk = machineRisk(machine);
  const category = machine.category || "Sieving machine";
  const isSieving = category === "Sieving machine";
  q("#machineLibrary").innerHTML = `
    <div class="inline-grid">
      <label>Machine name<input id="machineName" value="${escapeAttr(machine.name)}"></label>
      <label>Machine category<select id="machineCategory">${machineCategories.map(c => `<option ${category === c ? "selected" : ""}>${c}</option>`).join("")}</select></label>
      <label>Machine photograph link<input id="machinePhoto" value="${escapeAttr(machine.photo || "")}" placeholder="Photo file name or link"></label>
      <label>Upload machine photo<input id="machinePhotoUpload" type="file" accept="image/*"></label>
    </div>
    <div class="machine-profile">${machine.photo ? `<img class="machine-photo" src="${escapeAttr(machine.photo)}" alt="${escapeAttr(machine.name)} photograph">` : `<div class="photo-placeholder">Add machine picture</div>`}<strong>${escapeHtml(machine.name)}</strong></div>
    ${isSieving ? `<div id="screenSetupBox" class="output-box">
      <div class="inline-grid">
        <label>Number of screens<input id="machineScreens" type="number" min="0" value="${machine.screens ?? ""}" placeholder="Example: 2"></label>
        <label>Current screen setup<input id="machineCurrentSetup" value="${escapeAttr(machine.currentSetup || "")}" placeholder="Example: 10/14#, 16/20#"></label>
      </div>
      <strong>${Number(machine.screens || 0)} screens installed = ${Number(machine.screens || 0) + 1} outputs</strong>
      <div id="machineOutputs">${outputInputs(machine).join("")}</div>
    </div>` : `<div id="screenSetupBox" class="output-box muted-box"><strong>No screen setup required for ${escapeHtml(category)}.</strong></div>`}
    <div class="machine-health ${risk.level.toLowerCase()}"><strong>${risk.level}</strong><span>${escapeHtml(risk.reason)}</span></div>
    <label>Machine notes<textarea id="machineNotes" rows="5" placeholder="Capacity, operating limits, preventive maintenance notes">${escapeHtml(machine.notes || "")}</textarea></label>`;
  q("#machineCategory").onchange = () => saveMachineLibrary(false);
  q("#spareParts").innerHTML = `<thead><tr><th>Order</th><th>Spare part name</th><th>Spare specification</th><th>Qty available</th><th>Minimum stock</th><th>Delete</th></tr></thead><tbody>${(machine.spares || []).map(spare => `<tr data-spare="${spare.id}">
    <td><input data-spare-field="order" type="number" value="${spare.order || ""}" placeholder="Order"></td>
    <td><input data-spare-field="part" value="${escapeAttr(spare.part || "")}" placeholder="Enter spare part name"></td>
    <td><input data-spare-field="specification" value="${escapeAttr(spare.specification || "")}" placeholder="Size, type, rating, make, drawing no."></td>
    <td><input data-spare-field="stock" type="number" value="${spare.stock || 0}" placeholder="Qty available"></td>
    <td><input data-spare-field="reorder" type="number" value="${spare.reorder || 0}" placeholder="Minimum stock"></td>
    <td><button data-delete-spare="${spare.id}" class="ghost">Delete</button></td>
  </tr>`).join("")}</tbody>`;
  q("#breakdownHistory").innerHTML = (state.breakdowns[machine.id] || []).map(b => `<div class="breakdown-card" data-breakdown="${b.id}">
    <div class="inline-grid">
      <label>Date<input data-break-field="date" type="date" value="${b.date || today()}"></label>
      <label>Hours lost<input data-break-field="hours" type="number" step="0.1" value="${b.hours || ""}"></label>
      <label>Photograph / file note<input data-break-field="photo" value="${escapeAttr(b.photo || "")}" placeholder="Photo filename or link"></label>
      <label>Status<select data-break-field="status"><option ${b.status === "Open" ? "selected" : ""}>Open</option><option ${b.status === "Closed" ? "selected" : ""}>Closed</option></select></label>
    </div>
    <label>Breakdown details report<textarea data-break-field="details" rows="4" placeholder="Cause, repair work, parts used, prevention">${escapeHtml(b.details || "")}</textarea></label>
    <button data-delete-breakdown="${b.id}" class="ghost">Delete breakdown</button>
  </div>`).join("") || "<p>No breakdown history recorded for this machine.</p>";
}

function outputInputs(machine) {
  if ((machine.category || "Sieving machine") !== "Sieving machine") return [];
  const count = Number(machine.screens || 0) + 1;
  const names = Array.isArray(machine.outputNames) ? machine.outputNames : String(machine.outputs || "").split(",").map(s => s.trim());
  return Array.from({ length: count }, (_, i) => `<label>Output ${i + 1}<input data-output-index="${i}" value="${escapeAttr(names[i] || "")}" placeholder="Output ${i + 1} name"></label>`);
}

function normalizeMachineCategory(value) {
  const text = String(value || "").trim();
  const numberMap = { "1": "Sieving machine", "2": "Grinding machine", "3": "Blending machine", "4": "Material handling equipments" };
  if (numberMap[text]) return numberMap[text];
  return machineCategories.find(c => c.toLowerCase() === text.toLowerCase()) || "Sieving machine";
}

function addMachine() {
  const name = prompt("Machinery name");
  if (!name) return;
  const categoryInput = prompt("Machine category: 1 Sieving machine / 2 Grinding machine / 3 Blending machine / 4 Material handling equipments", "Sieving machine") || "Sieving machine";
  const category = normalizeMachineCategory(categoryInput);
  const screens = category === "Sieving machine" ? Number(prompt("How many screens can be installed? Keep blank if not decided.", "") || 0) : 0;
  state.machines.push({ id: id(), name, category, screens, currentSetup: "", outputs: "", outputNames: category === "Sieving machine" ? Array.from({ length: screens + 1 }, (_, i) => `Output ${i + 1}`) : [], photo: "", spares: [], notes: "" });
  audit("add", "machinery", name);
  saveState();
  renderProduction();
}

function saveMachineLibrary(doAudit = true) {
  const machine = state.machines.find(m => m.id === q("#machineSelect").value);
  if (!machine) return;
  machine.name = q("#machineName").value.trim();
  machine.category = q("#machineCategory").value;
  if (machine.category === "Sieving machine") {
    machine.screens = Number(q("#machineScreens")?.value || 0);
    machine.currentSetup = q("#machineCurrentSetup")?.value.trim() || "";
    machine.outputNames = qa("[data-output-index]").map(i => i.value.trim());
    machine.outputs = machine.outputNames.filter(Boolean).join(", ");
  } else {
    machine.screens = 0;
    machine.currentSetup = "";
    machine.outputNames = [];
    machine.outputs = "";
  }
  machine.photo = q("#machinePhoto").value.trim();
  machine.notes = q("#machineNotes").value.trim();
  machine.spares = qa("[data-spare]").map(row => ({ id: row.dataset.spare, ...readSmallRow(row, "spareField") })).sort((a, b) => Number(a.order || 999) - Number(b.order || 999));
  state.breakdowns[machine.id] = qa("[data-breakdown]").map(row => ({ id: row.dataset.breakdown, ...readSmallRow(row, "breakField") }));
  if (doAudit) audit("save", "machinery library", machine.name);
  saveState();
  render();
}

function addSpare() {
  const machine = state.machines.find(m => m.id === q("#machineSelect").value);
  machine.spares ||= [];
  machine.spares.push({ id: id(), order: (machine.spares.length || 0) + 1, part: "", specification: "", stock: 0, reorder: 0 });
  saveState();
  renderProduction();
}

function addBreakdown() {
  const machine = state.machines.find(m => m.id === q("#machineSelect").value);
  state.breakdowns[machine.id] ||= [];
  state.breakdowns[machine.id].unshift({ id: id(), date: today(), hours: "", photo: "", status: "Open", details: "" });
  audit("add", "breakdown", machine.name);
  saveState();
  renderProduction();
}

function machineRisk(machine) {
  const breakdowns = state.breakdowns[machine.id] || [];
  const recent = breakdowns.filter(b => b.date && daysBetween(b.date, today()) <= 90).length;
  const lowSpares = (machine.spares || []).filter(s => Number(s.stock || 0) <= Number(s.reorder || 0)).length;
  if (recent >= 3) return { level: "Fragile", reason: `${recent} breakdowns in last 90 days. Review preventive maintenance urgently.` };
  if (lowSpares) return { level: "Attention", reason: `${lowSpares} spare part(s) at or below minimum stock.` };
  return { level: "Stable", reason: "Breakdown history and spare stock look acceptable." };
}

function daysBetween(a, b) {
  return Math.abs((new Date(b) - new Date(a)) / 86400000);
}

function cleanSetup(value) {
  const cleaned = String(value || "").split(",").map(v => v.trim()).filter(Boolean).join(", ");
  return cleaned;
}

function renderStock() {
  const categories = [...new Set(state.stockVariants.map(v => v.category))];
  const selected = q("#stockCategory").value;
  q("#stockCategory").innerHTML = categories.map(c => `<option>${escapeHtml(c)}</option>`).join("");
  const category = categories.includes(selected) ? selected : categories[0];
  q("#stockCategory").value = category;
  const date = q("#stockDate").value;
  const rows = state.stockVariants.filter(v => v.category === category).map(v => stockRowFor(v, date));
  q("#stockTable").innerHTML = `<thead><tr>${["Product name","Raw material of","Opening","Day production","Night production","Cumulative","Conspt D/S","Conspt N/S","Closing","D90","D50","D10","Remarks","Delete"].map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(stockRowHtml).join("")}</tbody>`;
}

function stockRowFor(variant, date) {
  const day = state.stockDays[date]?.[variant.id] || {};
  const opening = day.opening !== undefined ? Number(day.opening) : previousClosing(variant, date);
  const dayProd = Number(day.dayProd || 0);
  const nightProd = Number(day.nightProd || 0);
  const consDay = Number(day.consDay || 0);
  const consNight = Number(day.consNight || 0);
  const cumulative = opening + dayProd + nightProd;
  const closing = cumulative - consDay - consNight;
  return { ...variant, ...day, name: day.name || variant.name, rawOf: day.rawOf || variant.rawOf, opening, dayProd, nightProd, consDay, consNight, cumulative, closing };
}

function previousClosing(variant, date) {
  const dates = Object.keys(state.stockDays).filter(d => d < date).sort();
  const prev = dates.reverse().find(d => state.stockDays[d]?.[variant.id]);
  if (prev) return stockRowFor(variant, prev).closing;
  return Number(variant.opening || 0);
}

function stockRowHtml(r) {
  const cls = r.closing < 1000 ? "low" : "ok";
  return `<tr data-variant="${r.id}">
    <td><input data-field="name" value="${escapeAttr(r.name)}"></td>
    <td><input data-field="rawOf" value="${escapeAttr(r.rawOf || "")}"></td>
    <td><input data-field="opening" type="number" value="${r.opening}"></td>
    <td><input data-field="dayProd" type="number" value="${r.dayProd}"></td>
    <td><input data-field="nightProd" type="number" value="${r.nightProd}"></td>
    <td data-calc="cumulative">${r.cumulative.toFixed(1)}</td>
    <td><input data-field="consDay" type="number" value="${r.consDay}"></td>
    <td><input data-field="consNight" type="number" value="${r.consNight}"></td>
    <td data-calc="closing" class="${cls}">${r.closing.toFixed(1)}</td>
    <td><input data-field="d90" type="number" value="${r.d90 || ""}"></td>
    <td><input data-field="d50" type="number" value="${r.d50 || ""}"></td>
    <td><input data-field="d10" type="number" value="${r.d10 || ""}"></td>
    <td><input data-field="remarks" value="${escapeAttr(r.remarks || "")}"></td>
    <td><button data-delete-variant="${r.id}" class="ghost">Delete</button></td>
  </tr>`;
}

function addVariant() {
  const category = q("#stockCategory").value || "LCM raw";
  state.stockVariants.push({ id: id(), category, name: "New material", rawOf: "", psd: {}, opening: 0 });
  audit("add", "stock variant", category);
  saveState();
  renderStock();
}

function saveStockDay() {
  const date = q("#stockDate").value;
  state.stockDays[date] ||= {};
  qa("#stockTable tbody tr").forEach(tr => {
    const variant = state.stockVariants.find(v => v.id === tr.dataset.variant);
    const record = {};
    tr.querySelectorAll("[data-field]").forEach(input => record[input.dataset.field] = input.value);
    if (record.name) variant.name = record.name;
    variant.rawOf = record.rawOf;
    state.stockDays[date][variant.id] = record;
  });
  q("#stockTable").onclick = e => deleteVariant(e);
  audit("save", "stock", date);
  saveState();
  render();
}

function deleteVariant(e) {
  const btn = e.target.closest("[data-delete-variant]");
  if (!btn) return;
  if (!confirm("Delete this material variant?")) return;
  state.stockVariants = state.stockVariants.filter(v => v.id !== btn.dataset.deleteVariant);
  audit("delete", "stock variant", btn.dataset.deleteVariant);
  saveState();
  renderStock();
}

function recalcStockRow(row) {
  const value = field => Number(row.querySelector(`[data-field="${field}"]`)?.value || 0);
  const opening = value("opening");
  const dayProd = value("dayProd");
  const nightProd = value("nightProd");
  const consDay = value("consDay");
  const consNight = value("consNight");
  const cumulative = opening + dayProd + nightProd;
  const closing = cumulative - consDay - consNight;
  const cumulativeCell = row.querySelector('[data-calc="cumulative"]');
  const closingCell = row.querySelector('[data-calc="closing"]');
  if (cumulativeCell) cumulativeCell.textContent = cumulative.toFixed(1);
  if (closingCell) {
    closingCell.textContent = closing.toFixed(1);
    closingCell.classList.toggle("low", closing < 1000);
    closingCell.classList.toggle("ok", closing >= 1000);
  }
}

function renderFormulation() {
  const selected = q("#productSelect").value;
  q("#productSelect").innerHTML = state.products.map(p => `<option value="${p.id}">${escapeHtml(p.short)} - ${escapeHtml(p.name)}</option>`).join("");
  if (selected && state.products.some(p => p.id === selected)) q("#productSelect").value = selected;
  const product = state.products.find(p => p.id === q("#productSelect").value) || state.products[0];
  if (!product) return;
  q("#productSelect").value = product.id;
  product.formulation ||= defaultFormulation(product.short || product.name);
  q("#formulationTitle").textContent = product.formulation.title || `${product.short} Formulation calculation and Stock Calculation`;
  q("#formulationMeta").innerHTML = `
    <label>Product name<input id="prodName" value="${escapeAttr(product.name)}"></label>
    <label>Short name<input id="prodShort" value="${escapeAttr(product.short)}"></label>
    <label>Mesh product<input id="prodMesh" value="${escapeAttr(product.meshProduct || "")}"></label>
    <label>Total target production kg<input id="targetTotal" type="number" value="${product.formulation.targetTotal || 0}"></label>
    <label>Target / batch kg<input id="targetBatch" type="number" value="${product.formulation.targetBatch || 0}"></label>`;
  renderFormulationTable(product);
}

function renderFormulationTable(product) {
  const f = product.formulation;
  const comps = f.components || [];
  const meshes = f.meshes || [];
  const totalPercent = sum(comps.map(c => c.percent));
  q("#formulationTable").innerHTML = `
    <thead>
      <tr><th colspan="${comps.length + 4}">${escapeHtml(f.title || "Formulation calculation and Stock Calculation")}</th></tr>
      <tr><th>Mesh/Micron</th>${comps.map((c, i) => `<th><div class="component-head"><input data-comp-index="${i}" data-comp-name value="${escapeAttr(c.name)}"><button data-delete-component="${i}" class="ghost tiny-btn" title="Delete component">Delete</button></div></th>`).join("")}<th>Total Stock</th><th>Target / Spec</th><th>Mesh action</th></tr>
    </thead>
    <tbody>
      <tr class="calc-row"><td>Total Amount Raw Material Available</td>${comps.map((c, i) => `<td><input data-comp="${i}" data-comp-field="stock" type="number" value="${c.stock || 0}"></td>`).join("")}<td>${money(sum(comps.map(c => c.stock)))}</td><td></td><td></td></tr>
      <tr class="calc-row"><td>Calculated Amount Needed as per Formulation for Total Production</td>${comps.map(c => `<td>${((Number(f.targetTotal || 0) * Number(c.percent || 0)) / 100).toFixed(1)}</td>`).join("")}<td>${money(sum(comps.map(c => (Number(f.targetTotal || 0) * Number(c.percent || 0)) / 100)))}</td><td><input id="tableTargetTotal" type="number" value="${f.targetTotal || 0}"><small>Target production kg</small></td><td></td></tr>
      <tr class="calc-row"><td>Calculated Amount Needed as per Formulation for per Batch Manufacturing</td>${comps.map(c => `<td>${((Number(f.targetBatch || 0) * Number(c.percent || 0)) / 100).toFixed(1)}</td>`).join("")}<td>${money(sum(comps.map(c => (Number(f.targetBatch || 0) * Number(c.percent || 0)) / 100)))}</td><td><input id="tableTargetBatch" type="number" value="${f.targetBatch || 0}"><small>Target / batch kg</small></td><td></td></tr>
      <tr class="section-row"><td>Mesh/Micron</td>${comps.map(() => `<td>Formulation (%)</td>`).join("")}<td>${escapeHtml(product.short)} (%)</td><td>${escapeHtml(product.short)} Ideal PSD (%)</td><td>Delete</td></tr>
      <tr><td></td>${comps.map((c, i) => `<td><input data-comp="${i}" data-comp-field="percent" type="number" step="0.01" value="${c.percent || 0}"></td>`).join("")}<td>${totalPercent.toFixed(2)}</td><td></td><td></td></tr>
      ${meshes.map((m, meshIndex) => `<tr data-mesh-row="${meshIndex}">
        <td><input data-mesh-field="mesh" value="${escapeAttr(m.mesh)}"></td>
        ${comps.map((c, i) => `<td><input data-comp="${i}" data-psd-mesh="${escapeAttr(m.mesh)}" type="number" step="0.01" value="${c.psd?.[m.mesh] || 0}"></td>`).join("")}
        <td class="final-psd">${formulationPsd(comps, m.mesh).toFixed(2)}</td>
        <td><input data-mesh-field="ideal" value="${escapeAttr(m.ideal || "")}"></td>
        <td><button data-delete-mesh="${meshIndex}" class="ghost tiny-btn">Delete</button></td>
      </tr>`).join("")}
    </tbody>
    <tfoot><tr><th>Actions</th>${comps.map(() => `<th></th>`).join("")}<th></th><th><button id="addMeshRowBtn" class="ghost">Add mesh row</button></th><th></th></tr></tfoot>`;
  q("#blendScore").textContent = `Formulation total: ${totalPercent.toFixed(2)}%`;
  const addMesh = q("#addMeshRowBtn");
  if (addMesh) addMesh.onclick = addMeshRow;
}

function formulationPsd(comps, mesh) {
  const total = sum(comps.map(c => c.percent));
  if (!total) return 0;
  return sum(comps.map(c => Number(c.percent || 0) * Number(c.psd?.[mesh] || 0))) / total;
}

function autoBlend() {
  const product = readProductForm();
  const candidates = product.formulation.components;
  if (!candidates.length) return;
  let weights = candidates.map(m => Math.min(Number(m.stock || 0), 1000));
  weights = weights.map(w => w <= 0 ? 1 : w);
  const targets = product.formulation.meshes.map(m => specMidpoint(m.ideal));
  for (let iter = 0; iter < 800; iter++) {
    const current = product.formulation.meshes.map(m => formulationPsd(candidates.map((c, i) => ({ ...c, percent: weights[i] })), m.mesh));
    candidates.forEach((m, i) => {
      const direction = sum(product.formulation.meshes.map((s, j) => (targets[j] - current[j]) * (Number(m.psd?.[s.mesh] || 0) - current[j])));
      weights[i] = Math.max(0, weights[i] + direction * 0.002);
    });
  }
  const total = sum(weights) || 1;
  candidates.forEach((m, i) => m.percent = Number((weights[i] / total * 100).toFixed(2)));
  saveProduct(false);
  audit("save", "auto blend", product.short);
  renderFormulation();
}

function readProductForm() {
  const product = state.products.find(p => p.id === q("#productSelect").value);
  if (!product) return null;
  product.name = q("#prodName").value.trim();
  product.short = q("#prodShort").value.trim();
  product.meshProduct = q("#prodMesh").value.trim();
  product.formulation ||= defaultFormulation(product.short || product.name);
  product.formulation.title = `${product.short || product.name} Formulation calculation and Stock Calculation`;
  product.formulation.targetTotal = Number((q("#tableTargetTotal") || q("#targetTotal")).value || 0);
  product.formulation.targetBatch = Number((q("#tableTargetBatch") || q("#targetBatch")).value || 0);
  const oldComponents = product.formulation.components || [];
  product.formulation.components = oldComponents.map((old, i) => {
    const comp = { ...old, psd: { ...(old.psd || {}) } };
    const nameInput = q(`[data-comp-index="${i}"][data-comp-name]`);
    if (nameInput) comp.name = nameInput.value.trim();
    qa(`[data-comp="${i}"][data-comp-field]`).forEach(input => comp[input.dataset.compField] = input.value);
    qa(`[data-comp="${i}"][data-psd-mesh]`).forEach(input => comp.psd[input.dataset.psdMesh] = input.value);
    return comp;
  });
  product.formulation.meshes = qa("[data-mesh-row]").map(row => {
    const obj = {};
    row.querySelectorAll("[data-mesh-field]").forEach(input => obj[input.dataset.meshField] = input.value);
    return obj;
  });
  return product;
}

function saveProduct(doAudit = true) {
  const product = readProductForm();
  if (doAudit) audit("save", "formulation", product.short);
  saveState();
  renderFormulation();
}

function addProduct() {
  state.products.push({ id: id(), name: "New Product", short: "NEW", meshProduct: "", d90: "", d50: "", d10: "", targetKg: 2000, specs: psdMeshDefault.map(mesh => ({ mesh, ideal: 0 })), blend: [], formulation: defaultFormulation("NEW") });
  audit("add", "product", "New Product");
  saveState();
  renderFormulation();
}

function addBlendMaterial() {
  const product = readProductForm();
  product.formulation.components.push({ id: id(), name: "New component", stock: 0, percent: 0, psd: {} });
  audit("add", "formulation component", product.short);
  saveState();
  renderFormulation();
}

function addMeshRow() {
  const product = readProductForm();
  product.formulation.meshes.push({ mesh: "New", ideal: "" });
  audit("add", "formulation mesh", product.short);
  saveState();
  renderFormulation();
}

function specMidpoint(spec) {
  const text = String(spec || "").replace(/\s/g, "");
  if (text.startsWith("<")) return Number(text.slice(1)) || 0;
  const parts = text.split("-").map(Number).filter(n => !Number.isNaN(n));
  if (parts.length === 2) return (parts[0] + parts[1]) / 2;
  return Number(text) || 0;
}

function exportCurrentFormulation() {
  const product = readProductForm();
  saveState();
  const f = product.formulation;
  const componentRows = [["Raw material","Available kg","Formulation %","Total target kg","Per batch kg"], ...f.components.map(c => [c.name, c.stock, c.percent, (Number(f.targetTotal || 0) * Number(c.percent || 0)) / 100, (Number(f.targetBatch || 0) * Number(c.percent || 0)) / 100])];
  const psdRows = [["Mesh/Micron", "Final PSD %", "Ideal PSD %", ...f.components.map(c => c.name)], ...f.meshes.map(m => [m.mesh, formulationPsd(f.components, m.mesh).toFixed(2), m.ideal, ...f.components.map(c => c.psd?.[m.mesh] || 0)])];
  downloadXls(`${product.short || product.name}-formulation.xls`, spreadsheetXml([
    { name: "Formulation", rows: [["Product", product.name], ["Short name", product.short], ["Total target kg", f.targetTotal], ["Target batch kg", f.targetBatch], [], ...componentRows] },
    { name: "PSD Matrix", rows: psdRows }
  ]));
  audit("save", "formulation excel export", product.short);
}

function renderActivity() {
  const date = q("#activityDate").value;
  const rec = activityRecord(date);
  q("#activitySlots").innerHTML = activityTable("work", rec.work, ["Date", "Shift", "Person name", "Activity"]);
}

function renderTomorrow() {
  const date = q("#planDate").value;
  const rec = activityRecord(date);
  q("#planSlots").innerHTML = activityTable("plan", rec.plan, ["Date", "Shift", "Person name", "Planned works"]);
}

function activityRecord(date) {
  const key = `${date}|All`;
  if (!state.activity[key]) {
    state.activity[key] = {
      work: [
        { date, shift: "Day shift", person: "KP", text: "" },
        { date, shift: "Day shift", person: "PP", text: "" },
        { date, shift: "Day shift", person: "SD", text: "" },
        { date, shift: "Night shift", person: "SM", text: "" },
        { date, shift: "Night shift", person: "SD", text: "" }
      ],
      plan: [
        { date, shift: "Day shift", person: "KP", text: "" },
        { date, shift: "Day shift", person: "PP", text: "" },
        { date, shift: "Day shift", person: "SD", text: "" },
        { date, shift: "Night shift", person: "SM", text: "" },
        { date, shift: "Night shift", person: "SD", text: "" }
      ]
    };
  }
  return state.activity[key];
}

function activityTable(type, rows, headers) {
  const selectedDate = type === "plan" ? q("#planDate").value : q("#activityDate").value;
  return `<div class="table-wrap compact-wrap"><table class="activity-table"><thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}<th>Delete</th></tr></thead><tbody>${rows.map((r, i) => `<tr data-${type}="${i}">
    <td><input data-afield="date" type="date" value="${escapeAttr((r.date || selectedDate || today()).slice(0, 10))}"></td>
    <td><select data-afield="shift"><option ${r.shift === "Day shift" ? "selected" : ""}>Day shift</option><option ${r.shift === "Night shift" ? "selected" : ""}>Night shift</option></select></td>
    <td><input data-afield="person" value="${escapeAttr(r.person || r.employee || "")}" placeholder="Person name"></td>
    <td><textarea data-afield="text" rows="2">${escapeHtml(r.text || "")}</textarea></td>
    <td><button data-delete-activity="${type}:${i}" class="ghost">Delete</button></td>
  </tr>`).join("")}</tbody></table></div>`;
}

function addActivityRow() {
  const rec = activityRecord(q("#activityDate").value);
  rec.work.push({ date: q("#activityDate").value, shift: "Day shift", person: "", text: "" });
  saveState();
  renderActivity();
}

function addPlanRow() {
  const rec = activityRecord(q("#planDate").value);
  rec.plan.push({ date: q("#planDate").value, shift: "Day shift", person: "", text: "" });
  saveState();
  renderTomorrow();
}

function saveActivity() {
  const key = `${q("#activityDate").value}|All`;
  const rec = activityRecord(q("#activityDate").value);
  state.activity[key] = {
    work: qa("[data-work]").map(row => readSmallRow(row, "afield")),
    plan: rec.plan || []
  };
  audit("save", "activity", key);
  saveState();
  renderActivity();
}

function saveTomorrow() {
  const key = `${q("#planDate").value}|All`;
  const rec = activityRecord(q("#planDate").value);
  state.activity[key] = {
    work: rec.work || [],
    plan: qa("[data-plan]").map(row => readSmallRow(row, "afield"))
  };
  audit("save", "tomorrow plan", key);
  saveState();
  renderTomorrow();
}

function renderIdeas() {
  q("#ideasTable").innerHTML = `<thead><tr>${["By whom","Date","Regarding what","Details","Approval status","Approved by","Photo / file","Delete"].map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${state.ideas.map(i => `<tr data-idea="${i.id}">
    <td><input data-ifield="by" value="${escapeAttr(i.by || "")}"></td><td><input data-ifield="date" type="date" value="${i.date || today()}"></td>
    <td><input data-ifield="regarding" value="${escapeAttr(i.regarding || "")}"></td>
    <td><textarea data-ifield="details" rows="4" placeholder="Write full suggestion / issue / approval details">${escapeHtml(i.details || "")}</textarea></td>
    <td><select data-ifield="status">${["Pending","Under review","Approved","Rejected"].map(s => `<option ${i.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></td>
    <td><input data-ifield="approvedBy" value="${escapeAttr(i.approvedBy || "")}"></td>
    <td><input data-idea-upload="${i.id}" type="file"><small>${i.attachmentName ? `Attached: ${escapeHtml(i.attachmentName)}` : "Choose photo or file"}</small>${i.attachmentData ? `<a class="file-link" href="${escapeAttr(i.attachmentData)}" download="${escapeAttr(i.attachmentName || "suggestion-file")}">Download</a>` : ""}</td>
    <td><button data-delete-idea="${i.id}" class="ghost">Delete</button></td>
  </tr>`).join("")}</tbody>`;
}

function renderNotification() {
  q("#skmText").value = state.skm.text;
  q("#readReceipts").innerHTML = state.skm.receipts.map(r => `<div class="summary-item">${escapeHtml(r.name)} read on ${new Date(r.at).toLocaleString()}</div>`).join("") || "<p>No read receipts yet.</p>";
}

function addIdea() {
  state.ideas.unshift({ id: id(), by: user?.name || "", date: today(), regarding: "", details: "", status: "Pending", approvedBy: "", attachmentName: "", attachmentData: "" });
  audit("add", "suggestion", "Approval item");
  saveState();
  renderIdeas();
}

function saveIdeas(doAudit = true, doRender = true) {
  state.ideas = qa("#ideasTable tbody tr").map(row => {
    const existing = state.ideas.find(i => i.id === row.dataset.idea) || {};
    return { id: row.dataset.idea, attachmentName: existing.attachmentName || "", attachmentData: existing.attachmentData || "", ...readSmallRow(row, "ifield") };
  });
  if (doAudit) audit("save", "suggestions", `${state.ideas.length} items`);
  saveState();
  if (doRender) renderIdeas();
}

function saveSkm() {
  state.skm = { text: q("#skmText").value.trim(), receipts: [] };
  audit("save", "SKM notification", "Published");
  saveState();
  render();
}

function markSkmRead() {
  state.skm.receipts = state.skm.receipts.filter(r => r.userId !== user.id);
  state.skm.receipts.push({ userId: user.id, name: user.name, at: new Date().toISOString() });
  audit("save", "SKM read receipt", user.name);
  saveState();
  renderDashboard();
}

function renderGrn() {
  q("#grnTable").innerHTML = `<thead><tr>${["Type","Date","Supplier / Receiver","Invoice no","Material","Qty kg","PSD update","Remarks","Delete"].map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${state.grn.map(g => `<tr data-grn="${g.id}">
    <td><select data-gfield="type"><option ${g.type === "Incoming" ? "selected" : ""}>Incoming</option><option ${g.type === "Outgoing" ? "selected" : ""}>Outgoing</option></select></td>
    <td><input data-gfield="date" type="date" value="${g.date || today()}"></td><td><input data-gfield="party" value="${escapeAttr(g.party || "")}"></td>
    <td><input data-gfield="invoice" value="${escapeAttr(g.invoice || "")}"></td><td><input data-gfield="material" value="${escapeAttr(g.material || "")}"></td>
    <td><input data-gfield="qty" type="number" value="${g.qty || ""}"></td><td><input data-gfield="psd" value="${escapeAttr(g.psd || "")}" placeholder="Mesh PSD / lab update"></td>
    <td><input data-gfield="remarks" value="${escapeAttr(g.remarks || "")}"></td><td><button data-delete-grn="${g.id}" class="ghost">Delete</button></td>
  </tr>`).join("")}</tbody>`;
}

function addGrn() {
  state.grn.unshift({ id: id(), type: "Incoming", date: today(), party: "", invoice: "", material: "", qty: "", psd: "", remarks: "" });
  audit("add", "GRN", "New row");
  saveState();
  renderGrn();
}

function saveGrn() {
  state.grn = qa("#grnTable tbody tr").map(row => ({ id: row.dataset.grn, ...readSmallRow(row, "gfield") }));
  audit("save", "GRN", `${state.grn.length} rows`);
  saveState();
  renderGrn();
}

function renderMesh() {
  q("#meshTable").innerHTML = `<thead><tr><th>U.S. Mesh</th><th>Microns</th><th>Inches</th><th>Millimeters</th></tr></thead><tbody>${state.mesh.map(m => `<tr data-mesh="${m.id}">
    <td>${escapeHtml(m.mesh)}</td><td>${escapeHtml(m.microns)}</td>
    <td>${escapeHtml(m.inches)}</td><td>${escapeHtml(m.millimeters)}</td>
  </tr>`).join("")}</tbody>`;
}

function saveMesh() {
  state.mesh = qa("#meshTable tbody tr").map(row => ({ id: row.dataset.mesh, ...readSmallRow(row, "mfield") }));
  audit("save", "mesh conversion", `${state.mesh.length} rows`);
  saveState();
  renderMesh();
}

function renderAudit() {
  const term = q("#masterSearch").value.toLowerCase();
  const filter = q("#auditFilter").value;
  let rows = state.audit;
  if (filter) rows = rows.filter(a => a.action === filter);
  if (term) rows = rows.filter(a => JSON.stringify(a).toLowerCase().includes(term));
  q("#auditLog").innerHTML = rows.map(a => `<div class="audit-item"><strong>${escapeHtml(a.action.toUpperCase())}</strong> ${escapeHtml(a.target)}<br>${escapeHtml(a.detail || "")}<br><small>${escapeHtml(a.by)} - ${new Date(a.at).toLocaleString()}</small></div>`).join("") || "<p>No matching audit records.</p>";
}

function renderMasterSearch() {
  const term = q("#masterSearch").value.trim().toLowerCase();
  const box = q("#masterSearchResults");
  if (!term) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }
  const results = collectSearchResults(term).slice(0, 40);
  box.classList.remove("hidden");
  box.innerHTML = `
    <div class="panel-head"><h3>Master Search Results</h3><button id="closeSearchBtn" class="ghost">Close</button></div>
    <div class="search-list">${results.map(r => `<button class="search-hit" data-search-page="${r.page}">
      <strong>${escapeHtml(r.title)}</strong>
      <span>${escapeHtml(r.category)}</span>
      <small>${escapeHtml(r.detail)}</small>
    </button>`).join("") || `<p>No matching data found for "${escapeHtml(term)}".</p>`}</div>`;
}

function collectSearchResults(term) {
  const results = [];
  const add = (page, category, title, detail, data) => {
    const haystack = JSON.stringify({ category, title, detail, data }).toLowerCase();
    if (haystack.includes(term)) results.push({ page, category, title, detail });
  };
  state.products.forEach(p => {
    add("formulation", "Product", `${p.short || ""} ${p.name || ""}`, `Mesh product ${p.meshProduct || ""}`, { name: p.name, short: p.short, meshProduct: p.meshProduct, d90: p.d90, d50: p.d50, d10: p.d10 });
    (p.formulation?.components || []).forEach(c => add("formulation", "Formulation component", c.name || "Component", `${p.short || p.name} stock ${c.stock || 0}, formulation ${c.percent || 0}%`, c));
    (p.formulation?.meshes || []).forEach(m => add("formulation", "Formulation mesh", `Mesh ${m.mesh}`, `${p.short || p.name} target/spec ${m.ideal || ""}`, m));
  });
  state.stockVariants.forEach(v => add("stock", "Raw material stock", v.name, `${v.category || ""} opening ${v.opening || 0}`, v));
  Object.entries(state.stockDays || {}).forEach(([date, rows]) => Object.entries(rows || {}).forEach(([variantId, row]) => {
    const variant = state.stockVariants.find(v => v.id === variantId);
    add("stock", "Daily stock", `${variant?.name || variantId} on ${date}`, `Closing ${stockRowFor(variant || { id: variantId, opening: 0 }, date).closing}`, row);
  }));
  state.machines.forEach(m => {
    add("production", "Machine", m.name, `Screens ${m.screens || 0}, setup ${m.currentSetup || ""}`, m);
    (m.spares || []).forEach(s => add("production", "Machine spare", s.part || "Spare part", `${m.name}: ${s.specification || ""}, stock ${s.stock || 0}`, s));
    (state.breakdowns[m.id] || []).forEach(b => add("production", "Breakdown history", `${m.name} breakdown ${b.date || ""}`, `${b.status || ""} ${b.details || ""}`, b));
  });
  Object.entries(state.activity || {}).forEach(([key, rec]) => {
    (rec.work || []).forEach(r => add("activity", "Activity log", `${r.date || key} ${r.person || ""}`, `${r.shift || ""}: ${r.text || ""}`, r));
    (rec.plan || []).forEach(r => add("tomorrow", "Tomorrow's plan", `${r.date || key} ${r.person || ""}`, `${r.shift || ""}: ${r.text || ""}`, r));
  });
  state.ideas.forEach(i => add("ideas", "Suggestion / approval", i.regarding || "Suggestion", `${i.by || ""} ${i.status || ""} ${i.approvedBy || ""} ${i.details || ""} ${i.attachmentName || ""}`, i));
  state.grn.forEach(g => add("grn", "GRN", g.material || "GRN row", `${g.type || ""} ${g.supplier || ""} invoice ${g.invoice || ""}`, g));
  state.mesh.forEach(m => add("mesh", "Mesh conversion", `Mesh ${m.mesh}`, `${m.microns} microns, ${m.millimeters} mm`, m));
  state.audit.forEach(a => add("audit", "Audit log", `${a.action} ${a.target}`, `${a.detail || ""} by ${a.by || ""}`, a));
  if (state.skm?.text) add("notification", "Notification", "General notification", state.skm.text, state.skm);
  return results;
}

function exportData() {
  const date = q("#dashDate").value || today();
  const stockRows = state.stockVariants.map(v => stockRowFor(v, date));
  const sheets = [
    { name: "Summary", rows: summaryReportRows(stockRows) },
    { name: "Raw Stock", rows: [["Category","Material","Opening","Day production","Night production","Consumption day","Consumption night","Closing","Remarks"], ...stockRows.map(r => [r.category, r.name, r.opening, r.dayProd, r.nightProd, r.consDay, r.consNight, r.closing, r.remarks || ""])] },
    { name: "Machines", rows: [["Machine","Category","Photo","Screens","Current screen setup","Outputs","Health","Health reason","Spares"], ...state.machines.map(m => [m.name, m.category || "", m.photo || "", m.screens || "", m.currentSetup || "", (m.outputNames || []).join(", "), machineRisk(m).level, machineRisk(m).reason, (m.spares || []).map(s => `${s.order || ""}. ${s.part} (${s.specification || ""}): ${s.stock}`).join("; ")])] },
    { name: "Breakdowns", rows: [["Machine","Date","Hours lost","Status","Photo/file","Details"], ...state.machines.flatMap(m => (state.breakdowns[m.id] || []).map(b => [m.name, b.date || "", b.hours || "", b.status || "", b.photo || "", b.details || ""]))] },
    { name: "Activity Log", rows: [["Date","Shift","Name / In charge","Activity"], ...activityExportRows("work")] },
    { name: "Tomorrow Plan", rows: [["Date","Shift","Name / In charge","Plan"], ...activityExportRows("plan")] },
    { name: "Suggestions", rows: [["By whom","Date","Regarding what","Details","Approval status","Approved by","Attachment"], ...state.ideas.map(i => [i.by || "", i.date || "", i.regarding || "", i.details || "", i.status || "", i.approvedBy || "", i.attachmentName || ""])] },
    { name: "GRN", rows: [["Type","Date","Supplier / Receiver","Invoice","Material","Qty kg","PSD update","Remarks"], ...state.grn.map(g => [g.type, g.date, g.party, g.invoice, g.material, g.qty, g.psd, g.remarks])] },
    { name: "Audit", rows: [["At","By","Action","Target","Detail"], ...state.audit.map(a => [a.at, a.by, a.action, a.target, a.detail])] }
  ];
  downloadXls(`emc-management-report-${today()}.xls`, spreadsheetXml(sheets));
  audit("save", "excel report export", "Management report downloaded");
}

function readSmallRow(row, attr) {
  const obj = {};
  const kebab = attr.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`);
  row.querySelectorAll(`[data-${kebab}]`).forEach(i => obj[i.dataset[attr]] = i.value);
  return obj;
}

function summaryReportRows(stockRows) {
  const totalStock = sum(stockRows.map(r => r.closing));
  const lowStock = stockRows.filter(r => r.closing < 1000).length;
  const fragile = state.machines.filter(m => machineRisk(m).level === "Fragile").length;
  return [
    ["EMC Management Summary", ""],
    ["Metric", "Value"],
    ["Total closing stock of raw material", money(totalStock)],
    ["Low stock materials", lowStock],
    ["Fragile machines", fragile],
    ["Open suggestions / approvals", state.ideas.filter(i => i.status !== "Approved").length],
    ["GRN rows", state.grn.length],
    [],
    ["Stock by Category", "Closing stock kg"],
    ...Object.entries(stockRows.reduce((acc, r) => { acc[r.category] = (acc[r.category] || 0) + r.closing; return acc; }, {})).map(([k, v]) => [k, v.toFixed(1)]),
    [],
    ["Machine Health", "Status", "Reason"],
    ...state.machines.map(m => [m.name, machineRisk(m).level, machineRisk(m).reason])
  ];
}

function activityExportRows(kind) {
  return Object.entries(state.activity).flatMap(([key, rec]) => {
    const [date, shift] = key.split("|");
    return (rec[kind] || []).filter(r => r.person || r.employee || r.text).map(r => [r.date || date, r.shift || shift, r.person || r.employee || "", r.text]);
  });
}

function spreadsheetXml(sheets) {
  return `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles><Style ss:ID="header"><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#A71921" ss:Pattern="Solid"/></Style></Styles>
 ${sheets.map(sheet => `<Worksheet ss:Name="${xmlEsc(sheet.name.slice(0, 31))}"><Table>${sheet.rows.map((row, rIdx) => `<Row>${(row.length ? row : [""]).map(cell => `<Cell${rIdx === 0 ? ' ss:StyleID="header"' : ""}><Data ss:Type="${typeof cell === "number" ? "Number" : "String"}">${xmlEsc(cell ?? "")}</Data></Cell>`).join("")}</Row>`).join("")}</Table></Worksheet>`).join("")}
</Workbook>`;
}

function downloadXls(filename, html) {
  const blob = new Blob([html], { type: "application/vnd.ms-excel" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function xmlEsc(v) { return String(v ?? "").replace(/[<>&'"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c])); }

function sum(arr) { return arr.reduce((a, b) => a + Number(b || 0), 0); }
function escapeHtml(v) { return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function escapeAttr(v) { return escapeHtml(v); }

document.addEventListener("click", e => {
  if (e.target.closest("[data-search-page]")) {
    const hit = e.target.closest("[data-search-page]");
    activePage = hit.dataset.searchPage;
    q("#masterSearch").value = "";
    render();
  }
  if (e.target.matches("#closeSearchBtn")) {
    q("#masterSearch").value = "";
    renderMasterSearch();
  }
  if (e.target.matches("[data-delete-activity]")) {
    const [type, idx] = e.target.dataset.deleteActivity.split(":");
    const date = type === "work" ? q("#activityDate").value : q("#planDate").value;
    const rec = activityRecord(date);
    rec[type].splice(Number(idx), 1);
    audit("delete", type === "work" ? "activity row" : "tomorrow plan row", date);
    saveState();
    if (type === "work") renderActivity();
    else renderTomorrow();
  }
  if (e.target.matches("[data-delete-component]")) {
    const product = readProductForm();
    product.formulation.components.splice(Number(e.target.dataset.deleteComponent), 1);
    audit("delete", "formulation component", product.short);
    saveState();
    renderFormulation();
  }
  if (e.target.matches("[data-delete-mesh]")) {
    const product = readProductForm();
    product.formulation.meshes.splice(Number(e.target.dataset.deleteMesh), 1);
    audit("delete", "formulation mesh", product.short);
    saveState();
    renderFormulation();
  }
  if (e.target.matches("[data-delete-spare]")) {
    const machine = state.machines.find(m => m.id === q("#machineSelect").value);
    machine.spares = (machine.spares || []).filter(s => s.id !== e.target.dataset.deleteSpare);
    audit("delete", "spare part", machine.name);
    saveState();
    renderProduction();
  }
  if (e.target.matches("[data-delete-breakdown]")) {
    const machine = state.machines.find(m => m.id === q("#machineSelect").value);
    state.breakdowns[machine.id] = (state.breakdowns[machine.id] || []).filter(b => b.id !== e.target.closest("[data-breakdown]").dataset.breakdown);
    audit("delete", "breakdown", machine.name);
    saveState();
    renderProduction();
  }
  if (e.target.matches("[data-delete-idea]")) {
    state.ideas = state.ideas.filter(i => i.id !== e.target.dataset.deleteIdea);
    audit("delete", "idea", e.target.dataset.deleteIdea);
    saveState();
    renderIdeas();
  }
  if (e.target.matches("[data-delete-grn]")) {
    state.grn = state.grn.filter(g => g.id !== e.target.dataset.deleteGrn);
    audit("delete", "GRN", e.target.dataset.deleteGrn);
    saveState();
    renderGrn();
  }
  if (e.target.matches("[data-delete-variant]")) deleteVariant(e);
});

document.addEventListener("input", e => {
  if (e.target.closest("#stockTable") && e.target.matches("[data-field]")) {
    const row = e.target.closest("tr");
    recalcStockRow(row);
  }
  if (e.target.closest("#formulationMeta")) readProductForm();
});

document.addEventListener("change", e => {
  if (e.target.closest("#formulationTable") || e.target.closest("#formulationMeta")) {
    readProductForm();
    saveState();
    renderFormulation();
  }
});

document.addEventListener("change", e => {
  if (!e.target.matches("#machinePhotoUpload")) return;
  const file = e.target.files?.[0];
  const machine = state.machines.find(m => m.id === q("#machineSelect").value);
  if (!file || !machine) return;
  const reader = new FileReader();
  reader.onload = () => {
    machine.photo = reader.result;
    const photoInput = q("#machinePhoto");
    if (photoInput) photoInput.value = reader.result;
    audit("save", "machine photo", machine.name);
    saveState();
    renderProduction();
  };
  reader.readAsDataURL(file);
});

document.addEventListener("change", e => {
  if (!e.target.matches("[data-idea-upload]")) return;
  const file = e.target.files?.[0];
  const idea = state.ideas.find(i => i.id === e.target.dataset.ideaUpload);
  if (!file || !idea) return;
  saveIdeas(false, false);
  const current = state.ideas.find(i => i.id === e.target.dataset.ideaUpload);
  const reader = new FileReader();
  reader.onload = () => {
    current.attachmentName = file.name;
    current.attachmentData = reader.result;
    audit("save", "suggestion file", file.name);
    saveState();
    renderIdeas();
  };
  reader.readAsDataURL(file);
});

init();
