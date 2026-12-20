// Orthographic ray tracing of a convex cut. Cache optical paths so dragging only moves the light.
function prepareCrystal(canvas) {
  const points = [
    [.57,-1.85,.02],[.77,-.74,.02],[-.38,1.86,.015],[-.84,.40,-.01],
    [-.52,-.44,.08],[.28,-1.03,.37],[.46,-.59,.42],[-.04,.67,.44],
    [-.46,.39,.45],[-.36,1.37,.18],[.39,.41,.13],[-.6,.6,.15],
    [.54,-1.03,-.22],[.14,-.96,-.35],[.47,-.54,-.39],[.095,.60,-.47],
    [-.46,.48,-.47],[-.34,1.2,-.21],[-.54,-.28,-.16],[-.65,.52,-.24]
  ]
  const faces=[]
  const sub=(a,b)=>a.map((v,i)=>v-b[i])
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a]
  for(let i=0;i<points.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){
    const a=points[i], n=cross(sub(points[j],a),sub(points[k],a))
    const size=Math.hypot(...n)
    if(size<1e-6) continue
    const normal=n.map(t=>t/size)
    const ds=points.map(p=>dot(sub(p,a),normal))
    if(Math.min(...ds)<-1e-6 && Math.max(...ds)>1e-6)continue
    const v=Math.max(...ds)>1e-6?normal.map(s=>-s):normal
    faces.push([v[0],v[1],v[2],dot(a,v)])
  }
  const w=canvas.width,h=canvas.height
  const ctx=canvas.getContext('2d',{alpha:true})
  const pixels=ctx.createImageData(w,h)
  const data=pixels.data
  const path=new Float32Array(w*h*11)
  let end=0
  const index=1.61
  const critical=1-1/(index*index)
  for(let iy=0;iy<h;iy++)for(let ix=0;ix<w;ix++){
    const X=(ix+.5-w/2)*3.95/h-.035,Y=(iy+.5-h/2)*3.95/h
    let upper=9,lower=-9,face
    for (const f of faces){
      const bound=(f[3]-f[0]*X-f[1]*Y)/f[2]
      if(f[2]>0&&bound<upper){upper=bound;face=f}
      if(f[2]<0&&bound>lower)lower=bound
    }
    if(upper<lower || !face)continue
    let x=X,y=Y,z=upper
    const cosine=face[2]
    const r=cosine/index-Math.sqrt(1-(1-cosine*cosine)/(index*index))
    let dx=r*face[0],dy=r*face[1],dz=r*cosine-1/index,dist=0
    // Find the next plane crossed. Above the critical angle, the ray reflects inside.
    let facet=face
    for(let bounce=0;bounce<8;bounce++){
      let len=100,next,c
      for(const f of faces){
        if(f===facet)continue
        const q=f[0]*dx+f[1]*dy+f[2]*dz
        if(q<=1e-7)continue
        const t=(f[3]-x*f[0]-y*f[1]-z*f[2])/q
        if(t>=-1e-7&&t<len){len=t;next=f;c=q}
      }
      if(!next)break
      x+=dx*len;y+=dy*len;z+=dz*len;dist+=len
      facet=next
      if(c*c>=critical){
        const bend=Math.sqrt(1-index*index*(1-c*c))-index*c
        dx=dx*index+bend*facet[0];dy=dy*index+bend*facet[1];dz=dz*index+bend*facet[2]
        break
      }
      dx-=2*c*facet[0];dy-=2*c*facet[1];dz-=2*c*facet[2]
    }
    const fresnel=.055+.945*(1-cosine)**5
    path[end++]=4*(iy*w+ix)
    path[end++]=X;path[end++]=Y
    path[end++]=dx*1.14+.23*x+.44*dz
    path[end++]=dy*1.36+.28*y-.21*dz
    path[end++]=Math.min(1,dist*.46)
    path[end++]=face[0]*2*cosine+X*.24
    path[end++]=face[1]*2*cosine+Y*.19
    path[end++]=fresnel
    path[end++]=Math.min(1,Math.max(0,1-(upper-lower)*30))
    path[end++]=dz
  }
  const beam=v=>1/(1+v*v)
  return (angle,light)=>{
    const shift=angle/55
    const power=light/74
    for(let i=0;i<end;i+=11){
      const p=path[i],x=path[i+1],y=path[i+2]
      const u=path[i+3]-.83*shift,v=path[i+4]+shift*.21
      const length=path[i+5],rx=path[i+6]-.57*shift,ry=path[i+7],f=path[i+8],edge=path[i+9]
      const w1=u+.37*v
      const windowLight=.78*beam(3.5*(w1+.5))+.96*beam(22*(w1+.22))+.77*beam(10*(u-.54*v-1))
      const neon=beam(12*(u-.3*v-.24))+.45*beam(27*(v+.4*u+.4))
      const sky=.12+.32*(1-Math.min(1,Math.max(0,(v+.45)*.65)))+.16*path[i+10]
      const surface=rx+.52*ry-.19
      const gleam=beam(18*surface)*.95+.49*beam(7*(ry-.33*rx+.63))+.58*beam(5*(rx+.79))
      const glow=beam((x+.24*y-.085*shift)*5.1)*beam((y-.92)*1.78)
      const a=power*(windowLight*.67+neon*.62+sky+.44*glow)
      const density=.23+.92*length+.15*Math.max(0,y)
      const clear=Math.min(1,Math.max(0,(.78-y)*.8))
      const white=power*Math.min(1,Math.pow(gleam,1.7)*(.12+.78*clear+f*.75)+f*.04+edge*.54)
      const depth=beam(2.75*(y-1.02))
      const core=beam(15*(x+.21*y-.11*shift-.026))*(.12+1.2*depth)
      const split=beam(38*(u-.48*v+.125))*power
      const seam=beam(70*(ry-.31*rx-.42))*power
      const caustic=power*glow*(.38*windowLight+.73*neon+.57*core)
      const shine=power*glow*(beam(72*(x+.205*y-.042*shift-.034))*.31*depth+.25*beam(41*(u+.135*v+.34)))
      const pure=power*(.27*glow+.21*neon+.04+.37*core*glow)
      const icy=clear*beam(21*(rx+ry*.38+.51))*power
      const base=a*.67+pure+.23*split+.065*seam
      data[p]=2+248*Math.min(1,white+Math.max(0,a-density*.58-.22)*.96*clear+.41*shine+.75*icy+.41*split+.57*seam)
      data[p+1]=14+238*Math.min(1,white+base*(.40+.42*clear)/(1+density*2.76)+caustic*.41+shine*.76+.35*Math.max(0,a-.75)+.68*icy+.62*split+.75*seam+.14*clear*gleam)
      data[p+2]=36+219*Math.min(1,white+base*1.13/(.75+.4*density)+caustic*.76+shine+icy*.36+seam*.65)
      data[p+3]=255
    }
    ctx.putImageData(pixels,0,0)
  }
}
