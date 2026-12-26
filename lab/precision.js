const $=id=>document.getElementById(id)
const all=s=>Array.from(document.querySelectorAll(s))
const desk=matchMedia('(min-width:881px)')
const modes=[
 {label:'閱讀節奏',genre:'展覽手記',title:'一只碗的距離',name:'版面灰度',hint:'預設沉浸閱讀。按住對照緊湊版，留意換行和段落之間的停頓。',fields:[
 ['width','正文欄寬',680,500,750,10,' px',750],
 ['size','字號',17,14,22,1,' px',16],
 ['lead','行高',1.65,1.4,2.1,.05,' 倍',1.65],
 ['gap','段距',12,8,32,2,' px',10],
 ['track','字距',.01,-.02,.08,.005,' em',.01],
 ['rag','段落斷行','pretty',{'wrap':'自然換行','pretty':'減少孤字','balance':'行長均衡'},0,0,'','pretty']
 ]},
 {label:'中英混排',genre:'展品說明',title:'一行裡的三種字',name:'視覺字級',hint:'漢字固定為 16 px。依序比較英數、等寬字和兩種文字相接的空隙。',fields:[
 ['width','試讀欄寬',470,285,750,5,' px',455],
 ['latin','英數比例',100,80,125,1,'%',100],
 ['mono','等寬字比例',107,75,120,1,'%',100],
 ['space','中英間距',.2,0,.35,.025,' em',0],
 ['unit','數值與單位同行',true,null,0,0,'',false]
 ]},
 {label:'視覺重心',genre:'展名題字',title:'句號的重量',name:'光學置中',hint:'試排先對齊墨跡外框，再由你微調。原稿只依文字框置中。',fields:[
 ['dot','加上句號',false,null,0,0,'',true],
 ['center','對齊墨跡外框',true,null,0,0,'',false],
 ['nudge','手動位移',0,-16,16,.5,' px',0],
 ['weight','字重',400,300,800,100,'',500]
 ]},
 {label:'字體載入',genre:'英文圖錄',title:'原來那一行',name:'換字穩定性',hint:'用兩款本機字體模擬載入。換字前後位置相同時，試著把欄寬拉窄。',fields:[
 ['width','試讀欄寬',615,300,730,5,' px',615],
 ['adjust','校準替代字寬',true,null,0,0,'',false],
 ['delay','切換前停留',900,400,2000,100,' ms',900]
 ]}
]
const joint=$('combined')
joint.replaceChildren(...all('#mixed .testSentence').map(p=>{
 const q=p.cloneNode(true)
 q.removeAttribute('class')
 return q
}))
const keys=['reading','mix','optical','loading']
const baseline=i=>Object.fromEntries(modes[i].fields.map(f=>[f[0],f[7]]))
const defaults=i=>Object.fromEntries(modes[i].fields.map(f=>[f[0],f[2]]))
const values=modes.map((m,i)=>defaults(i))
const guides=[false,false,true,true],scroll=[0,0,0,0]
let index=0, original=false, timer=0, modeBefore=null, previousTop=0
const pen=document.createElement('canvas').getContext('2d')
const one=n=>Number(n.toFixed(1))
const unit=(n,u)=>typeof n==='number'?Number(n.toFixed(3))+u:String(n)
const boxes=all('.hold')
const tablist=document.querySelector('.tabs')
modes.forEach((m,i)=>{
 const tab=document.createElement('button')
 tab.dataset.label=m.label
 tab.id='tab'+i
 tab.setAttribute('role','tab')
 tab.setAttribute('aria-controls','page')
 const span=document.createElement('span')
 span.textContent=m.label
 tab.append(span)
 tab.onclick=()=>switchTo(i)
 tab.onkeydown=e=>{
  const target={ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4,Home:0,End:3}[e.key]
  if(target===undefined)return
  e.preventDefault()
  $('tab'+target).focus()
  switchTo(target)
 }
 tablist.append(tab)
})
function switchTo(i,init=false){
 if(i===index&&!init)return
 if(original)compare(false)
 scroll[index]=$('page').scrollTop
 index=i
 keys.forEach((id,j)=>{
   $(id).hidden=i!==j
   const t=$('tab'+j)
   t.tabIndex=i===j?0:-1
   t.setAttribute('aria-selected',String(i===j))
 })
 $('page').setAttribute('aria-labelledby','tab'+i)
 const m=modes[i]
 $('title').textContent=i===0&&custom?'試讀手稿':m.title
 $('genre').textContent=m.genre
 $('folio').textContent='0'+(i+1)+'   /   04'
 $('labTitle').textContent=m.name
 $('hint').textContent=m.hint
 boxes.forEach(b=>b.querySelector('span').textContent='按住看'+referenceName())
 controls()
 render()
 $('page').scrollTop=scroll[i]
 if(!desk.matches)window.scrollTo(0,0)
}
function controls(){
 $('knobs').replaceChildren()
 $('status').textContent=''
 $('fallback').hidden=true
 for(const [id,name,d,min,max,step,suffix] of modes[index].fields){
  const row=document.createElement('label'),line=document.createElement('div')
  row.className='control'
  line.className='row'
  const title=document.createElement('span')
  title.textContent=name
  line.append(title)
  row.append(line)
  const input=document.createElement(typeof d==='string'?'select':'input')
  input.id='field-'+id
  input.setAttribute('aria-label',name)
  const val=values[index][id]
  if(typeof d==='boolean'){
   input.type='checkbox';input.checked=val;line.append(input)
  }else if(typeof d==='string'){
   for (const [key,label] of Object.entries(min)) input.add(new Option(label,key))
   input.value=val;line.append(input)
  }else{
   const out=document.createElement('output')
   out.htmlFor.add(input.id);line.append(out)
   Object.assign(input,{type:'range',min,max,step,value:val})
   const paint=()=>{
    input.style.setProperty('--fill',(input.value-min)*100/(max-min)+'%')
    out.textContent=unit(input.valueAsNumber,suffix)
    input.setAttribute('aria-valuetext',out.textContent)
   }
   paint();input.addEventListener('input',paint)
   row.append(input)
  }
  input.addEventListener('input',()=>{
   values[index][id]=typeof d==='number'?input.valueAsNumber:typeof d==='boolean'?input.checked:input.value
   $('fallback').hidden=true;$('status').textContent=''
   render()
  })
  $('knobs').append(row)
 }
}
function referenceName(){return index===0?'緊湊版':'原稿'}
function meters(rows){
 $('readout').innerHTML='<b>'+(original?referenceName():'試排')+'實測</b>'+rows.map(([label,value])=>'<div class="row"><span>'+label+'</span><span>'+value+'</span></div>').join('')
}
function current(){
 const v={...values[index]}
 if(!original)return v
 const s=baseline(index)
 if(index===1||index===3)s.width=v.width
 if(index===2){s.weight=v.weight;s.dot=v.dot}
 return s
}
function render(){
 clearTimeout(timer)
 const v=current(),show=guides[index]
 $('page').classList.toggle('guide',show)
 $('guides').setAttribute('aria-pressed',String(show))
 if(index===0){
  $('reading').closest('article').style.setProperty('--measure',v.width+'px')
  const t=$('text')
  Object.assign(t.style,{fontSize:v.size+'px',lineHeight:v.lead,letterSpacing:v.track+'em',maxWidth:v.width+'px',textWrap:v.rag})
  t.style.setProperty('--gap',v.gap+'px')
  const ps=all('#text p')
  ps.forEach(p=>p.dataset.gap=v.gap>=12?v.gap+' px':'')
  const count=ps.reduce((n,p)=>n+Math.round(p.getBoundingClientRect().height/(v.lead*v.size)),0)
  meters([['實際欄寬',t.clientWidth+' px'],['每行約',Math.floor(t.clientWidth/(v.size*(1+v.track)))+' 個漢字'],['每行高度',one(v.lead*v.size)+' px'],['正文行數',count+' 行']])
 }else if(index===1){
  $('mixed').style.maxWidth=v.width+'px'
  const r=values[0]
  Object.assign(joint.style,{maxWidth:r.width+'px',fontSize:r.size+'px',lineHeight:r.lead,letterSpacing:r.track+'em',textWrap:r.rag})
  joint.style.setProperty('--para',r.gap+'px')
  $('combinedInfo').textContent='沿用第一頁的正文設定　·　漢字 '+r.size+' px　英數 '+one(r.size*v.latin/100)+' px　等寬字 '+one(r.size*v.mono/100)+' px'
  all('.pair').forEach(n=>n.style.fontSize=(n.classList.contains('code')?v.mono:v.latin)+'%')
  all('.testSentence > .pair,#combined p > .pair,.amount').forEach(n=>n.style.marginInline=v.space+'em')
  all('.amount').forEach(n=>n.style.whiteSpace=v.unit?'nowrap':'normal')
  const split=all('#mixed .amount').filter(n=>n.firstElementChild.getBoundingClientRect().bottom<=n.lastElementChild.getBoundingClientRect().top).length
  meters([['實際欄寬',$('mixed').clientWidth+' px'],['正文英數',one(16*v.latin/100)+' px'],['正文等寬字',one(16*v.mono/100)+' px'],['數值與單位分行',split+' 處']])
 }else if(index===2){
  const word=$('signature'), stage=$('stamp')
  word.textContent=($('caption').value.trim()||'白瓷展')+(v.dot?'。':'')
  word.style.fontWeight=v.weight
  word.style.fontSize=''
  word.style.transform=''
  if(word.offsetWidth>stage.clientWidth-44)word.style.fontSize=(parseFloat(getComputedStyle(word).fontSize)*(stage.clientWidth-44)/word.offsetWidth)+'px'
  const c=getComputedStyle(word)
  pen.font=c.fontWeight+' '+c.fontSize+' '+c.fontFamily
  const m=pen.measureText(word.textContent)
  const delta=(m.actualBoundingBoxRight-m.actualBoundingBoxLeft-m.width)/2
  const shift=(v.center?-delta:0)+v.nudge
  word.style.transform='translateX('+shift+'px)'
  const w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight
  Object.assign($('ink').style,{height:word.offsetHeight+'px',width:w+'px',left:(stage.clientWidth/2+delta+shift-w/2)+'px'})
  document.querySelector('.legend').classList.toggle('visible',show)
  const offset=n=>Math.abs(n)<.05?'居中':(n<0?'左 ':'右 ')+one(Math.abs(n))+' px'
  meters([['原始外框中心',offset(delta)],['實際補償',shift===0?'0 px':offset(shift)],['目前外框中心',offset(delta+shift)]])
 }else simulate(false)
}
function simulate(play){
 clearTimeout(timer)
 const v=current(),box=$('window'),title=$('booktitle'),ref=$('landmark')
 box.style.maxWidth=v.width+'px'
 title.style.fontSize=''
 const c=getComputedStyle(title),sz=parseFloat(c.fontSize),lh=parseFloat(c.lineHeight)
 const text='ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz'
 const measure=font=>{pen.font=sz+'px '+font;return pen.measureText(text).width}
 const ratio=v.adjust?measure('Georgia, serif')/measure('Verdana, sans-serif'):1
 function paint(first,scale=ratio){
  title.style.fontFamily=first?'Verdana, sans-serif':'Georgia, serif'
  title.style.fontSize=(first?sz*scale:sz)+'px'
  return Math.round(title.getBoundingClientRect().height/lh)
 }
 const after=paint(false)
 ref.hidden=!guides[index]
 ref.style.top=(title.offsetTop+title.offsetHeight+16)+'px'
 const raw=paint(true,1)
 const before=paint(true)
 const delta=(after-before)*lh
 $('shift').textContent=delta===0?'0 px':(delta>0?'下移 ':'上移 ')+Math.abs(delta)+' px'
 meters([['標題可用寬度',title.clientWidth+' px'],['替代字體比例',one(ratio*100)+'%'],['標題行數',before+' 行 → '+after+' 行'],['未校準時的位移',Math.abs(after-raw)*lh+' px']])
 function finish(){paint(false);$('phase').textContent='目標字體　Georgia'}
 if(!play&&!original){finish();return}
 $('phase').textContent='替代字體　Verdana'
 if(play)timer=setTimeout(finish,v.delay)
}
function anchor(){
 if(index!==0||!desk.matches)return null
 const bounds=$('page').getBoundingClientRect()
 const p=all('#text p').find(n=>n.getBoundingClientRect().bottom>bounds.top+18)
 if(!p||p.getBoundingClientRect().top>bounds.top+80)return null
 return [p,p.getBoundingClientRect().top]
}
function compare(on){
 if(original===on)return
 const pane=desk.matches?$('page'):document.scrollingElement
 if(on){modeBefore=anchor();previousTop=pane.scrollTop}
 original=on
 boxes.forEach(b=>{
  b.setAttribute('aria-pressed',String(on))
  b.querySelector('span').textContent=on?referenceName()+' · 放開返回':'按住看'+referenceName()
 })
 render()
 if(modeBefore)$('page').scrollTop+=modeBefore[0].getBoundingClientRect().top-modeBefore[1]
 if(!on){modeBefore=null;pane.scrollTop=previousTop}
}
for(const b of boxes){
 b.onpointerdown=e=>{if(e.button===0){b.setPointerCapture(e.pointerId);compare(true)}}
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=b.onblur=()=>compare(false)
 b.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();compare(true)}}
 b.onkeyup=()=>compare(false)
}
window.addEventListener('blur',()=>compare(false))
document.addEventListener('visibilitychange',()=>{if(document.hidden)compare(false)})
$('focus').onclick=()=>{
 const on=document.body.classList.toggle('focus')
 $('focus').setAttribute('aria-pressed',String(on))
 $('focus').querySelector('span').textContent=on?'退出專注':'專注閱讀'
 render()
}
$('guides').onclick=()=>{guides[index]=!guides[index];render()}
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target.matches('input[type=text],input:not([type]),textarea,select'))return
 if(e.code==='KeyM')compare(true)
 if(e.code==='KeyG')$('guides').click()
 if(e.code==='KeyF'||(e.key==='Escape'&&document.body.classList.contains('focus')))$('focus').click()
})
document.addEventListener('keyup',e=>{if(e.code==='KeyM')compare(false)})
$('reset').onclick=()=>{values[index]=defaults(index);guides[index]=index>=2;controls();render()}
$('replay').onclick=()=>simulate(true)
$('caption').oninput=render
$('jump').onclick=()=>{if(window.scrollY>document.querySelector('aside').offsetTop-innerHeight*.48)window.scrollTo(0,0);else window.scrollTo(0,document.querySelector('aside').offsetTop-93)}
window.onscroll=()=>$('jump').textContent=window.scrollY>document.querySelector('aside').offsetTop-innerHeight*.48?'回到試樣 ↑':'調整參數 ↓'
$('copy').onclick=async()=>{
 const s=modes[index].fields.map(([id,name,d,min,a,b,u])=>{
  const val=values[index][id]
  return name+' '+(typeof d==='string'?min[val]:typeof d==='boolean'?(val?'開':'關'):unit(val,u))
 })
 const content=['HIRO D · 19 · '+modes[index].label,...s,'視窗 '+innerWidth+' × '+innerHeight,...all('#readout .row').map(r=>r.innerText.replace('\n',' '))].join('\n')
 try{await navigator.clipboard.writeText(content);$('status').textContent='已複製本頁參數'}
 catch{$('fallback').hidden=false;$('fallback').value=content;$('fallback').select();$('status').textContent='請複製已選取的參數'}
}
window.addEventListener('resize',()=>render())
const sample=document.querySelector('.sample'), initial=sample.innerHTML
let custom=''
$('editText').onclick=()=>{$('own').value=custom;$('editor').showModal();$('own').focus()}
$('cancel').onclick=()=>$('editor').close()
function useText(s){
 custom=s.trim()
 if(custom){
  sample.replaceChildren(...custom.split(/\n\s*\n/).map(part=>{const p=document.createElement('p');p.textContent=part;return p}))
 }else sample.innerHTML=initial
 $('title').textContent=custom?'試讀手稿':modes[0].title
 $('editor').close()
 render()
 $('page').scrollTop=0
 if(!desk.matches)window.scrollTo(0,0)
}
$('restore').onclick=()=>useText('')
$('apply').onclick=()=>useText($('own').value)
switchTo(0,true)
document.fonts.ready.then(render)
