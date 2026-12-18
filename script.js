const b = document.querySelector('.menu-btn');
const n = document.querySelector('.navlinks');

if (b && n) {
  b.addEventListener('click', () => n.classList.toggle('open'));
}

/* Cloudflare Web Analytics */
if (!document.querySelector('script[src*="static.cloudflareinsights.com/beacon.min.js"]')) {
  const cf = document.createElement('script');
  cf.type = 'module';
  cf.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  cf.setAttribute(
    'data-cf-beacon',
    '{"token":"51c1c61ded684e939312e111d2624723"}'
  );
  document.body.appendChild(cf);
}
// Widerruf-Link automatisch in allen Footern ergänzen
document.querySelectorAll('.footer-links').forEach(footer => {
  if (!footer.querySelector('a[href="widerruf.html"]')) {
    const link = document.createElement('a');
    link.href = 'widerruf.html';
    link.textContent = 'Widerruf';

    footer.appendChild(document.createTextNode(' · '));
    footer.appendChild(link);
  }
});
// WiederSchick - Verkaufte Artikel

const soldOut = [
  "louis-vuitton-cannes.html",
  "louis-vuitton-lvacation-strandtuch.html",
  "gucci-herz-bi-fold-wallet.html",
  "akris-ai-black-leather-medium-shoulder-bag.html",
  "gucci-flames-sneaker-groesse-44.html",
  "philipp-plein-oversize-pullover.html"
];

function markSoldOut(area) {
  const label = document.createElement("div");
  label.textContent = "SOLD OUT – VERKAUFT";
  label.style.cssText =
    "background:#a00000;color:white;" +
    "padding:12px;text-align:center;" +
    "font-weight:bold;letter-spacing:2px;" +
    "border-radius:5px;margin:10px 0;";

  const heading = area.querySelector("h1,h3");
  if (heading) heading.after(label);
  else area.prepend(label);

  area.querySelectorAll("a.btn").forEach(link => {
    if (link.textContent.includes("Kaufen") ||
        link.href.includes("wa.me")) {
      link.remove();
    }
  });
}

document.querySelectorAll(".product-card").forEach(card => {
  const image = card.querySelector("img");
  const target = image?.getAttribute("onclick") || "";

  if (soldOut.some(file => target.includes(file))) {
    markSoldOut(card);
    image.style.filter = "grayscale(100%)";
  }
});

const currentPage = location.pathname.split("/").pop();

if (soldOut.includes(currentPage)) {
  const content = document.querySelector("main");
  if (content) markSoldOut(content);
}
