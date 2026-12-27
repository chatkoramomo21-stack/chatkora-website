/* Safe visual fallback for missing food photos. Replace with real dish photos when available. */
function art(category, title) {
  const esc = (s) => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const palette = {momos:['#8c3f13','#f6b34b'],manchurian:['#741a16','#f2a34a'],noodles:['#71330c','#e8c15a'],rice:['#34521d','#d6c36c'],paneer:['#781f12','#f2b85c'],fries:['#81500b','#f5ce61'],maggi:['#70400a','#eab84d'],patty:['#60320e','#e5a44b']};
  const p = palette[category] || ['#54220f','#f0b54c'];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 650"><defs><radialGradient id="g"><stop stop-color="${p[1]}"/><stop offset="1" stop-color="${p[0]}"/></radialGradient></defs><rect width="900" height="650" fill="url(#g)"/><circle cx="450" cy="280" r="190" fill="#fff4df" opacity=".14"/><text x="450" y="285" text-anchor="middle" font-size="100">🍽️</text><text x="450" y="440" text-anchor="middle" fill="#fff6e8" font-family="Arial,sans-serif" font-size="42" font-weight="700">${esc(title)}</text><text x="450" y="500" text-anchor="middle" fill="#ffe0a1" font-family="Arial,sans-serif" font-size="22">CHATKORA</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
