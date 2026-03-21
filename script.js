// Navbar scroll effect
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Mobile menu toggle
hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  hamburger.classList.toggle("active");
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    hamburger.classList.remove("active");
  });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all sections and cards
document
  .querySelectorAll(
    "section, .project-card, .skill-category, .timeline-item, .contact-card",
  )
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

// Active nav link on scroll
const sections = document.querySelectorAll("section[id]");

function highlightNavLink() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLink?.classList.add("active");
    } else {
      navLink?.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", highlightNavLink);

// Add active class styling
const style = document.createElement("style");
style.textContent = `
    .nav-link.active {
        color: var(--primary) !important;
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Typing effect for hero subtitle (optional enhancement)
const heroSubtitle = document.querySelector(".hero-subtitle");
if (heroSubtitle) {
  const text = heroSubtitle.textContent;
  heroSubtitle.textContent = "";
  let i = 0;

  function typeWriter() {
    if (i < text.length) {
      heroSubtitle.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 50);
    }
  }

  setTimeout(typeWriter, 500);
}

// Counter animation for stats
function formatCounterValue(value, suffix = "", useGrouping = false) {
  const formatted = useGrouping
    ? Math.floor(value).toLocaleString("en-US")
    : Math.floor(value).toString();
  return formatted + suffix;
}

function animateCounter(element, target, duration = 2000, options = {}) {
  let start = 0;
  const increment = target / (duration / 16);
  const { suffix = "", useGrouping = false } = options;

  function updateCounter() {
    start += increment;
    if (start < target) {
      element.textContent = formatCounterValue(start, suffix, useGrouping);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = formatCounterValue(target, suffix, useGrouping);
    }
  }

  updateCounter();
}

// Observe stats and animate when visible
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (
        entry.isIntersecting &&
        !entry.target.classList.contains("animated")
      ) {
        const originalText = entry.target.textContent.trim();
        const number = parseInt(originalText.replace(/,/g, ""), 10);

        let suffix = "";
        if (originalText.endsWith("%")) {
          suffix = "%";
        } else if (originalText.endsWith("+")) {
          suffix = "+";
        }

        animateCounter(entry.target, number, 2000, {
          suffix,
          useGrouping: originalText.includes(","),
        });
        entry.target.classList.add("animated");
      }
    });
  },
  { threshold: 0.5 },
);

document.querySelectorAll(".stat-number").forEach((stat) => {
  statsObserver.observe(stat);
});

// Parallax effect for hero visual cards
document.addEventListener("mousemove", (e) => {
  const cards = document.querySelectorAll(".visual-card");
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;

  cards.forEach((card, index) => {
    const speed = (index + 1) * 20;
    const x = (mouseX - 0.5) * speed;
    const y = (mouseY - 0.5) * speed;
    card.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// Add cursor trail effect (optional)
const coords = { x: 0, y: 0 };
const circles = document.querySelectorAll(".circle");

if (circles.length === 0) {
  // Create cursor trail circles
  for (let i = 0; i < 20; i++) {
    const circle = document.createElement("div");
    circle.className = "circle";
    document.body.appendChild(circle);
  }
}

const allCircles = document.querySelectorAll(".circle");

allCircles.forEach((circle, index) => {
  circle.x = 0;
  circle.y = 0;
});

window.addEventListener("mousemove", (e) => {
  coords.x = e.clientX;
  coords.y = e.clientY;
});

function animateCircles() {
  let x = coords.x;
  let y = coords.y;

  allCircles.forEach((circle, index) => {
    circle.style.left = x - 12 + "px";
    circle.style.top = y - 12 + "px";
    circle.style.transform = `scale(${
      (allCircles.length - index) / allCircles.length
    })`;

    circle.x = x;
    circle.y = y;

    const nextCircle = allCircles[index + 1] || allCircles[0];
    x += (nextCircle.x - x) * 0.3;
    y += (nextCircle.y - y) * 0.3;
  });

  requestAnimationFrame(animateCircles);
}

// Add cursor trail styles
const cursorStyle = document.createElement("style");
cursorStyle.textContent = `
    .circle {
        position: fixed;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(0, 212, 255, 0.3), transparent);
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
    }
`;
document.head.appendChild(cursorStyle);

animateCircles();

console.log("Portfolio loaded successfully! 🚀");

// Contact Form Submission
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");

async function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: data,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      if (formStatus) {
        formStatus.innerHTML = "Thanks for your submission!";
        formStatus.style.color = "var(--primary)";
      }
      form.reset();
    } else {
      response.json().then((data) => {
        if (Object.hasOwn(data, "errors")) {
          if (formStatus) {
            formStatus.innerHTML = data["errors"]
              .map((error) => error["message"])
              .join(", ");
            formStatus.style.color = "red";
          }
        } else {
          if (formStatus) {
            formStatus.innerHTML =
              "Oops! There was a problem submitting your form";
            formStatus.style.color = "red";
          }
        }
      });
    }
  } catch (error) {
    if (formStatus) {
      formStatus.innerHTML = "Oops! There was a problem submitting your form";
      formStatus.style.color = "red";
    }
  }
}

if (contactForm) {
  contactForm.addEventListener("submit", handleSubmit);
}
