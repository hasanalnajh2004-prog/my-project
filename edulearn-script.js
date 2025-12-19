// الانتقال للقسم
function goToCourses() {
  document.getElementById("courses")
    .scrollIntoView({ behavior: "smooth" });
}

// Dark / Light Mode
const modeToggle = document.getElementById("modeToggle");
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
});
function toggleMenu() {
  document.getElementById("sidebar").classList.toggle("active");
}
// تغيير لون الـ Navbar عند النزول
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
// فتح وإغلاق قائمة الهاتف
function toggleNav() {
  document.getElementById("navLinks").classList.toggle("active");
}
// جميع الروابط
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");

// عند الضغط على رابط
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    // إغلاق قائمة الهاتف تلقائي
    const nav = document.getElementById("navLinks");
    nav.classList.remove("active");
  });
});

// تغيير العنصر النشط عند النزول
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // اختفاء الزر بعد مرة واحدة
  themeBtn.style.display = "none";
});
// الأقسام
const sectionsAnim = document.querySelectorAll(".section");

// مراقبة كل قسم
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 } // يظهر عندما يدخل 20% من القسم في الشاشة
);

// تطبيق المراقبة على كل قسم
sectionsAnim.forEach(section => {
  observer.observe(section);
});
const contact = document.querySelector('.contact-box');

window.addEventListener('scroll', () => {
  const pos = contact.getBoundingClientRect().top;
  if (pos < window.innerHeight - 100) {
    contact.style.transform = "translateY(0)";
    contact.style.opacity = "1";
  }
});


// تحميل الوضع المحفوظ
const toggle = document.getElementById("themeToggle");

// استرجاع الوضع المحفوظ
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  toggle.textContent = "☀️";
}

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    toggle.textContent = "☀️";
    localStorage.setItem("theme", "light");
  } else {
    toggle.textContent = "🌙";
    localStorage.setItem("theme", "dark");
  }
});
// ===== Navbar Active Link عند التمرير =====
const pageSections = document.querySelectorAll("section");
const navLinksNavbar = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  pageSections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    const sectionHeight = section.offsetHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinksNavbar.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// ===== Shadow للـ Navbar عند النزول =====
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.35)";
  } else {
    navbar.style.boxShadow = "none";
  }
});