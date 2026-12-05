/* ==========================================================================
   Mega Structure and Engineering Works — Main Script
   --------------------------------------------------------------------------
   Modules (all run on DOMContentLoaded):
     1. applyConfig     – fills phone / WhatsApp / email / address / socials from config.js
     2. injectSchema    – adds LocalBusiness JSON-LD structured data for Google
     3. initMedia       – swaps missing images for styled placeholders
     4. initHeader      – sticky header, mobile menu, back-to-top
     5. initActiveNav   – highlights the menu item of the section in view
     6. initReveal      – scroll-reveal animations
     7. initProjects    – portfolio gallery, filters and lightbox
     8. initEnquiry     – "Request a Quote" buttons preselect a service
     9. initForm        – validation + submission (WhatsApp or form endpoint)
   No external libraries.
   ========================================================================== */
(function () {
  'use strict';

  const CFG = window.SITE_CONFIG || {};
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Helpers ---------- */
  const escapeHtml = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const digits = (s) => String(s || '').replace(/\D/g, '');
  const isPlaceholderNumber = (s) => /0{6,}/.test(digits(s));

  const telHref = () => 'tel:' + String(CFG.phone || '').replace(/[^\d+]/g, '');
  const waHref = (msg) => 'https://wa.me/' + digits(CFG.whatsapp) + '?text=' + encodeURIComponent(msg || CFG.whatsappMessage || '');
  const mapQuery = () => CFG.mapQuery || fullAddress();
  const directionsHref = () => CFG.mapsProfileUrl || 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(mapQuery());

  function fullAddress() {
    const a = CFG.address || {};
    const statePin = [a.state, a.postalCode].filter(Boolean).join(' – ');
    return [a.line1, a.landmark, a.city, a.district, statePin].filter(Boolean).join(', ');
  }

  /* ======================================================================
     1. APPLY CONFIG
     data-href="tel|whatsapp|mailto|directions"  → sets the link
     data-text="phone|email|hours|addressFull|businessName|year" → sets text
     data-optional="email|hours"  → hidden when that config value is empty
     data-social="facebook|..."   → hidden when that URL is empty
     ====================================================================== */
  function applyConfig() {
    const texts = {
      phone: CFG.phoneDisplay,
      email: CFG.email,
      hours: CFG.hours,
      addressFull: fullAddress(),
      businessName: CFG.businessName,
      year: String(new Date().getFullYear())
    };

    $$('[data-text]').forEach((el) => {
      const value = texts[el.dataset.text];
      if (value) el.textContent = value;
    });

    $$('[data-href]').forEach((el) => {
      switch (el.dataset.href) {
        case 'tel': el.href = telHref(); break;
        case 'mailto': if (CFG.email) el.href = 'mailto:' + CFG.email; break;
        case 'directions': el.href = directionsHref(); break;
        case 'whatsapp': {
          const service = el.dataset.waService;
          const msg = service
            ? `Hello ${CFG.businessName}, I would like a quotation for: ${service}.`
            : CFG.whatsappMessage;
          el.href = waHref(msg);
          break;
        }
      }
    });

    $$('[data-optional]').forEach((el) => {
      if (!CFG[el.dataset.optional]) el.classList.add('is-hidden-opt');
    });

    const social = CFG.social || {};
    $$('[data-social]').forEach((a) => {
      const url = social[a.dataset.social];
      if (url) a.href = url;
      else (a.closest('li') || a).remove();
    });

    // Map embed (iframe src is already set in HTML; override if config differs)
    const map = $('#mapFrame');
    if (map) {
      const src = CFG.mapEmbedUrl || 'https://maps.google.com/maps?q=' + encodeURIComponent(mapQuery()) + '&z=16&output=embed';
      if (map.getAttribute('src') !== src) map.src = src;
    }

    // Service options in the enquiry form
    const select = $('#service');
    if (select && Array.isArray(CFG.services)) {
      CFG.services.forEach((s) => select.add(new Option(s, s)));
      select.add(new Option('Other / Not sure', 'Other / Not sure'));
    }

    if (CFG.formEndpoint) {
      const note = $('#formNote');
      if (note) note.textContent = 'We will get back to you on the phone number you provide.';
    }

    if (isPlaceholderNumber(CFG.phone) || isPlaceholderNumber(CFG.whatsapp)) {
      console.warn('[Site config] Phone / WhatsApp numbers are still placeholders. Update js/config.js before publishing.');
    }
  }

  /* ======================================================================
     2. STRUCTURED DATA (JSON-LD) — only verified details from config.js
     ====================================================================== */
  function injectSchema() {
    const a = CFG.address || {};
    const site = (CFG.website || '').replace(/\/$/, '');
    const sameAs = Object.values(CFG.social || {}).filter((u) => u && !/your-/.test(u));

    const data = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': site + '/#business',
      name: CFG.businessName,
      description: CFG.description,
      url: site + '/',
      image: site + '/assets/images/og-image.jpg',
      address: {
        '@type': 'PostalAddress',
        streetAddress: [a.line1, a.landmark].filter(Boolean).join(', '),
        addressLocality: a.city,
        addressRegion: a.state,
        postalCode: a.postalCode,
        addressCountry: a.countryCode || 'IN'
      },
      areaServed: (CFG.areaServed || []).map((name) => ({ '@type': 'Place', name })),
      hasMap: CFG.mapsProfileUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapQuery()),
      knowsAbout: CFG.services,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Metal Fabrication Services',
        itemListElement: (CFG.services || []).map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }))
      }
    };
    if (!isPlaceholderNumber(CFG.phone)) data.telephone = CFG.phone;
    if (CFG.email) data.email = CFG.email;
    if (sameAs.length) data.sameAs = sameAs;

    addJsonLd(data);

    // FAQPage schema, built from the FAQ section so it always matches the page
    const faqs = $$('.faq-item').map((item) => ({
      '@type': 'Question',
      name: $('summary', item).textContent.trim(),
      acceptedAnswer: { '@type': 'Answer', text: $('p', item).textContent.trim() }
    }));
    if (faqs.length) addJsonLd({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs });
  }

  function addJsonLd(obj) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(obj);
    document.head.appendChild(script);
  }

  /* ======================================================================
     3. IMAGE PLACEHOLDERS
     Each <figure class="media" data-icon="..." data-label="..."> holds an <img>.
     If the image file is missing, a styled placeholder is shown instead, so
     the site looks finished until real photographs are added.
     ====================================================================== */
  function makePlaceholder(media, img) {
    if (media.classList.contains('is-placeholder')) return;
    const label = media.dataset.label || (img && img.alt) || '';
    media.classList.add('is-placeholder');
    if (img) img.remove();
    const ph = document.createElement('div');
    ph.className = 'ph';
    ph.setAttribute('role', 'img');
    ph.setAttribute('aria-label', label);
    ph.innerHTML =
      `<svg class="ph-icon" aria-hidden="true"><use href="#i-${escapeHtml(media.dataset.icon || 'custom')}"></use></svg>` +
      (label ? `<span class="ph-label">${escapeHtml(label)}</span>` : '');
    media.appendChild(ph);
  }

  function initMedia(root = document) {
    $$('.media', root).forEach((media) => {
      const img = $('img', media);
      if (!img) return makePlaceholder(media);
      if (img.complete) {
        if (!img.naturalWidth) makePlaceholder(media, img);
      } else {
        img.addEventListener('error', () => makePlaceholder(media, img), { once: true });
      }
    });
  }

  /* ======================================================================
     4. HEADER, MOBILE MENU, BACK-TO-TOP
     ====================================================================== */
  function initHeader() {
    const header = $('.site-header');
    const toggle = $('.nav-toggle');
    const nav = $('#primary-nav');
    const toTop = $('.to-top');

    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 20);
      if (toTop) toTop.classList.toggle('is-visible', y > 700);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    const setOpen = (open) => {
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      $('.sr-only', toggle).textContent = open ? 'Close menu' : 'Open menu';
    };
    toggle.addEventListener('click', () => setOpen(!document.body.classList.contains('nav-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) { setOpen(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 1081px)').addEventListener('change', (mq) => { if (mq.matches) setOpen(false); });

    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  }

  /* ======================================================================
     5. ACTIVE NAV LINK
     ====================================================================== */
  function initActiveNav() {
    const links = $$('.nav-link');
    if (!('IntersectionObserver' in window) || !links.length) return;
    const map = new Map(links.map((l) => [l.getAttribute('href').slice(1), l]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
        const link = map.get(entry.target.id);
        if (link) { link.classList.add('is-active'); link.setAttribute('aria-current', 'location'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ======================================================================
     6. SCROLL REVEAL
     ====================================================================== */
  let revealObserver = null;
  function observeReveal(root = document) {
    const items = $$('.reveal:not(.is-visible)', root);
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    items.forEach((el) => revealObserver.observe(el));
  }

  /* ======================================================================
     7. PROJECT GALLERY, FILTERS & LIGHTBOX
     ====================================================================== */
  function initProjects() {
    const grid = $('#projectGrid');
    const filters = $('#projectFilters');
    if (!grid || !filters) return;

    const cats = CFG.projectCategories || {};
    const projects = CFG.projects || [];

    // Filters: "All" + every category that has at least one project
    const used = Object.keys(cats).filter((key) => projects.some((p) => p.category === key));
    filters.innerHTML = [['all', 'All Projects'], ...used.map((k) => [k, cats[k].label])]
      .map(([key, label], i) => `<button type="button" class="filter-btn" data-filter="${key}" aria-pressed="${i === 0}">${escapeHtml(label)}</button>`)
      .join('');

    // Gallery items
    grid.innerHTML = projects.map((p, i) => {
      const cat = cats[p.category] || { label: '', icon: 'custom' };
      const size = p.size === 'wide' ? ' is-wide' : p.size === 'tall' ? ' is-tall' : '';
      return `<li class="project reveal${size}" data-cat="${escapeHtml(p.category)}" style="--d:${(i % 4) * 0.07}s">
        <button type="button" class="project-btn" data-title="${escapeHtml(p.title)}" data-cat-label="${escapeHtml(cat.label)}" aria-label="View larger: ${escapeHtml(p.title)}">
          <figure class="media" data-icon="${escapeHtml(cat.icon)}" data-label="${escapeHtml(cat.label)}">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt || p.title)}" loading="lazy" decoding="async" width="800" height="600">
          </figure>
          <span class="project-info"><span class="project-cat">${escapeHtml(cat.label)}</span><span class="project-title">${escapeHtml(p.title)}</span></span>
          <span class="project-zoom" aria-hidden="true"><svg class="icon"><use href="#i-zoom"></use></svg></span>
        </button>
      </li>`;
    }).join('');

    initMedia(grid);
    observeReveal(grid);

    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      const key = btn.dataset.filter;
      $$('.filter-btn', filters).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      $$('.project', grid).forEach((item) => {
        const show = key === 'all' || item.dataset.cat === key;
        item.classList.toggle('is-hidden', !show);
        item.classList.remove('is-entering');
        if (show) { item.classList.add('is-visible'); void item.offsetWidth; item.classList.add('is-entering'); }
      });
    });

    initLightbox(grid);
  }

  function initLightbox(grid) {
    const dlg = $('#lightbox');
    if (!dlg || typeof dlg.showModal !== 'function') return;
    const box = $('#lbMedia');
    let list = [];
    let index = 0;
    let lastFocus = null;

    const visibleButtons = () => $$('.project:not(.is-hidden) .project-btn', grid);

    function show(i) {
      list = visibleButtons();
      if (!list.length) return;
      index = (i + list.length) % list.length;
      const btn = list[index];
      const clone = $('.media', btn).cloneNode(true);
      const img = $('img', clone);
      if (img) img.loading = 'eager';
      box.replaceChildren(clone);
      initMedia(box);
      $('#lbTitle').textContent = btn.dataset.title;
      $('#lbCat').textContent = btn.dataset.catLabel;
      $('#lbCount').textContent = `${index + 1} / ${list.length}`;
    }

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.project-btn');
      if (!btn) return;
      lastFocus = btn;
      show(visibleButtons().indexOf(btn));
      dlg.showModal();
      document.body.style.overflow = 'hidden';
    });

    $('.lb-prev', dlg).addEventListener('click', () => show(index - 1));
    $('.lb-next', dlg).addEventListener('click', () => show(index + 1));
    $('.lb-close', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // backdrop click
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
    dlg.addEventListener('close', () => {
      document.body.style.overflow = '';
      box.replaceChildren();
      if (lastFocus) lastFocus.focus();
    });
  }

  /* ======================================================================
     8. "REQUEST A QUOTE" BUTTONS → preselect the service in the form
     ====================================================================== */
  function initEnquiry() {
    const select = $('#service');
    if (!select) return;
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-enquire]');
      if (!btn) return;
      const value = btn.dataset.enquire;
      if ([...select.options].some((o) => o.value === value)) {
        select.value = value;
        clearError(select);
      }
      setTimeout(() => $('#name').focus({ preventScroll: true }), reduceMotion ? 0 : 700);
    });
  }

  /* ======================================================================
     9. ENQUIRY FORM: validation + submission
     ====================================================================== */
  const rules = {
    name: (v) => (v.trim().length < 2 ? 'Please enter your name.' : !/^[\p{L} .'-]+$/u.test(v.trim()) ? 'Please use letters only.' : ''),
    phone: (v) => {
      const n = v.replace(/[\s\-()]/g, '');
      if (!n) return 'Please enter your phone number.';
      return /^(\+?91|0)?[6-9]\d{9}$/.test(n) ? '' : 'Please enter a valid 10-digit mobile number.';
    },
    service: (v) => (v ? '' : 'Please select the service you need.'),
    message: (v) => (v.trim().length < 10 ? 'Please describe your project in a little more detail.' : '')
  };

  function setError(field, msg) {
    const err = document.getElementById(field.id + '-error');
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg;
  }
  function clearError(field) { setError(field, ''); }

  function validateField(field) {
    const rule = rules[field.name];
    if (!rule) return true;
    const msg = rule(field.value);
    setError(field, msg);
    return !msg;
  }

  function buildMessage(d) {
    return [
      `*New Enquiry – ${CFG.businessName}*`,
      '',
      `*Name:* ${d.name}`,
      `*Phone:* ${d.phone}`,
      `*Service:* ${d.service}`,
      d.location ? `*Location:* ${d.location}` : null,
      d.siteVisit ? '*Site visit / measurement requested:* Yes' : null,
      '',
      '*Project details:*',
      d.message
    ].filter((line) => line !== null).join('\n');
  }

  function initForm() {
    const form = $('#enquiryForm');
    if (!form) return;
    const status = $('#formStatus');
    const submitBtn = $('#submitBtn');
    const fields = ['name', 'phone', 'service', 'message'].map((n) => form.elements[n]);
    let attempted = false;

    fields.forEach((f) => {
      f.addEventListener('blur', () => { if (attempted || f.value) validateField(f); });
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') validateField(f); });
      f.addEventListener('change', () => { if (attempted) validateField(f); });
    });

    const showStatus = (type, html) => {
      status.className = 'form-status is-' + type;
      status.innerHTML = html;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      attempted = true;
      status.className = 'form-status';

      const invalid = fields.filter((f) => !validateField(f));
      if (invalid.length) { invalid[0].focus(); return; }
      if (form.elements.website.value) return; // honeypot filled → bot

      const data = {
        name: form.elements.name.value.trim(),
        phone: form.elements.phone.value.trim(),
        service: form.elements.service.value,
        location: form.elements.location.value.trim(),
        message: form.elements.message.value.trim(),
        siteVisit: form.elements.siteVisit.checked
      };
      const fallback = `You can also call us at <a href="${telHref()}">${escapeHtml(CFG.phoneDisplay)}</a>.`;

      // Option A: send to a form service (e.g. Formspree) if configured
      if (CFG.formEndpoint) {
        submitBtn.disabled = true;
        $('.btn-label', submitBtn).textContent = 'Sending…';
        try {
          const res = await fetch(CFG.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ ...data, siteVisit: data.siteVisit ? 'Yes' : 'No', _subject: `New enquiry: ${data.service}` })
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          showStatus('success', `<strong>Thank you, ${escapeHtml(data.name)}!</strong> Your enquiry has been received. We will contact you shortly.`);
          form.reset();
          attempted = false;
        } catch (err) {
          showStatus('error', `Sorry, your enquiry could not be sent. Please <a href="${waHref(buildMessage(data))}" target="_blank" rel="noopener">send it on WhatsApp</a> instead. ${fallback}`);
        } finally {
          submitBtn.disabled = false;
          $('.btn-label', submitBtn).textContent = 'Send Enquiry';
        }
        return;
      }

      // Option B (default): open WhatsApp with the enquiry pre-filled
      const url = waHref(buildMessage(data));
      window.open(url, '_blank', 'noopener');
      showStatus('success', `<strong>Thank you, ${escapeHtml(data.name)}!</strong> WhatsApp has opened with your enquiry. Just press send. If it didn't open, <a href="${url}" target="_blank" rel="noopener">tap here</a>. ${fallback}`);
      form.reset();
      attempted = false;
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    applyConfig();
    injectSchema();
    initMedia();
    initHeader();
    initActiveNav();
    initProjects();
    observeReveal();
    initEnquiry();
    initForm();
  });
})();
