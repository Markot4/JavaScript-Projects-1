const container = document.querySelector("#paths");

async function load() {
  try {
    const res = await fetch("paths.json"); // asinkrono: stranica se ne "zamrzava"
    if (!res.ok) throw new Error("HTTP " + res.status);
    render(await res.json());
  } catch (err) {
    console.error(err); // pravi razlog vidiš u F12 -> Console
    container.textContent = "Podaci se nisu mogli učitati.";
  }
}

function render(items) {
  container.innerHTML = items
    .map(
      (p) => `
    <article class="card" data-id="${p.id}" data-strana="${p.strana}">
      <img src="${p.slika}" alt="${p.naslov}"
           width="${p.sirina}" height="${p.visina}" loading="lazy">
      <button class="toggle" aria-expanded="false">${p.naslov}</button>
      <p class="text">${p.tekst}</p>
    </article>
  `,
    )
    .join("");
}

// Event delegation: JEDAN listener za sve kartice
container.addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle");
  if (!btn) return;
  const open = btn.closest(".card").classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});

load();
