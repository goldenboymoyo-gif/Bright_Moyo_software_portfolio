// =================== CV DOWNLOAD ==================
function downloadCV() {
  const cvContent = `Bright Moyo - Software Developer CV
===============================
Full Name: Bright Moyo
Professional Title: Software Developer | Founder of BoxArena
Location: Victoria Falls, Zimbabwe
Email: goldenboymoyo@gmail.com
Phone: +263 714 719 659

Summary:
Building digital products that empower African talent. Experience in web development, Firebase, responsive design, and startup building.

Work Experience:
Freelance Software Developer (2025–present) – Building MVPs, websites, and full-stack prototypes.

Projects:
- BoxArena: Boxing talent platform
- Todo App: Task management
- Workspace: Collaboration tool

Education: Uncommon.org Software Development
Certifications: Google Digital Marketing, HubSpot, etc.
Achievements: Founder of BoxArena, 3+ projects built.

References: Available upon request.`;

  const blob = new Blob([cvContent], { type: 'application/pdf' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = 'Bright_Moyo_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

document.getElementById('downloadCvBtnHero')?.addEventListener('click', downloadCV);
document.getElementById('downloadCvBtnContact')?.addEventListener('click', downloadCV);

// =================== ANIMATED COUNTERS + INTERSECTION OBSERVER ==================
const yearsEl = document.getElementById('yearsCounter');
const projectsEl = document.getElementById('projectsCounter');
const startupEl = document.getElementById('startupCounter');
const passionEl = document.getElementById('passionCounter');

const targets = { years: 1, projects: 3, startup: 1, passion: 100 };
let started = false;

function animateCounters() {
  if (started) return;
  started = true;

  // Years
  let currentYears = 0;
  const yearsStep = setInterval(() => {
    currentYears += 1;
    yearsEl.innerText = currentYears;
    if (currentYears >= targets.years) clearInterval(yearsStep);
  }, 40);

  // Projects
  let currentProj = 0;
  const projStep = setInterval(() => {
    currentProj += 1;
    projectsEl.innerText = currentProj;
    if (currentProj >= targets.projects) clearInterval(projStep);
  }, 40);

  // Startup
  let currentStart = 0;
  const startStep = setInterval(() => {
    currentStart += 1;
    startupEl.innerText = currentStart;
    if (currentStart >= targets.startup) clearInterval(startStep);
  }, 40);

  // Passion (100)
  let currentPass = 0;
  const passStep = setInterval(() => {
    currentPass += 5;
    if (currentPass > targets.passion) currentPass = targets.passion;
    passionEl.innerText = currentPass;
    if (currentPass >= targets.passion) clearInterval(passStep);
  }, 20);
}

const statsSection = document.getElementById('statsSection');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !started) {
      animateCounters();
    }
  });
}, { threshold: 0.3 });

if (statsSection) observer.observe(statsSection);

// Fallback in case IntersectionObserver fails or element is already visible
if (statsSection && !started) {
  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    animateCounters();
  }
}

// =================== CONTACT FORM HANDLER ==================
const contactForm = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    feedback.innerText = '❌ Please fill all fields.';
    feedback.style.color = '#c2410c';
    setTimeout(() => feedback.innerText = '', 2500);
    return;
  }
  if (!email.includes('@')) {
    feedback.innerText = '❌ Valid email required.';
    feedback.style.color = '#c2410c';
    setTimeout(() => feedback.innerText = '', 2500);
    return;
  }

  // Simulate form submission (frontend only)
  feedback.innerText = `✅ Thanks ${name}! I'll get back to you soon.`;
  feedback.style.color = '#15803d';
  contactForm.reset();
  setTimeout(() => feedback.innerText = '', 4000);
  console.log(`Form demo: ${name}, ${email}, ${message}`);
});

// =================== SMOOTH SCROLLING FOR NAVIGATION ==================
document.querySelectorAll('.nav-links a, .btn-group a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const hash = this.getAttribute('href');
    if (hash && hash !== '#') {
      e.preventDefault();
      const targetElement = document.querySelector(hash);
      if (targetElement) {
        const offset = 70;
        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
      }
    }
  });
});

// Special handling for contact link to ensure smooth scroll
const contactNavLink = document.querySelector('a[href="#contact"]');
if (contactNavLink) {
  contactNavLink.addEventListener('click', (e) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const offset = 70;
      const pos = contactSection.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: pos - offset, behavior: 'smooth' });
    }
  });
}