/**
 * Tarixdagi 100 Buyuk Shaxs - Web-sayt Dastur kodi (Application Logic)
 */

document.addEventListener("DOMContentLoaded", () => {
  // ==========================================================================
  // 1. Ilova Holati (Application State)
  // ==========================================================================
  let displayedFigures = []; // Hozirgi filter/sort bo'yicha shaxslar
  let favorites = []; // Sevimlilar ro'yxati (ID lar)
  let loadedCount = 12; // Ekrandagi kartochkalar soni (Lazy Load uchun)
  let activeCategory = "all";
  let searchQuery = "";
  let currentSort = "influence";
  
  const ITEMS_PER_PAGE = 12;

  // LocalStorage dan sevimlilarni yuklash
  if (localStorage.getItem("historical_favs")) {
    try {
      favorites = JSON.parse(localStorage.getItem("historical_favs"));
    } catch (e) {
      favorites = [];
    }
  }

  // LocalStorage dan mavzuni yuklash
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.className = savedTheme;

  // ==========================================================================
  // 2. DOM Elementlarini kesh qilish
  // ==========================================================================
  const elements = {
    grid: document.getElementById("figures-grid"),
    searchInput: document.getElementById("search-input"),
    clearSearchBtn: document.getElementById("clear-search"),
    sortSelect: document.getElementById("sort-select"),
    categoryFilters: document.getElementById("category-filters"),
    resultsCount: document.getElementById("results-count"),
    resetFiltersBtn: document.getElementById("reset-filters"),
    loadMoreBtn: document.getElementById("load-more-btn"),
    loadMoreContainer: document.getElementById("load-more-container"),
    
    // Modal elements
    detailModal: document.getElementById("detail-modal"),
    modalClose: document.getElementById("modal-close"),
    modalHeaderColor: document.getElementById("modal-header-color"),
    modalRank: document.getElementById("modal-rank"),
    modalCategory: document.getElementById("modal-category"),
    modalYears: document.getElementById("modal-years"),
    modalName: document.getElementById("modal-name"),
    modalCountryText: document.getElementById("modal-country-text"),
    modalBio: document.getElementById("modal-bio"),
    modalQuote: document.getElementById("modal-quote"),
    modalQuoteWrapper: document.getElementById("modal-quote-wrapper"),
    modalAchievements: document.getElementById("modal-achievements"),
    modalFavBtn: document.getElementById("modal-fav-btn"),
    modalFavText: document.getElementById("modal-fav-text"),
    
    // Drawer elements
    favToggleBtn: document.getElementById("fav-toggle-btn"),
    favCountBadge: document.getElementById("fav-count-badge"),
    favPanel: document.getElementById("fav-panel"),
    favPanelOverlay: document.getElementById("fav-panel-overlay"),
    closeFavPanel: document.getElementById("close-fav-panel"),
    favEmptyState: document.getElementById("fav-empty-state"),
    favList: document.getElementById("fav-list"),
    
    // Global elements
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    randomFigureBtn: document.getElementById("random-figure-btn"),
    backToTopBtn: document.getElementById("back-to-top"),
    statsContainer: document.getElementById("stats-container"),
    logoLink: document.getElementById("logo-link")
  };

  // Local ajdodlarimiz ID ro'yxati (Al-Xorazmiy, Ibn Sino, Amir Temur, Alisher Navoiy, Ulug'bek, Beruniy, Bobur, Imom Buxoriy)
  const ANCESTORS_IDS = [6, 7, 17, 33, 76, 77, 78, 79];

  // ==========================================================================
  // 3. Yordamchi Funksiyalar (Helper Functions)
  // ==========================================================================
  
  // Rim raqamlarini songa o'tkazish
  function romanToNum(roman) {
    const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let total = 0;
    let prev = 0;
    const cleanRoman = roman.toUpperCase().trim();
    for (let i = cleanRoman.length - 1; i >= 0; i--) {
      const current = map[cleanRoman[i]] || 0;
      if (current < prev) {
        total -= current;
      } else {
        total += current;
      }
      prev = current;
    }
    return total;
  }

  // Yashagan boshlang'ich yilini ajratib olish (saralash uchun)
  function parseBirthYear(yearsStr) {
    if (!yearsStr) return 2000;
    
    // "Mil. avv. XIV - XIII asr" yoki shunga o'xshash asrlar uchun
    if (yearsStr.includes("Mil. avv.") && yearsStr.toLowerCase().includes("asr")) {
      const match = yearsStr.match(/Mil\.\s*avv\.\s*([I|V|X|L|C|D|M]+)/i);
      if (match) {
        const century = romanToNum(match[1]);
        return -century * 100 + 50; // Asrning o'rtacha yili (masalan: Mil avv XIV -> -1350)
      }
    }
    
    // Oddiy yillar uchun, masalan "Mil. avv. 563 - Mil. avv. 483"
    if (yearsStr.includes("Mil. avv.")) {
      const match = yearsStr.match(/Mil\.\s*avv\.\s*(\d+)/i);
      if (match) {
        return -parseInt(match[1], 10);
      }
    }
    
    // Odatiy yillar uchun, masalan "570 - 632"
    const match = yearsStr.match(/(-?\d+)\s*-\s*(-?\d+)/);
    if (match) {
      return parseInt(match[1], 10);
    }
    
    const numMatch = yearsStr.match(/(\d+)/);
    if (numMatch) {
      return parseInt(numMatch[1], 10);
    }
    
    return 1000;
  }

  // ==========================================================================
  // 4. Ma'lumotlarni Render qilish (Rendering logic)
  // ==========================================================================

  // Kartochka HTML kodini generatsiya qilish
  function createCardHTML(figure) {
    const isFav = favorites.includes(figure.id);
    const categoryColors = {
      "Din": "#10b981",
      "Fan va Texnika": "#3b82f6",
      "Siyosat va Harb": "#ef4444",
      "Falsafa": "#ec4899",
      "Adabiyot va San'at": "#8b5cf6",
      "Kashfiyotlar": "#f59e0b"
    };
    
    const accentColor = categoryColors[figure.category] || "#eab308";
    const bgGlow = `rgba(${hexToRgb(accentColor)}, 0.08)`;
    const borderGlow = `rgba(${hexToRgb(accentColor)}, 0.4)`;

    return `
      <article class="figure-card" 
               style="--card-border-accent: ${accentColor}; --card-glow-accent: ${borderGlow}; --badge-bg: rgba(${hexToRgb(accentColor)}, 0.1); --badge-color: ${accentColor};" 
               data-id="${figure.id}">
        <div class="card-rank">#${figure.id}</div>
        
        <div class="card-header-meta">
          <span class="category-badge">${figure.category}</span>
          <button class="fav-card-btn ${isFav ? 'active' : ''}" data-id="${figure.id}" title="${isFav ? 'Sevimli ro\'yxatidan o\'chirish' : 'Sevimlilarga qo\'shish'}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="${isFav ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="heart-card-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </button>
        </div>
        
        <h3 class="card-title">${figure.name}</h3>
        <div class="card-years">${figure.years}</div>
        <p class="card-desc">${figure.short_desc}</p>
        
        <div class="card-footer">
          <div class="card-country">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="pin-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            <span>${figure.country.split('(')[0].trim()}</span>
          </div>
          <button class="card-more-btn" data-id="${figure.id}">
            Batafsil
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="arrow-right-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </article>
    `;
  }

  // Hex rangni RGB formatiga o'tkazish
  function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
      `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` 
      : '234, 179, 8';
  }

  // Gridni chizish (Lazy Load hisobga olingan)
  function renderGrid() {
    if (displayedFigures.length === 0) {
      elements.grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; min-height: 250px;">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="empty-icon" style="width: 56px; height: 56px;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 15.75l-2.489-2.489m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p>Kechirasiz, siz qidirgan kalit so'z yoki parametr bo'yicha hech qanday tarixiy shaxs topilmadi.</p>
        </div>
      `;
      elements.loadMoreContainer.style.display = "none";
      return;
    }

    const itemsToRender = displayedFigures.slice(0, loadedCount);
    elements.grid.innerHTML = itemsToRender.map(fig => createCardHTML(fig)).join("");

    // Load More tugmasini sozlash
    if (loadedCount >= displayedFigures.length) {
      elements.loadMoreContainer.style.display = "none";
    } else {
      elements.loadMoreContainer.style.display = "flex";
    }

    // "Favorit" yoki "Batafsil" bosilganda tinglash
    attachCardEventListeners();
  }

  // Kartochka ichidagi hodisalar
  function attachCardEventListeners() {
    // Har bir kartochkadagi 'Batafsil' yoki kartochka bosilganda modal ochish
    elements.grid.querySelectorAll(".card-more-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = parseInt(btn.getAttribute("data-id"), 10);
        openDetailModal(id);
      });
    });

    // Kartochka fonini bosganda ham batafsil oynasi ochilsin
    elements.grid.querySelectorAll(".figure-card").forEach(card => {
      card.addEventListener("click", (e) => {
        // Sevimlilar tugmasiga tegmasa
        if (!e.target.closest(".fav-card-btn")) {
          const id = parseInt(card.getAttribute("data-id"), 10);
          openDetailModal(id);
        }
      });
    });

    // Sevimlilarga qo'shish
    elements.grid.querySelectorAll(".fav-card-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = parseInt(btn.getAttribute("data-id"), 10);
        toggleFavorite(id);
        
        // Kartochka holatini yangilash
        const isFav = favorites.includes(id);
        if (isFav) {
          btn.classList.add("active");
          btn.setAttribute("title", "Sevimli ro'yxatidan o'chirish");
          btn.querySelector("svg").setAttribute("fill", "currentColor");
        } else {
          btn.classList.remove("active");
          btn.setAttribute("title", "Sevimlilarga qo'shish");
          btn.querySelector("svg").setAttribute("fill", "none");
        }
      });
    });
  }

  // ==========================================================================
  // 5. Qidiruv, Filtrlash va Saralash Tizimi (Data pipeline)
  // ==========================================================================
  function updateListing(resetPage = true) {
    if (resetPage) {
      loadedCount = ITEMS_PER_PAGE;
    }

    // 1. Filtr: Kategoriya
    let result = historicalFigures;
    if (activeCategory !== "all") {
      result = result.filter(fig => fig.category === activeCategory);
    }

    // 2. Filtr: Qidiruv
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(fig => {
        return (
          fig.name.toLowerCase().includes(query) ||
          fig.category.toLowerCase().includes(query) ||
          fig.short_desc.toLowerCase().includes(query) ||
          fig.bio.toLowerCase().includes(query) ||
          fig.country.toLowerCase().includes(query) ||
          fig.achievements.some(ach => ach.toLowerCase().includes(query))
        );
      });
    }

    // 3. Saralash (Sort)
    if (currentSort === "influence") {
      result.sort((a, b) => a.id - b.id); // Hart reytingi (1 dan 100 gacha)
    } else if (currentSort === "influence-desc") {
      result.sort((a, b) => b.id - a.id); // 100 dan 1 gacha
    } else if (currentSort === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (currentSort === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (currentSort === "chronological") {
      result.sort((a, b) => parseBirthYear(a.years) - parseBirthYear(b.years));
    }

    displayedFigures = result;
    
    // Natijalar sonini chiqarish
    elements.resultsCount.textContent = `Jami: ${displayedFigures.length} ta shaxs topildi`;
    
    // Reset tugmasini ko'rsatish
    if (searchQuery.trim() !== "" || activeCategory !== "all") {
      elements.resetFiltersBtn.style.display = "inline-block";
    } else {
      elements.resetFiltersBtn.style.display = "none";
    }

    renderGrid();
  }

  // ==========================================================================
  // 6. Modal Oynani Boshqarish (Detail Modal)
  // ==========================================================================
  function openDetailModal(id) {
    const figure = historicalFigures.find(fig => fig.id === id);
    if (!figure) return;

    const isFav = favorites.includes(figure.id);
    
    // Kategoriya ranglari
    const categoryColors = {
      "Din": "#10b981",
      "Fan va Texnika": "#3b82f6",
      "Siyosat va Harb": "#ef4444",
      "Falsafa": "#ec4899",
      "Adabiyot va San'at": "#8b5cf6",
      "Kashfiyotlar": "#f59e0b"
    };
    
    const accentColor = categoryColors[figure.category] || "#eab308";
    const accentBg = `rgba(${hexToRgb(accentColor)}, 0.15)`;
    const bgGradient = `linear-gradient(135deg, ${accentColor} 0%, var(--bg-tertiary) 100%)`;

    // Modalni to'ldirish
    elements.detailModal.style.setProperty("--modal-accent-color", accentColor);
    elements.detailModal.style.setProperty("--modal-accent-bg", accentBg);
    elements.modalHeaderColor.style.background = bgGradient;
    
    elements.modalRank.textContent = `#${figure.id}`;
    elements.modalCategory.textContent = figure.category;
    elements.modalCategory.style.backgroundColor = accentBg;
    elements.modalCategory.style.color = accentColor;
    elements.modalYears.textContent = figure.years;
    elements.modalName.textContent = figure.name;
    elements.modalCountryText.textContent = figure.country;
    elements.modalBio.textContent = figure.bio;

    // Iqtibosni sozlash
    if (figure.quote) {
      elements.modalQuote.textContent = figure.quote;
      elements.modalQuoteWrapper.style.display = "block";
    } else {
      elements.modalQuoteWrapper.style.display = "none";
    }

    // Yutuqlarni ro'yxatga chiqarish
    elements.modalAchievements.innerHTML = figure.achievements
      .map(ach => `<li>${ach}</li>`)
      .join("");

    // Sevimli tugmasi holati
    elements.modalFavBtn.setAttribute("data-id", figure.id);
    if (isFav) {
      elements.modalFavBtn.classList.add("active");
      elements.modalFavText.textContent = "Sevimlilardan o'chirish";
      elements.modalFavBtn.querySelector("svg").setAttribute("fill", "currentColor");
    } else {
      elements.modalFavBtn.classList.remove("active");
      elements.modalFavText.textContent = "Sevimlilarga qo'shish";
      elements.modalFavBtn.querySelector("svg").setAttribute("fill", "none");
    }

    // Modalni ochish
    elements.detailModal.classList.add("open");
    document.body.style.overflow = "hidden"; // Orqa fonni skrol qilishni muzlatish
  }

  function closeDetailModal() {
    elements.detailModal.classList.remove("open");
    document.body.style.overflow = ""; // Skrolni tiklash
  }

  // Modal atrofidagi bo'sh joy bosilganda yopish
  elements.detailModal.addEventListener("click", (e) => {
    if (e.target === elements.detailModal) {
      closeDetailModal();
    }
  });

  elements.modalClose.addEventListener("click", closeDetailModal);

  // Modal ichidagi Sevimli tugmasi bosilganda
  elements.modalFavBtn.addEventListener("click", () => {
    const id = parseInt(elements.modalFavBtn.getAttribute("data-id"), 10);
    toggleFavorite(id);
    
    // Modal tugma dizaynini yangilash
    const isFav = favorites.includes(id);
    if (isFav) {
      elements.modalFavBtn.classList.add("active");
      elements.modalFavText.textContent = "Sevimlilardan o'chirish";
      elements.modalFavBtn.querySelector("svg").setAttribute("fill", "currentColor");
    } else {
      elements.modalFavBtn.classList.remove("active");
      elements.modalFavText.textContent = "Sevimlilarga qo'shish";
      elements.modalFavBtn.querySelector("svg").setAttribute("fill", "none");
    }

    // Griddagi tugmani ham sinxron yangilash
    const gridBtn = elements.grid.querySelector(`.fav-card-btn[data-id="${id}"]`);
    if (gridBtn) {
      if (isFav) {
        gridBtn.classList.add("active");
        gridBtn.setAttribute("title", "Sevimli ro'yxatidan o'chirish");
        gridBtn.querySelector("svg").setAttribute("fill", "currentColor");
      } else {
        gridBtn.classList.remove("active");
        gridBtn.setAttribute("title", "Sevimlilarga qo'shish");
        gridBtn.querySelector("svg").setAttribute("fill", "none");
      }
    }
  });

  // ==========================================================================
  // 7. Sevimlilar Panelini Boshqarish (Favorites Drawer)
  // ==========================================================================
  function openFavPanel() {
    renderFavoritesList();
    elements.favPanel.classList.add("open");
    elements.favPanelOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeFavPanel() {
    elements.favPanel.classList.remove("open");
    elements.favPanelOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  function toggleFavorite(id) {
    const idx = favorites.indexOf(id);
    if (idx === -1) {
      favorites.push(id);
    } else {
      favorites.splice(idx, 1);
    }
    
    // Saqlash
    localStorage.setItem("historical_favs", JSON.stringify(favorites));
    
    // Belgilar sonini yangilash
    updateFavoritesBadge();
    
    // Panel ochiq bo'lsa uni yangilash
    if (elements.favPanel.classList.contains("open")) {
      renderFavoritesList();
    }

    // Stat panelni yangilash
    updateStatsSection();
  }

  function updateFavoritesBadge() {
    elements.favCountBadge.textContent = favorites.length;
    if (favorites.length > 0) {
      elements.favCountBadge.style.transform = "scale(1.1)";
      setTimeout(() => {
        elements.favCountBadge.style.transform = "scale(1)";
      }, 200);
    }
  }

  function renderFavoritesList() {
    if (favorites.length === 0) {
      elements.favEmptyState.style.display = "flex";
      elements.favList.innerHTML = "";
      return;
    }

    elements.favEmptyState.style.display = "none";
    
    const favItems = historicalFigures.filter(fig => favorites.includes(fig.id));
    
    const categoryColors = {
      "Din": "#10b981",
      "Fan va Texnika": "#3b82f6",
      "Siyosat va Harb": "#ef4444",
      "Falsafa": "#ec4899",
      "Adabiyot va San'at": "#8b5cf6",
      "Kashfiyotlar": "#f59e0b"
    };

    elements.favList.innerHTML = favItems.map(fig => {
      const accentColor = categoryColors[fig.category] || "#eab308";
      return `
        <li class="fav-item" style="--item-accent: ${accentColor}">
          <div class="fav-item-info" data-id="${fig.id}">
            <span class="fav-item-category" style="color: ${accentColor}">${fig.category}</span>
            <span class="fav-item-name">${fig.name}</span>
          </div>
          <button class="remove-fav-btn" data-id="${fig.id}" title="O'chirish">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="trash-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
          </button>
        </li>
      `;
    }).join("");

    // Drawer dagi ism bosilganda modalni ochish
    elements.favList.querySelectorAll(".fav-item-info").forEach(item => {
      item.addEventListener("click", () => {
        const id = parseInt(item.getAttribute("data-id"), 10);
        closeFavPanel();
        openDetailModal(id);
      });
    });

    // Drawer dan o'chirish
    elements.favList.querySelectorAll(".remove-fav-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-id"), 10);
        toggleFavorite(id);
        
        // Asosiy griddagi yurakchani o'chirish
        const gridBtn = elements.grid.querySelector(`.fav-card-btn[data-id="${id}"]`);
        if (gridBtn) {
          gridBtn.classList.remove("active");
          gridBtn.setAttribute("title", "Sevimlilarga qo'shish");
          gridBtn.querySelector("svg").setAttribute("fill", "none");
        }
      });
    });
  }

  // Event listners for drawer
  elements.favToggleBtn.addEventListener("click", openFavPanel);
  elements.closeFavPanel.addEventListener("click", closeFavPanel);
  elements.favPanelOverlay.addEventListener("click", closeFavPanel);

  // ==========================================================================
  // 8. Statistika bo'limini dinamik yangilash (Stats calculation)
  // ==========================================================================
  function updateStatsSection() {
    const totalCount = historicalFigures.length;
    const categoriesCount = new Set(historicalFigures.map(f => f.category)).size;
    
    // Ajdodlarimiz sonini hisoblash (ID ro'yxati orqali)
    const ancestorsCount = historicalFigures.filter(f => ANCESTORS_IDS.includes(f.id)).length;
    
    // Sevimlilar soni
    const favCount = favorites.length;

    elements.statsContainer.innerHTML = `
      <div class="stats-item">
        <span class="stats-val" id="stat-total">${totalCount}</span>
        <span class="stats-label">Buyuk Shaxslar</span>
      </div>
      <div class="stats-item">
        <span class="stats-val" id="stat-categories" style="color: #3b82f6;">${categoriesCount} ta</span>
        <span class="stats-label">Yo'nalish / Sohalar</span>
      </div>
      <div class="stats-item" style="border-right: 1px solid var(--border-color);">
        <span class="stats-val" id="stat-ancestors" style="color: #10b981;">${ancestorsCount} ta</span>
        <span class="stats-label">Jahonshumul Ajdodlarimiz</span>
      </div>
      <div class="stats-item">
        <span class="stats-val" id="stat-favs" style="color: #ef4444;">${favCount} ta</span>
        <span class="stats-label">Sizga Yoqqanlari</span>
      </div>
    `;
  }

  // ==========================================================================
  // 9. Boshqa Interaktiv Hodisalar (Theme toggle, search, controls, scroll)
  // ==========================================================================

  // Mavzuni almashtirish (Dark / Light)
  elements.themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.className;
    const newTheme = currentTheme === "light" ? "dark" : "light";
    
    document.documentElement.className = newTheme;
    localStorage.setItem("theme", newTheme);
    
    // Tugma animatsiyasi
    elements.themeToggleBtn.style.transform = "rotate(360deg)";
    setTimeout(() => {
      elements.themeToggleBtn.style.transform = "none";
    }, 400);
  });

  // Qidiruv klaviaturadan kiritilganda
  elements.searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    
    // Tozalash tugmasini ko'rsatish/yashirish
    if (searchQuery.length > 0) {
      elements.clearSearchBtn.style.display = "flex";
    } else {
      elements.clearSearchBtn.style.display = "none";
    }
    
    updateListing(true);
  });

  // Qidiruvni tozalash tugmasi
  elements.clearSearchBtn.addEventListener("click", () => {
    elements.searchInput.value = "";
    searchQuery = "";
    elements.clearSearchBtn.style.display = "none";
    updateListing(true);
    elements.searchInput.focus();
  });

  // Saralash tanlanganda
  elements.sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    updateListing(true);
  });

  // Kategoriya bosilganda
  elements.categoryFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".category-btn");
    if (!btn) return;

    // Aktiv tugmani o'zgartirish
    elements.categoryFilters.querySelectorAll(".category-btn").forEach(b => {
      b.classList.remove("active");
    });
    btn.classList.add("active");

    activeCategory = btn.getAttribute("data-category");
    updateListing(true);
  });

  // Filtrlarni tozalash (Reset)
  elements.resetFiltersBtn.addEventListener("click", () => {
    elements.searchInput.value = "";
    searchQuery = "";
    elements.clearSearchBtn.style.display = "none";
    
    activeCategory = "all";
    elements.categoryFilters.querySelectorAll(".category-btn").forEach(b => {
      b.classList.remove("active");
      if (b.getAttribute("data-category") === "all") {
        b.classList.add("active");
      }
    });

    currentSort = "influence";
    elements.sortSelect.value = "influence";

    updateListing(true);
  });

  // Logo bosilganda sahifani qayta tiklash
  elements.logoLink.addEventListener("click", (e) => {
    e.preventDefault();
    elements.resetFiltersBtn.click();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Ko'proq yuklash (Lazy Load / Pagination)
  elements.loadMoreBtn.addEventListener("click", () => {
    loadedCount += ITEMS_PER_PAGE;
    renderGrid();
  });

  // Tasodifiy Shaxs
  elements.randomFigureBtn.addEventListener("click", () => {
    const randomIdx = Math.floor(Math.random() * historicalFigures.length);
    const randomFigure = historicalFigures[randomIdx];
    openDetailModal(randomFigure.id);
  });

  // Skrol hodisasi (Tepaga qaytish tugmasi)
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      elements.backToTopBtn.classList.add("show");
    } else {
      elements.backToTopBtn.classList.remove("show");
    }
  });

  elements.backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==========================================================================
  // 10. Dastlabki Yuklanish (Initialization)
  // ==========================================================================
  updateFavoritesBadge();
  updateStatsSection();
  updateListing(true);
});
