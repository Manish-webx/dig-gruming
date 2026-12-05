/* ==========================================================================
   Digital Gruming — Interactive Behaviour & Bootstrap Enhancements
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("mainNavbar");
  const navCollapseEl = document.getElementById("navbarNav");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const currentYearEl = document.getElementById("currentYear");

  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     1. Navbar scroll state & Back-to-Top visibility
     ------------------------------------------------------------------------ */
  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 36);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("show", scrollY > 420);
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     2. Auto-close mobile navbar when clicking a link (except dropdown toggle)
     ------------------------------------------------------------------------ */
  if (navCollapseEl && window.bootstrap) {
    const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl, {
      toggle: false,
    });

    navCollapseEl.querySelectorAll("a.nav-link:not(.dropdown-toggle), a.dropdown-item").forEach((link) => {
      link.addEventListener("click", () => {
        if (navCollapseEl.classList.contains("show")) {
          collapseInstance.hide();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Service Detail Modal ("Learn More ->" & Dropdown/Footer Service Links)
     ------------------------------------------------------------------------ */
  const serviceCatalog = {
    "google-ads": {
      title: "Google Ads",
      description:
        "Capture active property buyers searching for configurations, localities, and builder projects with high-intent Search, Display, and YouTube campaigns.",
      bullets: [
        "Hyper-local Search & Map Pack keyword bidding for high-intent buyers",
        "Dedicated project landing pages with OTP-verified enquiry forms",
        "Negative-keyword shielding to eliminate rental & broker junk clicks",
        "Real-time conversion tracking synced directly to your sales CRM",
      ],
    },
    "meta-ads": {
      title: "Meta Ads",
      description:
        "Scale residential & commercial launches across Facebook and Instagram using architectural reels, carousel walkthroughs, and intent-filtered lead forms.",
      bullets: [
        "Income-bracket, micro-market, and NRI investor audience targeting",
        "Scroll-stopping elevation reels, floor-plan carousels & offer creatives",
        "Multi-step lead qualification questions to verify buyer budget",
        "Automated WhatsApp instant brochure delivery under 15 seconds",
      ],
    },
    smo: {
      title: "Social Media Optimization",
      description:
        "Build enduring builder authority and buyer trust across Facebook, Instagram, LinkedIn, and YouTube with cohesive property storytelling.",
      bullets: [
        "Consistent luxury grid aesthetics, construction progress & site reels",
        "Executive positioning for developer leadership on LinkedIn",
        "YouTube walkthrough optimization & local search discovery",
        "Community engagement & reputation management for active projects",
      ],
    },
    "web-development": {
      title: "Web Development",
      description:
        "Custom, responsive real estate websites and project landing pages engineered for fast loading speeds, interactive property showcases, and maximum lead conversion.",
      bullets: [
        "Mobile-first developer & project microsites built with clean responsive UI",
        "Interactive floor plans, amenity galleries & brochure download flows",
        "OTP-verified enquiry forms synced directly with your sales CRM",
        "Core Web Vitals speed optimization to lower paid ad bounce rates",
      ],
    },
    seo: {
      title: "SEO",
      description:
        "Dominate organic Google Search and Map Pack results for high-intent locality and property-configuration searches—reducing long-term dependency on paid portals.",
      bullets: [
        "Hyper-local keyword & location landing page architecture",
        "Google Business Profile & Map Pack optimization for site galleries",
        "Technical SEO, schema markup & Core Web Vitals enhancements",
        "Monthly keyword ranking, organic traffic & enquiry attribution reports",
      ],
    },
  };

  const serviceModalEl = document.getElementById("serviceDetailModal");
  const serviceDetailTitle = document.getElementById("serviceDetailTitle");
  const serviceDetailDesc = document.getElementById("serviceDetailDesc");
  const serviceDetailList = document.getElementById("serviceDetailList");
  const serviceDetailCta = document.getElementById("serviceDetailCta");
  const projectTypeSelect = document.getElementById("contactProjectType");

  if (serviceModalEl && window.bootstrap) {
    const serviceModalInstance = bootstrap.Modal.getOrCreateInstance(serviceModalEl);

    const openServiceModal = (key) => {
      const data = serviceCatalog[key];
      if (!data) return;

      if (serviceDetailTitle) serviceDetailTitle.textContent = data.title;
      if (serviceDetailDesc) serviceDetailDesc.textContent = data.description;
      if (serviceDetailList) {
        serviceDetailList.innerHTML = data.bullets
          .map(
            (bullet) =>
              `<li class="d-flex align-items-start gap-2"><i class="bi bi-check-circle-fill text-gold mt-1"></i><span>${bullet}</span></li>`
          )
          .join("");
      }
      if (serviceDetailCta) {
        serviceDetailCta.dataset.selectedService = data.title;
      }

      serviceModalInstance.show();
    };

    document.querySelectorAll(".js-open-service-detail, [data-service-modal]").forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        const key = trigger.dataset.serviceKey || trigger.dataset.serviceModal;
        if (!key || !serviceCatalog[key]) return;
        event.preventDefault();
        openServiceModal(key);
      });
    });

    if (serviceDetailCta) {
      serviceDetailCta.addEventListener("click", () => {
        const chosenService = serviceDetailCta.dataset.selectedService;
        if (projectTypeSelect && chosenService) {
          const matchingOption = Array.from(projectTypeSelect.options).find(
            (opt) => opt.value === chosenService
          );
          if (matchingOption) {
            projectTypeSelect.value = chosenService;
          }
        }
        serviceModalInstance.hide();
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Animated KPI Counters in About Section
     ------------------------------------------------------------------------ */
  const counters = document.querySelectorAll("[data-counter]");
  const animateCounter = (el) => {
    const target = Number(el.dataset.counter) || 0;
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = `${value}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  if (counters.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((counter) => observer.observe(counter));
  } else {
    counters.forEach((counter) => {
      counter.textContent = `${counter.dataset.counter}${counter.dataset.suffix || ""}`;
    });
  }

  /* ------------------------------------------------------------------------
     5. Live Input Sanitization & Bootstrap Form Validation
     ------------------------------------------------------------------------ */
  const validateAlphaInput = (input) => {
    const cleaned = input.value.replace(/[^A-Za-z\s]/g, "").replace(/^\s+/, "");
    if (cleaned !== input.value) {
      input.value = cleaned;
    }
    const trimmedLetters = input.value.replace(/\s+/g, "");
    if (input.value.trim().length === 0) {
      input.setCustomValidity("Name is required.");
    } else if (!/^[A-Za-z\s]+$/.test(input.value) || trimmedLetters.length < 2) {
      input.setCustomValidity("Please enter at least 2 alphabetic characters.");
    } else {
      input.setCustomValidity("");
    }
  };

  const validateDigitsInput = (input) => {
    const cleaned = input.value.replace(/\D/g, "").slice(0, 10);
    if (cleaned !== input.value) {
      input.value = cleaned;
    }
    if (input.value.length === 0) {
      input.setCustomValidity("Phone number is required.");
    } else if (!/^\d{10}$/.test(input.value)) {
      input.setCustomValidity("Phone number must be exactly 10 digits.");
    } else {
      input.setCustomValidity("");
    }
  };

  document.querySelectorAll('[data-validate="alpha"]').forEach((input) => {
    input.addEventListener("keydown", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
      if (!/^[A-Za-z\s]$/.test(event.key)) {
        event.preventDefault();
      }
    });
    input.addEventListener("input", () => validateAlphaInput(input));
  });

  document.querySelectorAll('[data-validate="digits"]').forEach((input) => {
    input.addEventListener("keydown", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
      if (!/^\d$/.test(event.key)) {
        event.preventDefault();
      }
    });
    input.addEventListener("input", () => validateDigitsInput(input));
  });

  const setupValidatedForm = (formId) => {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener("submit", (event) => {
      form.querySelectorAll('[data-validate="alpha"]').forEach(validateAlphaInput);
      form.querySelectorAll('[data-validate="digits"]').forEach(validateDigitsInput);

      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
        form.classList.add("was-validated");
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.innerHTML = 'Sending Enquiry... <span class="spinner-border spinner-border-sm ms-1" role="status" aria-hidden="true"></span>';
        setTimeout(() => {
          submitBtn.disabled = true;
        }, 0);
      }
    });
  };

  setupValidatedForm("contactForm");
  setupValidatedForm("modalConsultForm");

  /* ------------------------------------------------------------------------
     6. Pre-fill ?service= on contact-us & Personalize thank-you
     ------------------------------------------------------------------------ */
  const pageParams = new URLSearchParams(window.location.search);
  const contactProjectSelect = document.getElementById("contactProjectType");
  const queryService = pageParams.get("service")?.trim();

  if (contactProjectSelect && queryService) {
    const match = Array.from(contactProjectSelect.options).find(
      (opt) => opt.value === queryService
    );
    if (match) {
      contactProjectSelect.value = queryService;
    }
  }

  const thankYouHeading = document.getElementById("thankYouHeading");
  const thankYouServiceWrap = document.getElementById("thankYouServiceWrap");
  const thankYouServiceName = document.getElementById("thankYouServiceName");

  if (thankYouHeading) {
    const visitorName = pageParams.get("name")?.trim();
    const chosenService = queryService;

    if (visitorName) {
      thankYouHeading.textContent = `Thank You, ${visitorName}!`;
    }

    if (chosenService && thankYouServiceWrap && thankYouServiceName) {
      thankYouServiceName.textContent = chosenService;
      thankYouServiceWrap.classList.remove("d-none");
    }
  }
});
