// All figures are synthetic. Source views are derived from the same functions as the results.
function attendance() {
  const groups = [
    { slot: '10:00', booked: 120, arrived: 108 },
    { slot: '11:00', booked: 160, arrived: 144 },
    { slot: '13:00', booked: 140, arrived: 119 },
    { slot: '14:00', booked: 180, arrived: 144 }
  ]

  const target = 90
  let total = 0
  let visits = 0
  const below = []
  for (const group of groups) {
    const { slot, booked, arrived } = group
    total += booked
    visits += arrived
    if (booked && arrived * 100 < target * booked) {
      below.push(slot)
    }
  }

  const rate = total
    ? (100 * visits / total).toFixed(1)
    : null
  return { total, visits, rate, below }
}

function copiesPerHundred() {
  const days = [
    { day: '周六', visitors: 400, copies: 64 },
    { day: '周日', visitors: 500, copies: 70 }
  ]
  return days.map(({ visitors, copies }) =>
    visitors ? 100 * copies / visitors : null
  )
}

function stockAtClose() {
  const opening = 180
  const weekendSales = [64, 70]
  const sold = weekendSales.reduce((a, b) => a + b, 0)
  const remaining = opening - sold
  const nextDay = 50
  return { remaining, gap: Math.max(0, nextDay - remaining) }
}

const visit = attendance()
const [sat,sun] = copiesPerHundred()
const stock = stockAtClose()
const jobs = [
  {
    name:'预约观众是否如期到场？', title:'入场研究', scope:'周日 · 分时预约',
    summary:'4 个场次 · 到场率 '+visit.rate+'%', icon:'✳',
    question:'若总到场率低于 90%，请找出需要复核的场次。',
    entries:[
      ['11:00','预约名单已核对','上午两场分别有 108 人和 144 人到场。两场到场率均为 90%，达到目标。','共 280 人预约 · 252 人到场'],
      ['14:30','到场率低于目标','下午两场低于目标，请先核对入口记录。','13:00　85.0%　 /　14:00　80.0%','warn'],
      ['14:36','已复核四场入场记录','合计 '+visit.total+' 人预约，实际到场 '+visit.visits+' 人，到场率 '+visit.rate+'%，低于目标 4.2 个百分点。\n\n优先复核 14:00 场。该场有 36 人未到，较达到目标所需的 162 人少 18 人。现有记录无法区分临时取消和漏扫。','低于目标　'+visit.below.join('　·　'),0,0]
    ],
    programs:[['按预约人数加权计算总到场率',attendance]],
    log:[['周日　/　分时预约　·　4 个场次','title'],['11:00　✓ 已核对上午两场','ok'],['14:30　! 两场低于目标','warn'],['14:36　✓ 已核对总到场率 '+visit.rate+'%','ok'],['下一步　核对入口漏扫记录']]
  },
  {
    name:'周末图录销量上升，需要补货吗？',title:'图录研究',scope:'展厅书店 · 周末',
    icon:'Σ',summary:'2 个机器人 · 已完成',
    question:'周日卖出的图录更多，是因为来的人更多吗？现有库存够下一个开放日使用吗？',
    entries:[
      ['16:05','已核对周末销量','周六售出 64 册，周日 70 册，增加 6 册。同期客流从 400 人增加至 500 人。','周末合计　900 人次　·　134 册'],
      ['16:08','机器人 01 · 每百人销量','每百位观众购买的图录从 '+sat+' 册降至 '+sun+' 册。人数增长足以解释销量上升，仍需更多日期判断原因。','周六　16 册 / 百人　　周日　14 册 / 百人',0,0],
      ['16:12','机器人 02 · 闭馆库存','开馆前有 180 册，周末没有调拨和退货。扣除售出的 134 册后，库存还剩 '+stock.remaining+' 册。','下个开放日预计售出　50 册',0,1],
      ['16:15','研究结论','建议在下次开馆前补足 '+stock.gap+' 册。先向书店核实可调拨数量，再决定是否加印。\n\n若预留签售用书，需要从可售库存另行扣除。','当前库存　46 册　·　预计缺口　4 册']
    ],
    programs:[['比较周六和周日每百位观众购买的图录册数',copiesPerHundred],['核对闭馆库存能否覆盖下个开放日的需求',stockAtClose]],
    log:[['周末　/　图录销售　·　2 项检查','title'],['16:05　✓ 已核对销量与客流','ok'],['16:08　✓ 01　每百人销量 16 → 14 册','ok'],['16:12　✓ 02　闭馆库存 '+stock.remaining+' 册','ok'],['16:15　! 预计缺口 '+stock.gap+' 册','warn']]
  }
]
const id = key => document.getElementById(key)
const node = (tag, text, cls) => {
  const el = document.createElement(tag)
  if (text !== undefined) el.textContent = text
  if (cls) el.className = cls
  return el
}
const memo = id('memo'), feed = id('feed'), programs = id('programs'), events = id('events')
const modal = document.querySelector('dialog'), divider = id('divider')
const state = new Map()
let current
function code(fn) {
  const pre = node('pre')
  for (const line of fn.toString().split('\n')) {
    const row = node('span')
    for (const part of line.split(/(\b(?:function|return|const|let|for|of|if|null)\b|'[^']*'|\b\d+\b)/g)) {
      if (/^\w+$/.test(part)) row.append(node(/^\d/.test(part)?'i':'em',part))
      else if (part.startsWith("'")) row.append(node('i',part))
      else row.append(part)
    }
    if (!line) row.append(' ')
    pre.append(row)
  }
  return pre
}
function renderPrograms(job, open) {
  programs.replaceChildren()
  if (job.programs.length === 1) {
    programs.append(code(job.programs[0][1]))
    return
  }
  job.programs.forEach(([goal,fn],i)=>{
    const item = node('details'), head = node('summary'), label = node('span')
    label.append(node('small','机器人 0'+(i+1)+' · 公式'),goal)
    head.append(node('span','Σ','tile'),label)
    item.open = open.includes(i)
    item.append(head,code(fn))
    programs.append(item)
  })
}
function addEntry([time,title,text,data,kind,index]) {
  const entry = node('div',undefined,kind==='warn'?'record warn':'record')
  entry.append(node('b',title),node('time',time))
  if (data) entry.append(node('div',data,'data'))
  if (index !== undefined) {
    const show = node('button','查看研究程序'+(current.programs.length>1?' 0'+(index+1):''),'link')
    show.onclick=()=>{
      const item = programs.children[index]
      if (item.tagName==='DETAILS') item.open=true
      const target = item.querySelector('summary') || programs
      target.focus({preventScroll:true})
      programs.scrollTop += item.getBoundingClientRect().top-programs.getBoundingClientRect().top-4
      if (matchMedia('(max-width:939px)').matches) target.scrollIntoView({block:'center'})
    }
    entry.append(show)
  }
  entry.append(node('p',text))
  feed.append(entry)
}
function changeTask(job) {
  if (current===job) return
  if (current) state.set(current,{
    draft:memo.value, top:feed.scrollTop, source:programs.scrollTop, log:events.scrollTop,
    open:Array.from(programs.children).flatMap((item,i)=>item.open?[i]:[])
  })
  current=job
  const old=state.get(job)
  for (const [i,button] of Array.from(id('tasks').children).entries()) {
    button.setAttribute('aria-current',String(jobs[i]===current))
  }
  id('subject').textContent=job.title
  id('edition').textContent=job.scope
  id('context').textContent=job.summary
  memo.value=old?.draft || ''
  id('notice').textContent=''
  id('save').disabled=!memo.value.trim()
  const question=node('div',job.question)
  question.id='question'
  feed.replaceChildren(question)
  job.entries.forEach(addEntry)
  id('inspector').hidden=!job.programs.length
  id('version').textContent=job.programs.length===1?'JavaScript · 版本 01':job.programs.length+' 个公式机器人'
  renderPrograms(job,old?.open || [])
  events.replaceChildren(...job.log.map(([text,kind])=>node('p',text,kind)))
  feed.scrollTop=old?.top ?? 0
  programs.scrollTop=old?.source ?? 0
  events.scrollTop=old?.log ?? 0
}
function addTask(job) {
  const button=node('button'), info=node('span')
  button.title=job.name
  info.append(node('span',job.name,'taskLabel'),node('small',job.summary))
  const tile=node('span',job.icon,'tile '+['note','warm',''][job.programs.length])
  tile.setAttribute('aria-hidden','true')
  button.append(tile,info)
  button.onclick=()=>changeTask(job)
  id('tasks').append(button)
}
id('newTask').onclick=()=>{
  const name='研究草稿 '+(jobs.length-1)
  const job={name,title:name,summary:'本地草稿',scope:'未启动',icon:'+',question:'记录你想研究的问题。此试样不会启动研究或运行程序。',entries:[],programs:[],log:[]}
  jobs.push(job)
  addTask(job)
  changeTask(job)
  id('tasks').lastElementChild.scrollIntoView({block:'nearest'})
  memo.focus()
}
memo.oninput=()=>{
  id('save').disabled=!memo.value.trim()
  id('notice').textContent=''
}
document.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  if (!memo.value.trim()) return
  const entry=['本地','我的笔记',memo.value.trim()]
  current.entries.push(entry)
  addEntry(entry)
  memo.value=''
  id('save').disabled=true
  id('notice').textContent='已添加到当前任务'
  feed.scrollTop=feed.scrollHeight
  memo.focus()
}
id('enlarge').onclick=()=>{
  id('bigTitle').textContent=current.title+' · 研究程序'
  const body=id('bigBody')
  body.replaceChildren(...Array.from(programs.children,item=>item.cloneNode(true)))
  modal.showModal()
  body.scrollTop=0
}
id('close').onclick=()=>modal.close()
function resize(value) {
  const percent=Math.round(Math.max(30,Math.min(75,value)))
  divider.setAttribute('aria-valuenow',percent)
  divider.setAttribute('aria-valuetext',percent+'%')
  id('inspector').style.setProperty('--ratio',percent+'%')
}
divider.onpointerdown=e=>{
  if (e.button===0) divider.setPointerCapture(e.pointerId)
}
divider.onpointermove=e=>{
  if (!divider.hasPointerCapture(e.pointerId)) return
  const box=id('inspector').getBoundingClientRect()
  resize((e.clientY-box.top)/box.height*100)
}
divider.onkeydown=e=>{
  const n=Number(divider.getAttribute('aria-valuenow'))
  const next={Home:30,End:75,ArrowUp:n-5,ArrowDown:n+5}[e.key]
  if (next!==undefined) {e.preventDefault();resize(next)}
}
jobs.forEach(addTask)
changeTask(jobs[0])
