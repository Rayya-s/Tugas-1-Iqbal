/**
 * SITTA Executive Script - Optimized Version
 * Synchronized with Luxury UI Design
 */
(function () {
  "use strict";

  var SESSION_KEY = "sittaSession";

  // --- 1. SESSION MANAGEMENT ---
  function getSession() {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
  }

  function setSession(payload) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));
  }

  function requireAuthPage() {
    if (!getSession()) {
      window.location.href = "index.html";
      return false;
    }
    return true;
  }

  // --- 2. MODAL ENGINE (Luxury Fade) ---
  window.openModal = function(prefix, idSuffix) {
    var el = document.getElementById(prefix + "-" + idSuffix + "-backdrop");
    if (el) {
      el.classList.remove("hidden");
      el.classList.add("flex", "animate-fadeIn");
      document.body.style.overflow = "hidden";
    }
  };

  window.closeModal = function(prefix, idSuffix) {
    var el = document.getElementById(prefix + "-" + idSuffix + "-backdrop");
    if (el) {
      el.classList.replace("flex", "hidden");
      document.body.style.overflow = "auto";
    }
  };

  // --- 3. LOGIN LOGIC ---
  function initIndex() {
    var form = document.getElementById("form-login");
    if (!form) return;

    // Modal Triggers
    document.getElementById("btn-lupa-password")?.addEventListener("click", function(e) {
      e.preventDefault(); openModal("login", "lupa-password");
    });
    document.getElementById("btn-daftar")?.addEventListener("click", function(e) {
      e.preventDefault(); openModal("login", "daftar");
    });
    document.getElementById("login-lupa-password-close")?.addEventListener("click", function() { closeModal("login", "lupa-password"); });
    document.getElementById("login-daftar-close")?.addEventListener("click", function() { closeModal("login", "daftar"); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = (document.getElementById("input-email").value || "").trim();
      var password = document.getElementById("input-password").value || "";
      
      var user = typeof dataPengguna !== "undefined" && dataPengguna.find(function (u) {
        return u.email === email && u.password === password;
      });

      if (!user) {
        alert("email/password yang anda masukkan salah"); // Sesuai permintaan dosen
        return;
      }

      setSession({ id: user.id, email: user.email, nama: user.nama });
      window.location.href = "dashboard.html";
    });
  }

  // --- 4. GLOBAL NAVIGATION (Dropdown & Greeting) ---
  function bindGlobalNav(navPrefix, modalPagePrefix) {
    var btn = document.getElementById(navPrefix + "-laporan-toggle");
    var menu = document.getElementById(navPrefix + "-laporan-menu");
    
    if (btn && menu) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        menu.classList.toggle("hidden");
      });
      window.addEventListener("click", function () { menu.classList.add("hidden"); });
    }

    ["monitoring", "rekap", "histori"].forEach(function (nama) {
      document.getElementById(navPrefix + "-btn-" + nama)?.addEventListener("click", function(e) {
        e.preventDefault();
        if (modalPagePrefix) openModal(modalPagePrefix, nama);
        else alert("Fitur laporan tersedia di Dashboard.");
      });
    });
  }

  // --- 5. DASHBOARD ENGINE ---
  function initDashboard() {
    if (!requireAuthPage()) return;
    var user = getSession();
    bindGlobalNav("nav", "dash");

    // Close Modals Dashboard
    ["monitoring", "rekap", "histori"].forEach(function (n) {
      document.getElementById("dash-" + n + "-close")?.addEventListener("click", function() { closeModal("dash", n); });
    });

    var jam = new Date().getHours();
    var salam = jam < 11 ? "Selamat pagi" : jam < 15 ? "Selamat siang" : jam < 19 ? "Selamat sore" : "Selamat malam";
    var elSalam = document.getElementById("text-salam");
    if (elSalam) elSalam.textContent = salam + ", " + (user ? user.nama : "Officer") + "!";

    document.getElementById("form-cari-do")?.addEventListener("submit", function(e) {
      e.preventDefault();
      var no = document.getElementById("input-nomor-do").value.trim();
      if (no) window.location.href = "tracking.html?do=" + encodeURIComponent(no);
    });
  }

  // --- 6. STOK & DOM MANIPULATION ---
  var currentStok = [];

  function refreshTable() {
    var tbody = document.querySelector("#tbl-stok tbody");
    if (!tbody) return;
    tbody.innerHTML = "";

    currentStok.forEach(function (item, idx) {
      var tr = document.createElement("tr");
      tr.className = "cursor-pointer border-b border-white/5 hover:bg-amber-500/5 transition-all";
      tr.innerHTML = `
        <td class="px-4 py-4 text-xs font-mono text-slate-500">${item.kodeLokasi}</td>
        <td class="px-4 py-4 text-xs font-bold text-amber-500">${item.kodeBarang}</td>
        <td class="px-4 py-4 text-sm text-white">${item.namaBarang}</td>
        <td class="px-4 py-4 text-xs text-slate-400">${item.jenisBarang || 'BMP'}</td>
        <td class="px-4 py-4 text-xs text-slate-400">${item.edisi || '1'}</td>
        <td class="px-4 py-4 text-sm text-right font-bold text-white">${item.stok}</td>
        <td class="px-4 py-4"><img src="${item.cover || item.foto}" class="h-12 w-10 object-cover rounded shadow-lg border border-white/10"></td>
      `;
      tr.onclick = function() { renderDetail(item); };
      tbody.appendChild(tr);
    });
  }

  function renderDetail(item) {
    var panel = document.getElementById("panel-detail-bahanajar");
    var kartu = document.getElementById("kartu-detail");
    if (!panel || !item) return;

    panel.innerHTML = `
      <div class="flex flex-col md:flex-row gap-10 items-center animate-fadeIn">
        <img src="${item.cover || item.foto}" class="h-72 w-52 rounded-2xl object-cover border border-white/10 shadow-2xl bg-zinc-800">
        <div class="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div><p class="text-[10px] uppercase tracking-widest text-slate-500">Judul Modul</p><p class="text-xl font-display italic text-white">${item.namaBarang}</p></div>
          <div><p class="text-[10px] uppercase tracking-widest text-slate-500">Serial ID</p><p class="text-amber-500 font-mono">${item.kodeBarang}</p></div>
          <div><p class="text-[10px] uppercase tracking-widest text-slate-500">Lokasi</p><p class="text-white">${item.kodeLokasi}</p></div>
          <div><p class="text-[10px] uppercase tracking-widest text-slate-500">Stok Tersedia</p><p class="text-white font-bold">${item.stok} Unit</p></div>
        </div>
      </div>`;
    kartu.classList.remove("hidden");
  }

  function initStok() {
    if (!requireAuthPage()) return;
    bindGlobalNav("navs", null);
    currentStok = JSON.parse(JSON.stringify(dataBahanAjar));
    refreshTable();
    if (currentStok.length) renderDetail(currentStok[0]);

    document.getElementById("form-tambah-stok")?.addEventListener("submit", function(e) {
      e.preventDefault();
      var data = {
        kodeLokasi: document.getElementById("tambah-kode-lokasi").value.toUpperCase(),
        kodeBarang: document.getElementById("tambah-kode-barang").value.toUpperCase(),
        namaBarang: document.getElementById("tambah-nama-barang").value,
        jenisBarang: document.getElementById("tambah-jenis").value,
        edisi: document.getElementById("tambah-edisi").value,
        stok: document.getElementById("tambah-stok").value,
        cover: document.getElementById("tambah-cover").value || "img/placeholder.jpg"
      };
      currentStok.push(data);
      refreshTable();
      this.reset();
      alert("Asset ditambahkan ke DOM.");
    });
  }

  // --- 7. TRACKING ENGINE ---
  function initTracking() {
    if (!requireAuthPage()) return;
    bindGlobalNav("navt", null);
    
    var input = document.getElementById("tracking-input-do");
    var out = document.getElementById("tracking-hasil");
    var empty = document.getElementById("tracking-kosong");

    function doTrack(val) {
      var data = typeof dataTracking !== "undefined" ? dataTracking[val] : null;
      if (!data) { alert("Nomor DO tidak ditemukan!"); return; }
      if (empty) empty.classList.add("hidden");

      var steps = data.perjalanan?.map((p, i) => `
        <div class="relative border-l border-white/10 pl-8 pb-10 last:border-l-transparent last:pb-0">
          <div class="absolute -left-[11px] top-0 h-5 w-5 rounded-full border-4 border-[#050505] ${i === 0 ? 'bg-amber-500 shadow-[0_0_15px_rgba(251,191,36,0.4)]' : 'bg-zinc-700'}"></div>
          <p class="text-[10px] font-bold uppercase text-amber-500 tracking-widest">${p.waktu}</p>
          <p class="text-sm text-slate-200">${p.keterangan}</p>
        </div>`).join("");

      out.innerHTML = `
        <div class="animate-fadeIn space-y-6">
          <div class="rounded-[2rem] bg-gradient-to-br from-amber-500/10 to-transparent border border-white/5 p-8">
            <div class="flex justify-between items-start mb-8">
              <div><p class="text-[10px] text-slate-500 uppercase">Penerima</p><h2 class="text-2xl font-display italic text-white">${data.nama}</h2></div>
              <span class="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-[9px] font-bold uppercase">${data.status}</span>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-[11px]">
              <div><p class="text-slate-500 uppercase">Ekspedisi</p><p class="text-white font-bold">${data.ekspedisi}</p></div>
              <div><p class="text-slate-500 uppercase">No. DO</p><p class="text-amber-500 font-mono">${data.nomorDO}</p></div>
              <div><p class="text-slate-500 uppercase">Tgl Kirim</p><p class="text-white">${data.tanggalKirim}</p></div>
              <div><p class="text-slate-500 uppercase">Total</p><p class="text-white font-bold">${data.total}</p></div>
            </div>
          </div>
          <div class="rounded-[2rem] border border-white/5 bg-zinc-900/30 p-8">
            <h3 class="text-lg font-display italic text-white mb-8">Logistic Timeline</h3>
            <div class="ml-4">${steps}</div>
          </div>
        </div>`;
    }

    document.getElementById("form-tracking-cari")?.addEventListener("submit", function(e) {
      e.preventDefault(); doTrack(input.value.trim());
    });

    var pre = new URLSearchParams(window.location.search).get("do");
    if (pre && input) { input.value = pre; doTrack(pre); }
  }

  // --- 8. ROUTER ---
  document.addEventListener("DOMContentLoaded", function () {
    var p = window.location.pathname.split("/").pop().toLowerCase() || "index.html";
    if (p === "index.html") initIndex();
    else if (p === "dashboard.html") initDashboard();
    else if (p === "stok.html") initStok();
    else if (p === "tracking.html") initTracking();
  });

  window.SITTA = { logout: function() { sessionStorage.removeItem(SESSION_KEY); window.location.href = "index.html"; } };
})();