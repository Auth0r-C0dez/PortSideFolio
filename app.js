const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const gh='https://github.com/Auth0r-C0dez', linkedin='https://www.linkedin.com/in/rana-talukdar-782b60293/'
const icon=name=>'<i aria-hidden="true">'+icons[name]+'</i>'
all('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i))
const sections=all('section'), names=['Profile','Missions','Experience','Skills','Achievements','Contact']
const symbols=['user-round','crosshair','briefcase-business','cpu','trophy']
sections.forEach(({id},i)=>{
 if(i<5) $('nav').innerHTML+='<a href="#'+id+'">'+icon(symbols[i])+names[i]+'</a>'
 $('aside').innerHTML+='<a aria-label="'+names[i]+'" title="'+names[i]+'" href="#'+id+'"></a>'
})
const socials=[
 ['github','GitHub',gh],['linkedin','LinkedIn',linkedin],['mail','Email','mailto:kafirana1507@gmail.com'],
 ['instagram','Instagram','https://instagram.com/_kafi_rana_'],['xbrand','X','https://x.com/AuthOr_COdez'],
 ['layers','Previous portfolio','https://devwithrana.vercel.app/']]
all('.social').forEach((el,i)=>el.innerHTML=socials.slice(0,i?6:3).map(([key,label,url])=>'<a aria-label="'+label+'" title="'+label+'" href="'+url+'">'+icon(key)+'</a>').join(''))

document.querySelector("#contact .social").insertAdjacentHTML('beforeend','<span class="discord">Discord / rana1507_</span>')
const projects=[
 ['MailVoyager','AI email automation agent','FastAPI · Playwright · LLMs','Tell the agent what to send in plain language. It translates the request into browser actions and operates Gmail through its interface, without the Gmail API or SMTP.','MailVoyager'],
 ['ISROnautsAI','Satellite cloud-motion prediction','Deep learning · Computer vision · Hugging Face','I built a pipeline to forecast short-term cloud movement from sequences of INSAT-3DR and 3DS observations. I explored encoder-decoder CNNs and diffusion models with visible, infrared and water-vapour channels, and worked on Hugging Face deployment.','ISROnauts'],
 ['Vylus','AI-powered automation platform','Generative AI · Full stack · In development','I’m connecting Google Calendar, Maps, WhatsApp, Telegram and browser workflows. The system uses sentiment analysis and task context to prioritize requests and coordinate actions across services.'],
 ['E-Com','Full-stack e-commerce application','React · Redux Toolkit · Node.js · Express · MongoDB','I built separate frontend and backend modules with REST APIs for authentication, products, orders, payments and analytics. The server uses Mongoose and JWT, with Cloudinary for media and Razorpay for payments.','E-Com']
]
const positions=['left top','right top','left bottom','right bottom']
const shot=i=>'<div class="shot" style="--pos:'+positions[i]+'"></div>'
$('#cards').innerHTML=projects.map(([name,desc],i)=>'<button class="card">'+shot(i)+'<h3>'+name+icon('arrow-up-right')+'</h3><p>'+desc+'</p></button>').join('')
const modal=$('dialog')
function show(html){
 $('#detail').innerHTML=html
 modal.showModal()
 modal.scrollTop=0
}
all('.card').forEach((el,i)=>el.onclick=()=>{
 const [name,desc,tools,text,repo]=projects[i]
 show('<small>Mission 0'+(i+1)+'</small><h2 id="title">'+name+'</h2>'+shot(i)+'<p>'+desc+' · '+tools+'</p><p>'+text+'</p>'+(repo?'<a class="btn" href="'+gh+'/'+repo+'">'+icon('github')+'View code</a>':'<a class="btn" href="mailto:kafirana1507@gmail.com?subject=Vylus">Ask about Vylus</a>'))
})
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{const r=modal.getBoundingClientRect();if(e.target===modal && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()}
$('#archive').onclick=()=>{
 show('<small>GitHub / '+repos.length+' public</small><h2 id="title">Repositories</h2><input type="search" aria-label="Search by name or language" placeholder="Search by name or language"><div id="list"></div>')
 const input=$('input')
 input.oninput=()=>{
 $('#list').innerHTML=repos.filter(([n,l])=>(n+' '+(l||'')).toLowerCase().includes(input.value.trim().toLowerCase())).map(([n,l,f])=>'<a href="'+gh+'/'+n+'">'+n+(f?' (fork)':'')+'<span>'+(l||'')+' ↗</span></a>').join('')||'<p>No matching repositories.</p>'
 $('#list').scrollTop=0
 }
 input.oninput()
 input.focus()
}
const jobs=[
 ['Makzu Labs','Oct 2026 – Present','AI Systems Engineering Associate · Remote','I’m building local-first AI infrastructure that runs quantized language models with Ollama without external API calls. I built a loader that gives each agent the business strategy, proof points and tone rules it needs.','My RFQ pipeline uses dynamically generated Pydantic models to turn WhatsApp, LinkedIn and email inquiries into structured leads. I validate fields, flag missing details and verify the pipeline’s output.'],
 ['MPOnline Limited','May – Aug 2026','Software Engineering & AI Intern · Bhopal, India','Completed an internship and certification in Advanced Software Engineering and AI Foundation, covering software development practices and core AI concepts.'],
 ['BlockseBlock','Aug – Oct 2025','Machine Learning Intern · Remote','Applied machine learning concepts through project-based development during a remote internship.'],
 ['VIT Bhopal','Sep 2023 – Present','B.Tech. Computer Science and Engineering · AI & ML','Vellore Institute of Technology, Bhopal · CGPA 8.15/10']
]
$('#jobs').innerHTML=jobs.map(([name,date,role,...body],i)=>'<details '+(i===0||i===3?'open':'')+'><summary>'+icon(i===3?'graduation-cap':'briefcase-business')+name+'<span class="meta">'+date+'</span></summary><p><strong>'+role+'</strong></p><p>'+body.join('</p><p>')+'</p></details>').join('')
const skills=[
 ['code-xml','Languages','Python, Java, JavaScript, SQL, C++, HTML5, Markdown'],
 ['brain-circuit','AI & machine learning','Generative AI, deep learning, NLP, LLMs, RAG, LangChain, computer vision, autonomous agents, Ollama, Hugging Face'],
 ['layers','Web & applications','React, Next.js, Redux Toolkit, Node.js, Express.js, MongoDB, FastAPI, Pydantic, Playwright, Bootstrap, Tailwind CSS, Flutter, Apache'],
 ['cpu','Data & modelling','OpenCV, TensorFlow, Keras, scikit-learn, NumPy, pandas, SciPy, Matplotlib, Plotly, Anaconda'],
 ['boxes','Cloud & deployment','Docker, AWS, Azure, Google Cloud, Render'],['folder-git-2','Developer tools','Git, GitHub, Postman, Canva']]
const awards=[
 ['trophy','Neurathon 2025 · 1st Runner-Up','Issued by ML Club @ NIT Silchar · March 2025<br>Associated with Vellore Institute of Technology.'],
 ['book-open','A State-of-Art Survey on Generative AI Techniques for Floor Planning','I co-authored this survey with Bindupautra Jyotibrat, Arunim Gogoi and Ankur Jain for GenAICHI 2025, the Generative AI and Human-Computer Interaction workshop at ACM CHI 2025.','<a href="'+gh+'/'+repos.find(([n])=>n.startsWith('A-State'))[0]+'">Paper repository ↗</a> &nbsp; <a href="https://generativeaiandhci.github.io/">Workshop ↗</a>'],
 ['trophy','PyDroidX · Android Club, VIT Bhopal','I hosted, spoke at and helped judge a university-wide hackathon and evaluated technical submissions. The event brought Python, machine learning and cybersecurity together in hands-on workshops.'],
 ['users','200+ participants mentored','I mentored students through technical workshops and co-led two student clubs across engineering and R&D activities.'],
 ['badge-check','Machine Learning & Data Science','Completed the Zero to Mastery course on Udemy, covering feature engineering, supervised and unsupervised learning, model training and evaluation.'],
 ['medal','Deloitte Australia · Data Analytics','Completed a virtual job simulation in data analysis and forensic technology.']]
function panels(id,data){$(id).innerHTML=data.map(([key,title,body,link])=>'<article><h3>'+icon(key)+title+'</h3><p>'+body+'</p>'+(link||'')+'</article>').join('')}
panels('#loadout',skills)
panels('#awards',awards)

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 e.target.classList.toggle('seen',e.isIntersecting)
}),{rootMargin:'-4% 0px -2% 0px'})
all('section:not(#profile) h2,article,details,.card').forEach(el=>{el.classList.add('reveal');observer.observe(el)})
const links=all('nav a,aside a,header .contact')
let current=-1
function track(){
 const max=document.documentElement.scrollHeight-innerHeight
 $('#xp').style.width=100*scrollY/max+'%'
 const index=scrollY>=max-2?5:sections.reduce((n,s,i)=>s.getBoundingClientRect().top<=innerHeight*.4?i:n,0)
 if(index!==current){
 current=index
 links.forEach(a=>{
 const match=a.hash==='#'+sections[index].id
 a.classList.toggle('active',match)
 if(match)a.setAttribute('aria-current','location')
 else a.removeAttribute('aria-current')
 })
 }
 if(!reduce) $('.art').style.setProperty('--shift',Math.min(scrollY*.15,140)+'px')
}
addEventListener('scroll',track,{passive:true})
addEventListener('resize',track)
track()
function menu(open){
 $('nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').innerHTML=icon(open?'x':'menu')
}
document.addEventListener('click',e=>{
 menu(!!e.target.closest('#menu')&&!$('nav').classList.contains('open'))
 if(e.target.closest('a,button,summary'))tone(620)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);if(modal.open){e.preventDefault();modal.close()}}})
let audio,on=false
function tone(f){
 if(!on)return
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.frequency.setValueAtTime(f,t)
 o.frequency.exponentialRampToValueAtTime(f*1.5,t+.08)
 g.gain.setValueAtTime(.035,t)
 g.gain.exponentialRampToValueAtTime(.0001,t+.12)
 o.connect(g).connect(audio.destination)
 o.start();o.stop(t+.13)
}
$('#sound').onclick=()=>{
 audio??=new AudioContext()
 audio.resume()
 on=!on
 $('#sound').innerHTML=icon(on?'volume-2':'volume-x')
 $('#sound').setAttribute('aria-pressed',on)
}
const start=performance.now()
function boot(t){
 const value=reduce?100:Math.min(100,Math.max(0,Math.floor((t-start)/10)))
 $('meter').value=value
 $('#boot span').textContent=value+'%'
 if(value<100)return requestAnimationFrame(boot)
 $('#boot').style.opacity=0
 document.body.classList.add('ready')
 setTimeout(()=>$('#boot').remove(),310)
}
requestAnimationFrame(boot)
if(!reduce){
 const c=$('canvas'),ctx=c.getContext('2d')
 const dust=Array.from({length:95},()=>[Math.random(),Math.random(),Math.random()*1.6,Math.random()])
 function draw(t){
 if(scrollY<c.offsetHeight&&!document.hidden){
 if(c.width!==c.offsetWidth||c.height!==c.offsetHeight){c.width=c.offsetWidth;c.height=c.offsetHeight}
 ctx.clearRect(0,0,c.width,c.height)
 ctx.fillStyle='#2cecff'
 for(const [x,y,r,s] of dust){
 ctx.globalAlpha=(.46+.38*Math.sin(t*.002+x*500))*(x<.43?.45:1)
 ctx.fillRect(x*c.width+Math.sin(t*.0006+y*500)*12,(1-(y+t*.000037*s)%1)*c.height,r,r*1.7)
 }}
 requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw)
}




