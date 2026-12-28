/* ==========================================================
   VISHAL KUMETI — PORTFOLIO JAVASCRIPT
   Simple, beginner-friendly scripts for interactive features
   ========================================================== */

/* ---------- 1. TYPING ANIMATION ---------- */
const typingElement = document.getElementById("typingText");
const roles = [
  "BCA (AI & ML) Student",
  "Web Developer",
  "AI Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingElement.textContent = currentRole.substring(0, charIndex);

  // Typing speed settings (in milliseconds)
  let speed = isDeleting ? 55 : 95;

  if (!isDeleting && charIndex === currentRole.length) {
    // Pause after finishing a word
    speed = 1600;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    // Move to the next role
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

// Start typing animation once the page loads
typeEffect();

/* ---------- 2. DARK / LIGHT MODE TOGGLE ---------- */
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme if the user visited before
if (savedTheme === "light") {
  document.body.classList.add("light-mode");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const currentTheme = document.body.classList.contains("light-mode")
    ? "light"
    : "dark";
  localStorage.setItem("portfolio-theme", currentTheme);
});

/* ---------- 3. MOBILE HAMBURGER MENU ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const allNavLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu when a link is clicked
allNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

/* ---------- 4. ACTIVE NAV LINK HIGHLIGHT & NAVBAR BORDER ON SCROLL ---------- */
const navbar = document.getElementById("navbar");
const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {
  const scrollY = window.scrollY;

  // Add subtle bottom border after scrolling down
  navbar.classList.toggle("scrolled", scrollY > 20);

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      allNavLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", updateActiveNav);
updateActiveNav();

/* ---------- 5. SMOOTH SCROLL REVEAL ANIMATION ---------- */
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealElements.forEach((el) => revealObserver.observe(el));

/* ---------- 6. WEB3FORMS CONTACT FORM SUBMISSION ---------- */
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");
const submitBtnText = submitBtn.querySelector("span");
const defaultSubmitLabel = submitBtnText ? submitBtnText.textContent : submitBtn.textContent;

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const endpoint = contactForm.getAttribute("action") || "https://api.web3forms.com/submit";

  submitBtn.disabled = true;
  if (submitBtnText) {
    submitBtnText.textContent = "Sending...";
  } else {
    submitBtn.textContent = "Sending...";
  }
  formStatus.textContent = "Sending your message...";
  formStatus.className = "form-status info";

  try {
    const formData = new FormData(contactForm);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok && data.success === true) {
      formStatus.textContent = "Thank you! Your message has been sent successfully.";
      formStatus.className = "form-status success";
      contactForm.reset();
    } else {
      formStatus.textContent =
        data && data.message
          ? data.message
          : "Something went wrong. Please try again.";
      formStatus.className = "form-status error";
    }
  } catch (error) {
    formStatus.textContent =
      "Network error. Please check your internet connection and try again.";
    formStatus.className = "form-status error";
  } finally {
    submitBtn.disabled = false;
    if (submitBtnText) {
      submitBtnText.textContent = defaultSubmitLabel;
    } else {
      submitBtn.textContent = defaultSubmitLabel;
    }
  }
});

/* ---------- 7. AUTO UPDATE COPYRIGHT YEAR ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
