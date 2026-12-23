// Local panels are present at activation time. Each group owns its own roving tab stop.
function bindHiroTabs(list, panelIds, onSelect = () => {}) {
  const tabs = Array.from(list.querySelectorAll('button'))
  const panels = panelIds.map(id => document.getElementById(id))
  if (tabs.length !== panels.length || panels.some(panel => !panel)) {
    throw new Error('Each tab needs a panel in the same document.')
  }
  list.setAttribute('role', 'tablist')
  function show(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index))
      tab.tabIndex = i === index ? 0 : -1
      panels[i].hidden = i !== index
    })
  }
  tabs.forEach((tab, i) => {
    const panel = panels[i]
    const label = document.createElement('span')
    label.textContent = tab.textContent
    label.dataset.reserve = label.textContent
    tab.replaceChildren(label)
    tab.id = list.id + '-tab-' + i
    tab.setAttribute('role', 'tab')
    tab.setAttribute('aria-controls', panel.id)
    panel.setAttribute('role', 'tabpanel')
    panel.setAttribute('aria-labelledby', tab.id)
    tab.onclick = () => {
      if (tab.getAttribute('aria-selected') === 'true') return
      show(i)
      onSelect(i)
    }
    tab.onkeydown = event => {
      const last = tabs.length - 1
      const next = { Home: 0, End: last, ArrowLeft: i ? i - 1 : last, ArrowRight: i === last ? 0 : i + 1 }[event.key]
      if (next === undefined) return
      event.preventDefault()
      tabs[next].focus()
      tabs[next].click()
    }
  })
  show(0)
  return show
}
