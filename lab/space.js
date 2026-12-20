const scene = document.querySelector(".scene");
const guides = document.querySelector(".guides");
const lines = document.querySelector("#lines");
const original = scene.querySelector("img");
const level = scene.querySelector(".level");
const descriptions = {
  full: "先看碗口，再看左边的蓝。目光会停下来，还是想去另一间展厅？",
  quiet: "碗仍在偏右的位置。把视线从碗口移到天花板，看看哪里先失去平衡。",
  lower: "上方也暂时遮住了。对照碗口、石台和墙脚，哪一道线让你安定下来？",
  level: "这是另一张试样。顶线改成水平，天光也铺开了。空间更安静了，还是少了深度？",
};
function select(buttons, key, value) {
  for (const button of buttons)
    button.setAttribute("aria-pressed", String(button.dataset[key] === value));
}
const views = document.querySelectorAll("button[data-view]");
const initialAlt = original.alt;
function showView(view) {
  select(views, "view", view);
  scene.dataset.view = view;
  original.hidden = view === "level";
  level.hidden = !original.hidden;
  original.alt =
    view === "full"
      ? initialAlt
      : view === "quiet"
        ? "窄挡片遮住蓝光和倒影。白瓷碗仍在右侧，天花板斜向右上方的亮处。"
        : "上方天花板与蓝光被遮住，碗口、石台和墙脚近乎平行。";
  document.querySelector("#eye").textContent = descriptions[view];
}
for (const button of views) button.onclick = () => showView(button.dataset.view);
lines.onclick = () => {
  guides.hidden = !guides.hidden;
  lines.setAttribute("aria-pressed", String(!guides.hidden));
};
showView(scene.dataset.view);

const spacing = document.querySelector("#spacing");
const gaps = document.querySelectorAll("[data-gap]");
function applySpacing() {
  const gap = spacing.valueAsNumber;
  const middle = 72 - 2 * gap;
  document.querySelector(".notes").style.setProperty("--gap", gap + "px");
  document.querySelector("#distance").value = gap + " px";
  document.querySelector("#pause").textContent =
    "三处留白　" + gap + " · " + middle + " · " + gap + " px　／　合计 72 px";
  select(gaps, "gap", spacing.value);
}
spacing.oninput = applySpacing;
for (const button of gaps)
  button.onclick = () => {
    spacing.value = button.dataset.gap;
    applySpacing();
  };
applySpacing();

const bench = document.querySelector(".bench");
const toggle = document.querySelector("#open");
const detail = document.querySelector("#detail");
const marks = document.querySelectorAll("button[data-layout]");
const delta = document.querySelector("#delta");
const point = document.querySelector("#point");
function measure() {
  if (detail.hidden) {
    delta.value = "打开明细后，这里会显示数字在页面内移动了多远。";
    return;
  }
  const sheet = bench.querySelector(".sheet").getBoundingClientRect();
  const frame = bench.getBoundingClientRect();
  const dx = sheet.left + sheet.width / 2 - (frame.left + frame.width / 2);
  const shift = Math.round(Math.abs(dx));
  const below = detail.getBoundingClientRect().top >= sheet.bottom;
  delta.value =
    (below ? "明细接在表下" : "明细在右侧") +
    "　·　" +
    point.textContent +
    (shift ? (dx < 0 ? " 向左移动 " : " 向右移动 ") + shift + " px" : " 水平位移 0 px");
}
function setOpen(open) {
  detail.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "关闭明细" : "打开明细";
  measure();
}
toggle.onclick = () => setOpen(detail.hidden);
for (const button of marks)
  button.onclick = () => {
    bench.dataset.layout = button.dataset.layout;
    select(marks, "layout", bench.dataset.layout);
    measure();
  };
document.querySelector("#work").onkeydown = (e) => {
  if (e.key === "Escape" && !detail.hidden) {
    setOpen(false);
    toggle.focus({ preventScroll: true });
  }
};
new ResizeObserver(measure).observe(bench);
