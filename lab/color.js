for (const control of document.querySelectorAll("button[aria-pressed]")) {
  control.addEventListener("click", () => {
    control.setAttribute("aria-pressed", String(control.getAttribute("aria-pressed") !== "true"));
    if (control.id === "savings") {
      const first = control.getAttribute("aria-pressed") === "true" ? ".saving" : ".price";
      for (const column of document.querySelectorAll(".prices div")) {
        column.querySelector("strong").after(column.querySelector(first));
      }
    }
    if (control.id === "night") {
      document.querySelector("#ink").textContent =
        control.getAttribute("aria-pressed") === "true"
          ? "深色纸上的链接　#93BEFF"
          : "白纸上的链接　#164F9E";
    }
  });
}

const form = document.querySelector("#ask");
const submit = form.querySelector("button");
const receipt = document.querySelector("#receipt");
const draft = document.querySelector("#draft");
let confirmed = "";
function selected() {
  return new FormData(form).getAll("method").join("、");
}
function update() {
  const current = selected();
  submit.disabled = !current;
  draft.textContent = !current
    ? "请选择至少一项"
    : current === confirmed
      ? "当前选择与回执一致"
      : "待确认 · " + current;
}
form.addEventListener("change", update);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const current = selected();
  if (!current) return;
  // This local example completes synchronously. A remote receipt belongs to the successful response.
  confirmed = current;
  receipt.textContent = "已确认 · " + confirmed;
  update();
});
update();

function contrastOnWhite(hex) {
  const [r, g, b] = hex.match(/[a-f0-9]{2}/gi).map((pair) => {
    const c = parseInt(pair, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
}

const colors = [
  ["阅读正文", "#000000"],
  ["工作正文", "#1D1D1F"],
  ["辅助说明", "#616165"],
  ["阅读链接", "#164F9E"],
  ["操作", "#002FA7"],
  ["按下", "#002285"],
  ["选中底色", "#D7E5FF"],
  ["节省", "#147445"],
  ["警示", "#B02A16"],
];
for (const [role, hex] of colors) {
  const row = document.createElement("div");
  row.style.setProperty("--tone", hex);
  for (const [tag, value] of [
    ["dt", role],
    ["dd", hex],
    ["dd", contrastOnWhite(hex).toFixed(2) + "∶1"],
  ]) {
    const cell = document.createElement(tag);
    cell.textContent = value;
    row.append(cell);
  }
  document.querySelector("#swatches").append(row);
}
