/* Offers callout; does not advertise an unconfirmed discount. */
(() => {
  const band = document.createElement('div');
  band.id = 'chatkora-offers';
  band.style.cssText = 'margin:24px 18px;padding:14px 18px;border:1px solid #ffc61a;border-radius:18px;text-align:center;color:#fff6e8;background:#ffffff0a';
  band.innerHTML = '<strong style="color:#ffc61a">CHATKORA Offers</strong><p>Latest combo aur offers ke liye WhatsApp par message karein.</p><a class="btn" href="https://wa.me/919685677446?text=Namaste%20CHATKORA%2C%20current%20offers%20batayein" target="_blank" rel="noopener">Offers dekhein</a>';
  const anchor = document.querySelector('#order');
  if(anchor) anchor.parentNode.insertBefore(band, anchor);
})();
