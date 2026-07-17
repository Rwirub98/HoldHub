const dashTable = document.getElementById('dashTable');

function statusLabel(o) {
  if (o.mode === 'ready') return { text: 'Dispatch now', cls: 'ready' };
  const sib = ORDERS.find(x => x.id === o.sibling);
  if (sib && sib.status === 'reached_hub') return { text: 'Ready to combine', cls: 'combine' };
  return { text: 'Holding — waiting on sibling', cls: 'holding' };
}

function render() {
  const rows = ORDERS.map(o => {
    const s = statusLabel(o);
    return `
      <tr>
        <td class="mono">${o.id}</td>
        <td>${o.name}</td>
        <td>${o.hub}</td>
        <td>${o.sibling || '—'}</td>
        <td>${o.status === 'reached_hub' ? 'At hub' : 'In transit'}</td>
        <td><span class="pill ${s.cls}">${s.text}</span></td>
      </tr>
    `;
  }).join('');

  dashTable.innerHTML = `
    <thead>
      <tr>
        <th>Order</th><th>Item</th><th>Hub</th><th>Sibling</th><th>Location</th><th>Hub decision</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  `;
}

render();