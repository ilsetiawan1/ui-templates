/*
 * 01-furniture-interior — Nara Living
 * Pure Vanilla JS catalog interactions:
 * - Category filter & real-time search (zero RegEx)
 * - Interactive material/color swatches per product card
 * - Native <dialog> Product Quick-View + Mobile Drawer with light-dismiss fallback
 * - Showroom inquiry validation & quote prefill
 * - One-shot IntersectionObserver scroll-reveal
 */

const PRODUCTS = [
  {
    id: 'cove-lounge-chair',
    name: 'Cove Lounge Chair',
    category: 'Seating',
    price: 'Rp 6.900.000',
    dimensions: '78 × 82 × 74 cm',
    leadTime: '2–3 weeks',
    badge: 'New',
    image: './assets/prod-cove-chair.webp',
    alt: 'Cove Lounge Chair in warm oat boucle linen with tapered solid oak legs',
    description: 'Deep enveloping backrest with hand-shaped solid oak legs, upholstered in breathable natural weave.',
    swatches: [
      { name: 'Oat Linen', hex: '#D8CFC2' },
      { name: 'Moss Velvet', hex: '#2F4A3E' },
      { name: 'Terracotta', hex: '#9E6240' }
    ]
  },
  {
    id: 'ledge-sofa',
    name: 'Ledge 2-Seat Sofa',
    category: 'Seating',
    price: 'Rp 14.800.000',
    dimensions: '184 × 88 × 76 cm',
    leadTime: '3–4 weeks',
    badge: '',
    image: './assets/prod-ledge-sofa.webp',
    alt: 'Ledge 2-Seat Sofa in textured oat beige linen with low solid oak base',
    description: 'Compact architectural two-seater built on a kiln-dried oak plinth with removable feather-wrapped cushions.',
    swatches: [
      { name: 'Oat Linen', hex: '#D8CFC2' },
      { name: 'Charcoal Weave', hex: '#3D403D' },
      { name: 'Warm Sand', hex: '#C4B5A2' }
    ]
  },
  {
    id: 'fold-daybed',
    name: 'Fold Timber Daybed',
    category: 'Seating',
    price: 'Rp 16.500.000',
    dimensions: '196 × 84 × 68 cm',
    leadTime: '3–4 weeks',
    badge: '',
    image: './assets/prod-fold-daybed.webp',
    alt: 'Fold Timber Daybed with solid oak frame and deep moss green mattress',
    description: 'Low-profile timber daybed with tailored bolster cushions designed for reading corners and open lounges.',
    swatches: [
      { name: 'Moss Green', hex: '#3A4F45' },
      { name: 'Stone Grey', hex: '#A7A6A0' }
    ]
  },
  {
    id: 'bondi-coffee-table',
    name: 'Bondi Coffee Table',
    category: 'Tables',
    price: 'Rp 3.450.000',
    dimensions: '110 × 110 × 36 cm',
    leadTime: '2–3 weeks',
    badge: '',
    image: './assets/prod-bondi-coffee-table.webp',
    alt: 'Round solid natural oak coffee table with three cylindrical legs',
    description: 'Sculpted round tabletop resting on three solid turned timber pillars finished in matte hardwax oil.',
    swatches: [
      { name: 'Natural Oak', hex: '#C9A982' },
      { name: 'Smoked Walnut', hex: '#5C4030' }
    ]
  },
  {
    id: 'nest-side-tables',
    name: 'Nest Side Tables (Set of 2)',
    category: 'Tables',
    price: 'Rp 2.950.000',
    dimensions: '52 × 52 × 50 cm',
    leadTime: '2 weeks',
    badge: '',
    image: './assets/prod-nest-side-tables.webp',
    alt: 'Set of two round nesting side tables in smoked dark walnut wood',
    description: 'Paired nesting tables crafted from smoked walnut with bevelled rims that tuck neatly together.',
    swatches: [
      { name: 'Smoked Walnut', hex: '#5C4030' },
      { name: 'Natural Oak', hex: '#C9A982' }
    ]
  },
  {
    id: 'kanso-dining-table',
    name: 'Kanso Dining Table',
    category: 'Tables',
    price: 'Rp 12.400.000',
    dimensions: '200 × 95 × 75 cm',
    leadTime: '3–4 weeks',
    badge: 'New',
    image: './assets/prod-kanso-dining-table.webp',
    alt: 'Minimalist rectangular solid natural oak dining table with clean joinery',
    description: 'Six-to-eight seat dining table showcasing continuous oak grain and traditional mortise-and-tenon joinery.',
    swatches: [
      { name: 'Natural Oak', hex: '#C9A982' },
      { name: 'Ash Wood', hex: '#DDD1BD' }
    ]
  },
  {
    id: 'scandi-sideboard',
    name: 'Scandi Oak Sideboard',
    category: 'Storage',
    price: 'Rp 8.900.000',
    dimensions: '160 × 45 × 72 cm',
    leadTime: '3–4 weeks',
    badge: '',
    image: './assets/prod-scandi-sideboard.webp',
    alt: 'Natural oak three-door sideboard cabinet with flush handleless doors',
    description: 'Three-door credenza with soft-close concealed hinges, adjustable interior shelving, and cable routing.',
    swatches: [
      { name: 'Natural Oak', hex: '#C9A982' },
      { name: 'Smoked Walnut', hex: '#5C4030' }
    ]
  },
  {
    id: 'aurelia-floor-lamp',
    name: 'Aurelia Dome Floor Lamp',
    category: 'Lighting',
    price: 'Rp 2.650.000',
    dimensions: '38 × 38 × 152 cm',
    leadTime: '1–2 weeks',
    badge: '',
    image: './assets/prod-aurelia-floor-lamp.webp',
    alt: 'Minimalist standing floor lamp with matte chalk dome shade and brushed brass stem',
    description: 'Spun aluminum dome diffuser casting warm downward ambient light, paired with a slender brushed brass stem.',
    swatches: [
      { name: 'Matte Chalk', hex: '#E9E6DF' },
      { name: 'Brushed Brass', hex: '#B89B5E' }
    ]
  }
];

const state = {
  category: 'All',
  query: '',
  selectedSwatch: {},
  activeProductId: null,
  mobileExpanded: false
};

const MOBILE_INITIAL_LIMIT = 4;
const mobileMediaQuery = window.matchMedia('(max-width: 639px)');

PRODUCTS.forEach((product) => {
  state.selectedSwatch[product.id] = 0;
});

const catalogGrid = document.getElementById('catalog-grid');
const catalogCount = document.getElementById('catalog-count');
const catalogEmpty = document.getElementById('catalog-empty');
const catalogMoreWrap = document.getElementById('catalog-more-wrap');
const catalogMoreBtn = document.getElementById('catalog-more-btn');
const searchInput = document.getElementById('catalog-search');
const resetFilterBtn = document.getElementById('reset-filter-btn');
const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
const categoryJumpTriggers = Array.from(document.querySelectorAll('[data-category-jump]'));

const productDialog = document.getElementById('product-dialog');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalImg = document.getElementById('modal-img');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalDesc = document.getElementById('modal-desc');
const modalDimensions = document.getElementById('modal-dimensions');
const modalFinish = document.getElementById('modal-finish');
const modalLead = document.getElementById('modal-lead');
const modalSwatches = document.getElementById('modal-swatches');
const modalQuoteBtn = document.getElementById('modal-quote-btn');

const mobileDrawer = document.getElementById('mobile-drawer');
const openDrawerBtn = document.getElementById('open-drawer-btn');
const closeDrawerBtn = document.getElementById('close-drawer-btn');
const drawerLinks = Array.from(document.querySelectorAll('.drawer-link'));

const showroomForm = document.getElementById('showroom-form');
const inquiryName = document.getElementById('inquiry-name');
const inquiryEmail = document.getElementById('inquiry-email');
const inquiryCategory = document.getElementById('inquiry-category');
const inquiryMessage = document.getElementById('inquiry-message');
const errorName = document.getElementById('error-name');
const errorEmail = document.getElementById('error-email');
const formFeedback = document.getElementById('form-feedback');

function matchesFilters(product) {
  const categoryOk = state.category === 'All' || product.category === state.category;
  if (!categoryOk) return false;

  const q = state.query.toLowerCase().trim();
  if (!q) return true;

  const haystack = [
    product.name,
    product.category,
    product.description,
    product.swatches.map((s) => s.name).join(' ')
  ].join(' ').toLowerCase();

  return haystack.includes(q);
}

function createProductCard(product) {
  const article = document.createElement('article');
  article.className = 'product-card';

  const mediaBtn = document.createElement('button');
  mediaBtn.type = 'button';
  mediaBtn.className = 'product-media-btn';
  mediaBtn.setAttribute('aria-label', 'View details for ' + product.name);
  mediaBtn.addEventListener('click', () => openProductModal(product.id));

  const img = document.createElement('img');
  img.src = product.image;
  img.alt = product.alt;
  img.width = 800;
  img.height = 640;
  img.loading = 'lazy';
  img.decoding = 'async';
  mediaBtn.appendChild(img);

  if (product.badge) {
    const badge = document.createElement('span');
    badge.className = 'product-badge';
    badge.textContent = product.badge;
    mediaBtn.appendChild(badge);
  }

  const titleBtn = document.createElement('button');
  titleBtn.type = 'button';
  titleBtn.className = 'product-title-btn';
  titleBtn.textContent = product.name;
  titleBtn.addEventListener('click', () => openProductModal(product.id));

  const meta = document.createElement('p');
  meta.className = 'product-meta';
  meta.textContent = product.price + ' · ' + product.dimensions;

  const swatchRow = document.createElement('div');
  swatchRow.className = 'swatch-row';

  const swatchList = document.createElement('div');
  swatchList.className = 'swatch-list';
  swatchList.setAttribute('role', 'group');
  swatchList.setAttribute('aria-label', product.name + ' finishes');

  const swatchLabel = document.createElement('span');
  swatchLabel.className = 'swatch-label';
  const activeIdx = state.selectedSwatch[product.id] || 0;
  swatchLabel.textContent = product.swatches[activeIdx].name;

  product.swatches.forEach((swatch, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-btn';
    btn.setAttribute('aria-label', 'Select ' + swatch.name);
    btn.setAttribute('aria-pressed', index === activeIdx ? 'true' : 'false');

    const dot = document.createElement('span');
    dot.className = 'swatch-dot';
    dot.style.backgroundColor = swatch.hex;
    btn.appendChild(dot);

    btn.addEventListener('click', () => {
      state.selectedSwatch[product.id] = index;
      swatchLabel.textContent = swatch.name;
      Array.from(swatchList.children).forEach((child, idx) => {
        child.setAttribute('aria-pressed', idx === index ? 'true' : 'false');
      });
    });

    swatchList.appendChild(btn);
  });

  swatchRow.appendChild(swatchList);
  swatchRow.appendChild(swatchLabel);

  article.appendChild(mediaBtn);
  article.appendChild(titleBtn);
  article.appendChild(meta);
  article.appendChild(swatchRow);

  return article;
}

function renderCatalog() {
  const filtered = PRODUCTS.filter(matchesFilters);
  const shouldClampMobile =
    mobileMediaQuery.matches &&
    !state.mobileExpanded &&
    filtered.length > MOBILE_INITIAL_LIMIT;
  const visibleItems = shouldClampMobile
    ? filtered.slice(0, MOBILE_INITIAL_LIMIT)
    : filtered;

  catalogGrid.replaceChildren();

  visibleItems.forEach((product) => {
    catalogGrid.appendChild(createProductCard(product));
  });

  const label = filtered.length === 1 ? 'piece' : 'pieces';
  catalogCount.textContent = 'Showing ' + visibleItems.length + ' of ' + filtered.length + ' ' + label;
  catalogEmpty.hidden = filtered.length > 0;

  if (catalogMoreWrap && catalogMoreBtn) {
    catalogMoreWrap.hidden = !shouldClampMobile;
    if (shouldClampMobile) {
      catalogMoreBtn.textContent = 'Show all';
    }
  }
}

function setActiveCategory(category) {
  state.category = category;
  state.mobileExpanded = false;
  filterPills.forEach((pill) => {
    const active = pill.dataset.filter === category;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  renderCatalog();
}

function renderModalSwatches(product) {
  modalSwatches.replaceChildren();
  const activeIdx = state.selectedSwatch[product.id] || 0;

  product.swatches.forEach((swatch, index) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'modal-swatch-chip';
    chip.setAttribute('aria-pressed', index === activeIdx ? 'true' : 'false');

    const dot = document.createElement('span');
    dot.className = 'swatch-dot';
    dot.style.backgroundColor = swatch.hex;

    const text = document.createElement('span');
    text.textContent = swatch.name;

    chip.appendChild(dot);
    chip.appendChild(text);

    chip.addEventListener('click', () => {
      state.selectedSwatch[product.id] = index;
      modalFinish.textContent = swatch.name;
      renderModalSwatches(product);
      renderCatalog();
    });

    modalSwatches.appendChild(chip);
  });
}

function openProductModal(productId) {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) return;

  state.activeProductId = productId;
  const swatch = product.swatches[state.selectedSwatch[product.id] || 0];

  modalImg.src = product.image;
  modalImg.alt = product.alt;
  modalCategory.textContent = product.category + ' · Made to Order';
  modalTitle.textContent = product.name;
  modalPrice.textContent = 'Est. ' + product.price;
  modalDesc.textContent = product.description;
  modalDimensions.textContent = product.dimensions;
  modalFinish.textContent = swatch.name;
  modalLead.textContent = product.leadTime;

  renderModalSwatches(product);
  productDialog.showModal();
}

/* Light-dismiss fallback for browsers without native closedby="any" (Safari) */
function bindDialogLightDismissFallback(dialog) {
  if ('closedBy' in HTMLDialogElement.prototype) return;

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) {
      dialog.close();
    }
  });
}

bindDialogLightDismissFallback(productDialog);
bindDialogLightDismissFallback(mobileDrawer);

/* Event Listeners */
filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    setActiveCategory(pill.dataset.filter || 'All');
  });
});

categoryJumpTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const cat = trigger.dataset.categoryJump || 'All';
    setActiveCategory(cat);
    const catalogSection = document.getElementById('catalog');
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

searchInput.addEventListener('input', (event) => {
  state.query = event.target.value;
  state.mobileExpanded = false;
  renderCatalog();
});

if (catalogMoreBtn) {
  catalogMoreBtn.addEventListener('click', () => {
    state.mobileExpanded = true;
    renderCatalog();
  });
}

mobileMediaQuery.addEventListener('change', () => {
  renderCatalog();
});

resetFilterBtn.addEventListener('click', () => {
  state.query = '';
  searchInput.value = '';
  setActiveCategory('All');
  searchInput.focus();
});

closeModalBtn.addEventListener('click', () => productDialog.close());

modalQuoteBtn.addEventListener('click', () => {
  const product = PRODUCTS.find((item) => item.id === state.activeProductId);
  if (product) {
    const swatch = product.swatches[state.selectedSwatch[product.id] || 0];
    inquiryCategory.value = product.category;
    inquiryMessage.value =
      'Hello Nara Living, I would like to request a quote for the ' +
      product.name +
      ' in ' +
      swatch.name +
      ' (' +
      product.dimensions +
      ').';
  }
  productDialog.close();
  const showroomSection = document.getElementById('showroom');
  if (showroomSection) {
    showroomSection.scrollIntoView({ behavior: 'smooth' });
  }
  inquiryName.focus();
});

openDrawerBtn.addEventListener('click', () => {
  mobileDrawer.showModal();
  openDrawerBtn.setAttribute('aria-expanded', 'true');
});

closeDrawerBtn.addEventListener('click', () => mobileDrawer.close());

mobileDrawer.addEventListener('close', () => {
  openDrawerBtn.setAttribute('aria-expanded', 'false');
});

drawerLinks.forEach((link) => {
  link.addEventListener('click', () => mobileDrawer.close());
});

/* Showroom Inquiry Form Validation (HTML5 native, zero RegEx) */
function clearFieldError(inputEl, errorEl) {
  inputEl.classList.remove('is-invalid');
  errorEl.textContent = '';
}

inquiryName.addEventListener('input', () => clearFieldError(inquiryName, errorName));
inquiryEmail.addEventListener('input', () => clearFieldError(inquiryEmail, errorEmail));

showroomForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formFeedback.textContent = '';
  let valid = true;

  const trimmedName = inquiryName.value.trim();
  if (trimmedName.length < 2) {
    inquiryName.classList.add('is-invalid');
    errorName.textContent = 'Please enter your name (at least 2 characters).';
    valid = false;
  } else {
    clearFieldError(inquiryName, errorName);
  }

  const trimmedEmail = inquiryEmail.value.trim();
  if (!inquiryEmail.checkValidity() || !trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
    inquiryEmail.classList.add('is-invalid');
    errorEmail.textContent = 'Please enter a valid email address.';
    valid = false;
  } else {
    clearFieldError(inquiryEmail, errorEmail);
  }

  if (!valid) return;

  formFeedback.textContent =
    'Thank you, ' + trimmedName + '. Your showroom inquiry has been recorded—our studio will reply within one business day.';
  showroomForm.reset();
});

/* One-shot Scroll Reveal */
const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
}

setActiveCategory('All');
