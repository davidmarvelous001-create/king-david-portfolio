/* ==========================================================================
   David Olufemi portfolio interactions
   ========================================================================== */
(function () {
  "use strict";

  const body = document.body;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Project data ---------- */
  const PROJECTS = {
    "black-friday": {
      title: "Black Friday Sales",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-black-friday.jpg",
      alt: "Velox Black Friday flyer with up to 20% off The Retreat, Marquis and Cadenza, priced beside gold wrapped gifts in a trolley",
      desc: "A Black Friday drop for a real estate price list. The discount leads, the three estate prices sit on one white card with the old figures struck through, and the offer window and deposit rule stay in view. Built to read at speed and still hold up when the feed stops moving.",
    },
    cadenza: {
      title: "Cadenza by Velox",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-cadenza-billboard.jpg",
      alt: "Cadenza by Velox billboard reading Your Family Deserves a Plot",
      desc: "A sales campaign for ₦20M plots off Obiri-Ikwere. The headline leads with family, the price is impossible to miss, and the C of O sits up front where it answers the objection. Enquiries rose 8% in the three weeks after launch.",
    },
    delight: {
      title: "Delight Hibiscus Drink",
      cat: "Branding / Packaging",
      year: "2026",
      img: "assets/img/work-delight-bottle.jpg",
      alt: "Delight hibiscus drink bottle with fruit and spices",
      desc: "A label that lets the product name do the talking. Red, green and white palette, hand drawn lettering and ingredient imagery that signals 'real' before you read a word. Brief to print ready in 24 hours.",
    },
    anticipate: {
      title: "Anticipate Buy Back",
      cat: "Advertising & Marketing / Real estate",
      year: "2025",
      img: "assets/img/work-anticipate.jpg",
      alt: "Anticipate buy back teaser with a purple draped form and the line We've got something exciting for you",
      desc: "A teaser that refuses to explain itself. A draped form, one line and a lockup with Landpay, built to make people ask what is underneath instead of scrolling past.",
    },
    harmony: {
      title: "Harmony Layout",
      cat: "Advertising & Marketing",
      year: "2025",
      img: "assets/img/work-harmony.jpg",
      alt: "Harmony Layout price drop flyer showing 460 square metres at ₦1.2M with a ₦250k initial deposit",
      desc: "A price drop treated as news. The new figure takes the top of the page, the old one is struck through by hand, and a landmark list answers the only question that matters: where is this land?",
    },
    bridge: {
      title: "Bridge Layout Phase 2",
      cat: "Advertising & Marketing",
      year: "2025",
      img: "assets/img/work-bridge.jpg",
      alt: "Bridge Layout Phase 2 flyer showing ₦1.5M plots with three and six month payment plans",
      desc: "The second phase of a layout launch, sold on terms rather than excitement. The price sits above three payment plans, and the deed and survey plan close the loop for a buyer who is already interested.",
    },
    "retreat-1": {
      title: "The Retreat Residences & Resort",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-retreat.jpg",
      alt: "The Retreat Residences and Resort flyer with green outline type and the estate gate render",
      desc: "The opening sheet for a resort style estate. Seven amenities run as icons above the gate render, and the green outline type carries the leisure promise before a single price appears.",
    },
    "retreat-annex": {
      title: "The Retreat Annex",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-retreat-annex.jpg",
      alt: "The Retreat Annex pre launch price sheet with 200, 250 and 460 square metre plots at Igwuruta",
      desc: "The Annex price sheet. Three plot sizes stack in the same order as the rest of the range, each with its price and the deposit underneath, so the entry point is the first thing a buyer sees.",
    },
    "retreat-enclave": {
      title: "The Retreat Enclave",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-retreat-enclave.jpg",
      alt: "The Retreat Enclave pre launch flyer for a four bedroom duplex unit at 9.2 million naira",
      desc: "One unit given the whole page. The four bedroom duplex price is set at poster scale, the amenities sit in a single row, and the Igwuruta address anchors the render.",
    },
    "retreat-evergreen": {
      title: "The Retreat Evergreen",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-retreat-evergreen.jpg",
      alt: "The Retreat Evergreen pre launch flyer for a three bedroom semi detached duplex",
      desc: "The smaller unit in the range, treated with the same weight as the flagship. Same grid, same price block, same green; only the product and the figure change.",
    },
    "retreat-november": {
      title: "The Retreat November Offer",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-retreat-november.jpg",
      alt: "The Retreat November flyer reading A place to love and live with your family, with 460 square metres at 9.2 million naira per plot",
      desc: "A family first flyer for the November offer. The headline sells the life, the plot size and price sit in a torn black block, and the unfinished gate render does the rest of the proof.",
    },
    "retreat-oasis": {
      title: "The Retreat Oasis",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-retreat-oasis.jpg",
      alt: "The Retreat Oasis pre launch flyer for a four bedroom fully detached duplex at 90 million naira",
      desc: "The top of the range. A fully detached four bedroom duplex gets the full page, with the price in the same green block as the rest of the set and the estate render carrying the scale.",
    },
    "retreat-peace": {
      title: "The Retreat Peace Seekers",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-retreat-peace.jpg",
      alt: "The Retreat Peace Seekers flyer with a miniature resort held in one hand and the line Your land of peace is here",
      desc: "An invitation rather than a listing. A miniature resort sits in an open hand, the line promises peace and the only call is to secure a plot, with no price competing for attention.",
    },
    "retreat-prelaunch": {
      title: "The Retreat Pre Launch",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-retreat-prelaunch.jpg",
      alt: "The Retreat pre launch price sheet with 200, 460 and 500 square metre plots at Igwuruta",
      desc: "The main pre launch sheet. Three plot sizes, three prices and three deposits, with the deed of conveyance and registered survey plan named before the render. The whole offer on one page.",
    },
    fwog: {
      title: "fwog on sol",
      cat: "Web3 / UI",
      year: "2024",
      img: "assets/img/work-fwog.jpg",
      alt: "fwog on sol Web3 website design",
      desc: "A playful, illustration led landing page for a Solana meme coin. Chunky type, cartoon characters and a tokenomics section that stays readable without killing the joke.",
    },
    "velox-vest": {
      title: "Velox Vest Co Ownership",
      cat: "Digital / Social campaign",
      year: "2026",
      img: "assets/img/work-carousel.jpg",
      alt: "Velox Vest co ownership social carousel",
      desc: "A social carousel system that explains fractional property ownership in plain language. Modular layouts, 3D props and a purple identity that stays consistent across 20+ posts.",
    },
    bora: {
      title: "BORA by Eneka",
      cat: "Advertising & Marketing",
      year: "2025",
      img: "assets/img/work-bora.jpg",
      alt: "BORA by Eneka new price alert flyer",
      desc: "A launch flyer for a serviced plot offer where the price is the headline. Big number, clear title, and a portrait that keeps the offer human instead of corporate.",
    },
    gardenia: {
      title: "Gardenia Pre Launch",
      cat: "Advertising & Marketing",
      year: "2025",
      img: "assets/img/work-gardenia.jpg",
      alt: "Gardenia pre launch offer flyer",
      desc: "A pre launch campaign that makes a land offer feel like an invitation, not a legal document. Green palette, balloons and a date led layout.",
    },
    luxe: {
      title: "LUXE Apartments",
      cat: "Advertising & Marketing",
      year: "2025",
      img: "assets/img/work-luxe.jpg",
      alt: "LUXE Apartments property flyer",
      desc: "A premium apartment listing that leads with lifestyle before specs. Clean white space, an architectural hero image and a clear price ladder.",
    },
    "luxe-payment": {
      title: "LUXE Payment Plan",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-luxe-payment.jpg",
      alt: "LUXE Residence flyer with one, two and three bedroom prices on gold scrolls beside the estate features",
      desc: "The LUXE offer for a buyer who needs the whole picture at once. Three unit prices on gold scrolls, the estate features on the left and the off plan note kept honest, so the flyer does the qualifying before a call.",
    },
    "luxe-ladder": {
      title: "LUXE Price Ladder",
      cat: "Advertising & Marketing / Real estate",
      year: "2026",
      img: "assets/img/work-luxe-ladder.jpg",
      alt: "LUXE Residence infographic with three unit prices, a 50% deposit and a six month payment plan over an aerial render",
      desc: "A second pass at the same three units, written as terms instead of a listing. The prices stack in one block, the 50% deposit and six month plan sit beside them, and the landmark list answers the location question without a map.",
    },
    "velox-billboard": {
      title: "Velox City Billboard",
      cat: "Advertising & Marketing / Real estate",
      year: "2025",
      img: "assets/img/work-velox-billboard.jpg",
      alt: "Velox city billboard reading You Can Own A Part Of The City",
      desc: "A city scale billboard that sells the idea of city ownership before the specs. One confident line, a clear location cue and a high contrast layout that still works at speed and distance.",
    },
    choco: {
      title: "Lovely Love Treats Chocolate Cake",
      cat: "Branding / Campaign",
      year: "2025",
      img: "assets/img/work-choco.jpg",
      alt: "Lovely Love Treats chocolate cake campaign",
      desc: "An appetite first campaign for Lovely Love Treats. Warm gold palette, oversized script and a chocolate pour that sells the first bite before you read the price.",
    },
    kaeru: {
      title: "KAERU",
      cat: "Web3 / UI",
      year: "2024",
      img: "assets/img/work-kaeru.jpg",
      alt: "KAERU Web3 website design",
      desc: "A dark, cinematic Web3 site for a frog themed token. Layered illustration, punchy section titles and a tokenomics flow that rewards scrolling.",
    },
    landpay: {
      title: "Landpay",
      cat: "Digital / Social",
      year: "2025",
      img: "assets/img/work-landpay.jpg",
      alt: "Landpay Japa Plans social media design",
      desc: "A social campaign for a land buying platform. Bold purple system, direct copy and a 3D location pin that became the campaign's visual signature.",
    },
    boys: {
      title: "The Boys",
      cat: "Web3 / UI",
      year: "2024",
      img: "assets/img/work-boys.jpg",
      alt: "The Boys Web3 website design",
      desc: "A token site built like a comic book. Each scroll is a panel, each section a beat, so the story carries people to the buy button.",
    },
    wally: {
      title: "Wally the Alligator",
      cat: "Web3 / UI",
      year: "2024",
      img: "assets/img/work-wally.jpg",
      alt: "Wally the Alligator Web3 website design",
      desc: "A bright, swamp green Web3 landing page. Step by step buying guide, character art and a community section that keeps the tone light.",
    },
    budzburn: {
      title: "$BUDZBURN",
      cat: "Web3 / UI",
      year: "2024",
      img: "assets/img/work-budzburn.jpg",
      alt: "$BUDZBURN meme coin website with a crowned bud character holding a cigar",
      desc: "A dispensary turned meme coin. A crowned bud character, hand drawn type and a green and cream palette keep the storefront feel while the token address, supply lock and buy routes sit inside the first screen.",
    },
    "degen-figures": {
      title: "Degen Figures",
      cat: "Web3 / UI",
      year: "2024",
      img: "assets/img/work-degen-figures.jpg",
      alt: "Degen Figures crypto trading card website with action figure packaging",
      desc: "Crypto culture as a collectible toy line. Each character is mounted on a blister card with its own bio, and the page is built like an action figure catalogue rather than a token site.",
    },
    munchy: {
      title: "Munchy",
      cat: "Web3 / UI",
      year: "2024",
      img: "assets/img/work-munchy.jpg",
      alt: "Munchy pink crowned dog meme coin website",
      desc: "A pink crowned dog leads a hand drawn comic layout. The token address and buy button sit directly under the character, and the joke holds from hero to about.",
    },
    "obvious-rugpull": {
      title: "Obvious Rugpull",
      cat: "Web3 / UI",
      year: "2024",
      img: "assets/img/work-obvious-rugpull.jpg",
      alt: "Obvious Rugpull satire token website with brain characters and warning icons",
      desc: "A token site that makes the red flags the brand. Warning icons, a brain in a lab coat and copy that lists every rug pull cliché turn a warning into the pitch.",
    },
    squidward: {
      title: "Squidward",
      cat: "Web3 / UI",
      year: "2024",
      img: "assets/img/work-squidward.jpg",
      alt: "Squidward parody token website with a deep sea character collage",
      desc: "A parody token built around a familiar cartoon character. The name stacks at poster scale, a ticker band keeps the chant moving, and the deep sea palette holds the page together.",
    },
    edu: {
      title: "Velox Vest Education",
      cat: "Digital / Social",
      year: "2026",
      img: "assets/img/work-edu.jpg",
      alt: "Velox Vest educational carousel design",
      desc: "An education first carousel series that answers the objections that stop people buying: security, paperwork and what happens after 12 months.",
    },
    august: {
      title: "August Flash Sales",
      cat: "Advertising & Marketing",
      year: "2025",
      img: "assets/img/work-august.jpg",
      alt: "August flash sales property promotion",
      desc: "A loud, promo led flyer stack for a flash sale. Gold 3D type, a ticking price ladder and enough energy to survive a crowded feed.",
    },
    marquis: {
      title: "Marquis Allocation",
      cat: "Advertising & Marketing",
      year: "2025",
      img: "assets/img/work-marquis.jpg",
      alt: "Marquis estate launch and allocation flyer",
      desc: "An estate launch and allocation announcement built around a single hero image, a gold key and a date people need to remember.",
    },
    sizzles: {
      title: "Lovely Love Treats Chinchin",
      cat: "Branding / Packaging",
      year: "2025",
      img: "assets/img/work-sizzles.jpg",
      alt: "Lovely Love Treats crunchy chinchin campaign",
      desc: "A playful violet promo for Lovely Love Treats crunchy chinchin. Hand lettered type, a product forward composition and a price badge built to pop in a crowded feed.",
    },
    "llt-meatpie": {
      title: "Lovely Love Treats Meatpie",
      cat: "Branding / Campaign",
      year: "2025",
      img: "assets/img/work-llt-meatpie.jpg",
      alt: "Lovely Love Treats meatpie campaign",
      desc: "A warm, direct campaign for a savoury favourite. Big appetite led type, a clean price line and product photography that makes the crust the hero.",
    },
    "velox-merch": {
      title: "Velox Vest Merch",
      cat: "Branding / Apparel",
      year: "2026",
      img: "assets/img/work-velox-merch.jpg",
      alt: "Velox Vest branded tee mockup",
      desc: "A small merchandise system that carries the Velox Vest offer onto apparel. Minimal marks, a restrained palette and a 35% return message that still reads from across a room.",
    },
    "delight-lifestyle": {
      title: "Delight Lifestyle",
      cat: "Branding / Campaign",
      year: "2025",
      img: "assets/img/work-delight-lifestyle.jpg",
      alt: "Delight hibiscus drink lifestyle campaign",
      desc: "A lifestyle led brand campaign that puts the bottle in real hands. Warm social photography, a relaxed tone and a label that stays legible in the moment.",
    },
    "delight-range": {
      title: "Delight Bottle Range",
      cat: "Branding / Packaging",
      year: "2025",
      img: "assets/img/work-delight-range.jpg",
      alt: "Delight hibiscus drink bottle range",
      desc: "A range shot that proves the label system holds across a full product line, from single bottle to shelf set.",
    },
  };

  /* ---------- Helpers ---------- */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Cursor label targets ---------- */
  $$(".work-card, .project, .case-card").forEach((el) => { if (!el.dataset.cursor) el.dataset.cursor = "View"; });
  $$(".cta__mail, a.contact-detail[href^='mailto']").forEach((el) => { el.dataset.cursor = "Email"; });
  $$("a.contact-detail[href^='tel']").forEach((el) => { el.dataset.cursor = "Call"; });
  $$(".social").forEach((el) => { el.dataset.cursor = "Social"; });
  $$(".filter").forEach((el) => { if (!el.dataset.cursor) el.dataset.cursor = "Filter"; });

  /* ---------- Scroll progress ---------- */
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.setAttribute("aria-hidden", "true");
  progressBar.innerHTML = "<i></i>";
  body.appendChild(progressBar);
  const progressFill = $("i", progressBar);

  /* ---------- Year ---------- */
  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Hero ghost word bands ---------- */
  $$(".hero-word").forEach((row) => {
    const word = row.dataset.word;
    const track = $(".ghost-track", row);
    if (!word || !track) return;
    track.innerHTML = Array.from({ length: 8 }, () => `<span>${word}</span>`).join("");
  });

  /* ---------- Preloader ---------- */
  const preloader = $("[data-preloader]");
  if (preloader) {
    let seen = false;
    try { seen = sessionStorage.getItem("kingdavid-loaded") === "1"; } catch (e) {}
    if (seen || reduced) {
      preloader.remove();
      body.classList.remove("is-locked");
      body.classList.add("is-loaded");
    } else {
      body.classList.add("is-locked");
      const bar = $("[data-preload-bar]", preloader);
      const count = $("[data-preload-count]", preloader);
      let pct = 0;
      const tick = () => {
        pct = Math.min(100, pct + Math.random() * 16 + 5);
        if (bar) bar.style.width = pct + "%";
        if (count) count.textContent = String(Math.floor(pct)).padStart(2, "0");
        if (pct < 100) {
          setTimeout(tick, 90);
        } else {
          setTimeout(() => {
            preloader.classList.add("is-done");
            body.classList.remove("is-locked");
            body.classList.add("is-loaded");
            try { sessionStorage.setItem("kingdavid-loaded", "1"); } catch (e) {}
            setTimeout(() => preloader.remove(), 900);
          }, 220);
        }
      };
      tick();
    }
  } else {
    body.classList.add("is-loaded");
  }

  /* ---------- Header state ---------- */
  const header = $("[data-header]");
  if (header) {
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-stuck", y > 24);
      body.classList.toggle("is-scrolled", y > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    /* Sliding nav highlight */
    const nav = $(".nav-desktop", header);
    const pill = nav ? $(".nav-desktop__pill", nav) : null;
    if (nav && pill) {
      const navLinks = $$("a", nav);
      const current = $('a[aria-current="page"]', nav) || navLinks[0];
      const movePill = (el) => {
        if (!el) {
          pill.style.opacity = "0";
          return;
        }
        const nr = nav.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        pill.style.width = `${r.width + 16}px`;
        pill.style.transform = `translate(${r.left - nr.left - 8}px, -50%)`;
        pill.style.opacity = "1";
      };
      navLinks.forEach((a) => {
        a.addEventListener("mouseenter", () => movePill(a));
        a.addEventListener("focus", () => movePill(a));
      });
      nav.addEventListener("mouseleave", () => movePill(current));
      window.addEventListener("resize", () => movePill(current));
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => movePill(current));
      }
      setTimeout(() => movePill(current), 60);
    }
  }

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  const THEME_KEY = "kd-theme";
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const themeButtons = $$("[data-theme-toggle]");

  const getTheme = () => (root.dataset.theme === "light" ? "light" : "dark");

  const paintTheme = (theme) => {
    root.dataset.theme = theme;
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "light" ? "#ffffff" : "#0c0c0b");
    }
    themeButtons.forEach((btn) => {
      const next = theme === "light" ? "dark" : "light";
      btn.setAttribute("aria-label", `Switch to ${next} mode`);
      btn.setAttribute("title", `Switch to ${next} mode`);
      btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    });
  };

  const setTheme = (theme, persist) => {
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    }
    if (document.startViewTransition && !reduced) {
      const btn = themeButtons[0];
      if (btn) {
        const r = btn.getBoundingClientRect();
        root.style.setProperty("--vt-x", `${Math.round(r.left + r.width / 2)}px`);
        root.style.setProperty("--vt-y", `${Math.round(r.top + r.height / 2)}px`);
      }
      document.startViewTransition(() => paintTheme(theme));
      return;
    }
    root.classList.add("is-theming");
    paintTheme(theme);
    window.setTimeout(() => root.classList.remove("is-theming"), 560);
  };

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => setTheme(getTheme() === "light" ? "dark" : "light", true));
  });
  paintTheme(getTheme());

  /* ---------- Menu ---------- */
  const menu = $("[data-menu]");
  const menuToggle = $("[data-menu-toggle]");
  const menuLabel = menuToggle ? $("span", menuToggle) : null;

  function setMenu(open) {
    if (!menu || !menuToggle) return;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (menuLabel) menuLabel.textContent = open ? "Close" : "Menu";
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    body.classList.toggle("is-locked", open);
    header.classList.toggle("is-stuck", open || window.scrollY > 24);
    body.classList.toggle("is-scrolled", open || window.scrollY > 24);
    if (open) {
      const first = $("a", menu);
      if (first) setTimeout(() => first.focus({ preventScroll: true }), 350);
    }
  }

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
      setMenu(!menu.classList.contains("is-open"));
    });
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ---------- Custom cursor ---------- */
  if (isFinePointer && !reduced) {
    const cursor = $("[data-cursor]");
    if (cursor) {
      const cursorLabel = document.createElement("span");
      cursorLabel.className = "cursor__label";
      cursor.appendChild(cursorLabel);

      let tx = -100, ty = -100, x = -100, y = -100, raf = null;
      const move = (e) => {
        tx = e.clientX;
        ty = e.clientY;
        cursor.classList.add("is-visible");
        if (!raf) raf = requestAnimationFrame(loop);
      };
      const loop = () => {
        x += (tx - x) * 0.18;
        y += (ty - y) * 0.18;
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (Math.abs(tx - x) > 0.2 || Math.abs(ty - y) > 0.2) {
          raf = requestAnimationFrame(loop);
        } else {
          raf = null;
        }
      };
      window.addEventListener("mousemove", move, { passive: true });

      let labelTarget = null;
      document.addEventListener("mouseover", (e) => {
        const target = e.target.closest("[data-cursor]");
        if (target && target !== labelTarget) {
          labelTarget = target;
          cursorLabel.textContent = target.dataset.cursor;
          cursor.classList.add("is-label", "is-hover");
        } else if (!target) {
          labelTarget = null;
          cursorLabel.textContent = "";
          cursor.classList.remove("is-label");
        }
        if (e.target.closest("a, button, [data-work], summary, input, textarea, select")) {
          cursor.classList.add("is-hover");
        }
      });
      document.addEventListener("mouseout", (e) => {
        const target = e.target.closest("[data-cursor]");
        if (target && (!e.relatedTarget || !target.contains(e.relatedTarget))) {
          labelTarget = null;
          cursorLabel.textContent = "";
          cursor.classList.remove("is-label");
        }
        if (
          e.target.closest("a, button, [data-work], summary, input, textarea, select") &&
          (!e.relatedTarget || !e.target.closest("a, button, [data-work], summary, input, textarea, select").contains(e.relatedTarget))
        ) {
          cursor.classList.remove("is-hover");
        }
      });
      document.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));
    }
  }

  /* ---------- Reveals ---------- */
  const revealEls = $$(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !reduced) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-in"));
    }
  }

  /* ---------- Split text reveals ---------- */
  const splitTargets = $$(
    ".section-head h2, .statement__head, .cta__title, .teaser__copy h2, " +
    ".phero__title, .about-hero__title, .contact-hero__title, .intro__lead, " +
    ".case-hero__title, .case-band__line"
  );

  function splitElement(el) {
    if (!el || el.dataset.split === "true") return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    while (walker.nextNode()) {
      if (walker.currentNode.nodeValue.trim()) textNodes.push(walker.currentNode);
    }
    textNodes.forEach((node) => {
      const frag = document.createDocumentFragment();
      node.nodeValue.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(" "));
          return;
        }
        const outer = document.createElement("span");
        outer.className = "split-word";
        const inner = document.createElement("span");
        inner.className = "split-word__in";
        inner.textContent = part;
        outer.appendChild(inner);
        frag.appendChild(outer);
      });
      node.parentNode.replaceChild(frag, node);
    });
    el.querySelectorAll(".split-word").forEach((word, i) => {
      word.style.setProperty("--i", String(Math.min(i, 16)));
    });
    el.dataset.split = "true";
  }

  splitTargets.forEach(splitElement);

  const splitEls = $$("[data-split]");
  if (splitEls.length) {
    if ("IntersectionObserver" in window && !reduced) {
      const sio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-split-in");
              sio.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -4% 0px", threshold: 0.12 }
      );
      splitEls.forEach((el) => sio.observe(el));
    } else {
      splitEls.forEach((el) => el.classList.add("is-split-in"));
    }
  }

  /* ---------- Media clip reveals ---------- */
  const mediaEls = $$(".work-card__frame, .project__frame, .phero__feature, .teaser__media, .about-bio__pic, .case-hero__media, .case-figure img, .case-spec");
  if (mediaEls.length) {
    const mediaPairs = mediaEls.map((el, i) => {
      el.classList.add("media-reveal");
      el.style.transitionDelay = (i % 3) * 70 + "ms";
      return { el, trigger: el.parentElement || el };
    });
    if ("IntersectionObserver" in window && !reduced) {
      const mio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              mediaPairs.forEach((pair) => {
                if (pair.trigger === entry.target) pair.el.classList.add("is-in");
              });
              mio.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.1 }
      );
      const seenTriggers = new Set();
      mediaPairs.forEach((pair) => {
        if (!seenTriggers.has(pair.trigger)) {
          seenTriggers.add(pair.trigger);
          mio.observe(pair.trigger);
        }
      });
    } else {
      mediaEls.forEach((el) => el.classList.add("is-in"));
    }
  }

  /* ---------- Scroll progress + image parallax ---------- */
  const parallaxEls = $$(".phero__feature img, .teaser__media img");
  let scrollQueued = false;
  const onFrame = () => {
    scrollQueued = false;
    const y = window.scrollY || window.pageYOffset;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressFill) progressFill.style.setProperty("--progress", max > 0 ? Math.min(1, y / max) : 0);

    if (!reduced && parallaxEls.length) {
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const offset = (rect.top + rect.height / 2 - vh / 2) / vh;
        el.style.setProperty("--py", (-offset * 26).toFixed(1) + "px");
      });
    }
  };
  const requestScrollFrame = () => {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(onFrame);
    }
  };
  window.addEventListener("scroll", requestScrollFrame, { passive: true });
  window.addEventListener("resize", requestScrollFrame);
  onFrame();

  /* ---------- Magnetic elements ---------- */
  if (isFinePointer && !reduced) {
    $$(".cta__mail, .link-arrow, .footer__top-link, .social, .header-cta").forEach((el) => {
      el.classList.add("magnetic");
      let tx = 0, ty = 0, x = 0, y = 0, raf = null;
      const loop = () => {
        x += (tx - x) * 0.2;
        y += (ty - y) * 0.2;
        if (Math.abs(tx) < 0.05 && Math.abs(ty) < 0.05 && Math.abs(x) < 0.05 && Math.abs(y) < 0.05) {
          el.style.transform = "";
          raf = null;
          return;
        }
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        raf = requestAnimationFrame(loop);
      };
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        tx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        ty = (e.clientY - (r.top + r.height / 2)) * 0.16;
        if (!raf) raf = requestAnimationFrame(loop);
      });
      el.addEventListener("mouseleave", () => {
        tx = 0;
        ty = 0;
        if (!raf) raf = requestAnimationFrame(loop);
      });
    });
  }

  /* ---------- Hero mouse drift ---------- */
  const heroWords = $(".hero__words");
  const hero = $(".hero");
  if (hero && heroWords && isFinePointer && !reduced) {
    let tx = 0, ty = 0, x = 0, y = 0, raf = null;
    const loop = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      heroWords.style.setProperty("--mx", x.toFixed(3));
      heroWords.style.setProperty("--my", y.toFixed(3));
      if (Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    };
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener("mouseleave", () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  /* ---------- Intro hero mouse drift ---------- */
  const introHero = $(".intro-hero");
  if (introHero && isFinePointer && !reduced) {
    let tx = 0, ty = 0, x = 0, y = 0, raf = null;
    const loop = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      introHero.style.setProperty("--mx", x.toFixed(3));
      introHero.style.setProperty("--my", y.toFixed(3));
      introHero.style.setProperty("--px", `${(50 + x * 100).toFixed(1)}%`);
      introHero.style.setProperty("--py", `${(50 + y * 100).toFixed(1)}%`);
      if (Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    };
    introHero.addEventListener("mousemove", (e) => {
      const r = introHero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    introHero.addEventListener("mouseleave", () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  /* ---------- Hero portrait colour flash ---------- */
  const portrait = $("[data-ih-portrait]");
  if (portrait) {
    let colourTimer = null;
    const flashColour = () => {
      clearTimeout(colourTimer);
      portrait.classList.add("is-colour");
      colourTimer = setTimeout(() => portrait.classList.remove("is-colour"), 2000);
    };
    portrait.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") flashColour();
    });
    portrait.addEventListener("pointerdown", flashColour);
    portrait.addEventListener("focus", flashColour);
    portrait.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flashColour();
      }
    });
  }

  /* ---------- Live text pointer response ---------- */
  if (isFinePointer && !reduced) {
    const liveText = $$("h1, h2").filter(
      (el) => !el.classList.contains("sr-only") && !el.closest(".lightbox") && el.textContent.trim()
    );
    const footerWord = $(".footer__word");
    if (footerWord) liveText.push(footerWord);

    liveText.forEach((el) => {
      el.classList.add("text-live");
      let tx = 0, ty = 0, x = 0, y = 0, raf = null;
      const loop = () => {
        x += (tx - x) * 0.12;
        y += (ty - y) * 0.12;
        if (Math.abs(tx - x) < 0.02 && Math.abs(ty - y) < 0.02) {
          x = 0;
          y = 0;
          el.style.translate = "";
          el.style.setProperty("--lx", "0");
          el.style.setProperty("--ly", "0");
          raf = null;
          return;
        }
        el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
        el.style.setProperty("--lx", x.toFixed(2));
        el.style.setProperty("--ly", y.toFixed(2));
        raf = requestAnimationFrame(loop);
      };
      el.addEventListener("mouseenter", () => el.classList.add("is-live"));
      el.addEventListener(
        "mousemove",
        (e) => {
          const r = el.getBoundingClientRect();
          tx = Math.max(-9, Math.min(9, (e.clientX - (r.left + r.width / 2)) * 0.05));
          ty = Math.max(-6, Math.min(6, (e.clientY - (r.top + r.height / 2)) * 0.05));
          if (!raf) raf = requestAnimationFrame(loop);
        },
        { passive: true }
      );
      el.addEventListener("mouseleave", () => {
        tx = 0;
        ty = 0;
        el.classList.remove("is-live");
        if (!raf) raf = requestAnimationFrame(loop);
      });
    });
  }

  /* ---------- Client band drag ---------- */
  const trust = $("[data-trust]");
  const trustViewport = $("[data-trust-viewport]", trust);
  const trustShift = $("[data-trust-shift]", trust);
  if (trustViewport && trustShift) {
    let startX = 0, dragging = false, pointerId = null;
    const clampDrag = (v) => Math.max(-280, Math.min(280, v));

    trustViewport.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      startX = e.clientX;
      pointerId = e.pointerId;
      trustViewport.classList.add("is-dragging");
      trustShift.style.transition = "none";
      trustShift.style.transform = "translate3d(0, 0, 0)";
      if (trustViewport.setPointerCapture) trustViewport.setPointerCapture(e.pointerId);
    });

    trustViewport.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = clampDrag(e.clientX - startX);
      trustShift.style.transform = `translate3d(${dx}px, 0, 0)`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      trustViewport.classList.remove("is-dragging");
      trustShift.style.transition = "transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)";
      trustShift.style.transform = "translate3d(0, 0, 0)";
      if (pointerId != null && trustViewport.releasePointerCapture) {
        try { trustViewport.releasePointerCapture(pointerId); } catch (err) {}
      }
      pointerId = null;
    };

    trustViewport.addEventListener("pointerup", endDrag);
    trustViewport.addEventListener("pointercancel", endDrag);
    trustViewport.addEventListener("lostpointercapture", endDrag);
  }

  /* ---------- Card image drift ---------- */
  if (isFinePointer && !reduced) {
    $$(".project, .work-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--dx", ((e.clientX - (r.left + r.width / 2)) / r.width).toFixed(3));
        card.style.setProperty("--dy", ((e.clientY - (r.top + r.height / 2)) / r.height).toFixed(3));
      });
      card.addEventListener("mouseleave", () => {
        card.style.setProperty("--dx", "0");
        card.style.setProperty("--dy", "0");
      });
    });
  }

  /* ---------- Counters ---------- */
  const counters = $$("[data-count]");
  function runCounter(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.querySelector("em") ? el.querySelector("em").outerHTML : "";
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = (target * eased).toFixed(decimals);
      el.innerHTML = val + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  if (counters.length) {
    if ("IntersectionObserver" in window && !reduced) {
      const cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              cio.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach((el) => cio.observe(el));
    } else {
      counters.forEach((el) => {
        const suffix = el.querySelector("em") ? el.querySelector("em").outerHTML : "";
        el.innerHTML = el.dataset.count + suffix;
      });
    }
  }

  /* ---------- Skills rotator ---------- */
  const rotator = $("[data-rotator]");
  if (rotator) {
    const words = (rotator.dataset.rotator || "").split("|").filter(Boolean);
    let i = 0;
    if (words.length && !reduced) {
      setInterval(() => {
        i = (i + 1) % words.length;
        const span = document.createElement("span");
        span.className = "rotator-word";
        span.textContent = words[i];
        rotator.innerHTML = "";
        rotator.appendChild(span);
      }, 2200);
    }
  }

  /* ---------- Skills accordion ---------- */
  const accordion = $("[data-accordion]");
  if (accordion) {
    const triggers = $$(".acc__trigger", accordion);
    const setItem = (item, open) => {
      item.classList.toggle("is-open", open);
      const trigger = $(".acc__trigger", item);
      const panel = $(".acc__panel", item);
      if (trigger) trigger.setAttribute("aria-expanded", open ? "true" : "false");
      if (panel) panel.setAttribute("aria-hidden", open ? "false" : "true");
    };
    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".acc");
        const isOpen = item.classList.contains("is-open");
        $$(".acc", accordion).forEach((other) => setItem(other, false));
        if (!isOpen) setItem(item, true);
      });
    });
  }

  /* ---------- Project filters ---------- */
  const filterBar = $("[data-filters]");
  if (filterBar) {
    const filters = $$(".filter", filterBar);
    const cards = $$(".project");
    const empty = $("[data-empty]");
    const seeMoreWrap = $("[data-see-more-wrap]");
    const seeMore = $("[data-see-more]", seeMoreWrap);
    const seeMoreCount = $("[data-see-more-count]", seeMoreWrap);
    const PAGE = 6;
    let active = "all";
    let visible = PAGE;

    const params = new URLSearchParams(window.location.search);
    const requested = (params.get("filter") || "all").toLowerCase();
    if (filters.some((f) => f.dataset.filter === requested)) active = requested;

    const matches = (card) =>
      active === "all" || (card.dataset.cat || "").split(" ").includes(active);

    const render = (animate) => {
      const matched = cards.filter(matches);
      const shown = new Set(matched.slice(0, visible));

      filters.forEach((f) => {
        const on = f.dataset.filter === active;
        f.classList.toggle("is-active", on);
        f.setAttribute("aria-pressed", on ? "true" : "false");
      });

      cards.forEach((card) => {
        const show = shown.has(card);
        const wasHidden = card.classList.contains("is-hidden");
        card.classList.toggle("is-hidden", !show);
        if (show && animate && wasHidden) {
          card.classList.remove("is-in");
          // restart the entrance
          void card.offsetWidth;
          requestAnimationFrame(() => card.classList.add("is-in"));
        } else if (show) {
          card.classList.add("is-in");
        }
      });

      if (seeMoreWrap) {
        const left = Math.max(0, matched.length - shown.size);
        seeMoreWrap.hidden = left === 0;
        if (seeMoreCount) {
          seeMoreCount.textContent = left + (left === 1 ? " project left" : " projects left");
        }
      }

      if (empty) empty.classList.toggle("is-visible", matched.length === 0);
    };

    filters.forEach((f) => {
      f.addEventListener("click", () => {
        active = f.dataset.filter;
        visible = PAGE;
        render(true);
        const url = new URL(window.location.href);
        if (active === "all") url.searchParams.delete("filter");
        else url.searchParams.set("filter", active);
        window.history.replaceState({}, "", url);
      });
    });

    if (seeMore) {
      seeMore.addEventListener("click", () => {
        visible += PAGE;
        render(true);
      });
    }

    render(true);
  }

  /* ---------- Lightbox ---------- */
  const lb = $("[data-lightbox]");
  if (lb) {
    const imgEl = $("[data-lb-img]", lb);
    const catEl = $("[data-lb-cat]", lb);
    const titleEl = $("[data-lb-title]", lb);
    const descEl = $("[data-lb-desc]", lb);
    const countEl = $("[data-lb-count]", lb);
    let items = [];
    let index = 0;
    let lastFocus = null;

    const collect = () => {
      items = $$("[data-work]").filter((el) => !el.classList.contains("is-hidden"));
    };

    const render = () => {
      const el = items[index];
      if (!el) return;
      const key = el.dataset.work;
      const p = PROJECTS[key];
      if (!p) return;
      imgEl.src = p.img;
      imgEl.alt = p.alt;
      catEl.textContent = p.cat;
      titleEl.textContent = p.title;
      descEl.textContent = p.desc;
      countEl.textContent = String(index + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
    };

    const open = (el) => {
      collect();
      index = Math.max(0, items.indexOf(el));
      lastFocus = document.activeElement;
      render();
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      body.classList.add("is-locked");
      const closeBtn = $("[data-lb-close]", lb);
      if (closeBtn) setTimeout(() => closeBtn.focus({ preventScroll: true }), 60);
    };

    const close = () => {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      body.classList.remove("is-locked");
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };

    const step = (dir) => {
      if (!items.length) return;
      index = (index + dir + items.length) % items.length;
      render();
    };

    $$("[data-work]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        open(el);
      });
    });

    const closeBtn = $("[data-lb-close]", lb);
    const prevBtn = $("[data-lb-prev]", lb);
    const nextBtn = $("[data-lb-next]", lb);
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => step(1));

    lb.addEventListener("click", (e) => {
      if (e.target === lb || e.target.classList.contains("lightbox__stage") || e.target.classList.contains("lightbox__imgwrap")) {
        close();
      }
    });

    window.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") {
        // simple focus trap
        const focusables = $$("button, a[href], input, textarea, select", lb);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- Global keyboard: menu ---------- */
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu && menu.classList.contains("is-open")) setMenu(false);
  });

  /* ---------- Contact form (mailto) ---------- */
  const form = $("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const type = String(data.get("type") || "A project").trim();
      const message = String(data.get("message") || "").trim();
      const subject = encodeURIComponent(`${type}, enquiry from ${name}`);
      const bodyText = encodeURIComponent(
        `Hi King David,\n\n${message}\n\n${name}\n${email}`
      );
      const status = $("[data-form-status]", form);
      if (status) status.textContent = "Opening your email app…";
      window.location.href = `mailto:david4ayomipo@gmail.com?subject=${subject}&body=${bodyText}`;
      setTimeout(() => {
        if (status) status.textContent = "No email app? Write to david4ayomipo@gmail.com directly.";
      }, 1800);
    });
  }

  /* ---------- About reel ---------- */
  const reel = $("[data-reel]");
  if (reel) {
    const frame = $("[data-reel-frame]", reel);
    const iframe = $("[data-reel-iframe]", reel);
    const playBtn = $("[data-reel-play]", reel);
    const muteBtn = $("[data-reel-mute]", reel);
    const playLabel = $("[data-reel-play-label]", reel);
    const muteLabel = $("[data-reel-mute-label]", reel);
    const statusEl = $("[data-reel-status]", reel);
    let loaded = false;
    let playing = false;
    let muted = true;
    let userPaused = false;
    let inView = false;

    const command = (func) => {
      if (!loaded || !iframe || !iframe.contentWindow) return;
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: "command", func: func, args: "" }),
        "*"
      );
    };

    const syncPlay = () => {
      if (!playBtn) return;
      playBtn.classList.toggle("is-paused", !playing);
      if (playLabel) playLabel.textContent = playing ? "Pause" : "Play";
      playBtn.setAttribute("aria-label", playing ? "Pause video" : "Play video");
      syncStatus();
    };

    const syncMute = () => {
      if (!muteBtn) return;
      muteBtn.classList.toggle("is-on", !muted);
      if (muteLabel) muteLabel.textContent = muted ? "Sound on" : "Mute";
      muteBtn.setAttribute("aria-label", muted ? "Turn sound on" : "Mute video");
      syncStatus();
    };

    const syncStatus = () => {
      if (frame) frame.classList.toggle("is-paused", loaded && !playing);
      if (!statusEl) return;
      if (!loaded) statusEl.textContent = "Muted";
      else if (!playing) statusEl.textContent = "Paused";
      else statusEl.textContent = muted ? "Muted" : "Sound on";
    };

    const load = () => {
      if (loaded || !iframe) return;
      loaded = true;
      if (frame) frame.classList.add("is-loading");
      if (iframe.dataset.src) iframe.src = iframe.dataset.src;
    };

    const play = () => {
      load();
      command("playVideo");
      playing = true;
      syncPlay();
    };

    const pause = () => {
      command("pauseVideo");
      playing = false;
      syncPlay();
    };

    if (iframe) {
      iframe.addEventListener("load", () => {
        if (frame) frame.classList.add("is-ready");
        if (iframe.contentWindow) {
          iframe.contentWindow.postMessage(
            JSON.stringify({ event: "listening", id: "reel", channel: "widget" }),
            "*"
          );
        }
        if (!muted) command("unMute");
        if (playing && !userPaused) command("playVideo");
      });
    }

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (playing) {
          userPaused = true;
          pause();
        } else {
          userPaused = false;
          play();
        }
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        muted = !muted;
        load();
        command(muted ? "mute" : "unMute");
        syncMute();
      });
    }

    // Mirror the player's real state when YouTube reports it.
    window.addEventListener("message", (event) => {
      if (!iframe || event.source !== iframe.contentWindow) return;
      let data = event.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch (error) {
          return;
        }
      }
      if (!data || !data.info) return;
      if (typeof data.info.playerState === "number") {
        const wasPlaying = playing;
        playing = data.info.playerState === 1 || data.info.playerState === 3;
        // A pause triggered inside the player while the reel is on screen is a
        // deliberate choice, so do not auto-resume it on the next visit. A play
        // started inside the player clears that choice again.
        if (wasPlaying && !playing && inView) userPaused = true;
        if (!wasPlaying && playing && inView) userPaused = false;
        syncPlay();
      }
      if (typeof data.info.muted === "boolean") {
        muted = data.info.muted;
        syncMute();
      }
    });

    if ("IntersectionObserver" in window && !reduced) {
      const rio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting;
            if (inView) {
              if (!userPaused) play();
            } else {
              pause();
            }
          });
        },
        { threshold: 0.4 }
      );
      rio.observe(frame || reel);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        pause();
      } else if (inView && !userPaused) {
        play();
      }
    });
  }

  /* ---------- Page transitions ---------- */
  const veil = $(".page-veil");
  if (veil && !reduced) {
    let leaving = false;
    document.addEventListener("click", (e) => {
      if (leaving || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest("a[href]");
      if (!link || link.target || link.hasAttribute("download") || link.dataset.placeholder !== undefined) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || /^(mailto:|tel:|javascript:)/i.test(href) || /^https?:/i.test(href)) return;
      e.preventDefault();
      leaving = true;
      body.classList.add("is-leaving");
      setTimeout(() => { window.location.href = href; }, 460);
    });
    window.addEventListener("pageshow", () => {
      leaving = false;
      body.classList.remove("is-leaving");
    });
  }

})();
