/* 不读产品数据。传入要改变的纯文字节点，或在 onChange 里切换产品自己的视图。 */
const BrandStyle = (() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
  const flat = window.matchMedia("(prefers-reduced-transparency: reduce), (prefers-contrast: more)")
  const active = new Map()
  const quiet = node => reduced.matches || !!node.closest("[data-reduce]")

  function light(surface) {
    function clear() {
      surface.style.removeProperty("--px")
      surface.style.removeProperty("--py")
    }
    function move(event) {
      if (event.pointerType === "touch" || quiet(surface) || flat.matches || surface.closest("[data-flat]")) return
      const box = surface.getBoundingClientRect()
      surface.style.setProperty("--px", 100 * (event.clientX - box.left) / box.width + "%")
      surface.style.setProperty("--py", event.clientY - box.top > .56 * box.height ? "100%" : "0%")
    }
    surface.addEventListener("pointermove", move)
    surface.addEventListener("pointerleave", clear)
    return () => {
      surface.removeEventListener("pointermove", move)
      surface.removeEventListener("pointerleave", clear)
      clear()
    }
  }

  function stop() {
    for (const animation of active.values()) animation.cancel()
    active.clear()
  }
  reduced.addEventListener("change", stop)
  flat.addEventListener("change", stop)

  // 内容同步生效。旧值不留副本，只有变动的文字恢复到全深。
  function write(node, value, effect = "update") {
    const next = String(value)
    const previous = node.textContent
    const instant = effect === "instant" || quiet(node) || flat.matches || !node.animate
    if (previous === next && !instant) return
    active.get(node)?.cancel()
    active.delete(node)
    if (previous === next) return
    node.textContent = next
    if (instant || !previous || !next) return
    const fade = node.animate([{opacity: .62}, {opacity: 1}], {duration: 120, easing: "ease-out"})
    active.set(node, fade)
    fade.onfinish = fade.oncancel = () => {
      if (active.get(node) === fade) active.delete(node)
    }
  }

  // 原始值和试算值由调用方分别保存。预览只切换读数。
  function comparison(button, onChange) {
    let timer
    function previewing() {return button.getAttribute("aria-pressed") === "true"}
    function end(animate = false) {
      window.clearTimeout(timer)
      stop()
      if (!previewing()) return
      button.setAttribute("aria-pressed", "false")
      onChange(false, animate && !quiet(button) ? "return" : "instant")
    }
    function toggle() {
      if (button.disabled) return
      if (previewing()) return end()
      stop()
      button.setAttribute("aria-pressed", "true")
      onChange(true, "update")
      timer = window.setTimeout(() => end(true), quiet(button) ? 2500 : 1900)
    }
    button.addEventListener("click", toggle)
    function hold() {
      window.clearTimeout(timer)
      stop()
    }
    return {toggle, end, hold, previewing, destroy() {end(); button.removeEventListener("click", toggle)}}
  }
  return {light, write, comparison}
})()
