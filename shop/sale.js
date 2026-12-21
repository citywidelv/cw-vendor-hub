// City Wide Vendor Shop - sale and financing math, shared by index.html and item.html.
// Everything here reads window.CW_CONFIG (config.js). No prices live in this file.
(function(){
  const CFG = window.CW_CONFIG || {};
  const S = CFG.SALE || {};
  const t0 = S.start ? Date.parse(S.start) : NaN, t1 = S.end ? Date.parse(S.end) : NaN;
  const cents = n => Math.round(n*100)/100;

  // Is the sale running right now? Checked on every call, so a page left open over
  // midnight on the last day stops showing sale prices without a reload.
  function on(){ const n=Date.now(); return !!(S.factor && t0<=n && n<=t1); }
  // p is a shop product: {price or regular price passed in, categories[], kit_items[]}.
  // A category rule (S.rules) wins over the general sale: the first rule the item's categories match.
  // Rules have their own factor and no minimum price. Kits are never on sale. Returns 0 for no sale.
  function factorFor(p, regular){
    if(!on()) return 0;
    if(p.kit_items && p.kit_items.length) return 0;
    const cats = p.categories || [];
    const r = (S.rules||[]).find(x=>cats.includes(x.category));
    if(r) return r.factor;
    const ex = S.exclude_categories || [];
    if(cats.some(c=>ex.includes(c))) return 0;
    return regular > (S.min_price||0) ? S.factor : 0;
  }
  function applies(p, regular){ return factorFor(p, regular) > 0; }
  function price(p, regular){ const f=factorFor(p, regular); return f ? cents(regular*f) : regular; }
  function pctOff(regular, sale){ return regular>0 ? Math.round((1-sale/regular)*100) : 0; }
  // Time left, as short words: "10 days 4 hours", "3 hours 12 minutes", "8 minutes".
  function left(){
    let m = Math.max(0, Math.floor((t1-Date.now())/60000));
    const d=Math.floor(m/1440); m-=d*1440; const h=Math.floor(m/60); m-=h*60;
    const w=(n,s)=>n+" "+s+(n===1?"":"s");
    if(d>0) return w(d,"day")+(h?" "+w(h,"hour"):"");
    if(h>0) return w(h,"hour")+(m?" "+w(m,"minute"):"");
    return w(m,"minute");
  }

  // ---- Financing ----
  const F = CFG.FINANCE || {};
  function financeLive(){
    if(F.live) return true;
    try{ return new URLSearchParams(location.search).get("finance")==="preview"; }catch(e){ return false; }
  }
  // The month counts an order total can be split over, shortest first. [] = none.
  function terms(total){
    if(!financeLive()) return [];
    return (F.tiers||[]).filter(t=>total>t.min).map(t=>t.months).sort((a,b)=>a-b);
  }
  // Equal principal each month, plus the monthly charge on the balance still owed.
  // The last payment takes the rounding so the principal always sums to the total.
  function schedule(total, months){
    const rate=(F.monthly_pct||0)/100, base=Math.floor(total/months*100)/100;
    let bal=total; const rows=[];
    for(let i=1;i<=months;i++){
      const prin = i===months ? cents(bal) : base;
      const fee = cents(bal*rate);
      rows.push({n:i, principal:prin, charge:fee, payment:cents(prin+fee), balance:cents(bal-prin)});
      bal = cents(bal-prin);
    }
    const charge=cents(rows.reduce((s,r)=>s+r.charge,0));
    return {months, rows, charge, total:cents(total+charge), first:rows[0].payment, rate:F.monthly_pct||0, apr:cents((F.monthly_pct||0)*12)};
  }

  window.CW_SALE = {cfg:S, on, applies, price, pctOff, left, financeLive, terms, schedule, finance:F};
})();
