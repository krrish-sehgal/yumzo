/* Yumzo — hero demo + menu reveal */

(() => {
  "use strict";

  document.documentElement.classList.add("js");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- hero demo ---------- */

  const state = {
    target: 120,
    eaten: 78,
  };

  const els = {
    remaining: document.getElementById("demo-remaining"),
    target: document.getElementById("demo-target"),
    eaten: document.getElementById("demo-eaten"),
    meals: document.getElementById("demo-meals"),
    ringFill: document.querySelector(".ring-fill"),
    note: document.getElementById("demo-note"),
    logMeal: document.getElementById("demo-log-meal"),
    reset: document.getElementById("demo-reset"),
  };

  const MEALS = [
    { grams: 28, name: "moong dal chilla" },
    { grams: 32, name: "burrito bowl" },
    { grams: 26, name: "protein pasta" },
  ];

  let mealIndex = 0;
  let noteTimer;

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function tickNumber(el, from, to, duration = 400) {
    if (reduceMotion || from === to) {
      el.textContent = Math.round(to);
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(from + (to - from) * easeOutCubic(t));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function render(prev = {}) {
    const remaining = state.target - state.eaten;
    const consumedPct = Math.min((state.eaten / state.target) * 100, 100);

    tickNumber(els.remaining, prev.remaining ?? remaining, remaining);
    tickNumber(els.target, prev.target ?? state.target, state.target);
    tickNumber(els.eaten, prev.eaten ?? state.eaten, state.eaten);
    els.meals.textContent = remaining > 0 ? Math.ceil(remaining / 28) : 0;
    els.ringFill.style.setProperty("--consumed", consumedPct.toFixed(1));
    els.ringFill.classList.remove("is-booting");
  }

  function setNote(text) {
    clearTimeout(noteTimer);
    els.note.classList.add("is-swapping");
    noteTimer = setTimeout(() => {
      els.note.textContent = text;
      els.note.classList.remove("is-swapping");
    }, reduceMotion ? 0 : 200);
  }

  els.logMeal.addEventListener("click", () => {
    const remaining = state.target - state.eaten;
    if (remaining <= 0) {
      setNote("Loop already closed. Reset to run it again.");
      return;
    }
    const meal = MEALS[mealIndex % MEALS.length];
    mealIndex += 1;
    const prev = { remaining: remaining, target: state.target, eaten: state.eaten };
    state.eaten += Math.min(meal.grams, remaining);
    render(prev);
    if (state.target - state.eaten === 0) {
      setNote(`Gap closed with the ${meal.name}. Loop complete.`);
    } else {
      setNote(`${meal.grams} g logged — ${meal.name}. ${state.target - state.eaten} g to go.`);
    }
  });

  els.reset.addEventListener("click", () => {
    const prev = { remaining: state.target - state.eaten, target: state.target, eaten: state.eaten };
    state.target = 120;
    state.eaten = 78;
    mealIndex = 0;
    render(prev);
    setNote("Back to the start — 42 g left today.");
  });

  /* boot: ring fills 0 → 65%, counter rolls 120 → 42 */
  if (reduceMotion) {
    render();
  } else {
    els.ringFill.classList.add("is-booting");
    tickNumber(els.remaining, 120, 42, 900);
  }

  /* ---------- menu first-reveal stagger ---------- */

  const rows = document.querySelectorAll(".menu-row");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 }
    );
    rows.forEach((row, i) => {
      row.style.transitionDelay = `${i * 60}ms`;
      io.observe(row);
    });
  } else {
    rows.forEach((row) => row.classList.add("is-visible"));
  }
})();
