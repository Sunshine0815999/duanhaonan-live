(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("dhn_theme") || "light";
  const savedLang = localStorage.getItem("dhn_lang") || "zh";
  root.setAttribute("data-theme", savedTheme);
  root.setAttribute("data-lang", savedLang);

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const langBtn = document.getElementById("langToggle");
    const themeBtn = document.getElementById("themeToggle");

    const syncButtons = () => {
      if (langBtn) langBtn.textContent = root.getAttribute("data-lang") === "zh" ? "EN" : "中文";
      if (themeBtn) themeBtn.textContent = root.getAttribute("data-theme") === "light" ? "Dark" : "Light";
    };
    syncButtons();

    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const next = root.getAttribute("data-lang") === "zh" ? "en" : "zh";
        root.setAttribute("data-lang", next);
        localStorage.setItem("dhn_lang", next);
        syncButtons();
      });
    }

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        localStorage.setItem("dhn_theme", next);
        syncButtons();
      });
    }

    // Filter tabs (research.html)
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    if (filterBtns.length && projectCards.length) {
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          filterBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const f = btn.getAttribute("data-filter");
          projectCards.forEach((card) => {
            const tags = card.getAttribute("data-tags") || "";
            card.classList.toggle("hidden", f !== "all" && !tags.includes(f));
          });
        });
      });
    }

    // Lightbox for charts
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxClose = document.getElementById("lightboxClose");

    if (lightbox && lightboxImg) {
      document.querySelectorAll(".fig-card").forEach((card) => {
        card.addEventListener("click", () => {
          const img = card.querySelector("img");
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          if (lightboxTitle) lightboxTitle.textContent = card.getAttribute("data-title") || img.alt;
          lightbox.classList.add("open");
        });
      });
      const closeLb = () => lightbox.classList.remove("open");
      lightbox.addEventListener("click", closeLb);
      if (lightboxClose) lightboxClose.addEventListener("click", closeLb);
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });
    }

    // Copy email button
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-copy");
        navigator.clipboard.writeText(val).then(() => {
          const toast = document.getElementById("toast");
          if (toast) {
            toast.textContent = root.getAttribute("data-lang") === "zh" ? `已复制：${val}` : `Copied: ${val}`;
            toast.classList.add("show");
            setTimeout(() => toast.classList.remove("show"), 2000);
          }
        });
      });
    });

    // Scroll reveal
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("visible"));
    }
  });
})();
