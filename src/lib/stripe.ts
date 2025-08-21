export async function startCheckout(tier: 'TIER0'|'TIER1'|'TIER2'|'TIER3'|'TIER4') {
  const res = await fetch('/api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ tier })
  });
  if (!res.ok) throw new Error('Checkout error');
  const data = await res.json();
  window.location.href = data.url;
}
