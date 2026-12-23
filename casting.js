// Browser companion to the MATLAB report. RK4 integrates the same quadratic-drag equations.
// State = [horizontal position, height, horizontal velocity, vertical velocity], SI units.
const Casting = (() => {
  function flight(degrees, drag=true) {
    const angle = degrees * Math.PI / 180, step = 0.002
    const beta = drag ? .5 * 1.225 * .8 * .0002 / .020 : 0
    const derivative = ([x,y,u,v]) => {
      const b = beta * Math.hypot(u,v)
      return [u,v,-b*u,-9.81-b*v]
    }
    const move = (s,d,h) => s.map((x,i) => x + d[i]*h)
    let s = [0,1.5,25*Math.cos(angle),25*Math.sin(angle)]
    const pts=[[0,1.5]]
    for (let i=0; i<4000; ++i) {
      const a=derivative(s), b=derivative(move(s,a,step/2)), c=derivative(move(s,b,step/2)), d=derivative(move(s,c,step))
      const next=move(s, a.map((x,j)=>(x+2*b[j]+2*c[j]+d[j])/6),step)
      if(next[1]<=0){
        const fraction=s[1]/(s[1]-next[1]), range=s[0]+fraction*(next[0]-s[0])
        pts.push([range,0])
        return {pts, range, seconds:(i+fraction)*step}
      }
      s=next
      if(i%20===0)pts.push([s[0],s[1]])
    }
  }
  function chart(angle=42.57, drag=true, small=false, narrow=false) {
    const {pts,range,seconds}=flight(angle,drag)
    const w=small?460:narrow?368:820, h=small?290:narrow?288:374, left=small?55:narrow?47:65, floor=h-(small?58:53)
    const xmax=small?60:70,ymax=small?20:35
    const X=x=>left+x*(w-left-25)/xmax, Y=y=>floor-y*(floor-32)/ymax
    const line=pts.map(([x,y])=>X(x).toFixed(1)+','+Y(y).toFixed(1)).join(' ')
    let grid=''
    for(let i=0; i<=xmax; i+=10)grid+='<path d="M'+X(i)+' 32V'+floor+'"/><text x="'+X(i)+'" y="'+(floor+22)+'">'+i+'</text>'
    for(let j=0; j<=ymax; j+=5)grid+='<path d="M'+left+' '+Y(j)+'H'+X(xmax)+'"/><text x="'+(left-17)+'" y="'+(Y(j)+5)+'">'+j+'</text>'
    return {range,seconds,svg:`<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Lure trajectory at ${angle} degrees, landing ${range.toFixed(2)} meters away" text-anchor="middle" fill="none" font-size="${small?16:narrow?12:14}">
      <g stroke="#bfd3c6" stroke-width="1">${grid}</g>
      <path d="M${left} 32V${floor}H${X(xmax)}" stroke="#6f9181" stroke-width="1.5"/>
      <g font-size="${small?16:narrow?13:15}"><text x="${(left+X(xmax))/2}" y="${h-9}">Distance (m)</text><text transform="translate(${narrow?12:17},${(floor+32)/2}) rotate(-90)">Height (m)</text></g>
      <polygon points="${left},${floor} ${line}" fill="#98c8a1" opacity=".26"/>
      <polyline stroke="#175347" stroke-linecap="round" stroke-width="${small?3.6:3}" points="${line}"/>
      <circle cx="${X(range)}" cy="${floor}" r="5.5" fill="#bce981" stroke="#175347" stroke-width="2.5"/>
      ${small?`<text x="300" y="200" class="readout">${range.toFixed(2)} m</text>`:''}
      </svg>`}
  }
  function markup() {
    return `<section class="simulation" aria-label="Interactive trajectory model">
     <div class="readings"><div><span>Release angle</span><strong id="alpha"></strong></div><div><span>Range</span><strong id="range"></strong></div><div><span>Flight time</span><strong id="duration"></strong></div></div>
     <div id="plot"></div>
     <div class="slider"><span>10°</span><input type="range" id="angle" min="10" max="80" step="0.01" value="42.57" aria-label="Release angle in degrees"><span>80°</span></div>
     <div class="model-options"><label><input type="checkbox" id="drag" checked>Air resistance</label>
      <div><button type="button" data-a="45">Try 45°</button><button type="button" data-a="42.57">Best with drag</button></div></div>
     <p>20 g lure · 25 m/s release speed · 1.5 m release height</p>
    </section>`
  }
  let observer
  function mount() {
    observer?.disconnect()
    const plot=document.querySelector('#plot')
    if(!plot)return
    const angle=document.querySelector('#angle'),drag=document.querySelector('#drag')
    function update(){
      const a=Number(angle.value)
      const result=chart(a,drag.checked,false,plot.clientWidth<540)
      plot.innerHTML=result.svg
      document.getElementById('alpha').textContent=a+'°'
      document.getElementById('range').textContent=result.range.toFixed(2)+' m'
      document.getElementById('duration').textContent=result.seconds.toFixed(2)+' s'
      angle.setAttribute('aria-valuetext',a+' degrees, range '+result.range.toFixed(2)+' meters')
    }
    angle.oninput=drag.onchange=update
    document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{angle.value=b.dataset.a;if(b.dataset.a!=='45')drag.checked=true;update()})
    update()
    observer=new ResizeObserver(update);observer.observe(plot)
  }
  return {chart,markup,mount,flight}
})()
