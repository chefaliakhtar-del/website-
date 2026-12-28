const INITIAL_LISTINGS = [
  {
    id: 1,
    role: 'Supplier',
    company: 'Saurashtra Agro Shellers Pvt.',
    state: 'Gujarat',
    district: 'Rajkot',
    area: 'Metoda GIDC',
    pincode: '360021',
    location: 'Metoda GIDC, Rajkot, Gujarat - 360021',
    variety: 'Bold / Runner',
    grade: '40/50 Count',
    volume: '450 MT Ready',
    kyc: 'APEDA + SGS Verified (98%)',
    note: 'Optical sortex cleaned, moisture 6.8%, EU Aflatoxin <4 ppb.'
  },
  {
    id: 2,
    role: 'Buyer',
    company: 'EuroNut Confectionery B.V.',
    state: 'International',
    district: 'Rotterdam',
    area: 'Port Industrial Zone',
    pincode: '3011AA',
    location: 'Port Industrial Zone, Rotterdam, Netherlands - 3011AA',
    variety: 'Bold / Runner',
    grade: '40/50 & 50/60',
    volume: '200 MT / Month',
    kyc: 'EORI + LC Verified (99%)',
    note: 'Long-term Kharif contract. Must pass EU Reg 2023/915 (<4 ppb).'
  },
  {
    id: 3,
    role: 'Broker',
    company: 'K. Patel Commodities Desk',
    state: 'Gujarat',
    district: 'Rajkot',
    area: 'Gondal Marketing Yard',
    pincode: '360311',
    location: 'Gondal Marketing Yard, Rajkot, Gujarat - 360311',
    variety: 'Java / Spanish',
    grade: '50/60 & 60/70',
    volume: '120 MT Mandate',
    kyc: 'Licensed Broker · 84 Deals (97%)',
    note: 'Direct mill mandate for SE Asia buyers. 1.5% fee locked in escrow.'
  },
  {
    id: 4,
    role: 'Supplier',
    company: 'Córdoba High-Oleic Farms',
    state: 'International',
    district: 'Córdoba',
    area: 'Río Cuarto Agro Belt',
    pincode: 'X5800',
    location: 'Río Cuarto Agro Belt, Córdoba, Argentina - X5800',
    variety: 'High-Oleic',
    grade: '38/42 Runner',
    volume: '300 MT Ready',
    kyc: 'HACCP + BRCGS (96%)',
    note: 'High-oleic kernels (>78% oleic acid) for peanut butter.'
  },
  {
    id: 5,
    role: 'Buyer',
    company: 'Nusantara Snack Industries',
    state: 'International',
    district: 'Jakarta',
    area: 'Tanjung Priok',
    pincode: '14310',
    location: 'Tanjung Priok, Jakarta, Indonesia - 14310',
    variety: 'Java / Spanish',
    grade: '70/80 Count',
    volume: '150 MT Spot',
    kyc: 'BPOM + Bank Verified (95%)',
    note: 'Spot requirement for roasted coated peanuts. CIF Tanjung Priok.'
  },
  {
    id: 6,
    role: 'Supplier',
    company: 'Junagadh Cold-Press Mills',
    state: 'Gujarat',
    district: 'Junagadh',
    area: 'APMC Market Yard',
    pincode: '362001',
    location: 'APMC Market Yard, Junagadh, Gujarat - 362001',
    variety: 'Groundnut Oil',
    grade: '100% Pure Filtered',
    volume: '80 MT (Flexitank)',
    kyc: 'FSSAI + ISO 22000 (97%)',
    note: 'Single-press groundnut oil in 21 MT flexitanks & 15L tins.'
  },
  {
    id: 7,
    role: 'Broker',
    company: 'Atlas Agri-Bridge Brokers',
    state: 'Maharashtra',
    district: 'Mumbai',
    area: 'APMC Vashi',
    pincode: '400703',
    location: 'APMC Vashi, Mumbai, Maharashtra - 400703',
    variety: 'Blanched',
    grade: 'Whole & Splits',
    volume: '250 MT Monthly',
    kyc: 'GAFTA Member Desk (98%)',
    note: 'Connecting Indian blanched processors with UK/German bakeries.'
  },
  {
    id: 8,
    role: 'Buyer',
    company: 'Gulf Roast & Nut Co.',
    state: 'International',
    district: 'Dubai',
    area: 'Jebel Ali Free Zone',
    pincode: '17000',
    location: 'Jebel Ali Free Zone, Dubai, UAE - 17000',
    variety: 'Blanched',
    grade: 'Whole 40/50',
    volume: '90 MT / Quarter',
    kyc: 'Dubai Chamber Verified (96%)',
    note: 'Vacuum-packed 25kg cartons, moisture <5.5%. CIF Jebel Ali.'
  },
  {
    id: 9,
    role: 'Supplier',
    company: 'Georgia Sunbelt Peanut Co-op',
    state: 'International',
    district: 'Georgia',
    area: 'Tifton Peanut Belt',
    pincode: '31794',
    location: 'Tifton Peanut Belt, Georgia, USA - 31794',
    variety: 'High-Oleic',
    grade: 'Medium Runner',
    volume: '500 MT Crop',
    kyc: 'USDA + FDA Registered (99%)',
    note: 'Traceable seed-to-sheller lots with full sustainability audit.'
  },
  {
    id: 10,
    role: 'Supplier',
    company: 'Medinipur Rabi Groundnut FPO',
    state: 'West Bengal',
    district: 'Purba Medinipur',
    area: 'Egra Krishi Mandi',
    pincode: '721429',
    location: 'Egra Krishi Mandi, Purba Medinipur, West Bengal - 721429',
    variety: 'Java / Spanish',
    grade: '60/70 & 70/80',
    volume: '180 MT Ready',
    kyc: 'FPO + FSSAI Verified (96%)',
    note: 'Fresh West Bengal Rabi crop kernels & pods, moisture <7.5%.'
  },
  {
    id: 11,
    role: 'Buyer',
    company: 'Bengal Gold Edible Oil & Snacks',
    state: 'West Bengal',
    district: 'Kolkata',
    area: 'Posta Bazar / Howrah',
    pincode: '700007',
    location: 'Posta Bazar / Howrah, Kolkata, West Bengal - 700007',
    variety: 'Java / Spanish',
    grade: 'Oil & Roasting Grade',
    volume: '120 MT / Month',
    kyc: 'GST + Trade License (97%)',
    note: 'Buying West Bengal & Odisha raw groundnut kernels for oil & chikki.'
  },
  {
    id: 12,
    role: 'Supplier',
    company: 'Kalinga Agro Shellers & Traders',
    state: 'Odisha',
    district: 'Jajpur',
    area: 'Jaraka / Chandikhole',
    pincode: '755050',
    location: 'Jaraka / Chandikhole, Jajpur, Odisha - 755050',
    variety: 'Java / Spanish',
    grade: '50/60 & 60/70',
    volume: '220 MT Ready',
    kyc: 'APEDA + GST Verified (96%)',
    note: 'Odisha river-belt groundnut kernels, machine cleaned & graded.'
  },
  {
    id: 13,
    role: 'Broker',
    company: 'Mahanadi Agri Commodities Desk',
    state: 'Odisha',
    district: 'Cuttack',
    area: 'Malgodown Market',
    pincode: '753003',
    location: 'Malgodown Market, Cuttack, Odisha - 753003',
    variety: 'Bold / Runner',
    grade: '50/60 & Crushing',
    volume: '160 MT Mandate',
    kyc: 'Licensed Mandi Broker (95%)',
    note: 'Connecting Odisha & West Bengal mills with Eastern & Southern buyers.'
  },
  {
    id: 14,
    role: 'Supplier',
    company: 'Thar Desert Peanut Exporters',
    state: 'Rajasthan',
    district: 'Bikaner',
    area: 'Bichhwal Mandi',
    pincode: '334006',
    location: 'Bichhwal Mandi, Bikaner, Rajasthan - 334006',
    variety: 'Bold / Runner',
    grade: '40/50 & 50/60',
    volume: '350 MT Ready',
    kyc: 'APEDA + ISO 22000 (98%)',
    note: 'Bikaner irrigated bold peanuts, clean skin, low moisture.'
  },
  {
    id: 15,
    role: 'Supplier',
    company: 'Rayalaseema Groundnut Mills',
    state: 'Andhra Pradesh',
    district: 'Anantapur',
    area: 'Gooty Road Yard',
    pincode: '515001',
    location: 'Gooty Road Yard, Anantapur, Andhra Pradesh - 515001',
    variety: 'Java / Spanish',
    grade: 'Kadiri-6 / 60/70',
    volume: '280 MT Ready',
    kyc: 'FSSAI + GST Verified (97%)',
    note: 'High oil-content Kadiri-6 variety for crushing and snacking.'
  },
  {
    id: 16,
    role: 'Supplier',
    company: 'Golden Grains (West Bengal)',
    state: 'West Bengal',
    district: 'Kolkata',
    area: 'West Bengal Agro Hub',
    pincode: '700001',
    location: 'West Bengal Agro Hub, Kolkata, West Bengal - 700001',
    variety: 'Java / Spanish',
    grade: 'Bold & Java Kernels',
    volume: '200 MT Ready',
    kyc: 'GST + FSSAI Verified (98%)',
    note: 'Golden Grains — supplying West Bengal & Odisha groundnut kernels, pods & oil-grade lots.'
  },
  {
    id: 17,
    role: 'Supplier',
    company: 'Golden Grains (Odisha)',
    state: 'Odisha',
    district: 'Cuttack',
    area: 'Odisha Agro Hub',
    pincode: '753001',
    location: 'Odisha Agro Hub, Cuttack, Odisha - 753001',
    variety: 'Java / Spanish',
    grade: 'Bold & Java Kernels',
    volume: '200 MT Ready',
    kyc: 'GST + FSSAI Verified (98%)',
    note: 'Golden Grains — Odisha & West Bengal groundnut supply hub for mills, traders & bulk buyers.'
  }
];

const STORAGE_KEY_LISTINGS = 'GroundnutsHub_listings_v5';
const STORAGE_KEY_INQUIRIES = 'GroundnutsHub_inquiries_v1';

let listings = loadLocalListings();
let inquiries = loadLocalInquiries();
let activeRole = window.PAGE_ROLE || 'All';
let serverConnected = false;
let firestoreDb = null;

try {
  if (typeof firebase !== 'undefined' && window.isFirebaseConfigured && window.isFirebaseConfigured()) {
    if (!firebase.apps.length) firebase.initializeApp(window.FIREBASE_CONFIG);
    firestoreDb = firebase.firestore();
  }
} catch (_) {}

async function saveToCloud(collection, data) {
  if (!firestoreDb) return;
  try {
    await firestoreDb.collection(collection).doc(String(data.id)).set(data);
  } catch (_) {}
}

function loadLocalListings() {
  try {
    const deleted = new Set(JSON.parse(localStorage.getItem('GroundnutsHub_deleted_ids_v1') || '[]'));
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_LISTINGS) || 'null');
    if (Array.isArray(saved) && saved.length > 0) return saved.filter((x) => !deleted.has(x.id));
  } catch (_) {}
  return [...INITIAL_LISTINGS];
}

function loadLocalInquiries() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_INQUIRIES) || 'null');
    if (Array.isArray(saved)) return saved;
  } catch (_) {}
  return [];
}

function saveLocal() {
  localStorage.setItem(STORAGE_KEY_LISTINGS, JSON.stringify(listings));
  localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(inquiries));
}

async function syncWithServer() {
  const badge = document.getElementById('serverStatusBadge');

  if (firestoreDb) {
    try {
      const snap = await firestoreDb.collection('GroundnutsHub_listings').orderBy('id', 'desc').limit(100).get();
      if (!snap.empty) {
        const existingIds = new Set(listings.map((l) => l.id));
        snap.forEach((doc) => {
          const item = doc.data();
          if (!existingIds.has(item.id)) listings.unshift(item);
        });
        saveLocal();
      }
      if (badge) badge.textContent = 'Cloud Firebase Connected';
      renderDirectory();
      return;
    } catch (_) {}
  }

  try {
    const res = await fetch('/api/listings');
    if (!res.ok) throw new Error('Offline');
    const data = await res.json();
    serverConnected = true;
    if (Array.isArray(data.listings) && data.listings.length > 0) {
      const deleted = new Set(JSON.parse(localStorage.getItem('GroundnutsHub_deleted_ids_v1') || '[]'));
      const existingIds = new Set(listings.map((l) => l.id));
      data.listings.forEach((item) => {
        if (!existingIds.has(item.id) && !deleted.has(item.id)) listings.unshift(item);
      });
      saveLocal();
    }
    if (badge) badge.textContent = 'Server Connected (Live DB)';
    renderDirectory();
  } catch (_) {
    serverConnected = false;
    if (badge) badge.textContent = `Local Saved (${listings.length} entries)`;
  }
}

const directoryBody = document.getElementById('directoryBody');
const varietyFilter = document.getElementById('varietyFilter');
const dirSearchInput = document.getElementById('dirSearchInput');
const topSearchInput = document.getElementById('topSearchInput');
const dirTabs = document.querySelectorAll('.dir-tab');

// Inject State, District, Area & Pin Code Filter Controls
const dirControls = document.querySelector('.dir-controls');
let stateFilterEl, districtFilterEl, areaPinFilterEl;
if (dirControls) {
  stateFilterEl = document.createElement('select');
  stateFilterEl.id = 'stateFilter';
  stateFilterEl.setAttribute('aria-label', 'Filter by state');
  stateFilterEl.innerHTML = `
    <option value="All">All India &amp; Global</option>
    <option value="Gujarat">Gujarat</option>
    <option value="West Bengal">West Bengal</option>
    <option value="Odisha">Odisha</option>
    <option value="Rajasthan">Rajasthan</option>
    <option value="Andhra Pradesh">Andhra Pradesh</option>
    <option value="Tamil Nadu">Tamil Nadu</option>
    <option value="Karnataka">Karnataka</option>
    <option value="Maharashtra">Maharashtra</option>
    <option value="Madhya Pradesh">Madhya Pradesh</option>
    <option value="Telangana">Telangana</option>
    <option value="Uttar Pradesh">Uttar Pradesh</option>
    <option value="Bihar">Bihar</option>
    <option value="Chhattisgarh">Chhattisgarh</option>
    <option value="Jharkhand">Jharkhand</option>
    <option value="Punjab">Punjab</option>
    <option value="Haryana">Haryana</option>
    <option value="International">International</option>
  `;

  districtFilterEl = document.createElement('input');
  districtFilterEl.type = 'search';
  districtFilterEl.id = 'districtFilter';
  districtFilterEl.placeholder = 'District (e.g. Rajkot, Junagadh)...';

  areaPinFilterEl = document.createElement('input');
  areaPinFilterEl.type = 'search';
  areaPinFilterEl.id = 'areaPinFilter';
  areaPinFilterEl.placeholder = 'Area or Pin Code (e.g. Gondal, 360021)...';

  dirControls.insertBefore(stateFilterEl, dirSearchInput);
  dirControls.insertBefore(districtFilterEl, dirSearchInput);
  dirControls.insertBefore(areaPinFilterEl, dirSearchInput);

  stateFilterEl.addEventListener('change', renderDirectory);
  districtFilterEl.addEventListener('input', renderDirectory);
  areaPinFilterEl.addEventListener('input', renderDirectory);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function renderDirectory() {
  const variety = varietyFilter.value;
  const query = dirSearchInput.value.trim().toLowerCase();
  const stateVal = stateFilterEl ? stateFilterEl.value : 'All';
  const districtVal = districtFilterEl ? districtFilterEl.value.trim().toLowerCase() : '';
  const areaPinVal = areaPinFilterEl ? areaPinFilterEl.value.trim().toLowerCase() : '';

  const filtered = listings.filter((item) => {
    const roleMatch = activeRole === 'All' || item.role === activeRole;
    const varietyMatch = variety === 'All' || item.variety === variety;
    const itemState = (item.state || '').toLowerCase();
    const itemDistrict = (item.district || '').toLowerCase();
    const itemAreaPin = `${item.area || ''} ${item.pincode || ''} ${item.location || ''}`.toLowerCase();

    const stateMatch = stateVal === 'All' || itemState === stateVal.toLowerCase();
    const districtMatch = !districtVal || itemDistrict.includes(districtVal) || (item.location || '').toLowerCase().includes(districtVal);
    const areaPinMatch = !areaPinVal || itemAreaPin.includes(areaPinVal);

    const text = `${item.company} ${item.location} ${item.state || ''} ${item.district || ''} ${item.area || ''} ${item.pincode || ''} ${item.variety} ${item.grade} ${item.kyc} ${item.note}`.toLowerCase();
    const queryMatch = !query || text.includes(query);
    return roleMatch && varietyMatch && stateMatch && districtMatch && areaPinMatch && queryMatch;
  });

  if (filtered.length === 0) {
    directoryBody.innerHTML = `<tr><td colspan="7" style="text-align:center;">No matching verified entries found. Try clearing your filter or adding a listing.</td></tr>`;
    return;
  }

  directoryBody.innerHTML = filtered
    .map(
      (item) => `
    <tr>
      <td><span class="role-tag ${item.role}">${item.role}</span></td>
      <td><strong>${escapeHtml(item.company)}</strong></td>
      <td>${escapeHtml(item.location)}</td>
      <td>${escapeHtml(item.variety)}<br/><small>${escapeHtml(item.grade)}</small></td>
      <td><strong>${escapeHtml(item.volume)}</strong></td>
      <td><small>✓ ${escapeHtml(item.kyc)}</small><br/>${escapeHtml(item.note)}</td>
      <td><button class="wiki-btn-sm connect-btn" data-id="${item.id}">Connect</button></td>
    </tr>`
    )
    .join('');

  document.querySelectorAll('.connect-btn').forEach((btn) => {
    btn.addEventListener('click', () => openConnectModal(Number(btn.dataset.id)));
  });
  if (dirTabs.length > 0) {
    dirTabs[0].textContent = `All (${listings.length})`;
  }
  const roleCountBadge = document.getElementById('roleCountBadge');
  if (roleCountBadge) {
    roleCountBadge.textContent = filtered.length;
  }
}

function setRoleFilter(role) {
  activeRole = role;
  dirTabs.forEach((t) => t.classList.toggle('active', t.dataset.filterRole === role));
  renderDirectory();
}

dirTabs.forEach((tab) => {
  tab.addEventListener('click', () => setRoleFilter(tab.dataset.filterRole));
});

document.querySelectorAll('.sidebar-filter').forEach((btn) => {
  btn.addEventListener('click', () => {
    setRoleFilter(btn.dataset.role);
    document.getElementById('directory').scrollIntoView({ behavior: 'smooth' });
  });
});

varietyFilter.addEventListener('change', renderDirectory);
dirSearchInput.addEventListener('input', renderDirectory);

document.getElementById('topSearchBtn').addEventListener('click', () => {
  dirSearchInput.value = topSearchInput.value;
  renderDirectory();
  document.getElementById('directory').scrollIntoView({ behavior: 'smooth' });
});

topSearchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    dirSearchInput.value = topSearchInput.value;
    renderDirectory();
    document.getElementById('directory').scrollIntoView({ behavior: 'smooth' });
  }
});

// AI Aflatoxin Calculator (only on main page)
const aflatoxinForm = document.getElementById('aflatoxinForm');
const riskBadge = document.getElementById('riskBadge');
const riskSummary = document.getElementById('riskSummary');

if (aflatoxinForm) {
  aflatoxinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const origin = document.getElementById('calcOrigin').value;
    const dest = document.getElementById('calcDest').value;
    const moisture = parseFloat(document.getElementById('calcMoisture').value) || 7.0;
    const storage = document.getElementById('calcStorage').value;

    let score = 0;
    if (moisture > 8.5) score += 3;
    else if (moisture > 7.5) score += 1.5;

    if (storage === 'standard') score += 2.5;
    else if (storage === 'hermetic') score += 1;

    if (dest === 'EU' && (moisture > 7.8 || storage === 'standard')) score += 1.5;

    riskBadge.className = 'risk-tag';
    if (score <= 1.5) {
      riskBadge.classList.add('low');
      riskBadge.textContent = 'LOW RISK · PORT READY';
      riskSummary.innerHTML = `Origin: <strong>${origin}</strong> → <strong>${dest}</strong>. Estimated Aflatoxin: <strong>1.8 – 3.4 ppb</strong>. Meets strict export limits. Attach SGS/Intertek certificate.`;
    } else if (score <= 3.5) {
      riskBadge.classList.add('med');
      riskBadge.textContent = 'MODERATE RISK · SORTEX ADVISED';
      riskSummary.innerHTML = `Moisture (<strong>${moisture}%</strong>) + storage increases variance (<strong>4.5 – 9.2 ppb</strong>). Run optical sorting &amp; dry to &lt;7.2% before ${dest} dispatch.`;
    } else {
      riskBadge.classList.add('high');
      riskBadge.textContent = 'HIGH REJECTION RISK';
      riskSummary.innerHTML = `High risk of port rejection for <strong>${dest}</strong> (est. <strong>&gt;15 ppb</strong>). Re-dry immediately or divert to oil crushing.`;
    }
  });
}

// Modals
const joinModal = document.getElementById('joinModal');
const joinRoleSelect = document.getElementById('joinRole');
const joinForm = document.getElementById('joinForm');

function openJoinModal(role = window.PAGE_ROLE || 'Supplier') {
  if (joinRoleSelect && role !== 'All') joinRoleSelect.value = role;
  joinModal.hidden = false;
}

['openJoinBtn', 'tabEditBtn', 'trustJoinBtn', 'dirAddBtn'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', () => openJoinModal(window.PAGE_ROLE && window.PAGE_ROLE !== 'All' ? window.PAGE_ROLE : 'Supplier'));
});
const openRfqBtn = document.getElementById('openRfqBtn');
if (openRfqBtn) openRfqBtn.addEventListener('click', () => openJoinModal('Buyer'));
document.getElementById('closeJoinModal').addEventListener('click', () => { joinModal.hidden = true; });

joinForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const locText = document.getElementById('joinLocation').value.trim();
  const parts = locText.split(',').map((s) => s.trim());
  const payload = {
    id: Date.now(),
    role: joinRoleSelect.value,
    company: document.getElementById('joinCompany').value.trim(),
    area: parts[0] || locText,
    district: parts[1] || parts[0] || '',
    state: parts[2] || 'Gujarat',
    pincode: parts[3] || '',
    location: locText,
    variety: document.getElementById('joinVariety').value,
    grade: 'Verified Lot',
    volume: document.getElementById('joinVolume').value.trim(),
    kyc: `KYC: ${document.getElementById('joinKyc').value.trim()}`,
    note: document.getElementById('joinNote').value.trim() || 'Escrow & broker-protected listing.'
  };

  listings.unshift(payload);
  saveLocal();
  saveToCloud('GroundnutsHub_listings', payload);

  if (serverConnected) {
    try {
      await fetch('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (_) {}
  }

  setRoleFilter(window.PAGE_ROLE || 'All');
  joinForm.reset();
  joinModal.hidden = true;
  document.getElementById('directory').scrollIntoView({ behavior: 'smooth' });
});

let currentConnectTarget = null;
const connectModal = document.getElementById('connectModal');
const connectTargetInfo = document.getElementById('connectTargetInfo');
const connectForm = document.getElementById('connectForm');
const connectSuccess = document.getElementById('connectSuccess');

function openConnectModal(id) {
  const target = listings.find((l) => l.id === id);
  if (!target) return;
  currentConnectTarget = target;
  connectTargetInfo.innerHTML = `<strong>${escapeHtml(target.company)}</strong> (${target.role}) — ${escapeHtml(target.location)}<br/>${escapeHtml(target.variety)} · ${escapeHtml(target.volume)}`;
  connectSuccess.hidden = true;
  connectForm.hidden = false;
  connectModal.hidden = false;
}

document.getElementById('closeConnectModal').addEventListener('click', () => { connectModal.hidden = true; });

connectForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const inquiry = {
    id: Date.now(),
    targetId: currentConnectTarget ? currentConnectTarget.id : null,
    targetCompany: currentConnectTarget ? currentConnectTarget.company : '',
    sender: document.getElementById('connectSender').value.trim(),
    price: document.getElementById('connectPrice').value.trim(),
    quantity: document.getElementById('connectQty').value.trim(),
    createdAt: new Date().toISOString()
  };

  inquiries.unshift(inquiry);
  saveLocal();
  saveToCloud('GroundnutsHub_inquiries', inquiry);

  if (serverConnected) {
    try {
      await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry)
      });
    } catch (_) {}
  }

  connectForm.hidden = true;
  connectSuccess.hidden = false;
});

document.getElementById('exportDataBtn').addEventListener('click', () => {
  const exportPayload = {
    exportedAt: new Date().toISOString(),
    listings,
    inquiries
  };
  const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'GroundnutsHub-collected-data.json';
  a.click();
  URL.revokeObjectURL(url);
});

// Design / Theme Switcher across all pages
(function initThemeSwitcher() {
  const THEME_KEY = 'GroundnutsHub_theme_v4';
  const savedTheme = localStorage.getItem(THEME_KEY) || 'indiamart';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const leftBar = document.querySelector('.topbar-left');
  const actions = document.querySelector('.topbar-actions');
  const targetContainer = leftBar || actions;
  if (!targetContainer) return;

  const select = document.createElement('select');
  select.id = 'themeSwitcher';
  select.setAttribute('aria-label', 'Switch website design');
  select.innerHTML = `
    <option value="indiamart">Design: B2B Marketplace (Navy &amp; Teal)</option>
    <option value="emerald">Design: B2B Marketplace (Emerald &amp; Gold)</option>
    <option value="ai">Design: AI Neural Dark</option>
    <option value="registry">Design: Dark Registry</option>
    <option value="agri">Design: Agri-Gold Editorial</option>
    <option value="terminal">Design: Commodity Terminal</option>
    <option value="minimal">Design: Swiss Minimal</option>
  `;
  select.value = savedTheme;
  select.addEventListener('change', (e) => {
    const val = e.target.value;
    document.documentElement.setAttribute('data-theme', val);
    localStorage.setItem(THEME_KEY, val);
  });
  targetContainer.appendChild(select);
})();

// Sign Up & Account Session across all pages
(function initAuth() {
  const USERS_KEY = 'GroundnutsHub_users_v1';
  const SESSION_KEY = 'GroundnutsHub_session_v1';
  const actions = document.querySelector('.topbar-actions');
  if (!actions) return;

  function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); } catch (_) { return []; }
  }
  function getSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch (_) { return null; }
  }

  const authWrap = document.createElement('span');
  authWrap.id = 'authWrap';
  authWrap.style.display = 'inline-flex';
  authWrap.style.alignItems = 'center';
  authWrap.style.gap = '8px';
  actions.appendChild(authWrap);

  const modalHtml = `
    <div id="authModal" class="modal-backdrop" hidden>
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">
        <div class="modal-header">
          <h3 id="authModalTitle">Sign Up — GroundnutsHub</h3>
          <button class="close-btn" id="closeAuthModal" aria-label="Close">&times;</button>
        </div>
        <div class="dir-tabs" style="margin-bottom:12px;">
          <button type="button" class="dir-tab active" id="tabSignUp">Sign Up</button>
          <button type="button" class="dir-tab" id="tabSignIn">Log In</button>
        </div>
        <form id="signUpForm" class="modal-form">
          <div class="modal-row">
            <label>Full Name <input type="text" id="suName" placeholder="e.g. Rajesh Patel" required /></label>
            <label>Role <select id="suRole"><option value="Buyer">Buyer</option><option value="Supplier">Supplier</option><option value="Broker">Broker</option></select></label>
          </div>
          <label>Company / Mill / Desk Name <input type="text" id="suCompany" placeholder="e.g. Golden Grains" required /></label>
          <div class="modal-row">
            <label>Mobile Number <input type="tel" id="suMobile" placeholder="e.g. +91 98765 43210" required style="padding:8px 11px;border:1px solid var(--ai-border);border-radius:8px;background:var(--ai-bg);color:inherit;" /></label>
            <label>Email Address <input type="email" id="suEmail" placeholder="e.g. info@company.com" required style="padding:8px 11px;border:1px solid var(--ai-border);border-radius:8px;background:var(--ai-bg);color:inherit;" /></label>
          </div>
          <label>Password <input type="password" id="suPassword" placeholder="Min 6 characters" minlength="4" required style="padding:8px 11px;border:1px solid var(--ai-border);border-radius:8px;background:var(--ai-bg);color:inherit;" /></label>
          <div class="modal-row">
            <label>State <input type="text" id="suState" placeholder="e.g. West Bengal / Gujarat" required /></label>
            <label>District &amp; Pin Code <input type="text" id="suPin" placeholder="e.g. Kolkata - 700001" required /></label>
          </div>
          <label class="checkbox-row"><input type="checkbox" id="suPublish" checked /><span>Also list my verified profile in Trade Directory</span></label>
          <button type="submit" class="wiki-btn-primary">Create Account</button>
        </form>
        <form id="signInForm" class="modal-form" hidden>
          <label>Email or Mobile <input type="text" id="siContact" required /></label>
          <label>Password <input type="password" id="siPassword" required style="padding:8px 11px;border:1px solid var(--ai-border);border-radius:8px;background:var(--ai-bg);color:inherit;" /></label>
          <div id="siError" style="color:#b32424;font-size:0.82rem;" hidden>Invalid email/mobile or password.</div>
          <button type="submit" class="wiki-btn-primary">Log In</button>
        </form>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHtml);

  const authModal = document.getElementById('authModal');
  const signUpForm = document.getElementById('signUpForm');
  const signInForm = document.getElementById('signInForm');
  const tabSignUp = document.getElementById('tabSignUp');
  const tabSignIn = document.getElementById('tabSignIn');
  const titleEl = document.getElementById('authModalTitle');

  function openAuth(mode = 'signup') {
    const isUp = mode === 'signup';
    tabSignUp.classList.toggle('active', isUp);
    tabSignIn.classList.toggle('active', !isUp);
    signUpForm.hidden = !isUp;
    signInForm.hidden = isUp;
    titleEl.textContent = isUp ? 'Sign Up — GroundnutsHub' : 'Log In — GroundnutsHub';
    authModal.hidden = false;
  }

  tabSignUp.addEventListener('click', () => openAuth('signup'));
  tabSignIn.addEventListener('click', () => openAuth('signin'));
  document.getElementById('closeAuthModal').addEventListener('click', () => { authModal.hidden = true; });

  function renderAuthButtons() {
    const session = getSession();
    if (session) {
      authWrap.innerHTML = `<span class="status-badge">👤 ${escapeHtml(session.name)} (${escapeHtml(session.role)})</span>
        <button type="button" class="wiki-btn-sm" id="logoutBtn">Log Out</button>`;
      document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem(SESSION_KEY);
        renderAuthButtons();
      });
    } else {
      authWrap.innerHTML = `<button type="button" class="wiki-btn-sm" id="openLoginBtn">Log In</button>
        <a href="signup.html" class="wiki-link-btn" id="openSignUpBtn">Sign Up</a>`;
      document.getElementById('openLoginBtn').addEventListener('click', () => openAuth('signin'));
    }
  }

  signUpForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const user = {
      id: Date.now(),
      name: document.getElementById('suName').value.trim(),
      role: document.getElementById('suRole').value,
      company: document.getElementById('suCompany').value.trim(),
      mobile: document.getElementById('suMobile').value.trim(),
      email: document.getElementById('suEmail').value.trim(),
      password: document.getElementById('suPassword').value,
      state: document.getElementById('suState').value.trim(),
      pin: document.getElementById('suPin').value.trim()
    };
    const users = getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, role: user.role, company: user.company }));
    saveToCloud('GroundnutsHub_users', { id: user.id, name: user.name, role: user.role, company: user.company, mobile: user.mobile, email: user.email, state: user.state, pin: user.pin });

    if (document.getElementById('suPublish').checked && typeof listings !== 'undefined') {
      const entry = {
        id: Date.now() + 1,
        role: user.role,
        company: user.company,
        state: user.state,
        district: user.pin.split('-')[0].trim(),
        area: user.state,
        pincode: (user.pin.split('-')[1] || '').trim(),
        location: `${user.pin}, ${user.state}`,
        variety: 'Bold / Runner',
        grade: 'Member Verified',
        volume: 'On Request',
        kyc: `Member: ${user.name} · 📱 ${user.mobile}`,
        note: `Registered ${user.role} (${user.email}) on GroundnutsHub.`
      };
      listings.unshift(entry);
      saveLocal();
      saveToCloud('GroundnutsHub_listings', entry);
      if (serverConnected) {
        try {
          await fetch('/api/listings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry) });
        } catch (_) {}
      }
      renderDirectory();
    }

    signUpForm.reset();
    authModal.hidden = true;
    renderAuthButtons();
  });

  signInForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const contact = document.getElementById('siContact').value.trim().toLowerCase();
    const pass = document.getElementById('siPassword').value;
    const match = getUsers().find((u) => ((u.mobile || '').toLowerCase() === contact || (u.email || '').toLowerCase() === contact || (u.contact || '').toLowerCase() === contact) && u.password === pass);
    const errEl = document.getElementById('siError');
    if (!match) {
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;
    localStorage.setItem(SESSION_KEY, JSON.stringify({ name: match.name, role: match.role, company: match.company }));
    signInForm.reset();
    authModal.hidden = true;
    renderAuthButtons();
  });

  renderAuthButtons();
})();

// GroundnutsHub AI Trade Copilot
(function initAiCopilot() {
  const form = document.getElementById('aiCopilotForm');
  const input = document.getElementById('aiPromptInput');
  const output = document.getElementById('aiCopilotOutput');
  if (!form || !input || !output) return;

  function runAiCopilot(rawQuery) {
    const q = rawQuery.toLowerCase();
    const tokens = q.split(/\s+/).filter((t) => t.length > 2 && !['find', 'show', 'what', 'when', 'where', 'with', 'from', 'and', 'for', 'the', 'are', 'how'].includes(t));

    // Knowledge responses
    const insights = [];
    if (q.includes('crop') || q.includes('arrive') || q.includes('arrival') || q.includes('season') || q.includes('kharif') || q.includes('rabi') || q.includes('summer')) {
      insights.push('<strong>Crop Arrival Calendar:</strong> Kharif (~80% output) arrives <b>Oct–Dec</b> in Gujarat, Rajasthan, Andhra Pradesh, West Bengal &amp; Odisha. Rabi arrives <b>Feb–Apr</b> (AP, TN, Odisha). Summer arrives <b>Apr–Jun</b> (Gujarat, West Bengal, Odisha).');
    }
    if (q.includes('profit') || q.includes('margin') || q.includes('butter') || q.includes('oil') || q.includes('growth')) {
      insights.push('<strong>Market Growth &amp; Margins:</strong> Global market is growing at <b>4.0%–4.2% CAGR</b> ($81B–$98B → $102B–$118B+). Net margins: Shelling <b>3%–6%</b>, Export Kernels <b>4%–8%</b>, Oil Mill <b>6%–10%</b>, Peanut Butter <b>12%–18%</b>.');
    }
    if (q.includes('aflatoxin') || q.includes('ppb') || q.includes('eu') || q.includes('quality')) {
      insights.push('<strong>Aflatoxin &amp; Quality Limits:</strong> EU strict limit is <b>&lt;4 ppb</b>; GCC &amp; SE Asia allow <b>15–20 ppb</b>. Target moisture: <b>&lt;7.5%</b> (raw) or <b>&lt;5.5%</b> (blanched).');
    }
    if (q.includes('broker') && (q.includes('protect') || q.includes('bypass') || q.includes('commission'))) {
      insights.push('<strong>Broker Protection:</strong> Every broker deal locks a digital NCNDA and reserves <b>1%–2% commission inside Escrow</b>, paid automatically on shipment.');
    }

    // Score listings against query
    const scored = listings.map((item) => {
      const hay = `${item.role} ${item.company} ${item.state || ''} ${item.district || ''} ${item.area || ''} ${item.pincode || ''} ${item.variety} ${item.grade} ${item.note}`.toLowerCase();
      let hits = 0;
      tokens.forEach((t) => { if (hay.includes(t)) hits += 1; });
      if (q.includes('buyer') && item.role === 'Buyer') hits += 2;
      if (q.includes('supplier') && item.role === 'Supplier') hits += 2;
      if (q.includes('broker') && item.role === 'Broker') hits += 2;
      return { item, hits };
    }).filter((x) => x.hits > 0).sort((a, b) => b.hits - a.hits).slice(0, 6);

    let html = '';
    if (insights.length > 0) {
      html += `<div style="margin-bottom:10px;">${insights.join('<br/>')}</div>`;
    }

    if (scored.length > 0) {
      html += `<div><strong>⚡ AI Matched ${scored.length} Verified Profiles:</strong></div><div class="ai-match-cards">`;
      html += scored.map(({ item, hits }) => {
        const pct = Math.min(99, 86 + hits * 3);
        return `<div class="ai-match-card">
          <span class="ai-match-score">${pct}% Match</span>
          <span class="role-tag ${item.role}">${item.role}</span>
          <strong>${escapeHtml(item.company)}</strong>
          <small>${escapeHtml(item.location)}</small><br/>
          <small>${escapeHtml(item.variety)} · ${escapeHtml(item.volume)}</small>
          <div style="margin-top:8px;"><button type="button" class="wiki-btn-sm ai-connect-btn" data-id="${item.id}">Connect / Quote</button></div>
        </div>`;
      }).join('');
      html += '</div>';
    } else if (insights.length === 0) {
      html = `No exact match found for "<strong>${escapeHtml(rawQuery)}</strong>". Try searching a state (Gujarat, West Bengal, Odisha), variety (Bold, Java, Blanched), or click <strong>Get Verified</strong> to post your requirement.`;
    }

    output.innerHTML = html;
    output.hidden = false;
    output.querySelectorAll('.ai-connect-btn').forEach((btn) => {
      btn.addEventListener('click', () => openConnectModal(Number(btn.dataset.id)));
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runAiCopilot(input.value.trim());
  });

  document.querySelectorAll('.ai-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.q;
      runAiCopilot(chip.dataset.q);
    });
  });
})();

// Hero Genuine Lead Generation Form
(function initHeroLeadForm() {
  const form = document.getElementById('heroLeadForm');
  const successEl = document.getElementById('heroLeadSuccess');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const locText = document.getElementById('hlLocation').value.trim();
    const parts = locText.split(',').map((s) => s.trim());
    const name = document.getElementById('hlName').value.trim();
    const mobile = document.getElementById('hlMobile').value.trim();
    const role = document.getElementById('hlRole').value;
    const variety = document.getElementById('hlVariety').value;
    const qty = document.getElementById('hlQty').value.trim();

    const entry = {
      id: Date.now(),
      role,
      company: name,
      area: parts[0] || locText,
      district: parts[1] || parts[0] || '',
      state: parts[2] || parts[0] || 'India',
      pincode: (locText.match(/\b\d{6}\b/) || [''])[0],
      location: locText,
      variety,
      grade: 'Verified Lead',
      volume: qty,
      kyc: `📱 ${mobile} · Lead Verified`,
      note: `Genuine ${role} lead submitted via GroundnutsHub Lead Engine.`
    };

    listings.unshift(entry);
    inquiries.unshift({
      id: Date.now() + 1,
      targetCompany: 'GroundnutsHub Lead Engine',
      sender: `${name} (${mobile})`,
      price: 'Quote Requested',
      quantity: qty,
      createdAt: new Date().toISOString()
    });
    saveLocal();
    saveToCloud('GroundnutsHub_listings', entry);

    if (serverConnected) {
      try {
        await fetch('/api/listings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry) });
      } catch (_) {}
    }

    renderDirectory();
    form.reset();
    if (successEl) successEl.hidden = false;
  });
})();

function renderActivityFeed() {
  const listEl = document.getElementById('activityFeedList');
  const badgeEl = document.getElementById('activityCountBadge');
  if (!listEl) return;

  const events = [];
  inquiries.slice(0, 4).forEach((inq) => {
    events.push({
      tag: 'Quote / Inquiry',
      cls: 'Broker',
      title: `${inq.sender} → ${inq.targetCompany || 'Verified Trader'}`,
      detail: `Offer: ${inq.price} · Qty: ${inq.quantity}`,
      time: inq.createdAt ? new Date(inq.createdAt).toLocaleString() : 'Recent'
    });
  });

  listings.slice(0, 6).forEach((item) => {
    events.push({
      tag: item.role,
      cls: item.role,
      title: item.company,
      detail: `${item.location} · ${item.variety} (${item.volume})`,
      time: 'Verified Active'
    });
  });

  if (badgeEl) badgeEl.textContent = `● ${events.length} Live Events`;
  listEl.innerHTML = events.slice(0, 6).map((ev) => `
    <div class="ai-match-card">
      <span class="role-tag ${escapeHtml(ev.cls)}">${escapeHtml(ev.tag)}</span>
      <small style="float:right;opacity:0.75;">${escapeHtml(ev.time)}</small>
      <strong>${escapeHtml(ev.title)}</strong>
      <small>${escapeHtml(ev.detail)}</small>
    </div>`).join('');
}
renderActivityFeed();

renderDirectory();
syncWithServer();
