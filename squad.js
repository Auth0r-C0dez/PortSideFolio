// Two pairs of miniature, articulated runners share a movable platform.
;(() => {
 const motion = matchMedia('(prefers-reduced-motion: reduce)')
 const page = document.querySelector("main")
 const rail = document.createElement('canvas')
 rail.id = 'squad'
 rail.setAttribute('aria-hidden','true')
 document.body.append(rail)
 const g = rail.getContext('2d')
 const {sin,cos,PI,abs,min,max} = Math
 const clamp = x => max(0,min(1,x))
 const ease = x => x*x*(3-2*x)
 let w,h,scale,frame,previous=0,lastScroll=-1000,lastY=scrollY,dir=1
 let press=0,clock=0
 const colors=['#23eafa','#ff9360','#ab93ff','#59ffc7']
 function size(){
   const ratio=min(devicePixelRatio,2)
   w=rail.clientWidth
   h=rail.clientHeight-18
   scale=h/42
   rail.width=w*ratio
   rail.height=(h+18)*ratio
   g.setTransform(ratio,0,0,ratio,0,0)
 }
 function path(color,width,...pts){
   g.beginPath()
   g.moveTo(pts[0],pts[1])
   for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1])
   g.strokeStyle=color
   g.lineWidth=width
   g.lineJoin=g.lineCap='round'
   g.stroke()
 }
 function oval(color,x,y,a,b){
   g.beginPath()
   g.ellipse(x,y,a,b,0,0,PI*2)
   g.fillStyle=color
   g.fill()
 }
 function limb(...pts){
   path('#647c92',4.6,...pts)
   path('#162336',3,...pts)
 }
 function ninja(x,y,face,color,phase,run,attack,recoil,jump){
   g.save()
   g.translate(x,y-jump)
   g.scale(face*scale,scale)
   const stride=sin(phase)*run
   const lean=3*run+3*attack-3*recoil+press*4
   const hip=-10+press*4-abs(stride)*1.4+recoil
   const neck=hip-7+press*4+sin(phase)*.45
   // Bent knees, planted feet and a forward weight shift.
   for(const side of [-1,1]){
     const foot=side*(5+stride*3)
     const lift=max(0,side*cos(phase))*run*5
     limb(0,hip,side*3+2+stride*side*3,hip*.53-lift*.6,foot,-2-lift,foot+1,-2-lift)
   }
   const wind=sin(phase*1.4)*1.5
   path(color,2.4,lean,neck,-6,neck-2,-11,neck+wind,-15,neck-2+wind)
   path(color,1.4,lean,neck,-8,neck+2,-11,neck+1-wind)
   limb(lean,neck,lean-6,neck+3,lean-7-3*stride,neck+1+press*6)
   path('#7795ac',9,0,hip,lean,neck)
   path('#17283d',7.5,0,hip,lean,neck)
   path(color,1.5,-3,hip,3,hip-1)
   const handX=lean+7+attack*6-3*stride
   const handY=(neck-2+attack)*(1-press)-2*press
   limb(lean,neck+1,lean+4,neck+4-attack*3,handX,handY)
   oval(color,handX,handY,2,1.6)
   const hx=lean+1,hy=neck-6
   oval('#7394ac',hx,hy,7.6,7.2)
   oval('#111d2c',hx,hy,6.8,6.5)
   path(color,2,hx-6,hy-2,hx+6,hy-2)
   path('#d8fbff',1.6,hx,hy,hx+2,hy+.6)
   path('#d8fbff',1.5,hx+4,hy+.6,hx+5,hy)
   path(color,2.4,lean-4,neck,lean+4,neck+1)
   g.restore()
 }
 function pair(i,y){
   const t=(clock+i*2.35)%6
   const center=w*(i?.75:.25)
   const reach=min(w*.17,285)
   const travel=t<2.2?1-ease(t/2.2):ease(clamp((t-4.1)/1.9))
   const running=clamp(min(travel,1-travel)*12)*(1-press)
   const distance=15*scale+(reach-15*scale)*travel
   const turn=cos(t*PI/2.2)
   const beat=(t-2.18)*2.25
   const hit=t>2.18&&t<3.96?max(0,sin(beat*PI%PI))**4*(1-press):0
   for(const s of [-1,1]){
     const striking=(Math.floor(beat)%2===0)===(s===-1)
     const facing=t>4.1?s:-s
     const jump=scale*max(0,1-((t-1.38-s*.22)/.34)**2)*8*(1-press)
     const x=center+s*(distance+hit*(striking?-2:3)*scale)
     ninja(x,y,press>.4?dir:facing,colors[2*i+(s+1)/2],clock*19+s*turn,running,striking?hit:0,striking?0:hit,jump)
   }
   if(hit>.55){
     for(let j=0;j<6;j++){
       const a=j*PI/3+.25,r=hit*scale
       path('#fff2ac',1.4,center+cos(a)*3*r,y-18*scale+sin(a)*3*r,center+cos(a)*9*r,y-18*scale+sin(a)*9*r)
     }
   }
 }
 function draw(now){
   const dt=min(.05,(now-previous)/1000)
   if(dt<.022){frame=requestAnimationFrame(draw);return}
   previous=now
   const target=now-lastScroll<165?1:0
   press+=(target-press)*(1-Math.exp(-dt*(target?22:10)))
   clock+=dt*(1-press)
   const shift=press*(dir>0?14:-3)
   page.style.translate=press>.01?"0 "+shift+"px":""
   const y=h-3+shift
   g.clearRect(0,0,w,h+18)
   g.fillStyle='#070f17'
   g.fillRect(0,0,w,y+2)
   for(let x=0;x<w;x+=24)path('#1e3849',1,x,y,x+3,y-3)
   path('#245364',2,0,y+1,w,y+1)
   for(let i=0;i<2;i++){
     const x=w*(i?.75:.25)
     if(press>.01){
       g.globalAlpha=press
       path('#35eeff',2,x-w*.2,y+1,x+w*.2,y+1)
       for(let j=-1;j<=1;j++){
         const cy=y-21+dir*(now%360)/36
         path('#42e2ee',1.8,x+j*16-4,cy,x+j*16,cy+dir*4,x+j*16+4,cy)
       }
       g.globalAlpha=1
     }
     pair(i,y)
   }
   frame=requestAnimationFrame(draw)
 }
 function refresh(){
   cancelAnimationFrame(frame)
   page.style.translate=""
   rail.hidden=motion.matches
   if(!motion.matches&&!document.hidden){size();frame=requestAnimationFrame(draw)}
 }
 function scrollEffect(){
   if(motion.matches)return
   if(scrollY!==lastY){
     dir=Math.sign(scrollY-lastY)
     lastY=scrollY
     lastScroll=performance.now()
   }
   for(const section of sections.slice(1)){
     const top=section.getBoundingClientRect().top
     if(top>innerHeight || top<0)continue
     section.style.setProperty('--entry',clamp((innerHeight-top)/(innerHeight*.42)))
   }
 }
 // One horizontal gesture advances one viewport at most, including long sections.
 let lastGesture=-1000,dx=0,start=null
 function advance(direction){
   const available=innerHeight-parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
   const step=max(100,available*.87)
   const stops=sections.map(s=>s.offsetTop-(innerHeight-available))
   const next=direction>0?stops.find(y=>y>scrollY+35):stops.reverse().find(y=>y<scrollY-35)
   const gap=next==null?step:abs(next-scrollY)
   scrollBy({top:direction*(gap<=available+70?gap:step),behavior:motion.matches?'instant':'smooth'})
 }
 function blocked(){return modal.open||$('nav').classList.contains('open')}
 addEventListener('wheel',e=>{
   if(blocked()||e.ctrlKey)return
   const x=e.deltaX||(e.shiftKey?e.deltaY:0)
   if(!x||(!e.shiftKey&&abs(x)<=abs(e.deltaY)))return
   e.preventDefault()
   const now=performance.now()
   if(now-lastGesture>220)dx=0
   lastGesture=now
   if(dx===null)return
   dx+=x*(e.deltaMode===1?16:1)
   if(abs(dx)>22){advance(Math.sign(dx));dx=null}
 },{passive:false})
 addEventListener('touchstart',e=>{
   start=e.touches.length===1&&!blocked()?e.touches[0]:null
 },{passive:true})
 addEventListener('touchend',e=>{
   if(!start||blocked())return
   const end=e.changedTouches[0],x=start.clientX-end.clientX
   if(abs(x)>48&&abs(x)>1.6*abs(start.clientY-end.clientY))advance(Math.sign(x))
   start=null
 },{passive:true})
 addEventListener('scroll',scrollEffect,{passive:true})
 addEventListener('resize',size)
 document.addEventListener('visibilitychange',refresh)
 motion.addEventListener('change',refresh)
 refresh()
 scrollEffect()
})()
