(function () {
  const site = window.SITE || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  if (reducedMotion) document.body.classList.add("reduced-motion");
  if (coarse) document.body.classList.add("coarse");

  const shown = {
    newsletter: false,
    exit: false,
    certificate: false,
    partners: false,
  };

  let rejectStep = 0;
  const rejectLines = [
    "Rejecting cookies may affect your experience of being shown more cookies.",
    "Are you sure you are sure?",
    "This choice is legally binding in the nation of Synergy.",
    "Your manager will be notified. You do not have a manager here.",
    "Last chance to 10x your privacy settings.",
    "Okay but like, really?",
    "Fine. One more screen. For compliance.",
  ];

  function $(id) {
    return document.getElementById(id);
  }

  function show(id) {
    const el = $(id);
    if (el) el.hidden = false;
  }

  function hide(id) {
    const el = $(id);
    if (el) el.hidden = true;
  }

  function toast(message) {
    const el = $("toast");
    el.hidden = false;
    el.textContent = message;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      el.hidden = true;
    }, 2800);
  }

  function noCapture(event) {
    event.preventDefault();
    toast("lol no. scroll to the real human.");
  }

  function applyConfig() {
    document.querySelectorAll("[data-site-name]").forEach(function (el) {
      el.textContent = site.name || "YOUR NAME";
    });
    document.querySelectorAll("[data-one-liner]").forEach(function (el) {
      el.textContent = site.oneLiner || "I build X. I am not a SaaS.";
    });
    document.querySelectorAll("[data-site-role]").forEach(function (el) {
      el.textContent = site.role || "builder";
    });

    const cta = document.querySelector("[data-primary-cta]");
    if (cta && site.primaryCta) {
      cta.textContent = site.primaryCta.label || "Hire me";
      cta.setAttribute("href", site.primaryCta.href || "#the-human");
      cta.setAttribute("target", "_blank");
      cta.setAttribute("rel", "noreferrer");
    }

    const links = site.links || {};
    document.querySelectorAll("[data-link]").forEach(function (el) {
      const key = el.getAttribute("data-link");
      const href = links[key];
      if (!href) {
        el.hidden = true;
        return;
      }
      el.hidden = false;
      el.setAttribute("href", key === "email" ? "mailto:" + href.replace(/^mailto:/, "") : href);
      el.setAttribute("target", key === "email" ? "_self" : "_blank");
      el.setAttribute("rel", "noreferrer");
    });
  }

  function shareText() {
    const handle = site.shareHandle || "";
    return (
      "I survived the worst landing page ever built. Certified victim of landing-page culture. " +
      handle
    ).trim();
  }

  function shareUrl() {
    return window.location.href.split("#")[0];
  }

  function tickMetrics() {
    const syn = $("metric-synergizers");
    const nps = $("metric-nps");
    let n = 12847;
    let score = 147;
    setInterval(function () {
      n += Math.floor(Math.random() * 37) + 3;
      score += 1;
      if (syn) syn.textContent = n.toLocaleString();
      if (nps) nps.textContent = String(score);
    }, 700);
  }

  function openCookie() {
    show("cookie-wall");
  }

  function closeCookieStack() {
    hide("cookie-wall");
    hide("privacy-wall");
    hide("partners-wall");
    hide("reject-chain");
    const reject = $("cookie-reject");
    reject.classList.remove("fleeing");
    reject.style.left = "";
    reject.style.top = "";
    reject.style.position = "";
  }

  function openPrivacy() {
    show("privacy-wall");
  }

  function openPartners() {
    shown.partners = true;
    show("partners-wall");
  }

  function finishCookies() {
    closeCookieStack();
    toast("we don't have cookies. we don't even have a backend.");
    window.setTimeout(maybeNewsletter, 1200);
  }

  function startRejectChain() {
    rejectStep = 0;
    renderReject();
    show("reject-chain");
  }

  function renderReject() {
    $("reject-copy").textContent = rejectLines[rejectStep];
    $("reject-step").textContent = "Step " + (rejectStep + 1) + " of 7";
  }

  function fleeReject(event) {
    if (reducedMotion || coarse) return;
    const btn = $("cookie-reject");
    if ($("cookie-wall").hidden) return;
    btn.classList.add("fleeing");
    const pad = 16;
    const banner = document.querySelector(".satire-banner");
    const topMin = (banner ? banner.offsetHeight : 52) + pad;
    const w = btn.offsetWidth || 80;
    const h = btn.offsetHeight || 40;
    const maxX = Math.max(pad, window.innerWidth - w - pad);
    const maxY = Math.max(topMin, window.innerHeight - h - pad);
    let x = pad + Math.random() * (maxX - pad);
    let y = topMin + Math.random() * (maxY - topMin);
    const mx = event.clientX;
    const my = event.clientY;
    if (Math.abs(x - mx) < 80) x = x > mx ? Math.min(maxX, x + 120) : Math.max(pad, x - 120);
    if (Math.abs(y - my) < 40) y = y > my ? Math.min(maxY, y + 80) : Math.max(topMin, y - 80);
    btn.style.left = x + "px";
    btn.style.top = y + "px";
  }

  function maybeNewsletter() {
    if (shown.newsletter) return;
    if (!$("cookie-wall").hidden) return;
    shown.newsletter = true;
    show("newsletter");
  }

  function openDemo() {
    show("demo-1");
  }

  function bindCloses() {
    document.querySelectorAll("[data-close]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        hide(btn.getAttribute("data-close"));
        if (btn.getAttribute("data-close") === "exit-intent") {
          toast("there is still no cart.");
        }
      });
    });
  }

  function bindChat() {
    const panel = $("chat-panel");
    const log = $("chat-log");
    const toggle = $("chat-toggle");

    function addBot(html) {
      const p = document.createElement("p");
      p.className = "bot";
      p.innerHTML = html;
      log.appendChild(p);
      log.scrollTop = log.scrollHeight;
      const demoBtn = p.querySelector(".js-open-demo");
      if (demoBtn) demoBtn.addEventListener("click", openDemo);
    }

    toggle.addEventListener("click", function () {
      panel.hidden = !panel.hidden;
      toggle.setAttribute("aria-expanded", String(!panel.hidden));
    });
    $("chat-close").addEventListener("click", function () {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    });
    $("chat-form").addEventListener("submit", function (event) {
      event.preventDefault();
      const input = $("chat-input");
      const text = (input.value || "").trim() || "no";
      const you = document.createElement("p");
      you.className = "you";
      you.textContent = text;
      log.appendChild(you);
      input.value = "";
      window.setTimeout(function () {
        addBot(
          "Our AI suggests you 10x. The only next step is a demo.<br><button type=\"button\" class=\"btn-primary js-open-demo\">Book a demo</button>"
        );
      }, 400);
    });
  }

  function bindCertificate() {
    const human = document.getElementById("the-human");
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !shown.certificate) {
            openCertificate();
          }
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(human);

    document.querySelector("[data-primary-cta]").addEventListener("click", function () {
      if (!shown.certificate) openCertificate();
    });
    $("open-cert").addEventListener("click", openCertificate);

    $("share-x").addEventListener("click", function () {
      const url =
        "https://twitter.com/intent/tweet?text=" +
        encodeURIComponent(shareText()) +
        "&url=" +
        encodeURIComponent(shareUrl());
      window.open(url, "_blank", "noopener,noreferrer");
    });

    $("copy-link").addEventListener("click", function () {
      const payload = shareText() + " " + shareUrl();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload).then(
          function () {
            toast("copied. now go bother the timeline.");
          },
          function () {
            toast(payload);
          }
        );
      } else {
        toast(payload);
      }
    });
  }

  function bindExitIntent() {
    document.addEventListener("mouseout", function (event) {
      if (shown.exit || coarse) return;
      if (event.clientY > 8) return;
      if (event.relatedTarget) return;
      shown.exit = true;
      show("exit-intent");
    });
  }

  function openCertificate() {
    shown.certificate = true;
    show("certificate");
  }

  function skipToHuman(event) {
    event.preventDefault();
    shown.certificate = true;
    closeCookieStack();
    hide("newsletter");
    hide("exit-intent");
    hide("demo-1");
    hide("demo-2");
    hide("demo-3");
    hide("certificate");
    document.getElementById("the-human").scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  applyConfig();
  tickMetrics();
  bindCloses();
  bindChat();
  bindCertificate();
  bindExitIntent();
  openCookie();

  document.querySelectorAll(".satire-skip, .skip-link").forEach(function (link) {
    link.addEventListener("click", skipToHuman);
  });

  $("cookie-accept").addEventListener("click", openPrivacy);
  $("cookie-reject").addEventListener("mouseenter", fleeReject);
  $("cookie-reject").addEventListener("click", function (event) {
    event.preventDefault();
    if (coarse) {
      startRejectChain();
      return;
    }
    if (reducedMotion) {
      startRejectChain();
      return;
    }
    fleeReject(event);
    startRejectChain();
  });

  $("privacy-allow").addEventListener("click", openPartners);
  $("privacy-customize").addEventListener("click", openPartners);
  $("partners-allow").addEventListener("click", finishCookies);
  $("partners-save").addEventListener("click", finishCookies);

  $("reject-no").addEventListener("click", function () {
    hide("reject-chain");
    openPrivacy();
  });
  $("reject-yes").addEventListener("click", function () {
    rejectStep += 1;
    if (rejectStep >= 7) {
      hide("reject-chain");
      openPrivacy();
      return;
    }
    renderReject();
  });

  document.querySelectorAll(".js-open-demo").forEach(function (btn) {
    btn.addEventListener("click", openDemo);
  });
  document.querySelectorAll(".js-fake-signup").forEach(function (btn) {
    btn.addEventListener("click", noCapture);
  });
  $("newsletter-form").addEventListener("submit", function (event) {
    noCapture(event);
    hide("newsletter");
  });

  $("calendar").addEventListener("click", function (event) {
    const slot = event.target.closest("[data-slot]");
    if (!slot) return;
    $("slot-label").textContent = slot.textContent;
    hide("demo-1");
    show("demo-2");
  });
  $("demo-align").addEventListener("click", function () {
    hide("demo-2");
    show("demo-3");
  });
  $("demo-slack").addEventListener("click", function () {
    hide("demo-3");
    toast("bot installed in a channel with 0 members. still no meeting.");
  });

  window.setTimeout(maybeNewsletter, 4000);
})();
