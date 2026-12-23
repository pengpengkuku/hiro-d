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
  // The input array carries the user's order. A unit never determines a lane.
  function tracks(host,rows,fields,{watermark,onPick,onPreview}){
    if(!fields.length||!rows.length||rows.some((r,i)=>i>0&&r.date<=rows[i-1].date)||
      new Set(fields.map(f=>f.key)).size!==fields.length||
      fields.some(f=>!f.unit||!Number.isFinite(f.tick)||f.tick<=0||rows.some(r=>r[f.key]!==null&&!valid(r[f.key]))))
      return stop(host,'请检查日期顺序、指标、单位与非负读数。')
    const area=node('div','plot hiro-tracks')
    area.tabIndex=0
    area.setAttribute('role','slider')
    area.setAttribute('aria-label','逐日读数，左右方向键选定日期')
    area.setAttribute('aria-valuemin','1')
    area.setAttribute('aria-valuemax',rows.length)
    const last=rows.length-1,x=i=>last?i*1000/last:500
    const day=d=>d.slice(5).replace('-','/')
    const header=node('div','track-head')
    const dateLabel=node('time','track-date')
    header.append(dateLabel)
    area.append(header)
    const layers=fields.map(f=>{
      const lane=node('div','lane'),graphic=node('div','lines')
      lane.dataset.key=f.key
      lane.style.setProperty('--series',f.color||blue)
      const label=node('span','metric-label',f.label+' · '+f.unit)
      const values=rows.map(row=>row[f.key])
      const top=Math.max(1,Math.ceil(Math.max(...values.map(v=>v??0))/f.tick)*f.tick)
      const y=n=>85-70*n/top
      let d='',dots=''
      values.forEach((v,i)=>{
        if(v===null)return
        if(f.mark==='bar'){
          if(v>0)d+='M'+x(i)+' 85V'+y(v)
          return
        }
        const start=!i||values[i-1]===null
        d+=(start?'M':'L')+x(i)+' '+y(v)
        if(start&&(i===last||values[i+1]===null))dots+='M'+x(i)+' '+y(v)+'h.001'
      })
      graphic.innerHTML='<svg aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none">'+
        '<path d="M0 85H1000" stroke="#e2e8f0" vector-effect="non-scaling-stroke"/>'+
        '<path d="'+d+'" stroke="currentColor" stroke-width="'+(f.mark==='bar'?3:1.8)+'" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>'+
        '<path d="'+dots+'" stroke="currentColor" stroke-width="4" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>'
      const value=node('b','at-point')
      const dot=node('i','sample-dot')
      graphic.append(dot,value)
      const scale=node('div','track-scale')
      scale.append(node('span','',f.format(top)),node('span','','0'))
      lane.append(label,graphic,scale)
      area.append(lane)
      return i=>{
        const v=values[i]
        graphic.style.setProperty('--level',(v===null?50:y(v))+'%')
        value.textContent=f.format(v)
        dot.hidden=v===null
      }
    })
    const axis=node('div','track-axis')
    for(const i of new Set([0,Math.floor(last/2),last]))axis.append(node('span','',day(rows[i].date)))
    area.append(axis)
    let index=last
    function paint(date,selected){
      const i=rows.findIndex(r=>r.date===date)
      if(i<0)return
      layers.forEach(render=>render(i))
      area.style.setProperty('--cursor',x(i)/10+'%')
      area.classList.toggle('read-left',x(i)>780)
      area.classList.toggle('past-middle',x(i)>500)
      dateLabel.textContent=day(date)
      dateLabel.dateTime=date
      if(selected){
        index=i
        area.setAttribute('aria-valuenow',i+1)
        area.setAttribute('aria-valuetext',[date,...fields.map(f=>f.label+' '+(rows[i][f.key]===null?'缺报':f.format(rows[i][f.key])+' '+f.unit))].join('，'))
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
    host.replaceChildren(area)
    if(watermark)stamp(host,watermark)
    paint(rows[last].date,true)
    return paint
  }
  return {num,money,tracks,pageOf,bars,share,sankey}
})()
