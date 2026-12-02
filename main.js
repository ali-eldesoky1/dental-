// =================================
// DARK MODE
// =================================

const themeBtn = document.getElementById("themeBtn");
const themeIcon = themeBtn.querySelector("i");
const root = document.documentElement;

// تحديث شكل الأيقونة
function updateThemeIcon() {
  if (root.classList.contains("dark-mode")) {
    themeIcon.className = "fa-solid fa-sun";
  } else {
    themeIcon.className = "fa-solid fa-moon";
  }
}

// تفعيل الوضع المحفوظ
updateThemeIcon();

// تغيير الوضع
themeBtn.addEventListener("click", () => {
  root.classList.toggle("dark-mode");

  const isDark = root.classList.contains("dark-mode");

  localStorage.setItem("theme", isDark ? "dark" : "light");

  updateThemeIcon();
});

// تفعيل الانتقالات بعد تحميل الصفحة
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    root.classList.add("theme-ready");
  });
});

// =====================================
// MOBILE SIDEBAR
// =====================================

const menuBtn = document.getElementById("menuBtn");
const mobileSidebar = document.getElementById("mobileSidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const sidebarClose = document.getElementById("sidebarClose");

function openSidebar() {
  mobileSidebar.classList.add("active");
  sidebarOverlay.classList.add("active");

  menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  menuBtn.setAttribute("aria-expanded", "true");

  document.body.style.overflow = "hidden";
}

function closeSidebar() {
  mobileSidebar.classList.remove("active");
  sidebarOverlay.classList.remove("active");

  menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  menuBtn.setAttribute("aria-expanded", "false");

  document.body.style.overflow = "";
}

// Open Button

menuBtn.addEventListener("click", () => {
  const isOpen = mobileSidebar.classList.contains("active");

  if (isOpen) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

// Close Button

sidebarClose.addEventListener("click", closeSidebar);

// Close When Clicking Overlay

sidebarOverlay.addEventListener("click", closeSidebar);

// Close When Clicking A Link

document.querySelectorAll(".sidebar-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".sidebar-links a").forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");

    closeSidebar();
  });
});

// Close With Escape

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSidebar();
  }
});

// ==============================
// BACK TO TOP
// ==============================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
