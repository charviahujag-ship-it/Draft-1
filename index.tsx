
/**
 * Charvi Ahuja — Portfolio Controller (Vanilla JS)
 */

// Data Store for Detailed Case Studies
const projectArchive = {
  "loom-study": {
    title: "The Loom Study",
    description: "A rhythmic exploration of hand-loom geometry translated into a generative identity system.",
    longDescription: "The Loom Study is an experimental typographic project that bridges the gap between traditional textile weaving and modern generative design. By analyzing the mathematical patterns found in traditional Indian looms, we developed a variable typeface that shifts its weight and width based on grid-based 'weaving' parameters.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1200",
    process: [
      { image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200", caption: "Initial sketches exploring geometric intersections." },
      { image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=1200", caption: "Grid systems derived from loom mechanics." }
    ]
  },
  "void-identity": {
    title: "Void Identity",
    description: "Visualizing silence through subtractive design and weightless motion principles.",
    longDescription: "Void is a conceptual brand identity for a contemporary art space focused on minimalism. The design language uses negative space as a primary communicative tool. The motion design focuses on 'weightless' transitions, where elements emerge from nothingness and dissolve back into the canvas.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
    process: [
      { image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200", caption: "Atmospheric research and texture mapping." },
      { image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1200", caption: "Motion studies in easing and timing." }
    ]
  },
  "system-24": {
    title: "System 24",
    description: "A high-precision interface designed for complex creative workflows and technical mastery.",
    longDescription: "System 24 is a comprehensive design system for a high-performance creative tool. It emphasizes clarity, density, and modularity. Every pixel was scrutinized to ensure that the interface supports, rather than distracts from, the creative process of the user.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200",
    process: [
      { image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=1200", caption: "Information architecture mapping." },
      { image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=1200", caption: "Component library and state management." }
    ]
  },
  "eco-pack": {
    title: "Eco Pack",
    description: "Sustainable packaging architecture using modular bio-composites.",
    longDescription: "Eco Pack challenges the industry standard of disposable packaging. By utilizing mushroom-based bio-materials, we created a modular system that can be reused or safely composted. The graphic design uses soy-based inks and minimal surface coverage to ensure maximum recyclability.",
    image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&q=80&w=1200",
    process: [
      { image: "https://images.unsplash.com/photo-1512418490979-92798cec1380?auto=format&fit=crop&q=80&w=1200", caption: "Material sourcing and structural testing." }
    ]
  }
};

// DOM Selectors
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const darkModeToggle = document.getElementById('dark-mode-toggle');
const overlay = document.getElementById('project-overlay');
const overlayContent = document.getElementById('overlay-content');
const closeOverlayBtn = document.getElementById('close-overlay');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

/**
 * Handle Mobile Menu Toggle
 */
function toggleMobileMenu() {
  const isOpen = mobileMenu?.classList.toggle('active');
  mobileMenuBtn?.classList.toggle('menu-open');
  document.body.style.overflow = isOpen ? 'hidden' : 'auto';
}

function closeMobileMenu() {
  mobileMenu?.classList.remove('active');
  mobileMenuBtn?.classList.remove('menu-open');
  document.body.style.overflow = 'auto';
}

/**
 * Handle Smooth Navigation
 */
function setupNavigation() {
  const navAnchors = document.querySelectorAll('.nav-anchor, .mobile-nav-link');
  navAnchors.forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const href = anchor.getAttribute('href');
      if (!href) return;
      
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      // Reset UI state before scrolling
      closeMobileMenu();
      if (!overlay?.classList.contains('hidden')) closeOverlay();

      if (targetElement) {
        const offset = 100; // Account for the fixed navbar
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  const backToTop = document.getElementById('back-to-top');
  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * Handle Filtering Logic
 */
function setupFilters() {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      
      // Update Button Styles
      filterBtns.forEach(b => {
        b.classList.remove('active', 'bg-primary', 'border-primary', 'text-paper');
        b.classList.add('border-ink/10', 'dark:border-paper/10', 'opacity-40');
      });
      btn.classList.add('active', 'bg-primary', 'border-primary', 'text-paper');
      btn.classList.remove('border-ink/10', 'dark:border-paper/10', 'opacity-40');

      // Filter Projects
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'All' || category === filter) {
          card.classList.remove('hidden-filter');
        } else {
          card.classList.add('hidden-filter');
        }
      });
    });
  });
}

/**
 * Case Study Overlay Handler
 */
function openOverlay(projectId) {
  const p = projectArchive[projectId];
  if (!p || !overlayContent || !overlay) return;

  overlayContent.innerHTML = `
    <header class="mb-48 grid lg:grid-cols-12 gap-12 items-end animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div class="lg:col-span-8">
        <h1 class="text-[10vw] font-sans font-extrabold tracking-tighter uppercase leading-[0.8] mb-12">${p.title}</h1>
        <div class="relative offset-border overflow-hidden bg-ink/5 dark:bg-paper/5 aspect-[16/9]">
          <img src="${p.image}" class="w-full h-full object-cover" alt="${p.title}">
        </div>
      </div>
      <div class="lg:col-span-4 space-y-12 pb-4">
        <div class="space-y-4">
          <h4 class="text-[10px] font-black tracking-[0.4em] uppercase text-primary">The_Brief</h4>
          <p class="text-2xl font-medium leading-tight opacity-80 italic">${p.description}</p>
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-[9px] font-mono opacity-30 tracking-widest uppercase">COORD_28.6139_N</span>
        </div>
      </div>
    </header>
    <div class="grid lg:grid-cols-12 gap-24 py-24 border-t border-ink/5 dark:border-paper/5">
      <div class="lg:col-span-4">
        <h2 class="text-xs font-black uppercase tracking-[0.5em] text-primary mb-8">Process_Data</h2>
        <p class="text-sm font-bold uppercase opacity-60 leading-relaxed">${p.longDescription}</p>
      </div>
      <div class="lg:col-span-8 grid md:grid-cols-2 gap-12">
        ${p.process.map(step => `
          <div class="space-y-6 group">
            <div class="relative offset-border aspect-square overflow-hidden bg-ink/5">
              <img src="${step.image}" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <p class="text-[9px] font-black uppercase opacity-40">${step.caption}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  overlay.scrollTop = 0;
}

function closeOverlay() {
  overlay?.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

/**
 * Handle Theme Switching
 */
function setupDarkMode() {
  darkModeToggle?.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    document.getElementById('sun-icon')?.classList.toggle('hidden');
    document.getElementById('moon-icon')?.classList.toggle('hidden');
  });
}

/**
 * Application Entry
 */
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  setupFilters();
  setupDarkMode();

  mobileMenuBtn?.addEventListener('click', toggleMobileMenu);
  closeOverlayBtn?.addEventListener('click', closeOverlay);

  // Link Static HTML Cards to Overlay Logic
  projectCards.forEach(card => {
    const btn = card.querySelector('.view-case');
    const projectId = card.getAttribute('data-id');
    
    if (btn && projectId) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openOverlay(projectId);
      });
    }

    // Also allow clicking the image/card itself
    card.addEventListener('click', () => {
      if (projectId) openOverlay(projectId);
    });
  });

  // Contact Form Mock Action
  // Fix: Cast the contactForm to HTMLFormElement so that reset() is correctly identified as a property.
  const contactForm = document.getElementById('contact-form') as HTMLFormElement | null;
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    // Fix: Handle null safety when querying for the submit button.
    const btn = contactForm?.querySelector('button[type="submit"]');
    if (btn) {
      btn.innerHTML = 'Sent';
      btn.classList.add('bg-accent', 'text-ink');
      setTimeout(() => {
        btn.innerHTML = '↑';
        btn.classList.remove('bg-accent', 'text-ink');
        // Fix: Use optional chaining to safely call reset() on the form.
        contactForm?.reset();
      }, 3000);
    }
  });
});
