function renderOrder() {
  const selection = JSON.parse(sessionStorage.getItem('ns_checkout_selection') || 'null');
  if (!Array.isArray(selection?.items) || !selection.items.length) return false;
  if (selection.items.some(item => retiredProductIds.has(item?.id))) return false;
  let subtotal = 0;
  const list = document.createDocumentFragment();
  for (const item of selection.items) {
    if (!item || !Number.isSafeInteger(item.qty) || item.qty < 1 ||
        !Number.isSafeInteger(item.unitPrice) || item.unitPrice < 0) return false;
    const amount = item.unitPrice * item.qty;
    subtotal += amount;
    const line = document.createElement('li');
    line.textContent = item.name + ' · ' + item.color + ' / ' + item.size + ' × ' + item.qty + ' · ' + amount.toLocaleString('ko-KR') + '원';
    list.appendChild(line);
  }
  const shipping = subtotal >= 30000 ? 0 : 3000;
  const discount = selection.discount === 3000 ? 3000 : 0;
  const totals = {subtotal, shipping, discount: -discount || 0, total: Math.max(0, subtotal + shipping - discount)};
  for (const [id, amount] of Object.entries(totals)) {
    document.getElementById(id).textContent = amount.toLocaleString('ko-KR') + '원';
  }
  document.getElementById('items').appendChild(list);
  document.getElementById('order').hidden = false;
  return true;
}
try {
  document.getElementById('empty').hidden = renderOrder();
} catch {
  document.getElementById('empty').hidden = false;
}
