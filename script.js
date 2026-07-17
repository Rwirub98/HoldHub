// Shared mock order data — used by both index.html and dashboard.html
const ORDERS = [
  { id: "ORD-4471", name: "Cotton bedsheet set", hub: "Guwahati Hub", mode: "combine", sibling: "ORD-4472", status: "reached_hub" },
  { id: "ORD-4472", name: "Table lamp", hub: "Guwahati Hub", mode: "combine", sibling: "ORD-4471", status: "in_transit" },
  { id: "ORD-4510", name: "Phone case", hub: "Guwahati Hub", mode: "ready", sibling: null, status: "reached_hub" },
  { id: "ORD-4522", name: "Notebook set", hub: "Guwahati Hub", mode: "combine", sibling: "ORD-4530", status: "reached_hub" },
  { id: "ORD-4530", name: "Desk lamp", hub: "Guwahati Hub", mode: "combine", sibling: "ORD-4522", status: "in_transit" }
];

// ---- Only runs on index.html ----
const orderList = document.getElementById('orderList');
if (orderList) {
  const detailPanel = document.getElementById('detailPanel');
  const orderName = document.getElementById('orderName');
  const orderId = document.getElementById('orderId');
  const btnCombine = document.getElementById('btnCombine');
  const btnReady = document.getElementById('btnReady');
  const track = document.getElementById('track');
  const etaText = document.getElementById('etaText');
  const etaNote = document.getElementById('etaNote');

  let activeOrder = null;

  function renderOrderList() {
    orderList.innerHTML = ORDERS.map(o => `
      <div class="list-card" data-id="${o.id}">
        <div>
          <div class="list-name">${o.name}</div>
          <div class="list-meta">${o.id} · ${o.hub}</div>
        </div>
        <div class="list-tag ${o.mode}">${o.mode === 'combine' ? 'Combining' : 'As ready'}</div>
      </div>
    `).join('');

    document.querySelectorAll('.list-card').forEach(card => {
      card.addEventListener('click', () => openOrder(card.dataset.id));
    });
  }

  function openOrder(id) {
    activeOrder = ORDERS.find(o => o.id === id);
    detailPanel.style.display = 'block';
    orderName.textContent = activeOrder.name;
    orderId.textContent = `${activeOrder.id} · ${activeOrder.hub}`;
    syncButtons();
    renderTracking();
    detailPanel.scrollIntoView({ behavior: 'smooth' });
  }

  function syncButtons() {
    btnCombine.classList.toggle('active', activeOrder.mode === 'combine');
    btnReady.classList.toggle('active', activeOrder.mode === 'ready');
  }

  function renderTracking() {
    if (activeOrder.mode === 'combine') {
      const sib = ORDERS.find(o => o.id === activeOrder.sibling);
      track.innerHTML = `
        <div class="step">
          <div class="label">${activeOrder.name} — reached ${activeOrder.hub}</div>
          <div class="sub">Today, 9:14 AM</div>
        </div>
        <div class="step pending">
          <div class="label">Waiting for sibling item</div>
          <div class="sub">${sib ? sib.name : 'Pending order'} — in transit</div>
        </div>
        <div class="step future">
          <div class="label">Out for delivery</div>
          <div class="sub">Both items together</div>
        </div>
      `;
      etaText.textContent = "Arrives in 2 days";
      etaNote.textContent = "Waiting on 1 sibling item — updates automatically.";
    } else {
      track.innerHTML = `
        <div class="step">
          <div class="label">${activeOrder.name} — reached ${activeOrder.hub}</div>
          <div class="sub">Today, 9:14 AM</div>
        </div>
        <div class="step pending">
          <div class="label">Out for delivery</div>
          <div class="sub">Dispatched immediately — no hold</div>
        </div>
        <div class="step future">
          <div class="label">Delivered</div>
          <div class="sub">Expected today, by 6:00 PM</div>
        </div>
      `;
      etaText.textContent = "Arrives today";
      etaNote.textContent = "This item isn't waiting on anything — fastest route to you.";
    }
  }

  btnCombine.addEventListener('click', () => {
    activeOrder.mode = 'combine';
    syncButtons();
    renderTracking();
    renderOrderList();
  });

  btnReady.addEventListener('click', () => {
    activeOrder.mode = 'ready';
    syncButtons();
    renderTracking();
    renderOrderList();
  });

  renderOrderList();
}