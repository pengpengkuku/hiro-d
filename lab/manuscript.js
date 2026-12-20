const library = document.querySelector("main");
const reader = document.querySelector(".hd-reader");
const scroller = reader.querySelector(".hd-scroll");
const covers = [...document.querySelectorAll(".cover")];
const next = document.querySelector("#next");
const settings = document.querySelector("#settings");
const adjust = document.querySelector("#adjust");
const opacity = document.querySelector("#opacity");
const tones = [...settings.querySelectorAll('[name="tone"]')];
const positions = new Map();
const view = document.querySelector(".view");
const gray = view.querySelector('[value="gray"]');
const bold = document.querySelector("#bold");
const contrast = document.querySelector("#contrast");
const smaller = document.querySelector("#smaller");
const larger = document.querySelector("#larger");
const size = document.querySelector("#size");
let percent = 100;
let current;

function read(cover) {
  if (!reader.hidden) positions.set(current, scroller.scrollTop);
  current = cover;
  library.hidden = true;
  reader.hidden = false;
  for (const item of covers) {
    document.getElementById(item.dataset.page).hidden = item !== current;
  }
  document.querySelector("#doc-name").textContent = cover.querySelector("span").textContent;
  const other = covers[(covers.indexOf(cover) + 1) % covers.length];
  next.textContent = "读下一篇　" + other.querySelector("strong").textContent + "　→";
  next.onclick = () => read(other);
  document.getElementById(cover.dataset.page).focus({ preventScroll: true });
  scroller.scrollTop = positions.get(current) ?? 0;
}

function showLibrary() {
  positions.set(current, scroller.scrollTop);
  reader.hidden = true;
  library.hidden = false;
  current.focus({ preventScroll: true });
  current.scrollIntoView({ block: "nearest" });
}

for (const cover of covers) cover.addEventListener("click", () => read(cover));
document.querySelector("#close").addEventListener("click", showLibrary);
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    !event.repeat &&
    !reader.hidden &&
    !settings.matches(":popover-open")
  ) {
    showLibrary();
  }
});

function positionSettings() {
  if (!settings.matches(":popover-open")) return;
  const anchor = adjust.getBoundingClientRect();
  const side = document.getElementById(current.dataset.page).getBoundingClientRect().right + 24;
  const fitsBeside = side + settings.offsetWidth + 12 <= innerWidth;
  const left = fitsBeside ? side : Math.max(12, anchor.right - settings.offsetWidth);
  const bottom = innerHeight - settings.offsetHeight - 12;
  settings.style.left = left + "px";
  settings.style.top =
    Math.max(8, fitsBeside ? Math.min(anchor.bottom + 6, bottom) : bottom) + "px";
}
settings.addEventListener("toggle", positionSettings);
window.addEventListener("resize", positionSettings);

for (const radio of tones) radio.style.setProperty("--tone", radio.value);
function applyPaper() {
  const tone = tones.find((radio) => radio.checked).value;
  opacity.disabled = tone === "#FFFFFF";
  const strength = opacity.disabled ? 0 : opacity.valueAsNumber;
  const color = tone
    .slice(1)
    .match(/../g)
    .map((pair) => {
      const channel = Math.round(255 + ((parseInt(pair, 16) - 255) * strength) / 100);
      return channel.toString(16).padStart(2, "0");
    })
    .join("")
    .toUpperCase();
  reader.style.setProperty("--hd-page-tint", "#" + color);
  document.querySelector("#amount").value = opacity.disabled ? "—" : strength + "%";
  document.querySelector("#hex").textContent = "#" + color;
}
function applyType(value) {
  const page = document.getElementById(current.dataset.page);
  const top = scroller.getBoundingClientRect().top;
  // Reflow around the paragraph crossing the reading edge.
  const anchor = [...page.children].find((block) => block.getBoundingClientRect().bottom > top);
  const before = anchor?.getBoundingClientRect();
  percent = Math.max(80, Math.min(200, value));
  reader.style.setProperty("--scale", percent / 100);
  reader.toggleAttribute("data-bold", bold.checked);
  size.value = percent + "%";
  smaller.disabled = percent === 80;
  larger.disabled = percent === 200;
  if (before && scroller.scrollTop > 0) {
    const after = anchor.getBoundingClientRect();
    const fraction = Math.max(0, (top - before.top) / before.height);
    scroller.scrollTop += after.top - before.top + fraction * (after.height - before.height);
  }
}
smaller.addEventListener("click", () => applyType(percent - 10));
larger.addEventListener("click", () => applyType(percent + 10));
bold.addEventListener("change", () => applyType(percent));
contrast.checked = matchMedia("(prefers-contrast: more)").matches;
function applyContrast() {
  reader.toggleAttribute("data-contrast", contrast.checked);
}
contrast.addEventListener("change", applyContrast);
function applyView() {
  reader.toggleAttribute("data-gray", gray.checked);
}
view.addEventListener("change", applyView);
settings.addEventListener("input", (event) => {
  if (event.target !== opacity && event.target.name !== "tone") return;
  if (event.target.name === "tone" && opacity.valueAsNumber === 0)
    opacity.value = opacity.defaultValue;
  applyPaper();
});
document.querySelector("#reset").addEventListener("click", () => {
  for (const radio of tones) radio.checked = radio.defaultChecked;
  opacity.value = opacity.defaultValue;
  bold.checked = false;
  contrast.checked = matchMedia("(prefers-contrast: more)").matches;
  applyContrast();
  applyType(100);
  applyPaper();
});
const preview = location.hash === "#gray";
if (preview) gray.checked = true;
applyView();
applyContrast();
applyPaper();
read(preview ? document.querySelector('[data-page="rain"]') : covers[0]);
