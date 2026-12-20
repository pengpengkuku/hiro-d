const key = document.querySelector("hd-awake");
const panel = document.querySelector("#panel");
const stage = document.querySelector("#stage");
const play = document.querySelector("#play");
const pin = document.querySelector("#pin");
const slow = document.querySelector("#slow");
const strip = document.querySelector("#strip");
const raw = document.querySelector("#raw");
const original = { ...customElements.get("hd-awake").defaults, text: "HIRO", back: "#f4f5f7" };
let settings = { ...original };
let timers = [];

function stop() {
  timers.forEach(clearTimeout);
  timers = [];
  play.textContent = "试播一次";
  key.preview(pin.checked ? true : null);
}
function replay() {
  if (timers.length) {
    stop();
    return;
  }
  const speed = slow.checked ? 4 : 1;
  const start = settings.fall * speed + 80;
  const end = start + settings.delay + settings.rise * speed + 700;
  play.textContent = "停止试播";
  key.preview(false, slow.checked);
  timers = [
    setTimeout(() => key.preview(true, slow.checked), start),
    setTimeout(() => key.preview(false, slow.checked), end),
    setTimeout(stop, end + settings.fall * speed + 80),
  ];
}
function update() {
  stop();
  const { text, back, ...params } = settings;
  key.configure(params);
  key.querySelector("button").textContent = text || original.text;
  stage.style.background = back;
  key.toggleAttribute("no-strip", !strip.checked);
  raw.value = JSON.stringify({ ...settings, strip: strip.checked }, null, 2);
}
play.onclick = replay;
pin.onchange = stop;
slow.onchange = () => {
  if (timers.length) {
    stop();
    replay();
  }
};
strip.onchange = update;
key.addEventListener("pointerdown", stop);
key.addEventListener("focusin", stop);
raw.onfocus = () => raw.select();
const groups = [
  [
    ["length", "长度", 10, 100, 1, "%"],
    ["thickness", "厚度", 0.5, 5, 0.1, "px"],
    ["fade", "两端渐淡", 0, 45, 1, "%"],
    ["brightness", "亮度", 0, 100, 1, "%"],
    ["center", "光心位置", 15, 85, 1, "%"],
    ["core", "亮芯宽度", 0, 100, 1, "%"],
    ["lift", "距离下缘", 0, 12, 0.5, "px"],
  ],
  [
    ["halo", "光晕强度", 0, 100, 1, "%"],
    ["blur", "光晕半径", 0, 14, 0.5, "px"],
    ["reflection", "键面透光", 0, 100, 1, "%"],
    ["inset", "透光高度", 0, 80, 1, "px"],
    ["cast", "底部反光", 0, 100, 1, "%"],
    ["spill", "反光深度", 0, 36, 1, "px"],
    ["shadow", "阴影浓度", 0, 200, 1, "%"],
    ["angle", "键面渐层角度", 0, 360, 1, "°"],
  ],
  [
    ["width", "按键宽度", 132, 260, 1, "px"],
    ["height", "按键高度", 44, 108, 1, "px"],
    ["radius", "圆角", 0, 22, 1, "px"],
    ["size", "字级", 11, 27, 0.5, "px"],
    ["weight", "字重", 300, 800, 100, ""],
    ["spacing", "字距", 0, 5, 0.01, "px"],
    ["text", "按键文字", "text"],
  ],
  [
    ["accent", "唤醒键面"],
    ["onAccent", "唤醒文字"],
    ["pressed", "按下键面"],
    ["blue", "主光"],
    ["tip", "两端"],
    ["ice", "亮芯"],
    ["mid", "过渡光"],
    ["top", "键面上方"],
    ["bottom", "键面下方"],
    ["ink", "静止文字"],
    ["back", "背景"],
  ],
  [
    ["rise", "变蓝时间", 0, 1400, 10, "ms"],
    ["fall", "熄灭时间", 0, 1800, 10, "ms"],
    ["softness", "起亮柔和度", 0, 85, 1, "%"],
    ["fallSoftness", "熄灭柔和度", 0, 85, 1, "%"],
    ["delay", "唤醒延迟", 0, 600, 5, "ms"],
    ["luminous", "中心透亮", 0, 100, 1, "%"],
    ["remain", "下缘光量", 0, 100, 1, "%"],
    ["sense", "靠近时光量", 0, 55, 1, "%"],
    ["diffusion", "周围散光", 0, 50, 1, "%"],
    ["press", "按下变暗", 0, 30, 1, "%"],
    ["dim", "按下光量", 0, 100, 1, "%"],
    ["magnet", "磁性牵引", 0, 6, 0.25, "px"],
    ["reach", "感应距离", 10, 140, 1, "px"],
    ["linger", "点按余光", 100, 3000, 50, "ms"],
  ],
];
const headings = ["下缘光带", "光晕与反射", "形状与文字", "颜色", "响应与时间"];
function element(tag, parent, text) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  parent.append(el);
  return el;
}
const resetFields = [];
groups.forEach((fields, i) => {
  const box = element("details", panel);
  element("summary", box, headings[i]);
  const grid = element("div", box);
  grid.className = "grid";
  for (const [name, label, min, max, step, unit] of fields) {
    const row = element("label", grid);
    element("span", row, label);
    const field = element("input", row);
    const value = element("span", row);
    if (typeof min === "number") Object.assign(field, { type: "range", min, max, step });
    else if (min === "text") Object.assign(field, { type: "text", maxLength: 12 });
    else field.type = "color";
    const sync = () => {
      field.value = settings[name];
      value.textContent = min === "text" ? "" : settings[name] + (unit || "");
    };
    field.oninput = () => {
      settings[name] = field.type === "range" ? field.valueAsNumber : field.value;
      if (min !== "text") sync();
      update();
    };
    resetFields.push(sync);
    sync();
  }
});
document.querySelector("#reset").onclick = () => {
  settings = { ...original };
  pin.checked = slow.checked = false;
  strip.checked = true;
  resetFields.forEach((fn) => fn());
  update();
};
update();
