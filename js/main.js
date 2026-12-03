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
     5. Bootstrap Form Validation & Instant Submission Feedback
     ------------------------------------------------------------------------ */
  const setupValidatedForm = (formId, alertId) => {
    const form = document.getElementById(formId);
    const alertBox = document.getElementById(alertId);
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }

      form.classList.remove("was-validated");
      form.reset();

      if (alertBox) {
        alertBox.classList.remove("d-none");
        setTimeout(() => {
          alertBox.classList.add("d-none");
        }, 6000);
      }
    });
  };

  setupValidatedForm("contactForm", "contactSuccessAlert");
  setupValidatedForm("modalConsultForm", "modalSuccessAlert");
});
