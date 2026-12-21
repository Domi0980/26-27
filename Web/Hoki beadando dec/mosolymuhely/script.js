const modal = document.getElementById("modal");
const modalTartalom = document.getElementById("modal-tartalom");

function ablakNyit(html) {
  modalTartalom.innerHTML = html;
  modal.hidden = false;
}
function ablakZar() {
  modal.hidden = true;
}
document.getElementById("modal-bezar").addEventListener("click", ablakZar);
modal.addEventListener("click", (e) => { if (e.target === modal) ablakZar(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") ablakZar(); });

const temaGomb = document.getElementById("tema-gomb");
function temaBeallit(sotet) {
  document.body.classList.toggle("sotet", sotet);
  temaGomb.textContent = sotet ? "☀️" : "🌙";
  localStorage.setItem("sotetMod", sotet);
}
temaBeallit(localStorage.getItem("sotetMod") === "true");
temaGomb.addEventListener("click", () => temaBeallit(!document.body.classList.contains("sotet")));

document.getElementById("menu-gomb").addEventListener("click", () => {
  document.getElementById("fonav").classList.toggle("nyitva");
});
const aktivLink = document.getElementById("nav-" + document.body.id);
if (aktivLink) {
  aktivLink.classList.add("aktiv");
  aktivLink.setAttribute("aria-current", "page");
}

if (document.body.id === "index") {
  if (!sessionStorage.getItem("udvozles")) {
    setTimeout(() => {
      ablakNyit('<h2 id="modal-cim">Üdv a Mosolyműhelyben! 🦷</h2><p>Első vizsgálat ingyenes ezen a héten. Foglalj időpontot, és kapsz rózsaszín fogkefét!</p><a class="gomb gomb-rozsaszin" href="idopont.html">Foglalok</a>');
      sessionStorage.setItem("udvozles", "igen");
    }, 800);
  }
  document.getElementById("vicc-gomb").addEventListener("click", () => {
    ablakNyit('<h2 id="modal-cim">Ne félj! 😄</h2><p>A fúró többnyire csak hangos. Ha fáj, felemeled a kezed, és megállunk. Ígérjük!</p>');
  });
  document.getElementById("promo-kep").addEventListener("click", (e) => {
    ablakNyit('<h2 id="modal-cim">Nem tudsz betömni egy fogat? 🤔</h2><img src="' + e.target.src + '" alt="Fogorvos a rendelőben"><p>Mi igen! 😎</p>');
  });
}

document.querySelectorAll(".kattinthato").forEach((kartya) => {
  kartya.addEventListener("click", () => {
    ablakNyit('<h2 id="modal-cim">' + kartya.dataset.cim + '</h2><p>' + kartya.dataset.szoveg + '</p><a class="gomb gomb-rozsaszin" href="idopont.html">Időpontot kérek</a>');
  });
});


const napokDoboz = document.getElementById("napok");
if (napokDoboz) {
  const honapok = ["Január","Február","Március","Április","Május","Június","Július","Augusztus","Szeptember","Október","November","December"];
  const orak = ["8:00","9:00","10:00","11:00","12:00","13:00","14:00","15:00"];
  const ma = new Date();
  let ev = ma.getFullYear();
  let honap = ma.getMonth();
  let valasztottNap = null;
  let valasztottIdo = null;
  const urlap = document.getElementById("foglalas-urlap");

  function naptarRajzol() {
    napokDoboz.innerHTML = "";
    document.getElementById("honap-cim").textContent = ev + ". " + honapok[honap];
 
    const elsoNap = (new Date(ev, honap, 1).getDay() + 6) % 7;
    const napokSzama = new Date(ev, honap + 1, 0).getDate();
    for (let i = 0; i < elsoNap; i++) napokDoboz.appendChild(document.createElement("span"));
    for (let n = 1; n <= napokSzama; n++) {
      const datum = new Date(ev, honap, n);
      const gomb = document.createElement("button");
      gomb.className = "nap";
      gomb.textContent = n;
      const hetvege = datum.getDay() === 0 || datum.getDay() === 6;
      const multban = datum < new Date(ma.getFullYear(), ma.getMonth(), ma.getDate());
      gomb.disabled = hetvege || multban;
      gomb.addEventListener("click", () => napValaszt(n, gomb));
      napokDoboz.appendChild(gomb);
    }
  }

  function napValaszt(n, gomb) {
    document.querySelectorAll(".nap").forEach((g) => g.classList.remove("kivalasztva"));
    gomb.classList.add("kivalasztva");
    valasztottNap = ev + ". " + honapok[honap] + " " + n + ".";
    valasztottIdo = null;
    urlap.hidden = true;
    document.getElementById("valasztott-nap").textContent = valasztottNap;
    const idok = document.getElementById("idok");
    idok.innerHTML = "";
    orak.forEach((ora) => {
      const b = document.createElement("button");
      b.className = "ido";
      b.textContent = ora;
     
      if ((n + orak.indexOf(ora)) % 4 === 0) { b.disabled = true; b.textContent += " ✗"; }
      b.addEventListener("click", () => {
        document.querySelectorAll(".ido").forEach((x) => x.classList.remove("kivalasztva"));
        b.classList.add("kivalasztva");
        valasztottIdo = ora;
        urlap.hidden = false;
      });
      idok.appendChild(b);
    });
  }

  document.getElementById("elozo-honap").addEventListener("click", () => { honap--; if (honap < 0) { honap = 11; ev--; } naptarRajzol(); });
  document.getElementById("kovetkezo-honap").addEventListener("click", () => { honap++; if (honap > 11) { honap = 0; ev++; } naptarRajzol(); });

  urlap.addEventListener("submit", (e) => {
    e.preventDefault();
    const nev = document.getElementById("nev").value;
    ablakNyit('<h2 id="modal-cim">Sikeres foglalás! 🎉</h2><p>Kedves <strong>' + nev.replace(/</g, "&lt;") + '</strong>, várunk <strong>' + valasztottNap + ' ' + valasztottIdo + '</strong>-kor. Ne felejts el fogat mosni!</p>');
    urlap.reset();
    urlap.hidden = true;
  });

  naptarRajzol();
}
