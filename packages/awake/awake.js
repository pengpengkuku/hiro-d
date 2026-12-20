// HIRO D • Awake. One slotted native button retains form, focus and activation semantics.
(() => {
  if (typeof customElements === "undefined" || customElements.get("hd-awake")) return;

  const defaults = Object.freeze({
    length: 82,
    thickness: 2,
    fade: 0,
    brightness: 92,
    center: 50,
    core: 37,
    lift: 0,
    halo: 67,
    blur: 3,
    reflection: 40,
    inset: 26,
    cast: 38,
    spill: 17,
    shadow: 100,
    angle: 175,
    width: 192,
    height: 74,
    radius: 9,
    size: 17,
    weight: 500,
    spacing: 0.94,
    accent: "#002fa7",
    onAccent: "#ffffff",
    pressed: "#002285",
    blue: "#1966ff",
    tip: "#1555e4",
    ice: "#c6f5ff",
    mid: "#75ccff",
    top: "#ffffff",
    bottom: "#f2f3f6",
    ink: "#000000",
    rise: 270,
    fall: 220,
    softness: 50,
    fallSoftness: 55,
    delay: 0,
    luminous: 64,
    remain: 27,
    sense: 14,
    diffusion: 19,
    press: 0,
    dim: 68,
    magnet: 0,
    reach: 76,
    linger: 1250,
  });
  const template = document.createElement("template");
  template.innerHTML = /* HTML */ ` <style>
      :host {
        display: inline-grid;
        grid-template-columns: minmax(0, 1fr);
        vertical-align: middle;
        position: relative;
        isolation: isolate;
        box-sizing: border-box;
        inline-size: var(--hd-awake-w, 192px);
        max-inline-size: 100%;
        min-inline-size: 0;
        border-radius: var(--hd-awake-rad, 9px);
      }
      :host([hidden]) {
        display: none;
      }
      ::slotted(button) {
        position: relative !important;
        z-index: 1 !important;
        box-sizing: border-box !important;
        display: block !important;
        margin: 0 !important;
        padding: 0.5em 4% !important;
        padding-inline-start: calc(4% + var(--hd-awake-tracking)) !important;
        width: 100% !important;
        min-width: 0 !important;
        min-height: var(--hd-awake-h, 74px) !important;
        border: 0 !important;
        border-radius: var(--hd-awake-rad, 9px) !important;
        background: transparent !important;
        box-shadow: none !important;
        transition: none !important;
        transform: none !important;
        appearance: none !important;
        cursor: pointer !important;
        touch-action: manipulation !important;
        user-select: none !important;
        text-align: center !important;
        overflow-wrap: anywhere !important;
        white-space: normal !important;
        font:
          var(--hd-awake-weight) var(--hd-awake-size)/1.15 -apple-system,
          BlinkMacSystemFont,
          "Segoe UI",
          Arial,
          sans-serif !important;
        color: var(--hd-awake-letter, var(--hd-awake-ink)) !important;
        letter-spacing: var(--hd-awake-tracking) !important;
        -webkit-tap-highlight-color: transparent !important;
      }
      ::slotted(button:focus-visible) {
        outline: 2px solid #165dcf !important;
        outline-offset: 5px !important;
      }
      ::slotted(button:disabled) {
        cursor: not-allowed !important;
      }
      :host([data-off]) {
        opacity: 0.5;
      }
      .piece,
      .cap,
      .light {
        pointer-events: none;
        position: absolute;
        inset: 0;
        border-radius: inherit;
      }
      .piece {
        transition: transform 105ms ease-out;
      }
      .cap {
        display: grid;
        place-items: center;
        overflow: hidden;
        background: linear-gradient(
          var(--hd-awake-angle),
          var(--hd-awake-top),
          var(--hd-awake-bottom)
        );
        box-shadow:
          0 1px 2px rgb(32 38 55 / calc(0.14 * var(--hd-awake-shadow))),
          -0.5px 4px 9px -3px rgb(37 51 75 / calc(0.125 * var(--hd-awake-shadow))),
          -1px 12px 23px -11px rgb(37 51 75 / calc(0.13 * var(--hd-awake-shadow)));
        transition:
          filter 140ms ease-out,
          box-shadow 140ms ease-out;
      }
      .cap:before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: radial-gradient(
          ellipse 77% 98% at 50% 50%,
          var(--hd-awake-heart, var(--hd-awake-accent)) 0%,
          var(--hd-awake-rim, var(--hd-awake-accent)) 92%
        );
        opacity: var(--hd-awake-power, 0);
      }
      .cap:after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--hd-awake-pressed);
        opacity: 0;
        transition: opacity 115ms ease-out;
      }
      .piece:before {
        content: "";
        position: absolute;
        inset: 3px;
        border-radius: inherit;
        box-shadow:
          0 2px 12px var(--hd-awake-blue),
          0 4px 25px color-mix(in srgb, var(--hd-awake-blue) 68%, transparent);
        opacity: var(--hd-awake-spill-light, 0);
      }
      :host([data-held]) .cap:after {
        opacity: calc(var(--hd-awake-power, 0) * 0.62);
        transition: none;
      }
      :host([no-strip]) :is(.light, .wash) {
        display: none;
      }
      .wash,
      .pool {
        position: absolute;
        left: 50%;
        width: var(--hd-awake-span);
        transform: translateX(-50%);
        mask-image: linear-gradient(to right, transparent, black 18% 82%, transparent);
      }
      .wash {
        bottom: 0;
        height: var(--hd-awake-inset);
        background: radial-gradient(
          ellipse 63% 112% at var(--hd-awake-hot) 110%,
          var(--hd-awake-blue),
          transparent 93%
        );
      }
      .pool {
        top: calc(100% - 1px);
        height: var(--hd-awake-spill);
        opacity: var(--hd-awake-cast);
        background: radial-gradient(
          ellipse 57% 95% at var(--hd-awake-hot) 0%,
          var(--hd-awake-blue),
          transparent 96%
        );
      }
      .edge {
        display: block;
        position: absolute;
        inset: 0;
        overflow: visible;
        filter: drop-shadow(0 0 var(--hd-awake-near) var(--hd-awake-blue))
          drop-shadow(
            0 1px var(--hd-awake-far)
              color-mix(in srgb, var(--hd-awake-blue) var(--hd-awake-halo), transparent)
          );
      }
      .light {
        opacity: calc(var(--hd-awake-lit) * var(--hd-awake-line, 0));
      }
      .wash {
        opacity: calc(var(--hd-awake-lit) * var(--hd-awake-reflection) * var(--hd-awake-inner, 0));
      }
      :host([data-held]) .cap {
        filter: brightness(var(--hd-awake-press));
        box-shadow: 0 1px 3px rgb(36 50 74 / calc(0.15 * var(--hd-awake-shadow)));
        transition: none;
      }
      :host([data-held]) .light {
        opacity: calc(var(--hd-awake-lit) * var(--hd-awake-dim) * var(--hd-awake-line, 0));
        transition: none;
      }

      @media (prefers-reduced-motion: reduce) {
        .piece,
        .cap,
        .light,
        .wash,
        .cap:after {
          transition: none !important;
        }
      }
      @media (forced-colors: active) {
        .piece {
          display: none;
        }
        ::slotted(button) {
          border: 1px solid ButtonText !important;
          color: ButtonText !important;
          background: ButtonFace !important;
        }
        ::slotted(button:disabled) {
          color: GrayText !important;
        }
        ::slotted(button:focus-visible) {
          outline: 2px solid Highlight !important;
        }
        ::slotted(button:active:enabled) {
          background: Highlight !important;
          color: HighlightText !important;
        }
      }
    </style>
    <span class="piece" aria-hidden="true">
      <span class="cap"><span class="wash"></span></span>
      <span class="light">
        <span class="pool"></span>
        <svg class="edge" width="100%" height="100%" aria-hidden="true">
          <defs>
            <linearGradient id="spectrum" gradientUnits="userSpaceOnUse">
              <stop />
              <stop />
              <stop />
              <stop />
              <stop />
              <stop />
              <stop />
            </linearGradient>
          </defs>
          <path fill="none" stroke="url(#spectrum)" stroke-linecap="butt" />
        </svg>
      </span>
    </span>
    <slot></slot>`;

  const sat = (n) => Math.max(0, Math.min(1, n));
  function smooth(n) {
    n = sat(n);
    return n * n * (3 - 2 * n);
  }
  const rgb = (hex) => [1, 3, 5].map((n) => parseInt(hex.slice(n, n + 2), 16));
  function mix(a, b, n) {
    return a.map((v, i) => Math.round(v + (b[i] - v) * n));
  }
  function luminance(c) {
    const lin = c.map((k) => {
      const v = k / 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return lin[0] * 0.2126 + lin[1] * 0.7152 + lin[2] * 0.0722;
  }
  function contrast(a, b) {
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }

  // Convert the visible phase to the current direction's clock before advancing.
  // Reversing mid-fade therefore starts from the frame already on screen.
  function advance(p, increment, softness) {
    const a = softness / 100;
    const span = 4 / 9;
    const scale = 1 - (a * span) / 2;
    const v = p * scale;
    const start = 1 - a;
    const clock =
      v < span * (1 - a / 2)
        ? (2 * v) / (start + Math.sqrt(start * start + (2 * a * v) / span))
        : v + (a * span) / 2;
    const t = sat(clock + increment);
    if (t < 1e-9) return 0;
    if (t > 1 - 1e-9) return 1;
    const x = Math.min(t, span);
    return sat((t - a * x * (1 - x / (2 * span))) / scale);
  }

  function connect(key, button) {
    const find = (selector) => key.shadowRoot.querySelector(selector);
    const piece = find(".piece"),
      path = find("path"),
      gradient = find("linearGradient"),
      stops = gradient.querySelectorAll("stop");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let state = defaults,
      sim = null,
      slow = false;
    let phase = 0,
      ambient = 0,
      near = 0,
      target = 0,
      frame = 0,
      stamp = 0,
      waitUntil = 0;
    let hover = false,
      focused = false,
      holding = false,
      tail = false,
      release,
      disabled = false;
    function paint() {
      const s = state;
      const on = smooth(phase);
      const power = on + (1 - on) * ambient * 0.4;
      const center = mix(rgb(s.accent), rgb(s.blue), s.luminous / 100);
      const cold = mix(rgb(s.blue), rgb(s.mid), 0.23);
      const heart = mix(cold, center, power);
      const rim = mix(rgb(s.blue), rgb(s.accent), power);
      key.style.setProperty("--hd-awake-power", power);
      key.style.setProperty("--hd-awake-heart", "rgb(" + heart.join(",") + ")");
      key.style.setProperty("--hd-awake-rim", "rgb(" + rim.join(",") + ")");
      const neutral = mix(rgb(s.top), rgb(s.bottom), 0.5);
      const lum = luminance(mix(neutral, heart, power));
      const bright =
        contrast(lum, luminance(rgb(s.onAccent))) > contrast(lum, luminance(rgb(s.ink)));
      key.style.setProperty(
        "--hd-awake-letter",
        phase === 1 || (phase > 0 && bright) ? s.onAccent : s.ink,
      );
      const light = on + ambient * (1 - on);
      key.style.setProperty("--hd-awake-line", (light * s.remain) / 100);
      key.style.setProperty("--hd-awake-inner", (light * s.remain) / 100);
      key.style.setProperty("--hd-awake-spill-light", (light * s.diffusion) / 100);
    }

    function step(now) {
      frame = 0;
      const dt = Math.max(0, now - stamp);
      const delta = Math.max(0, now - Math.max(stamp, waitUntil));
      stamp = now;
      const duration = (target ? state.rise : state.fall) * (sim !== null && slow ? 4 : 1);

      if (now >= waitUntil) {
        const distance = duration ? delta / duration : 1;
        phase = target
          ? advance(phase, distance, state.softness)
          : advance(phase, -distance, state.fallSoftness);
      }
      const goal = sim !== null ? 0 : target ? ambient : (near * state.sense) / 100;
      const ease = 50 + (goal > ambient ? state.softness : state.fallSoftness) * 0.5;
      ambient += (goal - ambient) * (1 - Math.exp(-dt / ease));
      if (Math.abs(ambient - goal) < 0.002) ambient = goal;
      if (phase === 1) ambient = 0;
      paint();
      if (phase !== target || (!target && ambient !== goal)) frame = requestAnimationFrame(step);
    }
    function schedule() {
      if (frame) return;
      stamp = performance.now();
      frame = requestAnimationFrame(step);
    }

    function render() {
      const next = Number(!disabled && (sim ?? (hover || focused || holding || tail)));
      if (next !== target) {
        target = next;
        waitUntil = performance.now() + (target && phase === 0 ? state.delay : 0);
      }
      key.toggleAttribute("data-held", holding);
      schedule();
    }

    function draw() {
      const s = state,
        w = key.clientWidth,
        h = key.clientHeight,
        t = s.thickness;
      const half = (w * s.length) / 200,
        left = w / 2 - half,
        right = w / 2 + half;
      const y = h - t / 2 - s.lift;
      path.setAttribute("d", "M" + left + " " + y + " H" + right);
      path.setAttribute("stroke-width", t);
      gradient.setAttribute("x1", left);
      gradient.setAttribute("x2", right);
      const c = s.center / 100,
        b = s.core / 100;
      const offsets = [
        0,
        c * 0.2,
        c * (1 - b * 0.8),
        c,
        c + (1 - c) * b * 0.8,
        c + 0.8 * (1 - c),
        1,
      ];
      const colors = [s.tip, s.blue, s.mid, s.ice, s.mid, s.blue, s.tip];
      stops.forEach((el, i) => {
        el.setAttribute("offset", Math.max(i ? offsets[i - 1] : 0, offsets[i]));
        el.setAttribute("stop-color", colors[i]);
      });
      const fade = (2 * half * s.fade) / 100;
      find(".edge").style.maskImage =
        "linear-gradient(to right,transparent " +
        left +
        "px,black " +
        (left + fade) +
        "px,black " +
        (right - fade) +
        "px,transparent " +
        right +
        "px)";
    }
    function configure(values) {
      state = { ...defaults, ...values };
      const s = state;
      const vars = {
        w: s.width + "px",
        h: s.height + "px",
        rad: s.radius + "px",
        span: s.length + "%",
        hot: s.center + "%",
        lit: s.brightness / 100,
        accent: s.accent,
        pressed: s.pressed,
        ink: s.ink,
        top: s.top,
        bottom: s.bottom,
        angle: s.angle + "deg",
        shadow: s.shadow / 100,
        blue: s.blue,
        near: (Math.min(1, s.blur / 3) * s.halo) / 67 + "px",
        far: s.blur + "px",
        halo: s.halo + "%",
        inset: s.inset + "px",
        reflection: s.reflection / 100,
        cast: s.cast / 100,
        spill: s.spill + "px",
        size: s.size + "px",
        tracking: s.spacing + "px",
        weight: s.weight,
        press: 1 - s.press / 100,
        dim: s.dim / 100,
      };
      for (const [name, v] of Object.entries(vars)) key.style.setProperty("--hd-awake-" + name, v);

      draw();
      paint();
    }

    const events = new AbortController();
    const listen = (el, type, fn) => el.addEventListener(type, fn, { signal: events.signal });
    function home() {
      near = 0;
      piece.style.transform = "";
    }
    function clear() {
      clearTimeout(release);
      hover = focused = holding = tail = false;
      home();
      render();
    }
    function syncDisabled() {
      disabled = button.matches(":disabled");
      key.toggleAttribute("data-off", disabled);
      if (disabled) {
        clear();
        cancelAnimationFrame(frame);
        frame = target = phase = ambient = 0;
        paint();
      } else {
        hover = button.matches(":hover") && matchMedia("(hover:hover)").matches;
        focused = button.matches(":focus-visible");
        render();
      }
    }
    function enter(e) {
      if (disabled || e.pointerType === "touch" || e.buttons || hover) return;
      hover = true;
      home();
      render();
    }
    listen(button, "pointerenter", enter);
    listen(button, "pointermove", enter);
    listen(button, "pointerleave", () => {
      hover = false;
      render();
    });
    listen(button, "focus", () => {
      focused = button.matches(":focus-visible");
      home();
      render();
    });
    listen(button, "blur", () => {
      focused = holding = false;
      render();
    });
    listen(button, "pointerdown", (e) => {
      if (disabled || e.button !== 0) return;
      clearTimeout(release);
      tail = focused = false;
      holding = true;
      home();
      render();
    });
    listen(button, "keydown", (e) => {
      if (!disabled && (e.key === " " || e.key === "Enter")) {
        focused = holding = true;
        home();
        render();
      }
    });
    function lift() {
      if (holding) {
        holding = false;
        render();
      }
    }
    listen(button, "keyup", lift);
    listen(window, "pointerup", lift);
    listen(button, "pointercancel", clear);
    listen(button, "click", () => {
      if (button.matches(":disabled") || hover || focused) return;
      tail = true;
      render();
      clearTimeout(release);
      release = setTimeout(() => {
        tail = false;
        render();
      }, state.linger);
    });
    listen(window, "blur", clear);
    listen(window, "focus", syncDisabled);
    function leave() {
      if (near) {
        home();
        schedule();
      }
    }
    listen(document.documentElement, "pointerleave", leave);
    listen(document, "scroll", leave);
    listen(document, "pointermove", (e) => {
      if (
        disabled ||
        hover ||
        focused ||
        e.buttons ||
        e.pointerType === "touch" ||
        sim !== null ||
        e.target.closest?.('button,a,input,select,textarea,[role="button"]')
      )
        return leave();
      const r = key.getBoundingClientRect();
      const dx = e.clientX - r.x - r.width / 2,
        dy = e.clientY - r.y - r.height / 2;
      const distance = Math.hypot(
        Math.max(0, Math.abs(dx) - r.width / 2),
        Math.max(0, Math.abs(dy) - r.height / 2),
      );
      if (distance >= state.reach || !r.width || !r.height) return leave();
      near = smooth(1 - distance / state.reach);
      schedule();
      if (reduced.matches || !state.magnet) {
        piece.style.transform = "";
        return;
      }
      const f = (state.magnet * near) / Math.max(1, Math.hypot(dx, dy));
      piece.style.transform = "translate(" + dx * f + "px," + dy * f + "px)";
    });
    listen(reduced, "change", leave);
    const size = new ResizeObserver(draw);
    size.observe(key);
    const observer = new MutationObserver(syncDisabled);
    for (let node = button; node; node = node.parentElement) {
      if (node === button || node.localName === "fieldset")
        observer.observe(node, { attributes: true, attributeFilter: ["disabled"] });
    }
    configure(defaults);
    syncDisabled();
    return {
      button,
      configure,
      preview(on, quarterSpeed) {
        sim = on;
        slow = quarterSpeed;
        home();
        render();
      },
      dispose() {
        events.abort();
        size.disconnect();
        observer.disconnect();
        cancelAnimationFrame(frame);
        clearTimeout(release);
        home();
      },
    };
  }

  class Awake extends HTMLElement {
    static get defaults() {
      return defaults;
    }
    #active;
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).append(template.content.cloneNode(true));
      this.shadowRoot.querySelector("slot").addEventListener("slotchange", () => this.#mount());
    }
    #mount() {
      if (!this.isConnected) return;
      const button = this.querySelector(":scope > button");
      if (this.#active?.button === button) return;
      this.disconnectedCallback();
      if (button) this.#active = connect(this, button);
    }
    connectedCallback() {
      this.#mount();
    }
    disconnectedCallback() {
      this.#active?.dispose();
      this.#active = undefined;
    }
    // Preview controls for the local gallery. Normal use needs no scripting.
    configure(values) {
      this.#active?.configure(values);
    }
    preview(on = null, quarterSpeed = false) {
      this.#active?.preview(on, quarterSpeed);
    }
  }
  customElements.define("hd-awake", Awake);
})();
