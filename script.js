// Inisialisasi AOS (Animate On Scroll)
AOS.init({
  once: true,
  mirror: false,
  duration: 800,
  easing: "ease-out-cubic",
});

// Deklarasi Variabel DOM dan Logika Utama
const carousel = document.getElementById("carousel");
const dots = document.querySelectorAll(".dot");
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

let index = 0;
const totalCards = 5;

// *** LOGIKA CAROUSEL RESPONSIVE ***
function updateCarousel() {
  const isDesktop = window.innerWidth >= 768;
  const cardsPerSlide = isDesktop ? 3 : 1;

  let offset;
  if (isDesktop) {
    offset = index * -33.33; // Desktop: Geser 33.33% per slide
  } else {
    offset = index * -100; // Mobile: Geser 100% per slide
  }

  // Tentukan batas maksimal index
  const maxIndex = isDesktop ? totalCards - cardsPerSlide : totalCards - 1;

  // Reset index jika melebihi batas (PENTING untuk resize)
  if (index > maxIndex) {
    index = maxIndex;
  } else if (index < 0) {
    index = 0;
  }

  carousel.style.transform = `translateX(${offset}%)`;

  // Update Dots
  dots.forEach((dot, i) => {
    if (isDesktop) {
      dot.classList.toggle("active", i === index);
    } else {
      dot.classList.toggle("active", i === index);
    }
  });

  // Sembunyikan/Tampilkan dots yang tidak relevan di desktop
  dots.forEach((dot, i) => {
    if (isDesktop) {
      if (i > totalCards - cardsPerSlide) {
        dot.style.display = "none";
      } else {
        dot.style.display = "inline-block";
      }
    } else {
      dot.style.display = "inline-block";
    }
  });
}

// Panggil updateCarousel saat resize
window.addEventListener("resize", () => {
  updateCarousel();
});

// Auto slide
setInterval(() => {
  const isDesktop = window.innerWidth >= 768;
  const cardsPerSlide = isDesktop ? 3 : 1;
  const maxIndex = isDesktop ? totalCards - cardsPerSlide : totalCards - 1;

  index = (index + 1) % (maxIndex + 1);
  updateCarousel();
}, 4000);

// Click dots
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    updateCarousel();
  });
});

// --- LOGIKA HAMBURGER MENU ---
hamburger.addEventListener("click", () => {
  if (mobileMenu.classList.contains("max-h-0")) {
    mobileMenu.classList.remove("max-h-0");
    mobileMenu.classList.add("max-h-[500px]");
  } else {
    mobileMenu.classList.add("max-h-0");
    mobileMenu.classList.remove("max-h-[500px]");
  }
});

// Tutup menu saat link diklik (di mobile)
mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("max-h-0");
    mobileMenu.classList.remove("max-h-[500px]");
  });
});

// --- Update WhatsApp Links ---
const nomorWA = "62811603603";
const pesanDefault =
  "Halo, saya tertarik dengan Kebab Hajejun! Saya mau pesan.";

const waHomeLink = document.getElementById("waHome");
if (waHomeLink) {
  waHomeLink.href = `https://wa.me/${nomorWA}?text=${encodeURIComponent(
    pesanDefault
  )}`;
}
document.getElementById(
  "waOrder"
).href = `https://wa.me/${nomorWA}?text=${encodeURIComponent(
  pesanDefault
)}`;
document.getElementById("waKontak").href = `https://wa.me/${nomorWA}`;

// --- Logika Active Link menggunakan IntersectionObserver ---
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
const mobileNav = document.querySelectorAll(".mobile-nav-link");

function setActiveLink(targetId) {
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${targetId}`) {
      link.classList.add("active");
    }
  });
  mobileNav.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${targetId}`) {
      link.classList.add("active");
    }
  });
}

const options = {
  root: null,
  rootMargin: "-72px 0px -50% 0px", // Margin atas disesuaikan dengan tinggi navbar
  threshold: 0.2,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setActiveLink(entry.target.id);
    }
  });
}, options);

sections.forEach((section) => {
  observer.observe(section);
});

// Panggil updateCarousel saat inisialisasi
updateCarousel();