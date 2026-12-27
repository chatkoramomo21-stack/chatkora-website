/* Minimal cart + WhatsApp checkout for CHATKORA. */
(() => {
  const cart = [];
  const phone = '919685677446';
  const panel = document.createElement('aside');
  panel.id = 'chatkora-cart';
  panel.hidden = true;
  panel.style.cssText = 'position:fixed;inset:0;z-index:20;background:#120706;color:#fff6e8;overflow:auto;padding:24px 16px;text-align:center';
  panel.innerHTML = '<button id="ck-close">Wapas</button><h2 style="margin:24px 0">Aapka Cart</h2><div id="ck-lines"></div><p id="ck-total" style="color:#ffc61a;font-size:24px;margin:18px"></p><button id="ck-send">WhatsApp par order bhejein</button>';
  document.body.append(panel);
  const fab = document.createElement('button');
  fab.id = 'fab'; fab.textContent = '🛒 Cart (0)'; fab.type = 'button';
  document.body.append(fab);
  function render(){
    panel.querySelector('#ck-lines').innerHTML = cart.length ? cart.map((x,i)=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:12px;border-bottom:1px solid #ffffff30"><span>${x.name} × ${x.qty}</span><b>₹${x.price*x.qty}</b><button data-remove="${i}" aria-label="Remove">×</button></div>`).join('') : '<p>Cart abhi khaali hai.</p>';
    panel.querySelector('#ck-total').textContent = 'Total: ₹' + cart.reduce((a,x)=>a+x.price*x.qty,0);
    fab.textContent = `🛒 Cart (${cart.reduce((a,x)=>a+x.qty,0)})`;
    panel.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart.splice(Number(b.dataset.remove),1);render()});
  }
  window.addCart = (name, price) => {
    const found = cart.find(x=>x.name===name && x.price===Number(price));
    if(found) found.qty++; else cart.push({name,price:Number(price),qty:1});
    render();
  };
  fab.onclick=()=>{panel.hidden=false;render()};
  panel.querySelector('#ck-close').onclick=()=>panel.hidden=true;
  panel.querySelector('#ck-send').onclick=()=>{
    if(!cart.length){alert('Pehle cart mein item add karein.');return;}
    const lines=cart.map(x=>`${x.name} x ${x.qty} = ₹${x.price*x.qty}`).join('\n');
    const total=cart.reduce((a,x)=>a+x.price*x.qty,0);
    const msg=`Namaste CHATKORA! Mera order:\n${lines}\nTotal: ₹${total}\n\nNaam aur address:`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,'_blank','noopener');
  };
  render();
})();
