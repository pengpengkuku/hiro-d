const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const samples=[
  [1070,650,'#001968'],
  [1120,590,'#012EA5'],
  [1120,550,'#014EF9'],
  [1080,630,'#0395FF'],
  [1090,650,'#7AE6FE']
]
$('#enlarged').src=$('#original').src
function chooseSample(index) {
  const [x,y,color]=samples[index]
  all('.samples button').forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
  $('#pin').style.left=100*(x+.5-940)/322+'%'
  $('#pin').style.top=100*(y+.5-494)/287+'%'
  $('#pixel').replaceChildren()
  const hex=document.createElement('b')
  hex.textContent=color
  const location=document.createElement('span')
  location.textContent='x '+x+'　y '+y
  $('#pixel').append(hex,location)
}
samples.forEach(([x,y,hex],index)=>{
  const tile=document.createElement('button')
  tile.style.setProperty('--val',hex)
  tile.setAttribute('aria-label','查看 '+hex+' 的取色位置')
  tile.onclick=()=>chooseSample(index)
  $('.samples').append(tile)
})
chooseSample(3)
const presets=[[-36,44],[22,74],[-10,97]]
const angle=$('#angle'),power=$('#power'),gem=$('#gem')
let renderer=null
let frame=0
function render(){
  frame=0
  if(!renderer)renderer=prepareCrystal(gem)
  renderer(Number(angle.value),Number(power.value))
}
function apply(){
  const a=Number(angle.value),p=Number(power.value)
  $('#deg').textContent=(a>0?'+':'')+a+'°'
  $('#pct').textContent=p+'%'
  for (const field of [angle,power]) field.setAttribute('aria-valuetext',field===angle?$('#deg').textContent:$('#pct').textContent)
  all('[data-choice]').forEach((el,i)=>el.setAttribute('aria-pressed',String(presets[i][0]===a&&presets[i][1]===p)))
  document.body.style.setProperty('--beam-pos',50+a*.71+'%')
  document.body.style.setProperty('--flux-user',p/100)
  gem.parentElement.style.setProperty('--echo',46+a*.38+'%')
  if(!frame) frame=requestAnimationFrame(render)
}
function pick(i) {
  angle.value=presets[i][0]
  power.value=presets[i][1]
  apply()
}
all('[data-choice]').forEach(btn=>btn.onclick=()=>pick(Number(btn.dataset.choice)))
angle.oninput=power.oninput=apply
$('#reset').onclick=()=>pick(1)
let hand=null
gem.onpointerdown=e=>{
  if(e.button!==0 || !e.isPrimary)return
  hand={id:e.pointerId,x:e.clientX,angle:Number(angle.value),width:gem.getBoundingClientRect().width}
  gem.setPointerCapture(hand.id)
}
gem.onpointermove=e=>{
  if(hand&&e.pointerId===hand.id) {
    angle.value=Math.round(hand.angle+(e.clientX-hand.x)*155/hand.width)
    apply()
  }
}
gem.onpointerup=gem.onpointercancel=gem.onlostpointercapture=e=>{
  if(hand&&hand.id===e.pointerId)hand=null
}
const sheet=$('dialog')
$('#keep').onclick=()=>{
  $('#recipe').value='內潤的藍 02　光位 '+$('#deg').textContent+'　入光 '+$('#pct').textContent
  $('#copy-result').textContent=''
  sheet.showModal()
}
$('#close').onclick=()=>sheet.close()
$('#recipe').onclick=e=>e.target.select()
$('#copy').onclick=async()=>{
  try {
    await navigator.clipboard.writeText($('#recipe').value)
    $('#copy-result').textContent='已複製光色設定。'
  } catch {
    $('#recipe').focus()
    $('#recipe').select()
    $('#copy-result').textContent='已選取設定，請按 Ctrl / ⌘ + C 或長按複製。'
  }
}
let original=false
function show(old) {
  original=old
  $('#one').textContent=old?'2.84':'2.47'
  $('#two').textContent=old?'3.10':'2.73'
  $('#measure').textContent=old?'2.90':'2.50'
  $('#version').textContent=old?'原包裝':'試裝'
  $('#swap').textContent=old?'回到試裝':'看原包裝'
}
$('#swap').onclick=()=>show(!original)
document.addEventListener('keydown',e=>{if(original&&!sheet.open&&e.key==='Escape')show(false)})
apply()
