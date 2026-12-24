/* ---------- build the content from data.js ---------- */
const root = document.documentElement;
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};

// Timeline
const timelineEl = document.getElementById("timeline");
timeline.forEach((t) => {
  const row = el("article", "tl");
  row.innerHTML = `
    <span class="when">${t.when}</span>
    <div>
      <h3>${t.title}</h3>
      <p class="place">${t.place}</p>
      <ul>${t.points.map((p) => `<li>${p}</li>`).join("")}</ul>
    </div>`;
  timelineEl.appendChild(row);
});

// Projects
const track = document.getElementById("track");
projects.forEach((p, i) => {
  const card = el("article", "pcard");
  card.dataset.group = p.group;
  card.style.setProperty("--h", p.hue);
  const link = p.href
    ? `<a class="go" href="${p.href}" target="_blank" rel="noopener">${p.cta} &nearr;</a>`
    : "";
  const art = p.img
    ? `<div class="art photo"><img src="${p.img}" alt="${p.title} preview" loading="lazy" decoding="async" /><span class="num">${String(i + 1).padStart(2, "0")}</span></div>`
    : `<div class="art"><span class="num">${String(i + 1).padStart(2, "0")}</span></div>`;
  card.innerHTML = `
    ${art}
    <div class="body">
      <span class="kicker">${p.kicker}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <span class="tags">${p.tags.map((t) => `<i>${t}</i>`).join("")}</span>
      ${link}
    </div>`;
  track.appendChild(card);
});

// Research paper
(function () {
  const r = research;
  const links = (r.links || [])
    .map(([t, u]) => `<a class="btn" href="${u}" target="_blank" rel="noopener">${t} &nearr;</a>`)
    .join("");
  document.getElementById("paper").innerHTML = `
    <span class="kicker">${r.kicker}</span>
    <h3>${r.title}</h3>
    <p class="by">${[r.authors, r.venue].filter(Boolean).join(" · ")}</p>
    ${r.abstract ? `<p class="abs">${r.abstract}</p>` : ""}
    <span class="tags">${r.tags.map((t) => `<i>${t}</i>`).join("")}</span>
    ${links ? `<div class="links">${links}</div>` : ""}`;
})();

// Certifications: luxury cards with a gold-edged seal
const certEl = document.getElementById("certGrid");
const medal =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M12 6.2l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1L9 8.4l2.1-.3z"/><path d="M8.6 14.2L7 22l5-3 5 3-1.6-7.8"/></svg>';
certs.forEach(([name, by, when, mark, url]) => {
  const mk = mark.startsWith("img:")
    ? `<img src="img/tech/${mark.slice(4)}.svg" alt="" />`
    : mark;
  const card = el(
    url ? "a" : "article",
    "cert",
    `<div class="top"><span class="seal">${medal}</span><span class="date">${when}</span></div>
     <h3>${name}</h3>
     <p class="by"><span class="mk">${mk}</span>${by}</p>
     <span class="rule"></span><span class="tagline">${url ? "VERIFY CREDENTIAL &nearr;" : "CERTIFIED"}</span>`
  );
  if (url) {
    card.href = url;
    card.target = "_blank";
    card.rel = "noopener";
  }
  certEl.appendChild(card);
});

// Education and awards continue the timeline, each with its own side dot
(function () {
  const edu = el("article", "tl");
  edu.innerHTML = `
    <span class="when">${education.label}</span>
    <div>
      <h3>${education.title}</h3>
      <p class="place">${education.place}</p>
      <ul>${education.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      <span class="tags subjects">${education.subjects.map((s) => `<i>${s}</i>`).join("")}</span>
    </div>`;
  const aw = el("article", "tl");
  aw.innerHTML = `
    <span class="when">Awards</span>
    <div>
      <h3>Academic excellence</h3>
      <div class="awards">${awards
        .map(([t, s]) => `<span class="award"><b>${t}</b><i>${s}</i></span>`)
        .join("")}</div>
    </div>`;
  timelineEl.append(edu, aw);
})();

// Process steps: a connected flow
const stepsEl = document.getElementById("steps");
steps.forEach(([title, text, icon], i) => {
  stepsEl.appendChild(
    el(
      "article",
      "step",
      `<div class="node"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icon}</svg></div>
       <span class="num">STEP ${String(i + 1).padStart(2, "0")}</span><h3>${title}</h3><p>${text}</p>`
    )
  );
});

// Tech stack: full-colour icons stored locally, shown on a small glass badge
const stackEl = document.getElementById("stackGrid");
tech.forEach((g) => {
  const wrap = el("div", null, `<h3>${g.group}</h3>`);
  const tiles = el("div", "tiles");
  g.items.forEach(([name, file]) => {
    const tile = el("div", "tile");
    const ico = el("span", "ico");
    const img = new Image();
    img.alt = "";
    img.loading = "lazy";
    img.src = `img/tech/${file}.svg`;
    img.onerror = () => img.replaceWith(el("b", "mono", name.slice(0, 2)));
    ico.appendChild(img);
    tile.append(ico, el("span", "nm", name));
    tiles.appendChild(tile);
  });
  wrap.appendChild(tiles);
  stackEl.appendChild(wrap);
});

/* ---------- theme toggle ---------- */
document.getElementById("theme").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}

});

/* ---------- luxury backdrop: twinkling stars and sparkles ---------- */
(function starfield() {
  const c = document.getElementById("stars");
  const ctx = c.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, stars = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;
    c.width = w * dpr;
    c.height = h * dpr;
    c.style.width = w + "px";
    c.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.round((w * h) / 12000) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.2 + 0.3,
      sparkle: Math.random() < 0.2, // four-point sparkle instead of a dot
      gold: Math.random() < 0.35,
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 1.5,
      drift: 0.02 + Math.random() * 0.06,
    }));
  }

  function sparkle(x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  let last = 0;
  function draw(t) {
    if (!still && t - last < 33) return requestAnimationFrame(draw); // ~30fps is plenty
    last = t;
    ctx.clearRect(0, 0, w, h);
    const dark = root.dataset.theme === "dark";
    for (const s of stars) {
      const twinkle = 0.5 + 0.5 * Math.sin((t / 1000) * s.speed + s.phase);
      // On white, stars need deeper colors, a larger size and a soft glow to read as luxe
      const a = (0.3 + 0.7 * twinkle) * (dark ? 0.85 : 1);
      const k = dark ? 1 : 1.7;
      const rgb = s.gold
        ? dark ? "214, 170, 90" : "196, 142, 40"
        : dark ? "255, 214, 232" : "217, 72, 127";
      ctx.fillStyle = `rgba(${rgb}, ${a})`;
      ctx.shadowColor = `rgba(${rgb}, ${a * 0.8})`;
      ctx.shadowBlur = s.sparkle ? (dark ? 6 : 10) : 0;
      if (s.sparkle) sparkle(s.x, s.y, s.r * 4.2 * k);
      else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * k, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (!still) {
        s.y -= s.drift;
        if (s.y < -6) {
          s.y = h + 6;
          s.x = Math.random() * w;
        }
      }
    }
    if (!still) requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
})();

/* ---------- smooth scroll + GSAP ---------- */
function locomotive() {
  gsap.registerPlugin(ScrollTrigger);

  const loco = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
    smartphone: { smooth: true },
    tablet: { smooth: true },
  });
  loco.on("scroll", ScrollTrigger.update);
  const nav = document.getElementById("nav");
  const about = document.getElementById("about");
  loco.on("scroll", () =>
    nav.classList.toggle("solid", about.getBoundingClientRect().top < 70)
  );

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? loco.scrollTo(value, 0, 0)
        : loco.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.querySelector("#main").style.transform
      ? "transform"
      : "fixed",
  });
  ScrollTrigger.addEventListener("refresh", () => loco.update());
  ScrollTrigger.refresh();
  return loco;
}
const locoScroll = locomotive();

document.querySelectorAll("[data-target]").forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    const t = a.dataset.target;
    // jump straight there (no gliding through every section in between).
    // A numeric target is used because the hero pin shifts element offsets.
    const y =
      t === "top"
        ? 0
        : Math.round(
            document.querySelector(t).getBoundingClientRect().top +
              locoScroll.scroll.instance.scroll.y
          );
    locoScroll.scrollTo(y, 0, 0, [0.25, 0, 0.35, 1], true);
  });
});

/* ---------- avatar: one character that flows through the whole page ----------
   A single canvas plays all 300 frames as you scroll from top to bottom, and
   glides between the left and right side so each section's content sits beside it. */
const avatarHolder = document.getElementById("avatar"); // follows the scroll (stays on screen)
const avatarInner = document.getElementById("avatarInner"); // moved/scaled by GSAP
const canvas = avatarInner.querySelector("canvas");
const context = canvas.getContext("2d");

// Locomotive moves #main up with a transform; move the holder down by the same
// amount so the avatar stays fixed on screen while still living inside #main
// (that keeps cards and text layered above it).
locoScroll.on("scroll", (a) => {
  avatarHolder.style.transform = `translate3d(0, ${a.scroll.y}px, 0)`;
});

function sizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
sizeCanvas();
window.addEventListener("resize", function () {
  sizeCanvas();
  render();
});

const frameCount = 300;
const images = [];
const imageSeq = { frame: 0 };

const frameUrl = (i) => `img/frame${String(i + 1).padStart(4, "0")}.webp`;
for (let i = 0; i < frameCount; i++) images.push(new Image());
let nextFrame = 0;
function loadFrames(count) {
  for (let n = 0; n < count && nextFrame < frameCount; n++, nextFrame++) {
    images[nextFrame].decoding = "async";
    images[nextFrame].src = frameUrl(nextFrame);
  }
}
loadFrames(40); // enough for the intro; the rest streams in quietly
images[0].onload = render;
function streamFrames() {
  if (nextFrame >= frameCount) return;
  loadFrames(12);
  (window.requestIdleCallback || ((f) => setTimeout(f, 120)))(streamFrames);
}
window.addEventListener("load", () => setTimeout(streamFrames, 300));

// Frames run continuously from the top of the page to the bottom of Contact
gsap.to(imageSeq, {
  frame: frameCount - 1,
  snap: "frame",
  ease: "none",
  scrollTrigger: {
    scrub: 0.3,
    trigger: "#main",
    start: "top top",
    endTrigger: "#contact",
    end: "bottom bottom",
    scroller: "#main",
  },
  onUpdate: render,
});

function render() {
  let i = imageSeq.frame;
  while (i > 0 && !(images[i].complete && images[i].naturalWidth)) i--;
  const img = images[i];
  if (img.complete && img.naturalWidth) scaleImage(img, context);
}

function scaleImage(img, ctx) {
  const c = ctx.canvas;
  const portrait = c.width < c.height;
  // Landscape: fill the screen. Portrait: avatar ~62% of the height, centered
  // horizontally (sides crop), leaving room for the text below.
  const ratio = portrait
    ? (c.height * 0.62) / img.height
    : Math.max(c.width / img.width, c.height / img.height);
  const shiftX = (c.width - img.width * ratio) / 2;
  const shiftY = portrait
    ? c.height * 0.12
    : (c.height - img.height * ratio) / 2 + c.height * 0.16; // sit lower, clear of the header
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.drawImage(
    img,
    0,
    0,
    img.width,
    img.height,
    shiftX,
    shiftY,
    img.width * ratio,
    img.height * ratio
  );
}

// Hero stays on screen while the first part of the animation plays
ScrollTrigger.create({
  trigger: "#page",
  pin: true,
  scroller: "#main",
  start: "top top",
  end: "200% top",
});

// Glide the avatar to the side each section asks for (data-avatar="left|right").
// One timeline scrubbed over the whole page, with a keyframe per section, so
// every position follows smoothly from the one before it.
let avatarTl;
function buildAvatarTimeline() {
  if (avatarTl) {
    avatarTl.scrollTrigger.kill();
    avatarTl.kill();
  }
  const vh = window.innerHeight;
  const contact = document.getElementById("contact");
  const total = contact.offsetTop + contact.offsetHeight - vh;
  const desktop = window.innerWidth > 960;
  avatarTl = gsap.timeline({
    defaults: { ease: "power1.inOut" },
    scrollTrigger: {
      trigger: "#main",
      scroller: "#main",
      start: 0,
      end: total,
      scrub: 0.6,
    },
  });
  avatarTl.set(avatarInner, { x: 0, y: 0, scale: 1, opacity: 1 }, 0);
  if (desktop) {
    document.querySelectorAll("[data-avatar]").forEach((sec) => {
      const start = Math.max(0, sec.offsetTop - vh * 0.95);
      const end = Math.max(start + 1, sec.offsetTop - vh * 0.35);
      avatarTl.to(
        avatarInner,
        {
          x: sec.dataset.avatar === "right" ? "27vw" : "-27vw",
          y: "6vh",
          scale: 0.8,
          duration: end - start,
        },
        start
      );
    });
  } else {
    // Phones: the avatar plays in the intro, then fades out so the text has room
    const about = document.getElementById("about");
    const start = about.offsetTop - vh * 0.95;
    avatarTl.to(avatarInner, { opacity: 0, duration: vh * 0.5, ease: "none" }, start);
  }
  avatarTl.set({}, {}, total); // timeline length = page scroll length
}
buildAvatarTimeline();
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    buildAvatarTimeline();
    ScrollTrigger.refresh();
  }, 250);
});

/* ---------- project carousel ---------- */
const cards = [...track.children];
const dotsEl = document.getElementById("dots");
const visibleCards = () => cards.filter((c) => !c.hidden);
const step = () => {
  const c = visibleCards()[0];
  return c ? c.offsetWidth + 22 : 400;
};

function buildDots() {
  dotsEl.innerHTML = "";
  visibleCards().forEach(() => dotsEl.appendChild(document.createElement("i")));
  updateDots();
}
function updateDots() {
  const idx = Math.round(track.scrollLeft / step());
  [...dotsEl.children].forEach((d, i) => d.classList.toggle("on", i === idx));
}
track.addEventListener("scroll", updateDots, { passive: true });
document.getElementById("prev").addEventListener("click", () =>
  track.scrollBy({ left: -step(), behavior: "smooth" })
);
document.getElementById("next").addEventListener("click", () =>
  track.scrollBy({ left: step(), behavior: "smooth" })
);

document.getElementById("filters").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  document.querySelectorAll("#filters button").forEach((x) => x.classList.toggle("on", x === b));
  cards.forEach((c) => (c.hidden = b.dataset.f !== "all" && c.dataset.group !== b.dataset.f));
  track.scrollTo({ left: 0 });
  buildDots();
});

// Drag to scroll with a mouse
let drag = null;
track.addEventListener("pointerdown", (e) => {
  if (e.pointerType !== "mouse") return;
  drag = { x: e.clientX, left: track.scrollLeft, moved: false };
});
window.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 5) {
    drag.moved = true;
    track.classList.add("dragging");
  }
  if (drag.moved) track.scrollLeft = drag.left - dx;
});
window.addEventListener("pointerup", () => {
  if (!drag) return;
  const moved = drag.moved;
  drag = null;
  track.classList.remove("dragging");
  if (moved) {
    track.addEventListener("click", (e) => e.preventDefault(), { once: true, capture: true });
  }
});
buildDots();

/* ---------- custom cursor: glowing gradient orb ---------- */
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const orb = document.querySelector(".cursor .dot");
  let mx = innerWidth / 2,
    my = innerHeight / 2,
    x = mx,
    y = my;
  const cursor = document.querySelector(".cursor");
  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    root.classList.add("has-cursor");
    cursor.classList.toggle(
      "hover",
      !!e.target.closest("a, button, .pcard, .tile, .tl")
    );
  });
  (function follow() {
    x += (mx - x) * 0.28;
    y += (my - y) * 0.28;
    orb.style.left = x + "px";
    orb.style.top = y + "px";
    requestAnimationFrame(follow);
  })();
}

/* ---------- reveal on scroll ---------- */
gsap.utils
  .toArray(".sec h2, .eyebrow, .lead, .stats > div, .tl, .tile, .filters, .pcard:not([hidden]), .cert, .step, .mini")
  .forEach((node) => {
    gsap.from(node, {
      opacity: 0,
      y: 36,
      duration: 0.7,
      ease: "power2.out",
      clearProps: "transform,opacity", // keep the CSS hover effects working
      scrollTrigger: { trigger: node, start: "top 94%", scroller: "#main" },
    });
  });

window.addEventListener("load", () => {
  buildAvatarTimeline();
  ScrollTrigger.refresh();
  locoScroll.update();
});
