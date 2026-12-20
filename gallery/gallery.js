const byId = (name) => document.getElementById(name);
const picture = document.querySelector("dialog");
byId("view").onclick = () => {
  picture.querySelector("img").src = document.querySelector(".hero img").src;
  picture.showModal();
};
function toggle(button) {
  const on = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(on));
  return on;
}
byId("compare").onclick = (e) => {
  const original = toggle(e.currentTarget);
  byId("price").textContent = original ? "2.84" : "2.47";
  byId("scope").textContent = (original ? "原包装" : "试装") + " · 每盒配送费";
  byId("size").textContent = "30.7 × 16.3 × " + (original ? "2.90" : "2.50") + " cm　380 g";
};
const sample = byId("large");
const choices = document.querySelectorAll(".control button");
function showLight(button) {
  choices.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  sample.dataset.look = button.dataset.look;
  const style = getComputedStyle(sample);
  const position = style.getPropertyValue("--hd-beam").trim();
  const power = Math.round(Number(style.getPropertyValue("--hd-flux")) * 100);
  byId("light").textContent = button.dataset.look === "plain" ?
    "关闭材质" : "光心 " + position + "　·　入光 " + power + "%";
}
choices.forEach((b) => b.onclick = () => showLight(b));
showLight(document.querySelector(".control [aria-pressed=true]"));
let presses = 0;
sample.onclick = () => { byId("hits").textContent = "已按 " + (++presses) + " 次"; };
byId("long").onclick = (e) => toggle(e.currentTarget);
