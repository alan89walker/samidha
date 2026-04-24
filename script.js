document.addEventListener("DOMContentLoaded", () => {
  const galleryImages = [
    "img/WhatsApp Image 2026-04-13 at 11.02.14 AM (15).jpeg",
    "img/WhatsApp Image 2026-04-13 at 11.02.14 AM (16).jpeg",
    "img/WhatsApp Image 2026-04-13 at 11.02.14 AM (17).jpeg",
    "img/WhatsApp Image 2026-04-13 at 11.02.14 AM (18).jpeg",
    "img/WhatsApp Image 2026-04-13 at 11.02.14 AM (19).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM.jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (1).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (2).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (3).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (4).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (5).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (6).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (7).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (8).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (9).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (10).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (11).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (12).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.29 PM (13).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.30 PM.jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.30 PM (1).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.30 PM (2).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.30 PM (3).jpeg",
    "img/WhatsApp Image 2026-04-21 at 4.11.30 PM (4).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.00.57 PM.jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.00.57 PM (1).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.00.57 PM (2).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.00.57 PM (3).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.00.57 PM (4).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.00.57 PM (5).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.00.57 PM (6).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.00.57 PM (7).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.00.57 PM (8).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.00.57 PM (9).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.00.57 PM (10).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.04.45 PM.jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.04.45 PM (1).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.04.45 PM (2).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.04.45 PM (3).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.04.45 PM (4).jpeg",
    "img/WhatsApp Image 2026-04-24 at 2.04.46 PM.jpeg",
    "img/WhatsApp Image 2026-04-24 at 3.01.33 PM.jpeg",
    "img/WhatsApp Image 2026-04-24 at 3.01.33 PM (1).jpeg",
    "img/WhatsApp Image 2026-04-24 at 3.01.33 PM (2).jpeg",
    "img/WhatsApp Image 2026-04-24 at 3.01.34 PM.jpeg",
    "img/WhatsApp Image 2026-04-24 at 3.01.34 PM (1).jpeg"
  ];

  const header = document.getElementById("mainNav");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".site-nav");
  const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const galleryRails = document.getElementById("galleryRails");
  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  const toGalleryLabel = (path, index) => {
    const filename = path.split("/").pop() || `Image ${index + 1}`;
    const cleaned = filename
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]+/g, " ")
      .replace(/\s*\(\d+\)\s*/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (/sachin profile/i.test(cleaned)) {
      return `Founder portrait ${index + 1}`;
    }

    return cleaned ? `Samidha field image ${index + 1}` : `Gallery image ${index + 1}`;
  };

  const createGalleryCard = (path, index) => {
    const button = document.createElement("button");
    const image = document.createElement("img");
    const label = toGalleryLabel(path, index);

    button.type = "button";
    button.className = "gallery-card tilt-card";
    button.setAttribute("aria-label", `Open ${label}`);
    button.dataset.image = path;
    button.dataset.caption = label;

    image.src = path;
    image.alt = label;
    image.loading = "lazy";

    button.append(image);
    return button;
  };

  const buildGallery = () => {
    if (!galleryRails) return;

    const railCount = 2;
    const rails = Array.from({ length: railCount }, () => []);

    // Triple the source so each rail is always densely packed
    const sourceImages = [...galleryImages, ...galleryImages, ...galleryImages];

    sourceImages.forEach((path, index) => {
      rails[index % railCount].push(path);
    });

    rails.forEach((images, railIndex) => {
      const rail = document.createElement("div");
      const track = document.createElement("div");
      const trackImages = images.length > 0 ? images : galleryImages;

      rail.className = "gallery-rail";
      track.className = `gallery-track${railIndex % 2 === 1 ? " reverse" : ""}`;

      // Duplicate track for seamless infinite scroll
      [...trackImages, ...trackImages].forEach((path, imageIndex) => {
        track.append(createGalleryCard(path, imageIndex));
      });

      rail.append(track);
      galleryRails.append(rail);
    });

  };

  buildGallery();

  const revealItems = document.querySelectorAll(".reveal");
  const counterItems = document.querySelectorAll("[data-count]");
  const tiltCards = document.querySelectorAll(".tilt-card");
  const interactiveSurfaces = document.querySelectorAll(
    ".stat-card, .mini-card-panel, .accent-card, .community-card, .initiative-card, .impact-card, .story-card, .cta-form, .process-panel, .founder-visual-shell"
  );
  const storyCards = Array.from(document.querySelectorAll(".story-card"));
  const dotButtons = Array.from(document.querySelectorAll(".dot-button"));
  const form = document.getElementById("contactForm");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const syncHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  syncHeaderState();
  window.addEventListener("scroll", syncHeaderState, { passive: true });

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const closeNavMenu = () => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      const offset = header ? header.offsetHeight + 12 : 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
      closeNavMenu();
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealItems.forEach((item) => {
    if (prefersReducedMotion) {
      item.classList.add("in-view");
    } else {
      observer.observe(item);
    }
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const currentId = `#${entry.target.id}`;
        entry.target.classList.add("section-in-view");
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === currentId);
        });
      });
    },
    {
      threshold: 0.45,
      rootMargin: "-15% 0px -40% 0px",
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  const animateCounter = (element) => {
    const targetValue = Number(element.dataset.count || 0);
    const suffix = element.textContent.replace(/[0-9]/g, "") || "";
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(targetValue * eased);
      element.textContent = `${currentValue}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.target.dataset.done === "true") return;
        entry.target.dataset.done = "true";
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.6 }
  );

  counterItems.forEach((counter) => {
    if (prefersReducedMotion) {
      counter.textContent = `${counter.dataset.count}${counter.textContent.replace(/[0-9]/g, "")}`;
    } else {
      counterObserver.observe(counter);
    }
  });

  if (!prefersReducedMotion) {
    tiltCards.forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * 10;
        const rotateX = ((y / rect.height) - 0.5) * -10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        card.style.boxShadow = "0 26px 60px rgba(52, 34, 17, 0.16)";
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
        card.style.boxShadow = "";
      });
    });

    interactiveSurfaces.forEach((surface) => {
      surface.classList.add("interactive-surface");

      surface.addEventListener("mousemove", (event) => {
        const rect = surface.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        surface.style.setProperty("--mx", `${x}%`);
        surface.style.setProperty("--my", `${y}%`);
      });

      surface.addEventListener("mouseleave", () => {
        surface.style.removeProperty("--mx");
        surface.style.removeProperty("--my");
      });
    });
  }

  let activeStory = 0;
  let sliderTimer = null;

  const renderStory = (index) => {
    storyCards.forEach((card, cardIndex) => {
      card.classList.toggle("is-active", cardIndex === index);
    });
    dotButtons.forEach((button, buttonIndex) => {
      button.classList.toggle("is-active", buttonIndex === index);
    });
    activeStory = index;
  };

  const queueNextStory = () => {
    if (prefersReducedMotion || storyCards.length < 2) return;
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => {
      const nextIndex = (activeStory + 1) % storyCards.length;
      renderStory(nextIndex);
    }, 4200);
  };

  dotButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      renderStory(index);
      queueNextStory();
    });
  });

  renderStory(0);
  queueNextStory();

  const openLightbox = (path, caption) => {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lightboxImage.src = path;
    lightboxImage.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    lightboxImage.alt = "";
    lightboxCaption.textContent = "";
    document.body.style.overflow = "";
  };

  if (galleryRails) {
    galleryRails.addEventListener("click", (event) => {
      const card = event.target.closest(".gallery-card");
      if (!card) return;
      openLightbox(card.dataset.image, card.dataset.caption || "Gallery image");
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox?.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const button = form.querySelector("button[type='submit']");
      if (!button) return;

      const originalText = button.textContent;
      button.textContent = "Interest Sent";
      button.disabled = true;

      window.setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        form.reset();
      }, 2200);
    });
  }
});
