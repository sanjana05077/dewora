const $ = id => document.getElementById(id);
const load = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const stars = r => r ? "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r)) + " " + r : "Rating not added";
const esc = s => s.replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";");
$("skinMenu").innerHTML = SKIN.map(c => `<a href="skincare.html#${encodeURIComponent(c)}">${c}</a>`).join("");
$("cosMenu").innerHTML = Object.keys(COSMETICS).map(c => `<a href="cosmetics.html#${encodeURIComponent(c)}">${c}</a>`).join("");

// Skincare and cosmetics pages
const shop = $("shop");
if (shop) {
  const cats = shop.dataset.kind === "skin" ? SKIN : Object.keys(COSMETICS);
  let type = "oily", form = "All";
  const btn = (list, on, key) => list.map(x => `<button data-${key}="${x}" class="${x === on ? "on" : ""}">${x}</button>`).join("");
  const draw = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    const cat = cats.includes(h) ? h : cats[0];
    const forms = cat === "Sunscreen" ? ["Spray","Liquid","Stick","Lightweight","Gel"] : COSMETICS[cat] || [];
    const list = PRODUCTS.filter(p => p.cat === cat && p.types.includes(type) && (form === "All" || p.form === form));
    shop.innerHTML = `<div>${btn(cats, cat, "cat")}</div><h2>${cat}</h2>
      <div>Skin type: ${btn(["oily","dry","normal","sensitive"], type, "type")}</div>
      ${forms.length ? `<div>Form: ${btn(["All", ...forms], form, "form")}</div>` : ""}
      <div class="grid">${list.map(p => `<article class="card">
        <div class="photo"><span>${p.name}</span><img src="images/${p.photo}" alt="${p.name}" onerror="this.remove()"></div>
        <small>${p.tier}</small><h3>${p.name}</h3><p>Ingredients: ${p.ing}</p><p class="stars">${stars(p.rating)}</p>
        <p><b>${p.price ? "₹" + p.price : "Price not added"}</b></p>
        <a class="link" target="_blank" href="https://www.nykaa.com/search/result/?q=${encodeURIComponent(p.name)}">Price and reviews on Nykaa</a>
        <p><a class="link" target="_blank" href="https://www.nykaa.com/search/result/?q=${encodeURIComponent(p.name)}">Photo, price and reviews on Nykaa</a></p><button class="buy" data-buy="${p.name}">Buy</button></article>`).join("") || "<p>No products added here yet. Add them in data.js.</p>"}</div>`;
  };
  shop.onclick = e => {

    // Select and magnify the clicked product
    const card = e.target.closest(".card");

    if (card && !e.target.closest("button, a")) {
        shop.querySelectorAll(".card").forEach(c => {
            c.classList.remove("selected");
        });
    }

    const d = e.target.dataset;
    if (d.cat) { form = "All"; location.hash = encodeURIComponent(d.cat); }
    if (d.type) { type = d.type; draw(); }
    if (d.form) { form = d.form; draw(); }
    if (d.buy) {
      const rest = load("orders").filter(o => o.name !== d.buy);
      save("orders", [...rest, { name: d.buy, date: new Date().toLocaleDateString(), status: "Ordered" }]);
      e.target.textContent = "Added to orders";
    }
  };
  window.onhashchange = () => { form = "All"; draw(); };
  draw();
}

// Orders, returns, buy again
// Orders, returns, buy again
const orders = $("orders");
if (orders) {
  const draw = () => orders.innerHTML = load("orders").map((o, i) => `<div class="card"><h3>${o.name}</h3><p>${o.date}: ${o.status}</p>
    <button class="buy" data-again="${i}">Buy again</button>${o.status === "Ordered" ? `<button class="return" data-ret="${i}">Return</button>` : ""}
    <button class="delete" data-del="${i}" aria-label="Delete this order"><i class="fa-solid fa-trash"></i></button></div>`).join("") || "<p>No purchases yet.</p>";
  orders.onclick = e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    let list = load("orders");
    const d = btn.dataset;
    if (d.again) {
      const name = list[d.again].name;
      list = list.filter(o => o.name !== name);
      list.push({ name, date: new Date().toLocaleDateString(), status: "Ordered" });
    }
    if (d.ret) list[d.ret].status = "Return requested";
    if (d.del) list.splice(d.del, 1);
    save("orders", list); draw();
  };
  draw();
}

// Page reviews
const rev = $("reviewForm");
if (rev) {
  const draw = () => {
    const r = load("reviews");
    $("total").textContent = r.length ? `${r.length} reviews, average ${(r.reduce((s, x) => s + x.stars, 0) / r.length).toFixed(1)} out of 5` : "No reviews yet";
    $("list").innerHTML = r.map(x => `<div class="card"><p class="stars">${stars(x.stars)}</p><p>${esc(x.text)}</p></div>`).join("");
  };
  rev.onsubmit = e => { e.preventDefault(); save("reviews", [...load("reviews"), { stars: +$("rs").value, text: $("rt").value }]); rev.reset(); draw(); };
  draw();
}
// Footer on every page
document.body.insertAdjacentHTML("beforeend", `
<footer>
  <div class="brand"><span class="icon">D</span> Dewora</div>
  <div>
    <h3>Quick links</h3>
    <a href="index.html">Home</a>
    <a href="skincare.html">Skincare</a>
    <a href="cosmetics.html">Cosmetics</a>
    <a href="about.html">About</a>
    <a href="contact.html">Contact and orders</a>
  </div>
    <div>
    <h3>Follow us</h3>
    <div class="social">
      <a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
      <a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
      <a href="https://www.google.com/" target="_blank" rel="noopener" aria-label="Google"><i class="fa-brands fa-google"></i></a>
    </div>
  </div>
</footer>`);
document.head.insertAdjacentHTML("beforeend",
  '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">');

// Tab icon (favicon)
const fav = document.createElement("link");
fav.rel = "icon";
fav.href = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#0b1f4d"/><text x="32" y="44" font-size="40" font-family="Georgia,serif" text-anchor="middle" fill="#fff">D</text></svg>');
document.head.appendChild(fav);
// Trusted customers: show 4 and 5 star reviews
const trusted = $("trusted");
if (trusted) {
  const good = load("reviews").filter(r => r.stars >= 4);
  trusted.innerHTML = good.map(x => `<div class="card"><p class="stars">${stars(x.stars)}</p><p>${esc(x.text)}</p></div>`).join("")
    || "<p>No reviews yet. Be the first to share your experience.</p>";
}