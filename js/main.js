// ============================================================
// PT Aquanesa Solusi Lingkungan — Vanilla JS Interactivity
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Hamburger Menu
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        hamburgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Pengalaman Proyek Interactive Tabs
  const PROJECTS_DATA = {
    biodiversity: {
      title: "Aquatic Biodiversity & Selected Studies",
      entries: [
        "Danau Matano & Danau Towuti (Sulawesi Selatan)",
        "Danau Singkarak & Danau Maninjau (Sumatera Barat)",
        "Rawa Pening & Waduk Cirata (Jawa)",
        "Sungai Barito & Sungai Kahayan (Kalimantan Tengah)",
        "Muara Sungai Cimanuk (Jawa Barat)",
        "Kawasan Konservasi Karst Maros-Pangkep (Sulawesi Selatan)",
        "Pesisir Teluk Weda (Maluku Utara)",
        "DAS Musi & DAS Batanghari (Sumatera)",
        "Sungai Mahakam & Danau Semayang (Kalimantan Timur)",
        "Teluk Bintuni (Papua Barat)",
        "DAS Siak & DAS Kampar (Riau)",
        "Perairan Kepulauan Raja Ampat (Papua Barat Daya)"
      ]
    },
    terrestrial: {
      title: "Kajian Terestrial & Lingkungan Kawasan",
      entries: [
        "Kawasan Hutan Lindung DAS Ciliwung (Jawa Barat)",
        "Kawasan Industri Morowali (Sulawesi Tengah)",
        "Kawasan Pesisir Teluk Jakarta (DKI Jakarta)",
        "Hutan Mangrove Muara Gembong (Bekasi)",
        "Kawasan Tambang Martabe (Sumatera Utara)",
        "Kawasan Hutan Pegunungan Halmahera (Maluku Utara)",
        "Koridor Satwa Liar Riau (Sumatera)",
        "Rehabilitasi Lahan Pesisir Sumbawa Barat (NTB)"
      ]
    },
    monitoring: {
      title: "Pemantauan Kualitas Air & Biota",
      entries: [
        "Monitoring Biota Perairan PLTU Paiton (Jawa Timur)",
        "Pemantauan Kualitas Air Danau Toba (Sumatera Utara)",
        "Uji Air Limbah Industri Kimia Cilegon (Banten)",
        "Pemantauan Bioakumulasi Teluk Buyat (Sulawesi Utara)",
        "Pemantauan Rutin Air Tanah Kawasan Cibubur (Bogor)",
        "Monitoring Sungai Citarum Hilir (Karawang)"
      ]
    }
  };

  const projectTabs = document.querySelectorAll("#projectTabs .project-tab");
  const panelTitle = document.getElementById("projectPanelTitle");
  const panelList = document.getElementById("projectPanelList");

  projectTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const catId = tab.getAttribute("data-category");
      const data = PROJECTS_DATA[catId];
      if (!data || !panelTitle || !panelList) return;

      projectTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      panelTitle.textContent = data.title;
      panelList.innerHTML = data.entries
        .map((item) => `<li>${item}</li>`)
        .join("");
    });
  });

  // 3. Dokumentasi Filter Tabs
  const docTabs = document.querySelectorAll("#docTabs .doc-tab");
  const docCards = document.querySelectorAll("#docsGrid .doc-card");

  docTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");

      docTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      docCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
});
