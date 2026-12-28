const INITIAL_LISTINGS = [
  {
    id: 1,
    role: 'Supplier',
    company: 'Saurashtra Agro Shellers Pvt.',
    location: 'Rajkot, Gujarat, India',
    variety: 'Bold / Runner',
    grade: '40/50 Count',
    volume: '450 MT Ready',
    kyc: 'APEDA + SGS Verified',
    trust: '98%',
    note: 'Optical sortex cleaned, moisture 6.8%, EU Aflatoxin <4 ppb report attached. FOB Mundra.'
  },
  {
    id: 2,
    role: 'Buyer',
    company: 'EuroNut Confectionery B.V.',
    location: 'Rotterdam, Netherlands',
    variety: 'Bold / Runner',
    grade: '40/50 & 50/60',
    volume: '200 MT / Month',
    kyc: 'EORI + LC Verified',
    trust: '99%',
    note: 'Seeking long-term Kharif contract. Must pass EU Reg 2023/915 (<4 ppb). Escrow or 90-day LC.'
  },
  {
    id: 3,
    role: 'Broker',
    company: 'K. Patel Commodities Desk',
    location: 'Gondal / Dubai Desk',
    variety: 'Java / Spanish',
    grade: '50/60 & 60/70',
    volume: '120 MT Mandate',
    kyc: 'Licensed Broker · 84 Deals',
    trust: '97%',
    note: 'Direct mill mandate for Indonesia & Vietnam buyers. 1.5% protected broker fee in platform escrow.'
  },
  {
    id: 4,
    role: 'Supplier',
    company: 'Córdoba High-Oleic Farms',
    location: 'Córdoba, Argentina',
    variety: 'High-Oleic',
    grade: '38/42 Runner',
    volume: '300 MT Ready',
    kyc: 'HACCP + BRCGS',
    trust: '96%',
    note: 'Blanched & raw high-oleic kernels (>78% oleic acid) for extended shelf-life peanut butter.'
  },
  {
    id: 5,
    role: 'Buyer',
    company: 'Nusantara Snack Industries',
    location: 'Jakarta, Indonesia',
    variety: 'Java / Spanish',
    grade: '70/80 Count',
    volume: '150 MT Spot',
    kyc: 'BPOM + Bank Verified',
    trust: '95%',
    note: 'Urgent spot requirement for roasted coated peanuts. CIF Tanjung Priok quotes invited.'
  },
  {
    id: 6,
    role: 'Supplier',
    company: 'Junagadh Cold-Press Mills',
    location: 'Junagadh, Gujarat, India',
    variety: 'Groundnut Oil',
    grade: '100% Pure Filtered',
    volume: '80 MT (Flexitank)',
    kyc: 'FSSAI + ISO 22000',
    trust: '97%',
    note: 'Single-press groundnut oil from Bold kernels. Bulk 21 MT flexitanks & 15L export tins.'
  },
  {
    id: 7,
    role: 'Broker',
    company: 'Atlas Agri-Bridge Brokers',
    location: 'London / Mumbai',
    variety: 'Blanched',
    grade: 'Whole & Splits',
    volume: '250 MT Monthly',
    kyc: 'GAFTA Member Desk',
    trust: '98%',
    note: 'Connecting Indian blanched peanut processors with UK & German bakery manufacturers.'
  },
  {
    id: 8,
    role: 'Buyer',
    company: 'Gulf Roast & Nut Co.',
    location: 'Jebel Ali, UAE',
    variety: 'Blanched',
    grade: 'Whole 40/50',
    volume: '90 MT / Quarter',
    kyc: 'Dubai Chamber Verified',
    trust: '96%',
    note: 'Vacuum-packed 25kg cartons, zero skin, moisture <5.5%. CIF Jebel Ali.'
  },
  {
    id: 9,
    role: 'Supplier',
    company: 'Georgia Sunbelt Peanut Co-op',
    location: 'Georgia, USA',
    variety: 'High-Oleic',
    grade: 'Medium Runner',
    volume: '500 MT Crop',
    kyc: 'USDA + FDA Registered',
    trust: '99%',
    note: 'Traceable seed-to-sheller lots with full sustainability & water-efficiency audit.'
  }
];

let listings = [...INITIAL_LISTINGS];
let activeRole = 'All';

const listingsGrid = document.getElementById('listingsGrid');
const varietyFilter = document.getElementById('varietyFilter');
const searchInput = document.getElementById('searchInput');
const tabs = document.querySelectorAll('.tab');

function renderListings() {
  const variety = varietyFilter.value;
  const query = searchInput.value.trim().toLowerCase();

  const filtered = listings.filter((item) => {
    const roleMatch = activeRole === 'All' || item.role === activeRole;
    const varietyMatch = variety === 'All' || item.variety === variety;
    const text = `${item.company} ${item.location} ${item.variety} ${item.grade} ${item.kyc} ${item.note}`.toLowerCase();
    const queryMatch = !query || text.includes(query);
    return roleMatch && varietyMatch && queryMatch;
  });

  if (filtered.length === 0) {
    listingsGrid.innerHTML = `<div class="listing-card" style="grid-column: 1 / -1; text-align:center;">
      <h3>No matching verified listings found</h3>
      <p class="listing-note">Try clearing your search or post a new requirement so our AI Match Engine can notify verified traders.</p>
    </div>`;
    return;
  }

  listingsGrid.innerHTML = filtered
    .map(
      (item) => `
    <article class="listing-card">
      <div class="listing-top">
        <span class="role-pill ${item.role}">${item.role}</span>
        <span class="kyc-tag">✓ ${item.kyc} · ${item.trust}</span>
      </div>
      <h3>${escapeHtml(item.company)}</h3>
      <div class="listing-loc">📍 ${escapeHtml(item.location)}</div>
      <div class="listing-specs">
        <span class="spec-chip">${escapeHtml(item.variety)}</span>
        <span class="spec-chip">${escapeHtml(item.grade)}</span>
      </div>
      <p class="listing-note">${escapeHtml(item.note)}</p>
      <div class="listing-foot">
        <span class="listing-vol">${escapeHtml(item.volume)}</span>
        <button class="btn btn-outline connect-btn" data-id="${item.id}">Connect / Quote</button>
      </div>
    </article>`
    )
    .join('');

  document.querySelectorAll('.connect-btn').forEach((btn) => {
    btn.addEventListener('click', () => openConnectModal(Number(btn.dataset.id)));
  });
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

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    activeRole = tab.dataset.filterRole;
    renderListings();
  });
});

varietyFilter.addEventListener('change', renderListings);
searchInput.addEventListener('input', renderListings);

// AI Aflatoxin & Compliance Calculator
const aflatoxinForm = document.getElementById('aflatoxinForm');
const riskBadge = document.getElementById('riskBadge');
const riskSummary = document.getElementById('riskSummary');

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

  riskBadge.className = 'risk-pill';
  if (score <= 1.5) {
    riskBadge.classList.add('low');
    riskBadge.textContent = 'LOW RISK · PORT READY';
    riskSummary.innerHTML = `Origin: <strong>${origin}</strong> → <strong>${dest}</strong>. Estimated Aflatoxin: <strong>1.8 – 3.4 ppb</strong>. Meets strict export limits. Recommended: Attach SGS/Intertek pre-shipment certificate.`;
  } else if (score <= 3.5) {
    riskBadge.classList.add('med');
    riskBadge.textContent = 'MODERATE RISK · SORTEX ADVISED';
    riskSummary.innerHTML = `Moisture (<strong>${moisture}%</strong>) + storage increases mycotoxin variance (<strong>4.5 – 9.2 ppb</strong>). Recommended: Run optical sorting &amp; dry to &lt;7.2% before ${dest} dispatch.`;
  } else {
    riskBadge.classList.add('high');
    riskBadge.textContent = 'HIGH REJECTION RISK';
    riskSummary.innerHTML = `High risk of port rejection for <strong>${dest}</strong> (est. <strong>&gt;15 ppb</strong>). Do not ship raw; re-dry immediately, use hermetic storage, or divert to oil crushing.`;
  }
});

// Join / Verification Modal
const joinModal = document.getElementById('joinModal');
const joinRoleSelect = document.getElementById('joinRole');
const joinForm = document.getElementById('joinForm');

function openJoinModal(defaultRole = 'Supplier') {
  joinRoleSelect.value = defaultRole;
  joinModal.hidden = false;
}

document.getElementById('openJoinBtn').addEventListener('click', () => openJoinModal('Supplier'));
document.getElementById('heroJoinBtn').addEventListener('click', () => openJoinModal('Supplier'));
document.getElementById('openRfqBtn').addEventListener('click', () => openJoinModal('Buyer'));
document.querySelectorAll('.join-role-btn').forEach((btn) => {
  btn.addEventListener('click', () => openJoinModal(btn.dataset.role));
});
document.getElementById('closeJoinModal').addEventListener('click', () => { joinModal.hidden = true; });

joinForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const newItem = {
    id: Date.now(),
    role: joinRoleSelect.value,
    company: document.getElementById('joinCompany').value.trim(),
    location: document.getElementById('joinLocation').value.trim(),
    variety: document.getElementById('joinVariety').value,
    grade: 'Verified Lot',
    volume: document.getElementById('joinVolume').value.trim(),
    kyc: `KYC: ${document.getElementById('joinKyc').value.trim()}`,
    trust: 'New Verified',
    note: document.getElementById('joinNote').value.trim() || 'Verified participant open for escrow-backed groundnut contracts.'
  };

  listings.unshift(newItem);
  activeRole = 'All';
  tabs.forEach((t) => t.classList.toggle('active', t.dataset.filterRole === 'All'));
  tabs[0].textContent = `All (${listings.length})`;
  renderListings();

  joinForm.reset();
  joinModal.hidden = true;
  document.getElementById('marketplace').scrollIntoView({ behavior: 'smooth' });
});

// Connect / Deal Room Modal
const connectModal = document.getElementById('connectModal');
const connectTargetInfo = document.getElementById('connectTargetInfo');
const connectForm = document.getElementById('connectForm');
const connectSuccess = document.getElementById('connectSuccess');

function openConnectModal(id) {
  const target = listings.find((l) => l.id === id);
  if (!target) return;
  connectTargetInfo.innerHTML = `<strong>${escapeHtml(target.company)}</strong> (${target.role})<br/>
    <span>${escapeHtml(target.location)} · ${escapeHtml(target.variety)} (${escapeHtml(target.volume)})</span>`;
  connectSuccess.hidden = true;
  connectForm.hidden = false;
  connectModal.hidden = false;
}

document.getElementById('closeConnectModal').addEventListener('click', () => { connectModal.hidden = true; });

connectForm.addEventListener('submit', (e) => {
  e.preventDefault();
  connectForm.hidden = true;
  connectSuccess.hidden = false;
});

// Initial render
renderListings();
