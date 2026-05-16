/* ============================================================
   rainpe — interactivity
   ============================================================ */

(() => {
  // Year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Copy IP buttons
  const ip = document.getElementById("server-ip")?.textContent?.trim() || "play.rainpe.net";
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(ip);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = ip;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const lbl = btn.querySelector("[data-copy-label]");
      if (!lbl) return;
      const prev = lbl.textContent;
      lbl.textContent = "скопировано";
      btn.classList.add("is-copied");
      clearTimeout(btn._t);
      btn._t = setTimeout(() => {
        lbl.textContent = prev;
        btn.classList.remove("is-copied");
      }, 1600);
    });
  });

  // Counters — animate when in view
  const counters = document.querySelectorAll("[data-counter]");
  const formatNum = (n) => n.toLocaleString("ru-RU");

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.counter, 10);
    if (Number.isNaN(target)) return;
    const duration = 1400;
    const startTs = performance.now();
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const step = (now) => {
      const p = Math.min(1, (now - startTs) / duration);
      const v = Math.round(target * easeOut(p));
      el.textContent = formatNum(v);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Reveal on scroll + counters via IntersectionObserver
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          if (entry.target.matches("[data-counter]")) {
            animateCounter(entry.target);
          }
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document
    .querySelectorAll(
      ".section__head, .card, .feature, .stat, .rules__list li, .join__steps li, .discord__inner, .faq__list details, .hero__panel"
    )
    .forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });

  counters.forEach((el) => io.observe(el));

  // Card hover spotlight
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Live-ish status flicker
  const statusEl = document.querySelector("[data-status]");
  if (statusEl) {
    const variants = ["сервер онлайн", "tps 19.9", "очередь 12", "сервер онлайн"];
    let i = 0;
    setInterval(() => {
      i = (i + 1) % variants.length;
      statusEl.textContent = variants[i];
    }, 3200);
  }
})();
