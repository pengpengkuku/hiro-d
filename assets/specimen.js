const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const n = value => value.toLocaleString("en-US")
const write = BrandStyle.write
let page = "fee"

function showSheet(title, ...paragraphs) {
  $("#sheet-title").textContent = title
  $("#sheet .inside").replaceChildren(...paragraphs.map(text => {
    const paragraph = document.createElement("p")
    paragraph.textContent = text
    return paragraph
  }))
  $("#sheet").showModal()
  $("#sheet .inside").scrollTop = 0
}

const base = [1260, 42, 18, 45]
const start = [1260, 35, 18, 45]
const stock = [...start]
const parameters = [
  ["现有库存", "件", "可用数量", 0, 9999],
  ["日均销量", "件/天", "按自然日", 1, 999],
  ["到货周期", "天", "今天下单", 0, 365],
  ["目标覆盖", "天", "从到货日算起", 1, 365]
]
function plan([inventory, daily, lead, target]) {
  const days = Math.floor(inventory / daily)
  const remaining = Math.max(0, inventory - daily * lead)
  const order = Math.max(0, daily * target - remaining)
  const shortage = Math.max(0, daily * lead - inventory)
  return {days, remaining, order, shortage}
}

function makeFields() {
  const fields = $("#fields")
  fields.replaceChildren()
  if (page === "fee") {
    for (const title of ["长 × 宽","盒高","实重","整盒售价"]) {
      const item = document.createElement("div")
      item.innerHTML = '<span class="label"></span><div class="measure"><span class="slot"><span></span></span><small></small></div><span class="fine"></span>'
      item.firstElementChild.textContent = title
      fields.append(item)
    }
    return
  }
  parameters.forEach(([name,unit,hint,min,max],index) => {
    const field = document.createElement("label")
    field.innerHTML = '<span class="label"></span><span class="measure"><input type="text" inputmode="numeric" autocomplete="off"><small></small></span><span class="fine"></span><span class="edit"><svg class="icon" aria-hidden="true"><use href="#pencil"/></svg></span>'
    field.firstElementChild.textContent = name
    field.querySelector("small").textContent = unit
    const fine = field.querySelector(".fine")
    fine.id = "hint-" + index
    fine.textContent = hint
    const input = field.querySelector("input")
    input.style.width = (String(max).length + .2) + "ch"
    input.setAttribute("aria-label", name + "（" + unit + "）")
    input.setAttribute("aria-describedby",fine.id)
    input.addEventListener("focus", () => {
      if (compare.previewing()) compare.end()
      input.select()
    })
    function finish(commit) {
      if (commit && input.getAttribute("aria-invalid") === "true") {
        $("#notice").textContent = name + "未更改，请输入 " + min + " 至 " + max + " 的整数"
      }
      if (!commit || input.hasAttribute("aria-invalid")) {
        stock[index] = Number(input.defaultValue)
        input.removeAttribute("aria-invalid")
        fine.classList.remove("warning")
        fine.textContent = hint
        render(false, "instant")
      }
      input.defaultValue = stock[index]
      input.value = stock[index]
    }
    input.onblur = () => finish(true)
    input.onkeydown = event => {
      if (event.isComposing) return
      if (event.key === "Escape") {finish(false); input.blur()}
      if (event.key === "Enter" && !input.hasAttribute("aria-invalid")) input.blur()
    }
    input.oninput = () => {
      const valid = /^\d+$/.test(input.value) && Number(input.value) >= min && Number(input.value) <= max
      if (!valid) {
        input.setAttribute("aria-invalid","true")
        fine.classList.add("warning")
        fine.textContent = min + "–" + max + " 的整数"
      } else {
        input.removeAttribute("aria-invalid")
        fine.classList.remove("warning")
        fine.textContent = hint
        stock[index] = Number(input.value)
      }
      render(false, "instant")
    }
    fields.append(field)
  })
}
function dims(height, unit = $("#size").value) {
  if (unit === "cm") return ["30.7 × 16.3", height.toFixed(2)]
  return [[30.7,16.3].map(cm => (cm / 2.54).toFixed(4)).join(" × "), (height / 2.54).toFixed(4)]
}
function weight(unit = $("#mass").value) {
  return {g:"380",kg:"0.38",lb:(380 / 453.59237).toFixed(4),oz:(380 / 28.349523125).toFixed(4)}[unit]
}
function box(height) {
  return dims(height).join(" × ") + " " + $("#size").value + " · " + weight() + " " + $("#mass").value
}
function readings(a,b,firstNote,secondNote,effect) {
  write($("#first"), a, effect)
  write($("#second"), b, effect)
  write($("#note1"), firstNote, effect)
  write($("#note2"), secondNote, effect)
}
function story(lead, sentence, effect) {
  const feedback = $(".sentence").classList.contains("warning") ? "instant" : effect
  write($("#lead"), lead, feedback)
  write($("#finding"), sentence, feedback)
}
function renderFee(original,effect) {
  const size = $("#size").value
  const mass = $("#mass").value
  const otherSize = size === "cm" ? "in" : "cm"
  const otherMass = {g:"lb",kg:"lb",lb:"kg",oz:"g"}[mass]
  const height = original ? 2.9 : 2.5
  const [sides,short] = dims(height)
  const [altSides,altShort] = dims(height, otherSize)
  const values = [
    [sides, size, altSides + " " + otherSize],
    [short, size, altShort + " " + otherSize],
    [weight(), mass, weight(otherMass) + " " + otherMass],
    ["25.00", "EUR", "标准费率"]
  ]
  all("#fields>div").forEach((item,i) => {
    const [number,unit,note] = values[i]
    write(item.querySelector(".slot span"), number, effect)
    write(item.querySelector("small"), unit, "instant")
    write(item.querySelector(".fine"), note, effect)
  })
  if (original) {
    readings("2.84","3.10","试装 €2.47","试装 €2.73",effect)
    story("大型信封","，计费重量 " + weight() + " " + mass + "，中欧计划每盒少 €0.26。",effect)
  } else {
    readings("2.47","2.73","原包装 €2.84","原包装 €3.10",effect)
    story("标准信封","，盒高减少 " + (size === "cm" ? "4.0 mm" : "0.1575 in") + "，两方案各省 €0.37 / 盒。", effect)
  }
  const dimensions = document.createElement("span")
  dimensions.textContent = dims(2.9).join(" × ") + " " + size
  const massValue = document.createElement("span")
  massValue.textContent = " · " + weight() + " " + mass
  $("#base-readings").replaceChildren(dimensions, " ", massValue)
}
function renderSupply(original,effect) {
  const input = original ? base : stock
  const {days,remaining,order,shortage} = plan(input)
  const reference = plan(base)
  const [inventory,daily,lead,target] = input
  const invalid = !!$(".fields [aria-invalid=true]")
  all(".fields input").forEach((field,index) => {
    if (document.activeElement !== field) {
      field.value = input[index]
      if (!original) field.defaultValue = input[index]
    }
    field.readOnly = original
  })
  $("#compare").disabled = invalid
  $("#detail").disabled = invalid
  $("#action").disabled = invalid
  $(".sentence").classList.toggle("warning", invalid || shortage > 0)
  if (invalid) {
    readings("—","—","等待有效输入","等待有效输入","instant")
    story("输入超出范围","，请检查下方标记的数值。","instant")
  } else {
    readings(n(days), n(order), original ? "现有 " + n(inventory) + " 件" : "原计划 " + n(reference.days) + " 天",
      original ? "目标覆盖 " + target + " 天" : "原计划 " + n(reference.order) + " 件",effect)
    if (shortage) story("到货前预计缺货","，尚有 " + n(shortage) + " 件需求无法满足。",effect)
    else story("到货时预计剩余 " + n(remaining) + " 件","，" + (order ? "补货后可覆盖 " + target + " 天。" : "已能覆盖目标天数。"),effect)
  }
  $("#base-readings").textContent = base[0] + " 件 · " + base[1] + " 件/天 · 到货 " + base[2] + " 天 · 覆盖 " + base[3] + " 天"
  $("#base-readings").style.textWrap = "balance"
}
function render(original, effect = "instant") {
  write($("#compare-label"), original ? "返回试算" : "对照一下", effect)
  if (page === "fee") renderFee(original,effect)
  if (page === "supply") renderSupply(original,effect)
}
const compare = BrandStyle.comparison($("#compare"), render)
let pulseTimer
let quantity = 1
const feeFormat = new Intl.NumberFormat("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2})
function showSample(original,effect) {
  clearTimeout(pulseTimer)
  const cents = original ? 284 : 247
  write($("#sample-value"), feeFormat.format(cents * quantity / 100), effect)
  write($("#sample-caption"), original ? "原包装　2.90 cm" : "试装　2.50 cm", effect)
  write($("#sample-scope"), quantity === 1 ? "每盒配送费" : "1,000 盒合计", effect)
}
const example = BrandStyle.comparison($("#sample-compare"), (original,effect) => {
  showSample(original,effect)
  write($("#sample-label"), original ? "返回试装" : "对照一下", effect)
})
const choices = all("[data-count]")
for (const button of choices) button.onclick = () => {
  const next = Number(button.dataset.count)
  if (quantity === next) return
  quantity = next
  for (const option of choices) option.setAttribute("aria-pressed", String(option === button))
  showSample(example.previewing(),"update")
}
all(".glass").forEach(BrandStyle.light)

function openPage(next) {
  example.end()
  showSample(false,"instant")
  $("#base-readings").style.removeProperty("text-wrap")
  compare.end()
  page = next
  const fee = page === "fee"
  const supply = page === "supply"
  all(".rail button").forEach(button => {
    if (button.dataset.page === page) button.setAttribute("aria-current","page")
    else button.removeAttribute("aria-current")
  })
  $("#workspace").hidden = !fee && !supply
  $("#typography").hidden = page !== "type"
  $("#movement").hidden = page !== "motion"
  if (fee || supply) {
    $("#workspace").classList.toggle("supply", supply)
    $("#title").textContent = fee ? "FBA 配送费" : "补货试算"
    $("#country").hidden = !fee
    $("#trial").hidden = fee
    $("#units").hidden = !fee
    $("#reset").hidden = fee
    $("#scope").textContent = fee ? "每盒配送费　·　EUR" : "按日均销量估算"
    $("#base-name").textContent = fee ? "ASIN 查到的包装" : "原计划"
    $("#action span").textContent = fee ? "查看尺寸分段" : "查看计算方式"
    $("#detail span").textContent = fee ? "费用明细" : "补货明细"
    $("#compare").disabled = $("#action").disabled = $("#detail").disabled = false
    $(".sentence").classList.remove("warning")
    $(".pair dt").textContent = fee ? "中欧计划" : "库存可售（天）"
    all(".pair dt")[1].textContent = fee ? "只存德国" : "建议补货（件）"
    all(".pair small").forEach(item => item.hidden = supply)
    $("#fields").className = "fields"
    makeFields()
    render(false)
  }
  window.scrollTo(0,0)
}
all("[data-page]").forEach(button => button.onclick = () => {
  if (button.dataset.page !== page) openPage(button.dataset.page)
})
all(".picker select").forEach(select => select.onchange = () => {compare.end(); render(false, "update")})
$("#reset").onclick = () => {
  compare.end()
  stock.splice(0,stock.length,...start)
  makeFields()
  render(false,"update")
}
$("#about").onclick = () => {
  compare.end()
  if (page === "fee") showSheet("第一份样本 · FBA 配送费",
    "第一眼读出两个方案差多少，再看原因。金额沿同一条基线排开，单位退小，蓝色留给下一步。",
    "这两次读数来自定稿时的离线样例，仅作展示。尺寸和实重可以分别切换单位。",
    "从参数往下移动，底栏的包装信息也能按。对照时打开费用明细，会保留点按那一刻的读数。")
  else showSheet("跨产品试例 · 补货试算",
    "这里用同一款键盘的模拟库存，试验这套排版与操作在另一项工作里的表现。数据仅在当前页面保留。",
    "点按下方四个数值即可修改。按 Enter 确认，Esc 取消本次输入。对照时原计划保持不变。")
}
function detail(short) {
  const original = compare.previewing()
  const version = original ? "原包装" : "试装"
  compare.hold()
  if (page === "fee") {
    if (short) showSheet("尺寸分段",
      "原包装　" + box(2.9) + "，大型信封。",
      "试装　" + box(2.5) + "，标准信封。",
      "两次试算只改变了盒高。试装正好落在 2.50 cm 的分段边界，未预留误差。")
    else showSheet(version + " · 每盒费用",box(original ? 2.9 : 2.5) + " · €25.00",
      original ? "中欧计划　€2.78 ＋ €0.06 ＝ €2.84" : "中欧计划　€2.42 ＋ €0.05 ＝ €2.47",
      original ? "只存德国　€3.04 ＋ €0.06 ＝ €3.10" : "只存德国　€2.68 ＋ €0.05 ＝ €2.73",
      "金额为原型中保存的德国站样例，分别列出基础费、附加费与合计。")
    return
  }
  const values = original ? base : stock
  const [inventory,daily,lead,target] = values
  const {days,remaining,shortage,order} = plan(values)
  showSheet((original ? "原计划" : "试算") + (short ? " · 计算方式" : " · 补货明细"),
    n(inventory) + " 件库存，每天售出 " + daily + " 件，可完整销售 " + days + " 天。",
    "预计 " + lead + " 天后到货，期间需求为 " + n(lead * daily) + " 件。" + (shortage ? "缺货 " + n(shortage) + " 件，假设这部分需求不结转。" : "到货前剩余 " + n(remaining) + " 件。"),
    "到货后目标覆盖 " + target + " 天，需 " + n(target * daily) + " 件。扣除剩余库存，建议补货 " + n(order) + " 件。",
    "模拟数据。假设销量稳定，不计在途库存和安全库存。")
}
$("#detail").onclick = () => detail(false)
$("#action").onclick = () => detail(true)
$("#sheet form").addEventListener("submit", () => compare.end())
$("#sheet").addEventListener("cancel", () => compare.end())

const palette = {paper:"画布",rail:"侧栏",current:"当前位置",line:"分隔线",ink:"正文",secondary:"辅助文字",action:"操作",pressed:"按下",gain:"节省",warning:"警示"}
const sizes = new ResizeObserver(() => {
  if ($("#typography").hidden) return
  for (const item of all(".scale div:not(.scale-heading) dt")) {
    const style = getComputedStyle(item)
    const px = Math.round(parseFloat(style.fontSize) * 10) / 10
    item.nextElementSibling.textContent = px + " px　" + style.fontWeight
  }
})
sizes.observe($("#typography"))
for (const [token,name] of Object.entries(palette)) {
  const swatch = document.createElement("button")
  const hex = getComputedStyle(document.body).getPropertyValue("--" + token).trim().toUpperCase().replace(/^#FFF$/,"#FFFFFF")
  swatch.style.setProperty("--sample",hex)
  swatch.innerHTML = '<span class="swatch"></span><span>' + name + '</span><code>' + hex + '</code>'
  swatch.setAttribute("aria-label","复制" + name + "色值 " + hex)
  swatch.title = "--" + token
  swatch.onclick = async () => {
    try {
      await navigator.clipboard.writeText(hex)
      $("#copy-status").textContent = "已复制 " + hex
    } catch {
      const range = document.createRange()
      range.selectNodeContents(swatch.querySelector("code"))
      window.getSelection().removeAllRanges()
      window.getSelection().addRange(range)
      $("#copy-status").textContent = "已选中色值，请按 Ctrl / ⌘ + C"
    }
  }
  $("#swatches").append(swatch)
}
$("#pulse").onclick = () => {
  example.end()
  showSample(true,"update")
  pulseTimer = window.setTimeout(() => showSample(false,"update"),950)
}
for (const [id,query] of [["flat","(prefers-reduced-transparency: reduce), (prefers-contrast: more)"],["reduce","(prefers-reduced-motion: reduce)"]]) {
  const media = window.matchMedia(query)
  const box = $("#" + id)
  let choice = false
  function apply() {
    example.end()
    box.disabled = media.matches
    box.checked = media.matches || choice
    document.body.toggleAttribute("data-" + id, box.checked)
  }
  box.onchange = () => {choice = box.checked; apply()}
  media.addEventListener("change",apply)
  apply()
}
document.addEventListener("keydown", event => {
  if (event.repeat || event.isComposing || event.ctrlKey || event.metaKey || event.altKey || event.target.closest("input,select,textarea,dialog,[contenteditable]") || $("dialog[open]") || page === "type") return
  const control = page === "motion" ? example : compare
  if (event.key === "Escape") control.end()
  if (event.key.toLowerCase() === "m") {event.preventDefault(); control.toggle()}
})
openPage("fee")
