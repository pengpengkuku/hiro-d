/* HIRO D • provisional SVG studies. No network or dependencies.
   All marks are decorative companions to exact HTML labels. */
const HiroCharts = (() => {
  const blue='#002fa7', teal='#00796d', violet='#6950a6', ink='#243e63'
  const palette=[blue,teal,violet,ink]
  const num=n=>n==null?'—':n.toLocaleString('en-US')
  function money(n){return n===null?'—':(n/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
  function text(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
  function node(name,cls,content){
    const el=document.createElement(name)
    el.className=cls
    if(content!==undefined)el.textContent=content
    return el
  }
  function stamp(host,label){
    const mark=node('small','stamp',label)
    mark.setAttribute('aria-hidden','true')
    host.append(mark)
  }
  function valid(n){return Number.isSafeInteger(n)&&n>=0}
  function sum(values){return values.reduce((s,v)=>s+v,0)}
  function stop(host,reason){
    host.replaceChildren(node('p','reason',reason))
    return false
  }
  function bars(host,items,{unit,watermark}){
    if(!items.length||items.some(d=>d.value!==null&&!valid(d.value)))return stop(host,'需要同一单位的非负计数。')
    host.replaceChildren()
    const peak=Math.max(1,...items.map(d=>d.value??0))
    const scale=node('div','bars')
    for(const item of items){
      const row=node('div','bar')
      const axis=node('div','barAxis')
      const mark=node('div','barMark')
      mark.style.width=100*(item.value??0)/peak+'%'
      axis.append(mark)
      row.append(node('span','',item.label),axis,node('b','',item.value===null?'— 缺报':num(item.value)+' '+unit))
      scale.append(row)
    }
    host.append(scale)
    stamp(host,watermark)
    return true
  }
  // A verified common total and nonoverlap are input contracts. Never infer exclusivity from the sum.
  function share(host,items,{total,unit,exclusive,watermark,hole=true}){
    if(!exclusive||!valid(total)||total===0||items.length<2||items.length>4||items.some(d=>!valid(d.value))||
       new Set(items.map(d=>d.label)).size!==items.length||sum(items.map(d=>d.value))!==total)
      return stop(host,'无法给出构成。请核对互斥分类、缺报和总量。')
    const wrap=node('div','parts'), legend=node('div','legend')
    let angle=-Math.PI/2
    const arcs=items.map(({label,value},i)=>{
      const color=palette[i], ratio=value/total, end=angle+ratio*2*Math.PI
      const pt=a=>[100+97*Math.cos(a),100+97*Math.sin(a)].join(' ')
      const entry=node('div','part')
      const key=node('i','swatch')
      key.style.background=color
      entry.append(key,node('span','',label),node('strong','',num(value)+' '+unit),node('span','',+(ratio*100).toFixed(1)+'%'))
      legend.append(entry)
      const arc=ratio===1?'<circle cx="100" cy="100" r="97" fill="'+color+'"/>':
        '<path d="M100 100L'+pt(angle)+'A97 97 0 '+(ratio>.5?1:0)+' 1 '+pt(end)+'Z" fill="'+color+'" stroke="white" stroke-width="1.3"/>'
      const mid=(angle+end)/2,radius=hole?83:63
      const inside=ratio>=.12?'<text x="'+(100+radius*Math.cos(mid))+'" y="'+(100+radius*Math.sin(mid))+'" dominant-baseline="middle" text-anchor="middle" font-size="10" font-weight="650" fill="white">'+Math.round(1000*ratio)/10+'%</text>':''
      angle=end
      return ratio===0?'':arc+inside
    }).join('')
    const figure=node('div','ring')
    figure.innerHTML='<svg viewBox="0 0 200 200" aria-hidden="true">'+arcs+(hole?'<circle cx="100" cy="100" r="70" fill="white"/>':'')+'</svg>'
    if(hole)figure.append(node('b','',num(total)+' '+unit))
    legend.append(node('p','minor','合计 '+num(total)+' '+unit+' · 100%'))
    wrap.append(figure,legend)
    host.replaceChildren(wrap)
    stamp(host,watermark)
    return true
  }
  // Two stages, one independently counted matrix. Preserve the declared order and use one linear scale.
  function sankey(host,{sources,targets,matrix,verified,unit,watermark}){
    const all=[...sources,...targets]
    if(!verified||!sources.length||!targets.length||all.some(d=>!valid(d.value))||
       matrix.length!==sources.length||matrix.some(r=>r.length!==targets.length||r.some(n=>!valid(n))))
      return stop(host,'流量未对平。请核对同一批次的流出和流入明细。')
    for(const [i,source] of sources.entries()){
      const delta=sum(matrix[i])-source.value
      if(delta)return stop(host,source.label+' 流出与配发相差 '+num(Math.abs(delta))+' '+unit+'，请核对明细。')
    }
    for(const [j,target] of targets.entries()){
      const delta=sum(matrix.map(row=>row[j]))-target.value
      if(delta)return stop(host,target.label+' 流入与记录相差 '+num(Math.abs(delta))+' '+unit+'，请核对明细。')
    }
    const total=sum(sources.map(s=>s.value))
    if(!total)return stop(host,'本期没有流量。')
    const stack=node('div','flows')
    const height=Math.max(innerHeight<=620?166:255,Math.max(sources.length,targets.length)*55)
    const used=height*.69, factor=used/total
    stack.style.height=height+'px'
    function column(entries){
      const col=node('div','nodes')
      let offset=entries.length===1?(height-used)/2:0
      const results=entries.map(d=>{
        const y=offset, h=d.value*factor
        const tag=node('div','tag')
        tag.append(node('span','',d.label),node('b','',num(d.value)+' '+unit))
        tag.style.top=(y+h/2)+'px'
        col.append(tag)
        offset+=h+(height-used)/Math.max(1,entries.length-1)
        return {y,h,next:y}
      })
      return {col,results}
    }
    const left=column(sources),right=column(targets), ribbons=node('div','ribbons')
    // Reject label collisions instead of giving tiny flows a false minimum thickness.
    if([left,right].some(side=>side.results.some((r,i,a)=>i>0&&r.y+r.h/2-a[i-1].y-a[i-1].h/2<45)))
      return stop(host,'流量标签过密，请使用逐项明细。')
    let paths='',bars=''
    const key=node('table','matrix')
    key.innerHTML='<thead><tr><th>批次明细 · '+text(unit)+'</th>'+targets.map(d=>'<th>'+text(d.label)+'</th>').join('')+'<th>合计</th></tr></thead>'
    const body=key.createTBody()
    matrix.forEach((row,i)=>{
      const tr=body.insertRow()
      tr.insertCell().textContent=sources[i].label
      row.forEach((n,j)=>{
        tr.insertCell().textContent=num(n)
        const a=left.results[i],b=right.results[j], y=a.next,z=b.next,h=n*factor
        if(h>0)paths+='<path d="M0 '+y+' C414 '+y+' 586 '+z+' 1000 '+z+' V'+(z+h)+' C586 '+(z+h)+' 414 '+(y+h)+' 0 '+(y+h)+'Z" fill="'+palette[j%4]+'" fill-opacity=".32"/>'
        a.next+=h;b.next+=h
      })
      tr.insertCell().textContent=num(sources[i].value)
    })
    for(const [side,x] of [[left,0],[right,987]])side.results.forEach((r,i)=>{
      bars+='<rect x="'+x+'" y="'+r.y+'" height="'+r.h+'" width="13" fill="'+(x?palette[i%4]:ink)+'"/>'
    })
    ribbons.innerHTML='<svg aria-hidden="true" viewBox="0 0 1000 '+height+'" preserveAspectRatio="none">'+paths+bars+'</svg>'
    stack.append(left.col,ribbons,right.col)
    host.replaceChildren(stack,key)
    stamp(host,watermark)
    return true
  }
  function pageOf(rows,date,pageSize){
    const index=rows.findIndex(r=>r.date===date)
    return index<0?null:Math.floor(index/pageSize)+1
  }
  // Each track has one unit, a shared zero and up to two inspectable series.
  function tracks(host,rows,groups,{watermark,onPick,onPreview}){
    if(!groups.length||!rows.length||rows.some((r,i)=>i>0&&r.date<=rows[i-1].date)||
      groups.some(g=>!g.fields.length||g.fields.length>2||g.fields.some(f=>f.unit!==g.unit||rows.some(r=>r[f.key]!==null&&!valid(r[f.key])))))
      return stop(host,'请检查日期顺序、单位与非负读数。')
    const area=node('div','plot')
    area.tabIndex=0
    area.setAttribute('role','slider')
    area.setAttribute('aria-label','逐日读数，左右方向键选定日期')
    area.setAttribute('aria-valuemin','1')
    area.setAttribute('aria-valuemax',rows.length)
    const last=rows.length-1,x=i=>last?i*1000/last:500
    const layers=groups.map(g=>{
      const line=node('div','lane'), captions=node('div','captions'), graphic=node('div','lines')
      const max=Math.max(...g.fields.flatMap(f=>rows.map(r=>r[f.key]??0)))
      const top=Math.max(1,Math.ceil(max/g.tick)*g.tick)
      const y=n=>90-80*n/top
      const readings=[]
      const paths=g.fields.map((f,j)=>{
        const caption=node('div','reading')
        const value=node('b','')
        caption.append(node('span','',f.label+' · '+g.unit),value)
        readings.push(value)
        captions.append(caption)
        let d='',dots=''
        rows.forEach((r,i)=>{
          const v=r[f.key]
          if(v===null)return
          const start=!i||rows[i-1][f.key]===null
          d+=(start?'M':'L')+x(i)+' '+y(v)
          if(start&&(i===last||rows[i+1][f.key]===null))dots+='M'+x(i)+' '+y(v)+'h.001'
        })
        const stroke=' stroke="'+(j?teal:blue)+'" fill="none" vector-effect="non-scaling-stroke"'
        return '<path d="'+d+'"'+stroke+' stroke-width="1.8" '+(j?'stroke-dasharray="5 3"':'')+'/>'+
          '<path d="'+dots+'"'+stroke+' stroke-width="4" stroke-linecap="round"/>'+
          '<path class="dot"'+stroke+' stroke-width="6" stroke-linecap="round"/>'
      }).join('')
      graphic.innerHTML='<svg aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none">'+
        '<path d="M0 10H1000M0 50H1000M0 90H1000" stroke="#e2e8f0" vector-effect="non-scaling-stroke"/>'+
        '<path class="guide" stroke="#59677a" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>'+paths+'</svg>'
      const scale=node('div','scale')
      scale.append(node('span','',g.fields[0].format(top)),node('span','','0'))
      line.append(captions,graphic,scale);area.append(line)
      const guide=graphic.querySelector('.guide'),dots=graphic.querySelectorAll('.dot')
      return i=>{
        guide.setAttribute('d','M'+x(i)+' 0V100')
        g.fields.forEach((f,j)=>{
          const v=rows[i][f.key]
          readings[j].textContent=f.format(v)
          dots[j].setAttribute('d',v===null?'':'M'+x(i)+' '+y(v)+'h.001')
        })
      }
    })
    let index=last
    function paint(date,selected){
      const i=rows.findIndex(r=>r.date===date)
      if(i<0)return
      layers.forEach(render=>render(i))
      if(selected){
        index=i
        area.setAttribute('aria-valuenow',i+1)
        area.setAttribute('aria-valuetext',[date,...groups.flatMap(g=>g.fields.map(f=>f.label+' '+(rows[i][f.key]===null?'缺报':f.format(rows[i][f.key])+' '+g.unit)))].join('，'))
      }
    }
    function hit(e){
      const {left,width}=area.querySelector('.lines').getBoundingClientRect()
      if(e.clientX<left-2||e.clientX>left+width+2)return null
      return rows[Math.max(0,Math.min(last,Math.round(last*(e.clientX-left)/width)))].date
    }
    area.onpointermove=e=>{if(e.pointerType==='mouse')onPreview(hit(e))}
    area.onpointerleave=()=>onPreview(null)
    area.onblur=()=>onPreview(null)
    area.onclick=e=>{const date=hit(e);if(date)onPick(date)}
    area.onkeydown=e=>{
      const next={Home:0,End:last,ArrowLeft:index-1,ArrowRight:index+1,ArrowDown:index-1,ArrowUp:index+1}[e.key]
      if(next===undefined)return
      e.preventDefault()
      onPick(rows[Math.max(0,Math.min(next,last))].date)
    }
    const axis=node('div','axis')
    for(const r of [rows[0],rows[Math.floor(last/2)],rows[last]])axis.append(node('span','',r.date.slice(5).replace('-','/')))
    host.replaceChildren(area,axis)
    stamp(host,watermark)
    paint(rows[last].date,true)
    return paint
  }
  return {num,money,tracks,pageOf,bars,share,sankey}
})()
