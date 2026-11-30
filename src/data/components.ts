/**
 * ─────────────────────────────────────────────────────────────
 *  HOW TO ADD A NEW COMPONENT
 * ─────────────────────────────────────────────────────────────
 *  1. Copy the template below and paste it at the top of the
 *     COMPONENTS array (top = shows first when sorted by Latest).
 *  2. Give it a unique `id` (kebab-case, no spaces).
 *  3. Put your markup in `html`, styles in `css`, script in `js`
 *     (leave `js: ""` if not needed).
 *  4. Set `addedAt` to today's date — that's what "Latest" sorts by.
 *  5. Save. It appears on the home page automatically.
 *
 *  const template: AnimationComponent = {
 *    id: "my-cool-animation",
 *    title: "My Cool Animation",
 *    category: "Buttons",            // Buttons | Text | Cards | Loaders | Effects ...
 *    keywords: ["hover", "glow"],    // extra words the search box matches
 *    addedAt: "2026-07-04",
 *    views: 0,
 *    likes: 0,
 *    html: `<button class="btn">Hi</button>`,
 *    css: `.btn { color: red; }`,
 *    js: ``,
 *  };
 * ─────────────────────────────────────────────────────────────
 */

export interface AnimationComponent {
  id: string;
  title: string;
  category: string;
  keywords: string[];
  addedAt: string; // ISO date, used by the "Latest" sort
  views: number;
  likes: number;
  html: string;
  css: string;
  js: string;
}

export const COMPONENTS: AnimationComponent[] = [
  {
    id: "warp-speed-starfield",
    title: "Warp Speed Starfield",
    category: "Effects",
    keywords: ["scroll", "stars", "space", "parallax", "lenis", "background"],
    addedAt: "2026-07-05",
    views: 0,
    likes: 0,
    html: `<section class="uilib-starfield"></section>
<main class="uilib-hero">
  <h1 class="uilib-hero__title">Scroll Down</h1>
  <p class="uilib-hero__text">Experience the warp speed star effect.</p>
</main>
<script src="https://unpkg.com/@studio-freight/lenis@1.0.33/dist/lenis.min.js"></script>`,
    css: `:root {
  --uilib-surface: #0b0f14;
  --uilib-ink: #e8edf2;
  --uilib-accent-a: #7c3aed;
  --uilib-accent-b: #06b6d4;
}

html,
body {
  margin: 0;
  padding: 0;
  display: block;
  color: var(--uilib-ink);
  font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
  height: 600vh;
  overflow-x: hidden;
  overflow-y: auto;
  background-color: var(--uilib-surface);
  background-image:
    radial-gradient(1200px 800px at 80% 10%, rgba(124, 58, 237, .25), transparent 60%),
    radial-gradient(1000px 700px at 10% 90%, rgba(6, 182, 212, .22), transparent 55%);
}

.uilib-starfield {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.uilib-starfield__spark {
  position: absolute;
  border-radius: 50%;
  background: #fff;
  opacity: .8;
  will-change: transform, opacity;
  animation: uilib-shimmer var(--uilib-cycle, 3s) ease-in-out infinite;
}

@keyframes uilib-shimmer {
  0%,
  100% {
    transform: scale(.8);
    opacity: .3;
  }
  50% {
    transform: scale(1.2);
    opacity: 1;
  }
}

.uilib-hero {
  position: relative;
  z-index: 1;
  padding: 100px 20px;
  text-align: center;
}

.uilib-hero__title {
  margin-bottom: 20px;
  font-size: 3rem;
  background: linear-gradient(135deg, #fff 30%, var(--uilib-accent-b) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}`,
    js: `var scroller = new Lenis({
  duration: 1.2,
  easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
  smooth: true,
});

var tick = function (time) {
  scroller.raf(time);
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);

var buildStarfield = function () {
  var sky = document.querySelector('.uilib-starfield');
  sky.replaceChildren();

  var total = 80;
  var field = [];

  for (var i = 0; i < total; i++) {
    var dot = document.createElement('div');
    dot.className = 'uilib-starfield__spark';

    var posX = Math.random() * 100;
    var posY = Math.random() * 100;
    var frozen = Math.random() < 0.3;
    var depth = frozen ? 0 : 0.2 + Math.random() * 0.6;
    var radius = frozen ? 1 + Math.random() : 1 + Math.random() * 2;

    Object.assign(dot.style, {
      left: posX + '%',
      top: posY + '%',
      width: radius + 'px',
      height: radius + 'px',
      animationDelay: (Math.random() * 5) + 's',
    });
    dot.style.setProperty('--uilib-cycle', (2 + Math.random() * 4) + 's');

    sky.appendChild(dot);
    field.push({ node: dot, baseY: posY, depth: depth });
  }

  scroller.on('scroll', function (e) {
    var trail = Math.max(1, Math.min(1 + Math.abs(e.velocity) * 0.15, 4));

    for (var j = 0; j < field.length; j++) {
      var star = field[j];
      if (star.depth === 0) {
        star.node.style.transform = 'scaleY(1)';
        continue;
      }
      var shifted = (star.baseY - e.scroll * star.depth * 0.05) % 100;
      if (shifted < 0) shifted += 100;
      star.node.style.top = shifted + '%';
      star.node.style.transform = 'scaleY(' + trail + ')';
    }
  });
};

buildStarfield();`,
  },
  {
    id: "orbit-3d-carousel",
    title: "3D Orbit Carousel",
    category: "Carousels",
    keywords: ["carousel", "3d", "slider", "gallery", "rotate", "wheel"],
    addedAt: "2026-07-04",
    views: 7230,
    likes: 512,
    html: `<div class="uilib-stage">
  <div class="uilib-stage__track" id="uilibTrack"></div>
  <div class="uilib-panel">
    <h1 class="uilib-panel__title">UILibrary</h1>
    <p class="uilib-panel__text">
      A modern collection of ready-to-use UI components and interactive
      layouts — built to help you ship beautiful interfaces faster.
    </p>
    <div class="uilib-panel__nav">
      <button class="uilib-panel__btn" data-uilib-dir="-1">❮</button>
      <button class="uilib-panel__btn" data-uilib-dir="1">❯</button>
    </div>
  </div>
</div>`,
    css: `@import url("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");

:root {
  --uilib-card-w: 200px;
  --uilib-card-h: 300px;
  --uilib-orbit: 750px;
}

html,
body {
  margin: 0;
  height: 100vh;
  overflow: hidden;
  display: block;
  color: #fff;
  font-family: "Poppins", sans-serif;
  /* Dark theme */
  background: radial-gradient(
    circle at center,
    #1c2230 0%,
    #0e1118 55%,
    #000000 100%
  );
}

.uilib-stage {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100vh;
  margin-top: 50px;
  perspective: 2000px;
}

.uilib-stage__track {
  position: absolute;
  top: 15%;
  width: var(--uilib-card-w);
  height: var(--uilib-card-h);
  transform-style: preserve-3d;
}

.uilib-card {
  position: absolute;
  inset: 0;
  border-radius: 30px;
  background-size: cover;
  background-position: center;
  transform-origin: 50% var(--uilib-orbit);
  transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.8s,
    scale 0.8s;
  filter: brightness(0.5);
  scale: 0.8;
}

.uilib-card.is-active {
  filter: brightness(1);
  scale: 1.1;
  z-index: 10;
}

.uilib-panel {
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 500px;
  text-align: center;
}

.uilib-panel__title,
.uilib-panel__text,
.uilib-panel__btn {
  margin: 0;
}

.uilib-panel__nav {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
  margin-bottom: 30px;
}

.uilib-panel__btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 1px solid #fff;
  background: transparent;
  color: #fff;
  font-family: "Poppins", sans-serif;
  cursor: pointer;
}`,
    js: `const uilibTrack = document.getElementById("uilibTrack");

const uilibSlides = [
  "https://i.pinimg.com/736x/1a/3a/5a/1a3a5a4aa505042bcf531eb8b1b204e7.jpg",
  "https://i.pinimg.com/736x/11/6e/98/116e9875f720a25a50c4aac456f50bdd.jpg",
  "https://i.pinimg.com/736x/f1/aa/78/f1aa78fa0a5e63c633915b5bb82fb836.jpg",
  "https://i.pinimg.com/736x/88/53/b0/8853b0d68a2e62c1053ea7a089794600.jpg",
  "https://i.pinimg.com/736x/37/5f/97/375f977b344a6cc3ef7a16e9621e3b4d.jpg",
  "https://i.pinimg.com/1200x/75/1f/4b/751f4b56cc5edcc68119b0ee6af50014.jpg",
  "https://i.pinimg.com/736x/b8/2a/d1/b82ad1c3f653eec4f70bd080ef36d7f0.jpg"
];

const uilibSpread = 22;
let uilibPointer = Math.floor(uilibSlides.length / 2);

const uilibCards = uilibSlides.map((src) => {
  const card = document.createElement("div");
  card.className = "uilib-card";
  card.style.backgroundImage = "url(" + src + ")";
  uilibTrack.appendChild(card);
  return card;
});

const renderCarousel = () => {
  uilibCards.forEach((card, i) => {
    const angle = (i - uilibPointer) * uilibSpread;
    card.style.transform = "rotate(" + angle + "deg)";
    card.classList.toggle("is-active", i === uilibPointer);
  });
};

const shift = (dir) => {
  const next = uilibPointer + dir;
  if (next >= 0 && next < uilibSlides.length) {
    uilibPointer = next;
    renderCarousel();
  }
};

document.querySelectorAll("[data-uilib-dir]").forEach((btn) => {
  btn.addEventListener("click", () => shift(Number(btn.dataset.uilibDir)));
});

let uilibLastScroll = 0;
window.addEventListener("wheel", (e) => {
  if (Date.now() - uilibLastScroll < 600) return;
  uilibLastScroll = Date.now();
  shift(e.deltaY > 0 ? 1 : -1);
});

renderCarousel();`,
  },
  {
    id: "modal-effects-collection",
    title: "Modal Effects Collection",
    category: "Modals",
    keywords: ["modal", "popup", "dialog", "transition", "flip", "origami", "spring"],
    addedAt: "2026-07-03",
    views: 12400,
    likes: 934,
    html: `<!-- ===== Modal Effects — UILibrary ===== -->
<header class="uilib-head">
    <h1 class="uilib-head__title">Modal Effects</h1>
    <p class="uilib-head__sub">A UILibrary collection of animated modal transitions.</p>
</header>

<div class="uilib-toolbar">
    <button class="uilib-btn uilib-btn--violet" data-uilib-open="top"><span>Top → Bottom</span></button>
    <button class="uilib-btn uilib-btn--green" data-uilib-open="left"><span>Left → Right</span></button>
    <button class="uilib-btn uilib-btn--pink" data-uilib-open="bottom"><span>Bottom → Top</span></button>
    <button class="uilib-btn uilib-btn--yellow" data-uilib-open="right"><span>Right → Left</span></button>
    <button class="uilib-btn uilib-btn--light-violet" data-uilib-open="slide-left"><span>Slide L → R</span></button>
    <button class="uilib-btn uilib-btn--red" data-uilib-open="slide-right"><span>Slide R → L</span></button>
    <button class="uilib-btn uilib-btn--blue" data-uilib-open="slide-top"><span>Slide T → B</span></button>
    <button class="uilib-btn uilib-btn--light-green" data-uilib-open="slide-bottom"><span>Slide B → T</span></button>
    <button class="uilib-btn uilib-btn--orange" data-uilib-open="spring"><span>Spring</span></button>
    <button class="uilib-btn uilib-btn--pink" data-uilib-open="zoom-rotate"><span>Zoom Rotate</span></button>
    <button class="uilib-btn uilib-btn--turquoise" data-uilib-open="perspective"><span>3D</span></button>
    <button class="uilib-btn uilib-btn--light-violet" data-uilib-open="origami"><span>Origami L→R</span></button>
    <button class="uilib-btn uilib-btn--red" data-uilib-open="origami-right"><span>Origami R→L</span></button>
    <button class="uilib-btn uilib-btn--green" data-uilib-open="bounce"><span>Bounce</span></button>
    <button class="uilib-btn uilib-btn--cyan" data-uilib-open="diagonal"><span>Diagonal TL</span></button>
    <button class="uilib-btn uilib-btn--dark-green" data-uilib-open="diagonal-tr"><span>Diagonal TR</span></button>
    <button class="uilib-btn uilib-btn--yellow-orange" data-uilib-open="diagonal-bl"><span>Diagonal BL</span></button>
    <button class="uilib-btn uilib-btn--dark-violet" data-uilib-open="diagonal-br"><span>Diagonal BR</span></button>
    <button class="uilib-btn uilib-btn--magenta" data-uilib-open="convex"><span>Convex</span></button>
    <button class="uilib-btn uilib-btn--amber" data-uilib-open="flip-x"><span>Flip X</span></button>
    <button class="uilib-btn uilib-btn--emerald" data-uilib-open="flip-ys"><span>Flip Y + Scale</span></button>
    <button class="uilib-btn uilib-btn--crimson" data-uilib-open="flip-ys-reverse"><span>Flip Y ← Scale</span></button>
    <button class="uilib-btn uilib-btn--crimson" data-uilib-open="flip-mix"><span>Flip Mix</span></button>
</div>

<!-- Top → Bottom -->
<div class="uilib-modal uilib-modal--top" data-uilib-fx="top">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Unrolled Message</h2>
        <p class="uilib-modal__text">This modal opens like a <strong>roll</strong> that unfolds from the top. The effect is achieved using <code>transform: rotateX()</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Left → Right -->
<div class="uilib-modal uilib-modal--left" data-uilib-fx="left">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Unrolled Scroll</h2>
        <p class="uilib-modal__text">This modal opens from <strong>left to right</strong> like an unfolding parchment. The effect uses <code>rotateY()</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Bottom → Top -->
<div class="uilib-modal uilib-modal--bottom" data-uilib-fx="bottom">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Reverse Roll</h2>
        <p class="uilib-modal__text">This modal opens like a <strong>roll</strong> that unfolds from the bottom. The effect uses <code>rotateX(-90deg)</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Right → Left -->
<div class="uilib-modal uilib-modal--right" data-uilib-fx="right">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Reverse Roll</h2>
        <p class="uilib-modal__text">This modal opens from <strong>right to left</strong> like an unfolding parchment. The effect uses <code>rotateY(-90deg)</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Slide Left → Right -->
<div class="uilib-modal uilib-modal--slide-left" data-uilib-fx="slide-left">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Slide Roll L → R</h2>
        <p class="uilib-modal__text">This modal opens by <strong>sliding from the left</strong> while unfolding. Combines <code>translate3d(-150%, 0, 0)</code> and <code>rotateY(90deg)</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Slide Right → Left -->
<div class="uilib-modal uilib-modal--slide-right" data-uilib-fx="slide-right">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Slide Roll R → L</h2>
        <p class="uilib-modal__text">This modal opens by <strong>sliding from the right</strong> while unfolding. Combines <code>translate3d(150%, 0, 0)</code> and <code>rotateY(-90deg)</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Slide Top → Bottom -->
<div class="uilib-modal uilib-modal--slide-top" data-uilib-fx="slide-top">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Slide Roll T → B</h2>
        <p class="uilib-modal__text">This modal opens by <strong>sliding from the top</strong> while unfolding. Combines <code>translate3d(0, -150%, 0)</code> and <code>rotateX(90deg)</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Slide Bottom → Top -->
<div class="uilib-modal uilib-modal--slide-bottom" data-uilib-fx="slide-bottom">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Slide Roll B → T</h2>
        <p class="uilib-modal__text">This modal opens by <strong>sliding from the bottom</strong> while unfolding. Combines <code>translate3d(0, 150%, 0)</code> and <code>rotateX(-90deg)</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Spring -->
<div class="uilib-modal uilib-modal--spring" data-uilib-fx="spring">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Spring</h2>
        <p class="uilib-modal__text"><strong>Spring</strong> effect with a bounce! The modal starts at <code>scale(0)</code> and bounces to <code>scale(1)</code> with a <code>cubic-bezier(0.68, -0.55, 0.27, 1.55)</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Zoom + Rotation -->
<div class="uilib-modal uilib-modal--zoom-rotate" data-uilib-fx="zoom-rotate">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Zoom Rotate</h2>
        <p class="uilib-modal__text"><strong>Zoom while rotating</strong> effect! The modal goes from <code>scale(0) rotate(45deg)</code> to <code>scale(1) rotate(0deg)</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Perspective 3D -->
<div class="uilib-modal uilib-modal--perspective" data-uilib-fx="perspective">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">3D</h2>
        <p class="uilib-modal__text"><strong>Depth</strong> effect! The modal comes from far away <code>translateZ(-300px) rotateX(30deg)</code> to the center.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Origami Left → Right -->
<div class="uilib-modal uilib-modal--origami" data-uilib-fx="origami">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Origami L → R</h2>
        <p class="uilib-modal__text"><strong>Diagonal unfolding from the left</strong> effect! The modal unfolds from <code>rotate(-90deg) scale(0.3) skewX(20deg)</code> to center.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Bounce -->
<div class="uilib-modal uilib-modal--bounce" data-uilib-fx="bounce">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Bounce</h2>
        <p class="uilib-modal__text"><strong>Bounce</strong> effect! The modal arrives with a <code>bounceIn</code> animation of 0.8s.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Diagonal Top Left -->
<div class="uilib-modal uilib-modal--diagonal" data-uilib-fx="diagonal">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Diagonal Top Left</h2>
        <p class="uilib-modal__text"><strong>Diagonal slide from top left</strong> effect! The modal slides from <code>translate3d(-200%, -200%, 0) rotate(-45deg)</code> to center.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Convex -->
<div class="uilib-modal uilib-modal--convex" data-uilib-fx="convex">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Convex</h2>
        <p class="uilib-modal__text"><strong>Convex swelling</strong> effect! The modal starts as a small round bubble and <strong>inflates</strong> like a balloon to reach its final shape with a relief effect.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Diagonal Top Right -->
<div class="uilib-modal uilib-modal--diagonal-tr" data-uilib-fx="diagonal-tr">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Diagonal Top Right</h2>
        <p class="uilib-modal__text"><strong>Diagonal slide from top right</strong> effect! The modal slides from <code>translate3d(200%, -200%, 0) rotate(-45deg)</code> to center.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Diagonal Bottom Left -->
<div class="uilib-modal uilib-modal--diagonal-bl" data-uilib-fx="diagonal-bl">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Diagonal Bottom Left</h2>
        <p class="uilib-modal__text"><strong>Diagonal slide from bottom left</strong> effect! The modal slides from <code>translate3d(-200%, 200%, 0) rotate(45deg)</code> to center.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Diagonal Bottom Right -->
<div class="uilib-modal uilib-modal--diagonal-br" data-uilib-fx="diagonal-br">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Diagonal Bottom Right</h2>
        <p class="uilib-modal__text"><strong>Diagonal slide from bottom right</strong> effect! The modal slides from <code>translate3d(200%, 200%, 0) rotate(45deg)</code> to center.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Origami Right → Left -->
<div class="uilib-modal uilib-modal--origami-right" data-uilib-fx="origami-right">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Origami R → L</h2>
        <p class="uilib-modal__text"><strong>Diagonal unfolding from the right</strong> effect! The modal unfolds from <code>rotate(90deg) scale(0.3) skewX(-20deg)</code> to center.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Flip X -->
<div class="uilib-modal uilib-modal--flip-x" data-uilib-fx="flip-x">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Flip X</h2>
        <p class="uilib-modal__text">The modal flips around the X axis with <code>rotateX(180deg)</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Flip Y + Scale -->
<div class="uilib-modal uilib-modal--flip-ys" data-uilib-fx="flip-ys">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Flip Y + Scale</h2>
        <p class="uilib-modal__text">Combines <code>rotateY(180deg)</code> and <code>scale(0.3)</code> for a dynamic effect. The flip goes from <strong>left to right</strong>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Flip Y + Scale reverse -->
<div class="uilib-modal uilib-modal--flip-ys-reverse" data-uilib-fx="flip-ys-reverse">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Flip Y ← Scale</h2>
        <p class="uilib-modal__text">Combines <code>rotateY(-180deg)</code> and <code>scale(0.3)</code>. The flip goes from <strong>right to left</strong>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>

<!-- Flip Mix -->
<div class="uilib-modal uilib-modal--flip-mix" data-uilib-fx="flip-mix">
    <div class="uilib-modal__box">
        <h2 class="uilib-modal__title">Flip Mix</h2>
        <p class="uilib-modal__text"><strong>Double flip</strong> effect! The modal flips on both axes with <code>rotateX(180deg) rotateY(180deg) scale(0.3)</code>.</p>
        <button class="uilib-modal__close" data-uilib-close>Close</button>
    </div>
</div>`,
    css: `@import url("https://fonts.googleapis.com/css2?family=Faculty+Glyphic&display=swap");

/* ===== Modal Effects — UILibrary ===== */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Faculty Glyphic', Tahoma, Geneva, Verdana, sans-serif;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 40px;
    padding: 20px;
    /* Dark theme */
    background: linear-gradient(135deg, #0d0d1a, #101828, #0a1f38);
}

/* Branding header */
.uilib-head {
    text-align: center;
    color: #fff;
}
.uilib-head__title {
    font-size: 2.4rem;
    letter-spacing: 1px;
    margin-bottom: 6px;
}
.uilib-head__sub {
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.6);
}

/* Toolbar */
.uilib-toolbar {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
    justify-content: center;
    max-width: 1200px;
}

/* Glow button */
.uilib-btn {
    background: #11151c;
    color: #fff;
    font-size: 14px;
    font-weight: 300;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    padding: 12px 22px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 100px;
    cursor: pointer;
    outline: none;
    position: relative;
    overflow: visible;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.5s ease-in-out;
    flex: 0 0 auto;
    min-width: 100px;
}
.uilib-btn::before {
    content: '';
    position: absolute;
    width: 45%;
    height: 55%;
    border-radius: 50%;
    filter: blur(20px);
    opacity: 0.6;
    z-index: 1;
    transition: all 0.5s ease-in-out;
}
.uilib-btn span {
    position: relative;
    z-index: 2;
    white-space: nowrap;
}
.uilib-btn:hover {
    border-color: rgba(255, 255, 255, 0.6);
}
.uilib-btn:hover::before {
    width: 90%;
    height: 90%;
    filter: blur(15px);
    opacity: 0.8;
}

/* Color variants */
.uilib-btn--violet::before { background: #6c5ce7; }
.uilib-btn--violet:hover {
    background: #5a4bd1;
    box-shadow: 0 0 40px 10px rgba(108, 92, 231, 0.7), 0 0 75px 20px rgba(108, 92, 231, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--green::before { background: #00b894; }
.uilib-btn--green:hover {
    background: #00a381;
    box-shadow: 0 0 40px 10px rgba(0, 184, 148, 0.7), 0 0 75px 20px rgba(0, 184, 148, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--pink::before { background: #fd79a8; }
.uilib-btn--pink:hover {
    background: #e86a99;
    box-shadow: 0 0 40px 10px rgba(253, 121, 168, 0.7), 0 0 75px 20px rgba(253, 121, 168, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--yellow::before { background: #fdcb6e; }
.uilib-btn--yellow:hover {
    background: #f0b84d;
    box-shadow: 0 0 40px 10px rgba(253, 203, 110, 0.7), 0 0 75px 20px rgba(253, 203, 110, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--yellow span { color: #fff; }
.uilib-btn--light-violet::before { background: #a29bfe; }
.uilib-btn--light-violet:hover {
    background: #8b84e8;
    box-shadow: 0 0 40px 10px rgba(162, 155, 254, 0.7), 0 0 75px 20px rgba(162, 155, 254, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--red::before { background: #ff7675; }
.uilib-btn--red:hover {
    background: #e86a69;
    box-shadow: 0 0 40px 10px rgba(255, 118, 117, 0.7), 0 0 75px 20px rgba(255, 118, 117, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--blue::before { background: #74b9ff; }
.uilib-btn--blue:hover {
    background: #5a9fd9;
    box-shadow: 0 0 40px 10px rgba(116, 185, 255, 0.7), 0 0 75px 20px rgba(116, 185, 255, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--light-green::before { background: #55efc4; }
.uilib-btn--light-green:hover {
    background: #3dd4ab;
    box-shadow: 0 0 40px 10px rgba(85, 239, 196, 0.7), 0 0 75px 20px rgba(85, 239, 196, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--orange::before { background: #e17055; }
.uilib-btn--orange:hover {
    background: #d63031;
    box-shadow: 0 0 40px 10px rgba(225, 112, 85, 0.7), 0 0 75px 20px rgba(225, 112, 85, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--turquoise::before { background: #00cec9; }
.uilib-btn--turquoise:hover {
    background: #00b3b3;
    box-shadow: 0 0 40px 10px rgba(0, 206, 201, 0.7), 0 0 75px 20px rgba(0, 206, 201, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--cyan::before { background: #0984e3; }
.uilib-btn--cyan:hover {
    background: #0770c4;
    box-shadow: 0 0 40px 10px rgba(9, 132, 227, 0.7), 0 0 75px 20px rgba(9, 132, 227, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--magenta::before { background: #e84393; }
.uilib-btn--magenta:hover {
    background: #d63384;
    box-shadow: 0 0 40px 10px rgba(232, 67, 147, 0.7), 0 0 75px 20px rgba(232, 67, 147, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--dark-green::before { background: #00b894; }
.uilib-btn--dark-green:hover {
    background: #00997a;
    box-shadow: 0 0 40px 10px rgba(0, 184, 148, 0.7), 0 0 75px 20px rgba(0, 184, 148, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--yellow-orange::before { background: #fdcb6e; }
.uilib-btn--yellow-orange:hover {
    background: #f0b84d;
    box-shadow: 0 0 40px 10px rgba(253, 203, 110, 0.7), 0 0 75px 20px rgba(253, 203, 110, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--yellow-orange span { color: #fff; }
.uilib-btn--dark-violet::before { background: #6c5ce7; }
.uilib-btn--dark-violet:hover {
    background: #5a4bd1;
    box-shadow: 0 0 40px 10px rgba(108, 92, 231, 0.7), 0 0 75px 20px rgba(108, 92, 231, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--amber::before { background: #f39c12; }
.uilib-btn--amber:hover {
    background: #e67e22;
    box-shadow: 0 0 40px 10px rgba(243, 156, 18, 0.7), 0 0 75px 20px rgba(243, 156, 18, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--emerald::before { background: #2ecc71; }
.uilib-btn--emerald:hover {
    background: #27ae60;
    box-shadow: 0 0 40px 10px rgba(46, 204, 113, 0.7), 0 0 75px 20px rgba(46, 204, 113, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}
.uilib-btn--crimson::before { background: #e74c3c; }
.uilib-btn--crimson:hover {
    background: #c0392b;
    box-shadow: 0 0 40px 10px rgba(231, 76, 60, 0.7), 0 0 75px 20px rgba(231, 76, 60, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3);
}

@media (max-width: 768px) {
    .uilib-btn {
        font-size: 12px;
        padding: 8px 14px;
        min-width: 70px;
        letter-spacing: 1px;
    }
}
@media (max-width: 500px) {
    .uilib-btn {
        font-size: 10px;
        padding: 6px 10px;
        min-width: 55px;
        letter-spacing: 0.5px;
    }
    .uilib-toolbar { gap: 8px; }
}

/* Overlay */
.uilib-modal {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(4px);
    display: flex;
    justify-content: center;
    align-items: center;
    visibility: hidden;
    opacity: 0;
    transition: opacity 0.5s ease, visibility 0.5s ease;
    z-index: 999;
}
.uilib-modal.is-open {
    visibility: visible;
    opacity: 1;
}

/* Modal box */
.uilib-modal__box {
    background: #fff;
    border-radius: 24px;
    padding: 40px 48px;
    max-width: 500px;
    width: 90%;
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
    text-align: center;
    position: relative;
}
.uilib-modal__title {
    font-size: 2rem;
    color: #2d3436;
    margin-bottom: 12px;
}
.uilib-modal__text {
    font-size: 1.1rem;
    color: #636e72;
    line-height: 1.6;
    margin-bottom: 28px;
}
.uilib-modal__close {
    padding: 12px 32px;
    font-size: 1rem;
    font-weight: 600;
    color: #fff;
    background: #e17055;
    border: none;
    border-radius: 40px;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
}
.uilib-modal__close:hover {
    background: #d63031;
    transform: scale(1.04);
}

/* ============ EFFECTS ============ */

/* Top → Bottom */
.uilib-modal--top { perspective: 800px; }
.uilib-modal--top .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateX(90deg);
    transform-origin: top center;
    transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--top.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateX(0deg);
}

/* Left → Right */
.uilib-modal--left { perspective: 1000px; }
.uilib-modal--left .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateY(90deg);
    transform-origin: left center;
    transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--left.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateY(0deg);
}
.uilib-modal--left .uilib-modal__box::before {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    border-radius: 24px;
    background: linear-gradient(90deg, rgba(0,0,0,0.08) 0%, transparent 60%);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.8s ease;
}
.uilib-modal--left.is-open .uilib-modal__box::before { opacity: 1; }

/* Bottom → Top */
.uilib-modal--bottom { perspective: 800px; }
.uilib-modal--bottom .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateX(-90deg);
    transform-origin: bottom center;
    transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--bottom.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateX(0deg);
}

/* Right → Left */
.uilib-modal--right { perspective: 1000px; }
.uilib-modal--right .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateY(-90deg);
    transform-origin: right center;
    transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--right.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateY(0deg);
}
.uilib-modal--right .uilib-modal__box::before {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    border-radius: 24px;
    background: linear-gradient(270deg, rgba(0,0,0,0.08) 0%, transparent 60%);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.8s ease;
}
.uilib-modal--right.is-open .uilib-modal__box::before { opacity: 1; }

/* Slide Left → Right */
.uilib-modal--slide-left { perspective: 1000px; }
.uilib-modal--slide-left .uilib-modal__box {
    transform: translate3d(-150%, 0, 0) rotateY(90deg);
    transform-origin: left center;
    transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--slide-left.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateY(0deg);
}
.uilib-modal--slide-left .uilib-modal__box::before {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    border-radius: 24px;
    background: linear-gradient(90deg, rgba(0,0,0,0.08) 0%, transparent 60%);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.9s ease;
}
.uilib-modal--slide-left.is-open .uilib-modal__box::before { opacity: 1; }

/* Slide Right → Left */
.uilib-modal--slide-right { perspective: 1000px; }
.uilib-modal--slide-right .uilib-modal__box {
    transform: translate3d(150%, 0, 0) rotateY(-90deg);
    transform-origin: right center;
    transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--slide-right.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateY(0deg);
}
.uilib-modal--slide-right .uilib-modal__box::before {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    border-radius: 24px;
    background: linear-gradient(270deg, rgba(0,0,0,0.08) 0%, transparent 60%);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.9s ease;
}
.uilib-modal--slide-right.is-open .uilib-modal__box::before { opacity: 1; }

/* Slide Top → Bottom */
.uilib-modal--slide-top { perspective: 800px; }
.uilib-modal--slide-top .uilib-modal__box {
    transform: translate3d(0, -150%, 0) rotateX(90deg);
    transform-origin: top center;
    transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--slide-top.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateX(0deg);
}

/* Slide Bottom → Top */
.uilib-modal--slide-bottom { perspective: 800px; }
.uilib-modal--slide-bottom .uilib-modal__box {
    transform: translate3d(0, 150%, 0) rotateX(-90deg);
    transform-origin: bottom center;
    transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--slide-bottom.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotateX(0deg);
}

/* Spring */
.uilib-modal--spring .uilib-modal__box {
    transform: scale(0) rotate(0deg);
    transition: transform 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55);
}
.uilib-modal--spring.is-open .uilib-modal__box {
    transform: scale(1) rotate(0deg);
}

/* Zoom + Rotation */
.uilib-modal--zoom-rotate .uilib-modal__box {
    transform: scale(0) rotate(45deg);
    transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--zoom-rotate.is-open .uilib-modal__box {
    transform: scale(1) rotate(0deg);
}

/* Perspective 3D */
.uilib-modal--perspective { perspective: 600px; }
.uilib-modal--perspective .uilib-modal__box {
    transform: translateZ(-300px) rotateX(30deg);
    transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--perspective.is-open .uilib-modal__box {
    transform: translateZ(0) rotateX(0deg);
}

/* Origami Left → Right */
.uilib-modal--origami .uilib-modal__box {
    transform: rotate(-90deg) scale(0.3) skewX(20deg);
    transform-origin: top left;
    transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--origami.is-open .uilib-modal__box {
    transform: rotate(0deg) scale(1) skewX(0deg);
}

/* Bounce */
@keyframes uilibBounceIn {
    0%   { transform: scale(0.3); opacity: 0; }
    50%  { transform: scale(1.1); }
    70%  { transform: scale(0.9); }
    100% { transform: scale(1); opacity: 1; }
}
.uilib-modal--bounce .uilib-modal__box {
    transform: scale(0.3);
    opacity: 0;
}
.uilib-modal--bounce.is-open .uilib-modal__box {
    animation: uilibBounceIn 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards;
}

/* Diagonal Top Left */
.uilib-modal--diagonal .uilib-modal__box {
    transform: translate3d(-200%, 200%, 0) rotate(45deg);
    transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--diagonal.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotate(0deg);
}

/* Convex */
.uilib-modal--convex { perspective: 800px; }
.uilib-modal--convex .uilib-modal__box {
    transform: scale(0.3) rotateX(20deg) rotateY(20deg);
    border-radius: 50%;
    opacity: 0;
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5), inset 0 -20px 40px rgba(0,0,0,0.1), inset 0 20px 40px rgba(255,255,255,0.3);
    transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), border-radius 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease, box-shadow 0.8s ease;
}
.uilib-modal--convex.is-open .uilib-modal__box {
    transform: scale(1) rotateX(0deg) rotateY(0deg);
    border-radius: 24px;
    opacity: 1;
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5), inset 0 -10px 30px rgba(0,0,0,0.05), inset 0 10px 30px rgba(255,255,255,0.2);
}
.uilib-modal--convex .uilib-modal__box::before {
    content: '';
    position: absolute;
    top: -2px; left: -2px; right: -2px; bottom: -2px;
    border-radius: inherit;
    background: linear-gradient(145deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(0,0,0,0.05) 100%);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.8s ease;
}
.uilib-modal--convex.is-open .uilib-modal__box::before { opacity: 1; }
.uilib-modal--convex .uilib-modal__box::after {
    content: '';
    position: absolute;
    top: 10%; left: 20%;
    width: 60%; height: 30%;
    border-radius: 50%;
    background: radial-gradient(ellipse, rgba(255,255,255,0.15) 0%, transparent 70%);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.8s ease 0.3s;
}
.uilib-modal--convex.is-open .uilib-modal__box::after { opacity: 1; }

/* Diagonal Top Right */
.uilib-modal--diagonal-tr .uilib-modal__box {
    transform: translate3d(200%, -200%, 0) rotate(-45deg);
    transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--diagonal-tr.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotate(0deg);
}

/* Diagonal Bottom Left */
.uilib-modal--diagonal-bl .uilib-modal__box {
    transform: translate3d(-200%, -200%, 0) rotate(-45deg);
    transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--diagonal-bl.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotate(0deg);
}

/* Diagonal Bottom Right */
.uilib-modal--diagonal-br .uilib-modal__box {
    transform: translate3d(200%, 200%, 0) rotate(45deg);
    transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--diagonal-br.is-open .uilib-modal__box {
    transform: translate3d(0, 0, 0) rotate(0deg);
}

/* Origami Right → Left */
.uilib-modal--origami-right .uilib-modal__box {
    transform: rotate(90deg) scale(0.3) skewX(-20deg);
    transform-origin: top right;
    transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--origami-right.is-open .uilib-modal__box {
    transform: rotate(0deg) scale(1) skewX(0deg);
}

/* Flip X */
.uilib-modal--flip-x { perspective: 800px; }
.uilib-modal--flip-x .uilib-modal__box {
    transform: rotateX(180deg);
    transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--flip-x.is-open .uilib-modal__box {
    transform: rotateX(0deg);
}

/* Flip Y + Scale */
.uilib-modal--flip-ys { perspective: 800px; }
.uilib-modal--flip-ys .uilib-modal__box {
    transform: rotateY(180deg) scale(0.3);
    transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--flip-ys.is-open .uilib-modal__box {
    transform: rotateY(0deg) scale(1);
}

/* Flip Y + Scale reverse */
.uilib-modal--flip-ys-reverse { perspective: 800px; }
.uilib-modal--flip-ys-reverse .uilib-modal__box {
    transform: rotateY(-180deg) scale(0.3);
    transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--flip-ys-reverse.is-open .uilib-modal__box {
    transform: rotateY(0deg) scale(1);
}

/* Flip Mix */
.uilib-modal--flip-mix { perspective: 800px; }
.uilib-modal--flip-mix .uilib-modal__box {
    transform: rotateX(180deg) rotateY(180deg) scale(0.3);
    transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.uilib-modal--flip-mix.is-open .uilib-modal__box {
    transform: rotateX(0deg) rotateY(0deg) scale(1);
}

@media (max-width: 600px) {
    .uilib-modal__box { padding: 28px 20px; }
    .uilib-modal__title { font-size: 1.6rem; }
}`,
    js: `/* ===== Modal Effects — UILibrary ===== */
(() => {
    // Map every overlay by its effect key
    const registry = new Map();
    document.querySelectorAll('[data-uilib-fx]').forEach((overlay) => {
        registry.set(overlay.dataset.uilibFx, overlay);
    });

    const openModal = (overlay) => overlay.classList.add('is-open');
    const closeModal = (overlay) => overlay.classList.remove('is-open');

    // Open buttons
    document.querySelectorAll('[data-uilib-open]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const overlay = registry.get(trigger.dataset.uilibOpen);
            if (overlay) openModal(overlay);
        });
    });

    // Close buttons + click-outside
    registry.forEach((overlay) => {
        overlay.querySelector('[data-uilib-close]')
            ?.addEventListener('click', () => closeModal(overlay));

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal(overlay);
        });
    });

    // Escape key closes any open modal
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        registry.forEach((overlay) => {
            if (overlay.classList.contains('is-open')) closeModal(overlay);
        });
    });
})();`,
  },
  {
    id: "morph-hero",
    title: "Morph Hero",
    category: "Heroes",
    keywords: ["morph", "text", "hero", "gooey", "blur", "words", "svg filter"],
    addedAt: "2026-07-01",
    views: 5680,
    likes: 421,
    html: `<!-- ===== UILibrary — Morph Hero ===== -->
<div class="uilib-noise"></div>

<!-- Threshold filter for the morph effect -->
<svg class="uilib-filters" aria-hidden="true">
    <defs>
        <filter id="uilibThreshold">
            <feColorMatrix in="SourceGraphic" type="matrix"
                values="1 0 0 0 0
                        0 1 0 0 0
                        0 0 1 0 0
                        0 0 0 25 -9" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
    </defs>
</svg>

<section class="uilib-hero">
    <div class="uilib-morph">
        <div class="uilib-morph__rotator">
            <span class="uilib-morph__word">UILIBRARY</span>
            <span class="uilib-morph__word">DESIGN</span>
            <span class="uilib-morph__word">DEVELOP</span>
        </div>
    </div>
    <p class="uilib-hero__tagline">The Art of Code</p>
    <div class="uilib-scroll">
        <div class="uilib-scroll__mouse">
            <div class="uilib-scroll__wheel"></div>
        </div>
    </div>
</section>

<section class="uilib-panel">
    <div class="uilib-panel__copy">
        <h2 class="uilib-panel__heading">We Build Digital<br />Legacies.</h2>
        <p class="uilib-panel__text">
            In a world of noise, we create clarity. Our studio merges strategic
            foresight with impeccable design to forge digital products that
            stand the test of time and define the future of interaction.
        </p>
    </div>
    <div class="uilib-feature">
        <h3 class="uilib-feature__title">Visionary Craft</h3>
        <p class="uilib-feature__text">
            We don't chase trends; we set them. By deconstructing complex problems
            into elegant solutions, we empower brands to connect with their
            audience in meaningful, lasting ways.
        </p>
    </div>
</section>`,
    css: `@import url("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&display=swap");

/* ===== UILibrary — Morph Hero ===== */

:root {
    --uilib-bg: #0a0a0a;
    --uilib-text: #e1e1e1;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    min-height: 100vh;
    overflow-x: hidden;
    display: block;
    color: var(--uilib-text);
    background-color: var(--uilib-bg);
    font-family: "Space Grotesk", sans-serif;
}

/* Noise overlay */
.uilib-noise {
    position: fixed;
    inset: 0;
    z-index: 9999;
    pointer-events: none;
    opacity: 0.05;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

.uilib-filters {
    position: absolute;
    width: 0;
    height: 0;
    pointer-events: none;
}

/* Hero */
.uilib-hero {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

/* Morphing word stack */
.uilib-morph {
    position: relative;
    font-size: clamp(3rem, 15vw, 10rem);
    font-weight: 700;
    filter: url(#uilibThreshold);
    user-select: none;
}

.uilib-morph__rotator {
    position: relative;
    width: 100%;
    min-width: 14ch;
    height: 1.2em;
    display: flex;
    justify-content: center;
    align-items: center;
}

.uilib-morph__word {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0;
    color: var(--uilib-text);
    white-space: nowrap;
    animation: uilib-rotate-words 9s infinite ease-in-out;
}

.uilib-morph__word:nth-child(1) { animation-delay: 0s; }
.uilib-morph__word:nth-child(2) { animation-delay: 3s; }
.uilib-morph__word:nth-child(3) { animation-delay: 6s; }

@keyframes uilib-rotate-words {
    0% {
        opacity: 0;
        filter: blur(20px);
        transform: translate(-50%, -50%) scale(0.8);
    }
    5% {
        opacity: 0.5;
        filter: blur(10px);
    }
    15%, 35% {
        opacity: 1;
        filter: blur(0px);
        transform: translate(-50%, -50%) scale(1);
    }
    45% {
        opacity: 0.5;
        filter: blur(10px);
    }
    50%, 100% {
        opacity: 0;
        filter: blur(20px);
        transform: translate(-50%, -50%) scale(1.2);
    }
}

/* Tagline */
.uilib-hero__tagline {
    margin-top: 2rem;
    font-size: 1.2rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: #888;
    opacity: 0;
    animation: uilib-fade-up 1s ease-out 1s forwards;
}

@keyframes uilib-fade-up {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
}

@keyframes uilib-fade-in {
    to { opacity: 1; }
}

/* Scroll indicator */
.uilib-scroll {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    opacity: 0;
    animation: uilib-fade-in 1s ease-out 2s forwards;
}

.uilib-scroll__mouse {
    position: relative;
    width: 24px;
    height: 40px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 20px;
}

.uilib-scroll__wheel {
    position: absolute;
    top: 8px;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: 6px;
    background: #fff;
    border-radius: 2px;
    animation: uilib-scroll 1.5s infinite;
}

@keyframes uilib-scroll {
    0%   { transform: translate(-50%, 0); opacity: 1; }
    100% { transform: translate(-50%, 15px); opacity: 0; }
}

/* Content panel */
.uilib-panel {
    max-width: 1200px;
    margin: 0 auto;
    padding: 8rem 2rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
}

.uilib-panel__heading {
    font-size: 3rem;
    line-height: 1.1;
    margin-bottom: 2rem;
}

.uilib-panel__text {
    font-size: 1.1rem;
    color: #aaa;
    line-height: 1.6;
}

/* Feature card */
.uilib-feature {
    position: relative;
    overflow: hidden;
    padding: 2rem;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 1px;
}

.uilib-feature__title {
    margin-bottom: 1rem;
}

.uilib-feature__text {
    font-size: 1.1rem;
    color: #aaa;
    line-height: 1.6;
}

.uilib-feature::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.06), transparent 60%);
    opacity: 0;
    transition: opacity 0.5s;
}

.uilib-feature:hover::before { opacity: 1; }
.uilib-feature:hover {
    border-color: rgba(255, 255, 255, 0.2);
}

@media (max-width: 768px) {
    .uilib-panel {
        grid-template-columns: 1fr;
        padding: 4rem 1.5rem;
    }
    .uilib-morph {
        font-size: 15vw;
    }
}`,
    js: ``,
  },
  {
    id: "pure-css-effects-showcase",
    title: "Pure CSS Effects Showcase",
    category: "Effects",
    keywords: ["glitch", "cursor", "marquee", "scramble", "spotlight", "tilt", "glassmorphism", "aurora"],
    addedAt: "2026-06-30",
    views: 9860,
    likes: 768,
    html: `<!-- ===== UILibrary — Pure CSS Effects ===== -->

<!-- Cursor -->
<div id="uilib-cursor-dot"></div>
<div id="uilib-cursor-ring"></div>

<!-- Aurora background -->
<div class="uilib-aurora" aria-hidden="true">
  <div class="uilib-aurora__blob"></div>
  <div class="uilib-aurora__blob"></div>
  <div class="uilib-aurora__blob"></div>
</div>
<div class="uilib-noise" aria-hidden="true"></div>

<div class="uilib-page">
  <!-- Hero: glitch + split reveal -->
  <section class="uilib-section uilib-hero">
    <div class="uilib-reveal">
      <span class="uilib-tag">no libraries. no mercy.</span>
    </div>
    <div class="uilib-glitch-wrap uilib-reveal">
      <h1 class="uilib-glitch" data-text="UILIBRARY">UILIBRARY</h1>
    </div>
    <p class="uilib-hero__sub">
      <span>no&nbsp;react.</span>&nbsp;
      <span>no&nbsp;gsap.</span>&nbsp;
      <span>no&nbsp;tailwind.</span>&nbsp;
      <span>just&nbsp;craft.</span>
    </p>
  </section>

  <div class="uilib-divider"></div>

  <!-- Marquee -->
  <div class="uilib-marquee" aria-hidden="true">
    <div class="uilib-marquee__track" id="uilib-marquee-track">
      <!-- populated by JS -->
    </div>
  </div>

  <!-- Glass cards -->
  <section class="uilib-section">
    <span class="uilib-tag uilib-reveal">01 — Glassmorphism + Conic Border</span>
    <div class="uilib-cards">
      <div class="uilib-card uilib-reveal" data-tilt>
        <span class="uilib-card__icon">✦</span>
        <p class="uilib-card__title">Animated Conic Border</p>
        <p class="uilib-card__desc">@property --uilib-angle spins a conic-gradient on hover for a living light effect.</p>
      </div>
      <div class="uilib-card uilib-reveal" data-tilt>
        <span class="uilib-card__icon">◈</span>
        <p class="uilib-card__title">Shimmer Sweep</p>
        <p class="uilib-card__desc">background-position transition slides a highlight across the glass surface.</p>
      </div>
      <div class="uilib-card uilib-reveal" data-tilt>
        <span class="uilib-card__icon">⬡</span>
        <p class="uilib-card__title">3D Tilt</p>
        <p class="uilib-card__desc">JavaScript rotateX/Y on mousemove with perspective gives true spatial depth.</p>
      </div>
    </div>
  </section>

  <div class="uilib-divider"></div>

  <!-- Scramble text -->
  <section class="uilib-section">
    <span class="uilib-tag uilib-reveal">02 — Text Scramble</span>
    <div id="uilib-scramble" class="uilib-reveal">Hover me</div>
    <p class="uilib-hint uilib-reveal">hover or tap to scramble</p>
  </section>

  <div class="uilib-divider"></div>

  <!-- Spotlight -->
  <section class="uilib-section uilib-spotlight">
    <canvas id="uilib-spotlight-canvas"></canvas>
    <div class="uilib-spotlight__content">
      <span class="uilib-tag uilib-reveal">03 — Spotlight Cursor</span>
      <br><br>
      <p class="uilib-spotlight__label uilib-reveal">move your cursor here</p>
      <p class="uilib-hint uilib-reveal">no canvas library. just canvas api.</p>
    </div>
  </section>

  <div class="uilib-divider"></div>
</div>`,
    css: `@import url("https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=JetBrains+Mono:ital@0;1&display=swap");

/* ===== UILibrary — Pure CSS Effects ===== */

*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --uilib-bg: #0a0810;
  --uilib-surface: rgba(255, 255, 255, 0.04);
  --uilib-border: rgba(255, 255, 255, 0.1);
  --uilib-text: #f2ede8;
  --uilib-muted: rgba(242, 237, 232, 0.35);
  --uilib-accent-1: #ffb457;
  --uilib-accent-2: #ff5d8f;
  --uilib-accent-3: #9d7bff;
  --uilib-font-display: "Syne", sans-serif;
  --uilib-font-mono: "JetBrains Mono", monospace;
}

html {
  scroll-behavior: smooth;
}

body {
  min-height: 100vh;
  overflow-x: hidden;
  display: block;
  cursor: none;
  background: var(--uilib-bg);
  color: var(--uilib-text);
  font-family: var(--uilib-font-mono);
}

/* ── Custom cursor ── */
#uilib-cursor-dot {
  width: 8px;
  height: 8px;
  position: fixed;
  top: 0;
  left: 0;
  background: var(--uilib-accent-1);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition: transform 0.1s, width 0.2s, height 0.2s, background 0.2s;
  mix-blend-mode: exclusion;
}

#uilib-cursor-ring {
  width: 36px;
  height: 36px;
  position: fixed;
  top: 0;
  left: 0;
  border: 1.5px solid rgba(255, 180, 87, 0.5);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9998;
  transform: translate(-50%, -50%);
  transition: transform 0.12s cubic-bezier(0.23, 1, 0.32, 1), width 0.3s, height 0.3s, border-color 0.3s;
}

body:has(a:hover) #uilib-cursor-dot,
body:has(.uilib-card:hover) #uilib-cursor-dot {
  width: 16px;
  height: 16px;
  background: var(--uilib-accent-2);
}
body:has(a:hover) #uilib-cursor-ring,
body:has(.uilib-card:hover) #uilib-cursor-ring {
  width: 64px;
  height: 64px;
  border-color: var(--uilib-accent-2);
}

/* ── Aurora mesh background ── */
.uilib-aurora {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.uilib-aurora__blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.18;
  animation: uilib-aurora-drift 16s ease-in-out infinite alternate;
}

.uilib-aurora__blob:nth-child(1) {
  width: 70vw;
  height: 60vh;
  top: -20%;
  left: -10%;
  background: radial-gradient(circle, #ffb457 0%, transparent 70%);
  animation-duration: 14s;
}
.uilib-aurora__blob:nth-child(2) {
  width: 50vw;
  height: 70vh;
  top: 20%;
  right: -15%;
  background: radial-gradient(circle, #ff5d8f 0%, transparent 70%);
  animation-duration: 18s;
  animation-delay: -6s;
}
.uilib-aurora__blob:nth-child(3) {
  width: 55vw;
  height: 55vh;
  bottom: -10%;
  left: 30%;
  background: radial-gradient(circle, #9d7bff 0%, transparent 70%);
  animation-duration: 20s;
  animation-delay: -3s;
}

@keyframes uilib-aurora-drift {
  0%   { transform: translate(0, 0) scale(1); }
  33%  { transform: translate(6vw, -4vh) scale(1.08); }
  66%  { transform: translate(-4vw, 5vh) scale(0.95); }
  100% { transform: translate(3vw, 2vh) scale(1.05); }
}

/* ── Noise overlay ── */
.uilib-noise {
  position: fixed;
  inset: 0;
  z-index: 1;
  opacity: 0.045;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px 200px;
}

/* ── Layout ── */
.uilib-page {
  position: relative;
  z-index: 2;
}

.uilib-section {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 6rem 2rem;
  gap: 3rem;
}

.uilib-tag {
  font-family: var(--uilib-font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--uilib-muted);
  border: 1px solid var(--uilib-border);
  padding: 0.35rem 0.8rem;
  border-radius: 2rem;
}

/* ── Effect 1: glitch hero text ── */
.uilib-hero {
  position: relative;
}

.uilib-glitch-wrap {
  position: relative;
  display: inline-block;
}

.uilib-glitch {
  position: relative;
  font-family: var(--uilib-font-display);
  font-size: clamp(3.5rem, 12vw, 10rem);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.04em;
  background: linear-gradient(135deg, var(--uilib-accent-1) 0%, var(--uilib-accent-3) 50%, var(--uilib-accent-2) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: uilib-glitch-main 5s infinite;
}

.uilib-glitch::before,
.uilib-glitch::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  font-family: var(--uilib-font-display);
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
  letter-spacing: inherit;
  pointer-events: none;
}

.uilib-glitch::before {
  -webkit-text-fill-color: var(--uilib-accent-2);
  clip-path: polygon(0 30%, 100% 30%, 100% 50%, 0 50%);
  animation: uilib-glitch-before 5s infinite;
  opacity: 0.7;
}

.uilib-glitch::after {
  -webkit-text-fill-color: var(--uilib-accent-3);
  clip-path: polygon(0 60%, 100% 60%, 100% 80%, 0 80%);
  animation: uilib-glitch-after 5s infinite;
  opacity: 0.7;
}

@keyframes uilib-glitch-main {
  0%, 94%, 100% { transform: none; }
  95% { transform: skewX(-0.5deg); }
  96% { transform: skewX(0.8deg) translateX(-3px); }
  97% { transform: none; }
  98% { transform: translateX(3px); }
  99% { transform: skewX(-0.3deg); }
}

@keyframes uilib-glitch-before {
  0%, 94%, 100% { transform: none; opacity: 0; }
  95% { transform: translateX(-6px); opacity: 0.7; }
  96% { transform: translateX(4px) scaleY(1.02); opacity: 0.7; }
  97% { transform: none; opacity: 0; }
  98%, 99% { transform: translateX(-3px); opacity: 0.5; }
}

@keyframes uilib-glitch-after {
  0%, 95%, 100% { transform: none; opacity: 0; }
  96% { transform: translateX(6px); opacity: 0.7; }
  97% { transform: translateX(-4px); opacity: 0.7; }
  98% { transform: none; opacity: 0; }
  99% { transform: translateX(2px); opacity: 0.4; }
}

.uilib-hero__sub {
  font-family: var(--uilib-font-mono);
  font-size: clamp(0.8rem, 2vw, 1.1rem);
  color: var(--uilib-muted);
  letter-spacing: 0.08em;
  margin-top: 1.5rem;
  overflow: hidden;
}

.uilib-hero__sub span {
  display: inline-block;
  animation: uilib-reveal-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.uilib-hero__sub span:nth-child(2) { animation-delay: 0.15s; }
.uilib-hero__sub span:nth-child(3) { animation-delay: 0.3s; }
.uilib-hero__sub span:nth-child(4) { animation-delay: 0.45s; }

@keyframes uilib-reveal-up {
  from { transform: translateY(120%); opacity: 0; }
  to   { transform: translateY(0); opacity: 1; }
}

/* ── Effect 2: glass cards ── */
.uilib-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
  width: 100%;
  max-width: 900px;
}

.uilib-card {
  position: relative;
  border-radius: 20px;
  padding: 2rem;
  background: var(--uilib-surface);
  border: 1px solid var(--uilib-border);
  backdrop-filter: blur(20px) saturate(1.4);
  -webkit-backdrop-filter: blur(20px) saturate(1.4);
  overflow: hidden;
  transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.4s;
  transform-style: preserve-3d;
  cursor: none;
}

.uilib-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.07) 50%, transparent 60%);
  background-size: 200% 100%;
  background-position: -100% 0;
  transition: background-position 0.6s ease;
  border-radius: inherit;
  pointer-events: none;
}
.uilib-card:hover::before {
  background-position: 200% 0;
}

.uilib-card::after {
  content: "";
  position: absolute;
  inset: -1px;
  border-radius: 21px;
  background: conic-gradient(from var(--uilib-angle, 0deg), var(--uilib-accent-1), var(--uilib-accent-2), var(--uilib-accent-3), var(--uilib-accent-1));
  z-index: -1;
  opacity: 0;
  transition: opacity 0.4s;
  animation: uilib-border-spin 4s linear infinite;
}
.uilib-card:hover::after {
  opacity: 1;
}

@property --uilib-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

@keyframes uilib-border-spin {
  to { --uilib-angle: 360deg; }
}

.uilib-card__icon {
  font-size: 2rem;
  margin-bottom: 1rem;
  display: block;
}

.uilib-card__title {
  font-family: var(--uilib-font-display);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin-bottom: 0.5rem;
  color: var(--uilib-text);
}

.uilib-card__desc {
  font-size: 0.75rem;
  line-height: 1.7;
  color: var(--uilib-muted);
  font-style: italic;
}

/* ── Effect 3: marquee ── */
.uilib-marquee {
  width: 100%;
  overflow: hidden;
  border-top: 1px solid var(--uilib-border);
  border-bottom: 1px solid var(--uilib-border);
  padding: 1.2rem 0;
}

.uilib-marquee__track {
  display: flex;
  width: max-content;
  gap: 3rem;
  animation: uilib-marquee-scroll 22s linear infinite;
}

.uilib-marquee:hover .uilib-marquee__track {
  animation-play-state: paused;
}

.uilib-marquee__item {
  font-family: var(--uilib-font-display);
  font-size: 1.1rem;
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--uilib-muted);
  transition: color 0.3s;
}
.uilib-marquee__item:hover {
  color: var(--uilib-accent-1);
}

.uilib-marquee__sep {
  color: var(--uilib-accent-2);
  margin: 0;
}

@keyframes uilib-marquee-scroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

/* ── Effect 4: scramble text ── */
#uilib-scramble {
  font-family: var(--uilib-font-display);
  font-size: clamp(1.5rem, 5vw, 3.5rem);
  font-weight: 400;
  letter-spacing: -0.03em;
  text-align: center;
  cursor: none;
  color: var(--uilib-text);
  max-width: 700px;
  line-height: 1.2;
}

.uilib-hint {
  font-size: 0.7rem;
  color: var(--uilib-muted);
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-top: 1rem;
}

/* ── Effect 5: spotlight ── */
.uilib-spotlight {
  position: relative;
  min-height: 60vh;
}

#uilib-spotlight-canvas {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: 0;
  transition: opacity 0.4s;
}
.uilib-spotlight:hover #uilib-spotlight-canvas {
  opacity: 1;
}

.uilib-spotlight__content {
  position: relative;
  z-index: 1;
  text-align: center;
}

.uilib-spotlight__label {
  font-family: var(--uilib-font-display);
  font-size: clamp(1rem, 3vw, 1.6rem);
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* ── Scroll reveal ── */
.uilib-reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.uilib-reveal.is-in-view {
  opacity: 1;
  transform: none;
}
.uilib-reveal:nth-child(2) { transition-delay: 0.1s; }
.uilib-reveal:nth-child(3) { transition-delay: 0.2s; }
.uilib-reveal:nth-child(4) { transition-delay: 0.3s; }

/* ── Divider ── */
.uilib-divider {
  width: 100%;
  height: 1px;
  position: relative;
  z-index: 2;
  background: linear-gradient(90deg, transparent, var(--uilib-border) 30%, var(--uilib-border) 70%, transparent);
}

a {
  color: var(--uilib-accent-1);
  text-decoration: none;
}`,
    js: `/* ── Custom cursor ── */
const uilibDot = document.getElementById("uilib-cursor-dot");
const uilibRing = document.getElementById("uilib-cursor-ring");
let uilibRx = 0, uilibRy = 0, uilibMx = 0, uilibMy = 0;

document.addEventListener("mousemove", (e) => {
  uilibMx = e.clientX;
  uilibMy = e.clientY;
  uilibDot.style.left = uilibMx + "px";
  uilibDot.style.top = uilibMy + "px";
});

const uilibTrailRing = () => {
  uilibRx += (uilibMx - uilibRx) * 0.14;
  uilibRy += (uilibMy - uilibRy) * 0.14;
  uilibRing.style.left = uilibRx + "px";
  uilibRing.style.top = uilibRy + "px";
  requestAnimationFrame(uilibTrailRing);
};
uilibTrailRing();

/* ── Marquee ── */
const uilibLabels = [
  "Glitch", "Aurora", "Glassmorphism", "Scramble",
  "Spotlight", "Conic Border", "3D Tilt", "Noise", "Counter"
];
const uilibTrack = document.getElementById("uilib-marquee-track");
const uilibBuildRow = () =>
  uilibLabels
    .map((t) => '<span class="uilib-marquee__item">' + t + '</span><span class="uilib-marquee__sep">✦</span>')
    .join("");
uilibTrack.innerHTML = uilibBuildRow() + uilibBuildRow(); // duplicate for seamless loop

/* ── 3D tilt ── */
document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = "perspective(700px) rotateY(" + (x * 14) + "deg) rotateX(" + (-y * 14) + "deg) scale(1.03)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transition = "transform .6s cubic-bezier(.23,1,.32,1), box-shadow .4s";
    card.style.transform = "";
    setTimeout(() => (card.style.transition = ""), 600);
  });
  card.addEventListener("mouseenter", () => {
    card.style.transition = "transform .12s ease, box-shadow .4s";
  });
});

/* ── Text scramble ── */
const UILIB_CHARS = "!<>-_\\\\/[]{}—=+*^?#░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌";
const uilibScrambleEl = document.getElementById("uilib-scramble");
const UILIB_PHRASES = [
  "no libraries. no mercy.",
  "your cursor > their framework.",
  "ship it. no deps. no regrets.",
  "the browser is enough.",
  "pure css goes hard. ✦"
];
let uilibPhraseIdx = 0;
let uilibScrambleTimer = null;

function uilibScramble(el, newText) {
  clearInterval(uilibScrambleTimer);
  const len = Math.max(el.innerText.length, newText.length);
  let iter = 0;
  uilibScrambleTimer = setInterval(() => {
    el.innerText = newText
      .split("")
      .map((ch, i) => {
        if (i < iter) return newText[i];
        if (ch === " ") return " ";
        return UILIB_CHARS[Math.floor(Math.random() * UILIB_CHARS.length)];
      })
      .join("");
    if (iter >= len + 4) clearInterval(uilibScrambleTimer);
    iter += 0.6;
  }, 38);
}

uilibScrambleEl.addEventListener("mouseenter", () => {
  uilibPhraseIdx = (uilibPhraseIdx + 1) % UILIB_PHRASES.length;
  uilibScramble(uilibScrambleEl, UILIB_PHRASES[uilibPhraseIdx]);
});
uilibScramble(uilibScrambleEl, UILIB_PHRASES[0]); // init

/* ── Spotlight canvas ── */
const uilibSpotSection = document.querySelector(".uilib-spotlight");
const uilibCanvas = document.getElementById("uilib-spotlight-canvas");
const uilibCtx = uilibCanvas.getContext("2d");
let uilibSlx = -999, uilibSly = -999;

function uilibResizeCanvas() {
  const r = uilibSpotSection.getBoundingClientRect();
  uilibCanvas.width = r.width;
  uilibCanvas.height = r.height;
}
uilibResizeCanvas();
window.addEventListener("resize", uilibResizeCanvas);

uilibSpotSection.addEventListener("mousemove", (e) => {
  const r = uilibSpotSection.getBoundingClientRect();
  uilibSlx = e.clientX - r.left;
  uilibSly = e.clientY - r.top;
});
uilibSpotSection.addEventListener("mouseleave", () => {
  uilibSlx = -999;
  uilibSly = -999;
});

const uilibDrawSpotlight = () => {
  uilibCtx.clearRect(0, 0, uilibCanvas.width, uilibCanvas.height);
  if (uilibSlx !== -999) {
    const g = uilibCtx.createRadialGradient(uilibSlx, uilibSly, 0, uilibSlx, uilibSly, 260);
    g.addColorStop(0, "rgba(255,180,87,.12)");
    g.addColorStop(0.5, "rgba(157,123,255,.06)");
    g.addColorStop(1, "transparent");
    uilibCtx.fillStyle = g;
    uilibCtx.fillRect(0, 0, uilibCanvas.width, uilibCanvas.height);
  }
  requestAnimationFrame(uilibDrawSpotlight);
};
uilibDrawSpotlight();

/* ── Scroll reveal ── */
const uilibReveals = document.querySelectorAll(".uilib-reveal");
const uilibRevealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("is-in-view");
    });
  },
  { threshold: 0.12 }
);
uilibReveals.forEach((el) => uilibRevealObserver.observe(el));`,
  },
  {
    id: "aurora-text",
    title: "Aurora Text",
    category: "Text",
    keywords: ["gradient", "heading", "flow", "colorful"],
    addedAt: "2026-07-02",
    views: 4210,
    likes: 318,
    html: `<h1 class="aurora-text">AURORA</h1>`,
    css: `.aurora-text {
  font-size: 56px;
  font-weight: 800;
  letter-spacing: 4px;
  background: linear-gradient(90deg, #7cff67, #B497CF, #5227FF, #7cff67);
  background-size: 300% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: aurora-flow 4s linear infinite;
}

@keyframes aurora-flow {
  to { background-position: 300% 0; }
}`,
    js: ``,
  },
  {
    id: "magnetic-button",
    title: "Magnetic Button",
    category: "Buttons",
    keywords: ["hover", "cursor", "follow", "interactive"],
    addedAt: "2026-06-28",
    views: 6840,
    likes: 542,
    html: `<button class="magnet" id="magnet">Magnetic</button>`,
    css: `.magnet {
  padding: 18px 44px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: #111;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
  transition: transform 0.2s ease-out;
}`,
    js: `var btn = document.getElementById("magnet");
document.body.addEventListener("mousemove", function (e) {
  var r = btn.getBoundingClientRect();
  var dx = e.clientX - (r.left + r.width / 2);
  var dy = e.clientY - (r.top + r.height / 2);
  if (Math.hypot(dx, dy) < 140) {
    btn.style.transform = "translate(" + dx * 0.35 + "px," + dy * 0.35 + "px)";
  } else {
    btn.style.transform = "translate(0, 0)";
  }
});`,
  },
  {
    id: "ripple-button",
    title: "Ripple Click Effect",
    category: "Buttons",
    keywords: ["click", "material", "wave", "feedback"],
    addedAt: "2026-06-21",
    views: 9120,
    likes: 701,
    html: `<button class="ripple-btn" id="ripple">Click me</button>`,
    css: `.ripple-btn {
  position: relative;
  overflow: hidden;
  padding: 18px 48px;
  border: none;
  border-radius: 999px;
  background: #5227FF;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
}

.ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  transform: scale(0);
  animation: ripple 0.6s ease-out forwards;
  pointer-events: none;
}

@keyframes ripple {
  to { transform: scale(4); opacity: 0; }
}`,
    js: `document.getElementById("ripple").addEventListener("click", function (e) {
  var r = this.getBoundingClientRect();
  var s = document.createElement("span");
  var size = Math.max(r.width, r.height);
  s.className = "ripple";
  s.style.width = s.style.height = size + "px";
  s.style.left = e.clientX - r.left - size / 2 + "px";
  s.style.top = e.clientY - r.top - size / 2 + "px";
  this.appendChild(s);
  setTimeout(function () { s.remove(); }, 600);
});`,
  },
  {
    id: "typewriter-text",
    title: "Typewriter Text",
    category: "Text",
    keywords: ["typing", "terminal", "cursor", "loop"],
    addedAt: "2026-06-14",
    views: 5330,
    likes: 447,
    html: `<h2 class="typewriter" id="typewriter"></h2>`,
    css: `.typewriter {
  color: #e0e0e0;
  font-size: 28px;
  font-family: monospace;
  border-right: 2px solid #7cff67;
  padding-right: 4px;
  animation: caret-blink 0.8s steps(1) infinite;
}

@keyframes caret-blink {
  50% { border-color: transparent; }
}`,
    js: `var words = ["Animate the web.", "Copy. Paste. Ship.", "Free forever."];
var el = document.getElementById("typewriter");
var w = 0, i = 0, deleting = false;
(function tick() {
  var word = words[w];
  i += deleting ? -1 : 1;
  el.textContent = word.slice(0, i);
  var delay = deleting ? 50 : 100;
  if (!deleting && i === word.length) { delay = 1200; deleting = true; }
  if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
  setTimeout(tick, delay);
})();`,
  },
  {
    id: "flip-card-3d",
    title: "3D Flip Card",
    category: "Cards",
    keywords: ["hover", "3d", "perspective", "rotate"],
    addedAt: "2026-06-07",
    views: 7460,
    likes: 611,
    html: `<div class="flip-card">
  <div class="flip-inner">
    <div class="flip-front">Hover me</div>
    <div class="flip-back">Hello!</div>
  </div>
</div>`,
    css: `.flip-card {
  width: 200px;
  height: 130px;
  perspective: 800px;
}

.flip-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.7s cubic-bezier(0.4, 0.2, 0.2, 1);
  transform-style: preserve-3d;
}

.flip-card:hover .flip-inner {
  transform: rotateY(180deg);
}

.flip-front,
.flip-back {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  backface-visibility: hidden;
  color: #fff;
  font-weight: 600;
}

.flip-front {
  background: linear-gradient(135deg, #1a1a1a, #333);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.flip-back {
  background: linear-gradient(135deg, #5227FF, #7cff67);
  transform: rotateY(180deg);
  color: #000;
}`,
    js: ``,
  },
  {
    id: "gradient-border-card",
    title: "Gradient Border Card",
    category: "Cards",
    keywords: ["conic", "spin", "border", "glow"],
    addedAt: "2026-05-30",
    views: 3980,
    likes: 289,
    html: `<div class="g-card">Gradient Border</div>`,
    css: `@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

.g-card {
  position: relative;
  padding: 34px 48px;
  border-radius: 18px;
  color: #e0e0e0;
  background: #0d0d0d;
  font-weight: 600;
}

.g-card::before {
  content: "";
  position: absolute;
  inset: -2px;
  border-radius: 20px;
  background: conic-gradient(from var(--angle), #7cff67, #B497CF, #5227FF, #7cff67);
  z-index: -1;
  animation: border-spin 3s linear infinite;
}

@keyframes border-spin {
  to { --angle: 360deg; }
}`,
    js: ``,
  },
  {
    id: "bouncing-dots-loader",
    title: "Bouncing Dots Loader",
    category: "Loaders",
    keywords: ["loading", "spinner", "wait", "dots"],
    addedAt: "2026-05-22",
    views: 8210,
    likes: 496,
    html: `<div class="dots">
  <span></span><span></span><span></span>
</div>`,
    css: `.dots {
  display: flex;
  gap: 10px;
}

.dots span {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: linear-gradient(135deg, #7cff67, #5227FF);
  animation: dot-bounce 1s infinite ease-in-out;
}

.dots span:nth-child(2) { animation-delay: 0.15s; }
.dots span:nth-child(3) { animation-delay: 0.3s; }

@keyframes dot-bounce {
  0%, 100% { transform: translateY(0); opacity: 0.5; }
  50% { transform: translateY(-14px); opacity: 1; }
}`,
    js: ``,
  },
  {
    id: "glow-pulse-button",
    title: "Glow Pulse Button",
    category: "Buttons",
    keywords: ["neon", "glow", "hover", "shadow"],
    addedAt: "2026-05-15",
    views: 5940,
    likes: 384,
    html: `<button class="glow-btn">Hover me</button>`,
    css: `.glow-btn {
  padding: 16px 40px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  background: #111;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 999px;
  cursor: pointer;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.glow-btn:hover {
  box-shadow: 0 0 20px rgba(124, 255, 103, 0.6), 0 0 60px rgba(82, 39, 255, 0.4);
  transform: translateY(-2px);
}`,
    js: ``,
  },
];

/** Full standalone document for the live preview iframes. */
export function buildSrcDoc(c: AnimationComponent): string {
  return `<!DOCTYPE html>
<html>
<head>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 100%; height: 100%; }
  body {
    background: #0a0a0a;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    font-family: system-ui, sans-serif;
  }
</style>
<style>
${c.css}
</style>
</head>
<body>
${c.html}
<script>${c.js}</script>
</body>
</html>`;
}

/** Ready-to-paste single snippet (used by the card's quick copy button). */
export function buildSnippet(c: AnimationComponent): string {
  const parts = [`<!-- ${c.title} — UILibrary -->`, `<style>\n${c.css}\n</style>`, c.html];
  if (c.js.trim()) parts.push(`<script>\n${c.js}\n</script>`);
  return parts.join("\n\n");
}

export function formatCount(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "") + "k";
  return String(n);
}
