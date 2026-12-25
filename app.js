'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),{cases,steps,certs,articles,about,books,more,proof}=window.portfolioData,photos=window.portfolioPhotos, {cover}=visual()
const arrow='<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>',external=' target="_blank" rel="noopener noreferrer"'
const arTitles=['ConstructFlow','دياكوتش','SAMOO','دليل إضافات AEPG','بكّار','مراجعة طلبات التوظيف']
const certNames=["بناء تطبيقات النماذج اللغوية الكبيرة وهندسة التعليمات","الذكاء الاصطناعي · ١٢٠ ساعة تدريبية","إتمام دورة الذكاء الاصطناعي HCIA-AI V3.5","صياغة التعليمات لنموذج ChatGPT","أساسيات الذكاء الاصطناعي للعمل","مشاركة في تحدّي ناسا لتطبيقات الفضاء","أساسيات الحوسبة السحابية · التقييم الختامي","الذكاء الاصطناعي للجميع، من الأساسيات إلى التطبيق","مدخل إلى الذكاء الاصطناعي وتعلّم الآلة ومبادئ الحوسبة الكمّية","أساسيات البرمجة بلغة بايثون"]
const fmt=n=>ar?Number(n).toLocaleString('ar-EG'):n
const fmtDate=date=>ar?new Intl.DateTimeFormat('ar-EG',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(date+' 00:00:00 UTC')):date
let ar=location.hash==='#ar'||new URLSearchParams(location.search).get("lang")==="ar",filter=0,step=0
const tr=x=>ar?(x.split('|')[1]||x.split('|')[0]).replaceAll('C++','⁦C++⁩'):x.split('|')[0]
const row=([name,detail,link])=>'<div class="row"><b>'+(link?'<a href="'+link+'" '+external+'>'+tr(name)+arrow+'</a>':tr(name))+'</b><p>'+tr(detail)+'</p></div>'

function visual(){
function cover(i){
const path=(d,extra='')=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.3" ${extra}/>`,circle=(x,y,r,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`,repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join(''),[bg,fg]=[['#103e3b','#bbded0'],['#ebddc9','#904326'],['#232e3d','#c2d9fc'],['#dbe8e0','#0c6053'],['#f5dfbe','#a94420'],['#343734','#f0ddb4']][i]
let art=''
if(i===0){
art=repeat(7,j=>path(`M${36+j*79} 250v-${(j%3+1)*20+35}l38 -20 35 20v${(j%3+1)*20+35}M${74+j*79} ${195-(j%3+1)*20}V250`,'opacity=".45"'))+path('M130 250V57L145 35L160 57V250M68 70H495L440 48H160L145 35L68 70ZM68 70L145 35L270 48L440 48M145 56L303 48L495 70M380 70V112M370 70V112M140 250H580')+repeat(7,j=>path(`M130 ${70+j*25}l30 25h-30l30-25z`))+repeat(12,j=>path(`M${76+30*j} 70l15 -17 15 17`,'opacity=".6"'))+`<g transform="translate(375 136) rotate(-8)"><rect x="-54" y="-29" width="108" height="58" rx="4" fill="#e87649"/>${path("M-38 -12H2M-38 0H36M-38 12H22",'style="color:white;stroke-width:3"')}</g>`
}else if(i===1){art=repeat(4,j=>circle(300,144,46+j*28,'stroke="currentColor" fill="none" opacity=".24"'))+repeat(55,j=>`<rect x="${30+10*j}" y="${144-(9+54*Math.pow(Math.cos(.18*j),8)*Math.sin(.52*j)**2)}" width="3.5" height="${2*(9+54*Math.pow(Math.cos(.18*j),8)*Math.sin(.52*j)**2)}" rx="2" opacity=".45"/>`)+circle(300,144,59)+path("M251 144H277L287 124L300 168L313 100L324 144H349",'style="color:#fff8ec;stroke-width:4" stroke-linejoin="round"')}
else if(i===2){art=repeat(5,j=>path(`M60 144 C186 144 154 ${44+50*j} 282 ${44+50*j} S416 144 540 144`,'opacity=".64"')+path(`M60 144 C186 144 154 ${44+50*j} 282 ${44+50*j} S416 144 540 144`,'stroke-dasharray="9 87" class="trace" style="stroke-width:4;color:#fff"')+circle(282,44+j*50,10,j==2?'fill="#fa9b71"':''))+circle(60,144,15)+circle(540,144,15)}
else if(i===3){art=repeat(5,j=>`<g transform="translate(300 ${200-27*j})">${path("M-133 0L0 -59 133 0 0 59Z",`style="fill:${j==4?fg:bg};stroke-width:2"`)}${j==4?path('M-48 0L-22 -11M-48 0L-22 11M48 0L22 -11M48 0L22 11M10 -21L-10 21','style="color:#f5eccc;stroke-width:5"'):''}</g>`)}
else if(i===4){art=repeat(16,j=>`<g transform="translate(300 144) rotate(${j*22.5})"><rect width="15" x="-7.5" y="-121" height="${j%2?45:36}" rx="7" fill="${j%2?fg:'#d88338'}"/></g>`)+circle(300,144,65)+`<text x="300" y="159" font-size="82" font-family="serif" fill="white" text-anchor="middle">ب</text>`}
else art=repeat(4,j=>`<g transform="translate(${220+j*55} ${145+(j%2?16:-16)}) rotate(${j*8-15})"><rect x="-59" y="-80" width="118" height="160" rx="7" stroke="currentColor" fill="${j===3?fg:bg}"/>${path("M-38 -16H38M-38 2H23M-38 20H36M-38 38H10",`style="stroke-width:4;color:${j===3?bg:fg}"`)}${circle(-24,-45,12,'fill="#e97451"')}</g>`)
return `<div class="cover" style="--bg:${bg};--fg:${fg}"><svg viewBox="0 0 600 288" fill="currentColor" aria-hidden="true"><defs><pattern id="dots${i}" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r=".85" fill="${fg}" opacity=".27"/></pattern></defs><rect width="600" height="288" fill="url(#dots${i})"/>${art}</svg></div>`
}
return {cover}
}

function tabs(target,labels,active,cb){
const el=$(target)
if(el.childElementCount!==labels.length)el.innerHTML=labels.map(()=>'<button></button>').join('')
Array.from(el.children).forEach((btn,j)=>{btn.textContent=tr(labels[j]);btn.setAttribute('aria-pressed',j===active);btn.classList.toggle('sel',j===active);btn.onclick=()=>cb(j)})
}
function renderCases(){
tabs('#filters',['All|الكل','Products|منتجات','Research|أبحاث','Automation|أتمتة'],filter,n=>{filter=n;renderCases()})
$('#cards').innerHTML=cases.map((cs,i)=>filter&&[1,1,2,3,1,3][i]!==filter?'':`<button class="case" data-id="${i}" aria-haspopup="dialog">${cover(i)}<span class="case-status">${tr(cs[10])}</span><div class="flex"><div><span class="micro">${tr(cs[3])}</span><h3 dir="auto" style="text-align:${ar?'right':'left'}">${ar?arTitles[i]:cs[0]}</h3></div><span class="go">${arrow}</span></div><p>${tr(cs[4])}</p><span class="stackline" dir="ltr">${cs[2]}</span></button>`).join('')
all('.case').forEach(x=>x.onclick=()=>changeView(()=>openCase(+x.dataset.id),x))
}
function panel(title,body){$('#dtag').textContent=title;$('#detail').innerHTML=body;$('#dialog').showModal();$('#dialog').scrollTop=0}
function openCase(i){
let [title,role,tools,category,need,build,outcome,...rest]=cases[i]
let body=`<h2 id="dtitle">${ar?arTitles[i]:title}</h2><p>${tr(role)} · ${tr(rest[3])}</p><div class="flow">${rest.slice(0,3).map(a=>`<span>${tr(a)}</span>`).join(`<i>${ar?'←':'→'}</i>`)}</div><div class="micro" dir="ltr">${tools}</div>`
body+=['The problem|السؤال','My contribution|ما الذي عملتُ عليه؟','The decision|ما الذي يهمّ المستخدم؟'].map((h,j)=>`<h3>${ar&&j===2?['متى نبحث بالمعنى؟','ما الذي اختبرناه؟','كيف نقيس النجاح؟','كيف استفاد الفريق؟','ماذا يجرّب الطفل؟','كيف يراجع المسؤول النتيجة؟'][i]:tr(h)}</h3><p>${tr([need,build,outcome][j])}</p>`).join('')
if(i===0)body+='<h3 id="inside" tabindex="-1">'+tr('Inside the demo|كيف تعمل التجربة؟')+'</h3><p>'+tr('The demo counts shared words and breaks ties by tender ID. Hybrid mode adds a bonus for a hand-labelled match to the requested product and task. An exact ID takes priority. This small simulation runs in your browser. ConstructFlow uses embeddings for the semantic part.|تعدّ التجربة الكلمات المشتركة، وعند التساوي ترتّب النتائج برقم المناقصة. في البحث الهجين، نعطي أولوية إضافية لإعلان صنّفناه يدويًا على أنه يطابق المنتج ونوع العمل المطلوبين. ولرقم المناقصة المطابق الأولوية دائمًا. هذه محاكاة مبسطة، أما في تطبيق ConstructFlow فنقارن المعاني باستخدام التمثيلات العددية للنصوص.')+'</p>'
if(i===0)body+='<section class="note"><h3>'+tr("How I’d evaluate a rollout|كيف نختبر جدوى البحث الهجين؟")+'</h3><p>'+tr("Ask estimators to label relevant tenders for past searches. Compare how many turn up in the first ten results and how long it takes to verify a match. Test reference numbers separately and monitor slow queries.|نطلب من فريق العطاءات تحديد المناقصات المناسبة لعيّنة من عمليات البحث السابقة. ثم نقيس نسبة ما ظهر منها في أول عشر نتائج، والوقت الذي استغرقه الفريق للتحقّق من كل فرصة. ونختبر البحث برقم المناقصة على حدة.")+'</p></section>'
if(i===2)body+=`<section class="note"><h3>${tr("Try a routing policy|قارن بين طريقتين لإعداد الدرس")}</h3><p>${tr('Illustrative cost units for three steps. These are examples, not experimental results.|اختر طريقة لترى كيف تتغيّر تكلفة الدرس. الأرقام افتراضية لشرح الفكرة، والبحث ما زال جاريًا.')}</p><div class="tabs" id="trial"></div><div id="res" aria-live="polite"></div></section>`
panel(tr(category),body)
if(i===0){
  $('.flow').nextElementSibling.after($('#search-demo').content.cloneNode(true))
  all('#detail [data-t]').forEach(el=>el.textContent=tr(el.dataset.t))
  $('#explain-link').onclick=e=>{e.preventDefault();$('#inside').focus({preventScroll:true});$('#inside').scrollIntoView({block:'center'})}
  retrievalLab()
}
if(i===2)trial(0)
}
function trial(n){
tabs('#trial',['One model|نموذج واحد','Adaptive|نموذج لكل مهمة'],n,trial)
const weights=n?[2,8,2]:[8,8,8]
$('#res').innerHTML=weights.map((v,k)=>`<p>${tr(['Outline|إعداد خطة الدرس','Write the lesson|كتابة الدرس','Format|التنسيق'][k])} · ${fmt(v)}</p><progress aria-label="${k+1}" max="8" value="${v}"></progress>`).join('')+`<strong>${tr('Total cost|إجمالي التكلفة')} · ${fmt(weights.reduce((a,b)=>a+b,0))} ${tr('units|وحدة')}</strong><p>${tr('Would the lesson still pass a quality review? That’s what the study has to measure.|هل يحافظ الدرس على جودته إذا خفّضنا التكلفة؟ هذا ما نحاول قياسه.')}</p>`
}
function showStep(){
  tabs('#steps',steps.map(s=>s[0]),step,i=>{step=i;showStep()})
  $('#step').innerHTML=steps.map((s,i)=>`<div class="step" aria-hidden="${i!==step}"><h3>${tr(s[1])}</h3><p>${tr(s[2])}</p></div>`).join('')
}


function jacket(i){
let d=['M16 65H50V24H112V65H144M29 82H64V45H97V81H131M12 102H80V64M80 102H148','M24 106V60Q80 -18 136 60V106M40 106V64Q80 7 120 64V106M56 106V69Q80 32 104 69V106','M30 15H130V113H30ZM86 15 65 54 91 50 72 87 99 78 80 113M65 54 30 46M91 50 130 34M72 87 30 94','M16 25H144V103H16ZM16 25 80 76 144 25M16 103 64 63M144 103 96 63'][i]
return `<svg viewBox="0 0 160 128" stroke="#f5dbad" stroke-width="2" fill="none"><circle cx="80" cy="64" r="57" opacity=".26"/><path d="${d}"/>${i===0?'<text x="81" y="89" font-family="serif" font-size="39" text-anchor="middle" fill="#fff" stroke="none">ض</text>':''}</svg>`
}
function render(){
document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';$('#lng').textContent=ar?'English':'العربية'
all('[data-t]').forEach(e=>e.innerHTML=tr(e.dataset.t))
all('[data-arrow]').forEach(e=>e.innerHTML=arrow)
document.title=tr('Abdul Aziz Al Saudi — Applied AI Engineer|عبد العزيز السعودي · مهندس ذكاء اصطناعي')
$('#menu').setAttribute('aria-label',tr('Menu|القائمة'))
$('.close').setAttribute('aria-label',tr('Close|إغلاق'))
all('[data-img]').forEach(e=>e.alt=tr(({desk:'Abdul Aziz at work|عبد العزيز أثناء العمل',face:'Abdul Aziz Al Saudi|عبد العزيز السعودي',award:'Abdel Fattah Sabry Award ceremony|حفل تسلّم جائزة عبد الفتاح صبري'})[e.dataset.img]))
renderCases();showStep()
$('#more').innerHTML=more.map(row).join('');$('#bioRows').innerHTML=about.map(row).join('')
$('#certs').innerHTML=certs.map(([short,issuer,name,url],i)=>{let link=typeof url==='string',tag=link?'a':'button';return `<${tag} class="cert" ${link?`href="${url}" ${external}`:`data-key="${i}" aria-haspopup="dialog"`}><span class="seal">${short}</span><span><strong>${issuer}</strong><small>${ar?certNames[i]:name}</small></span>${arrow}</${tag}>`}).join('')
all('.cert[data-key]').forEach(b=>b.onclick=()=>{let [,issuer,name,k]=certs[b.dataset.key];panel(issuer,`<h3 id="dtitle" style="margin:0 0 18px">${ar?certNames[b.dataset.key]:name}</h3><img src="${proof[k]}" alt="${issuer} · ${name}">`)})
$('#articles').innerHTML=articles.map(([title,url,date])=>`<a class="article" href="${url}" ${external}><time>${fmtDate(date)}</time><span lang="ar" dir="rtl">${title}</span>${arrow}</a>`).join('')
$('#books').innerHTML=books.map(([name,bg,kind],i)=>`<div class="book"><div class="jacket" lang="ar" style="--b:${bg}"><strong>${name}</strong>${jacket(i)}<small>${i?'عبد العزيز عطوشي':'عبد العزيز السعودي'}</small></div><p>${tr(kind)}</p></div>`).join('')
if(!$('.stations').children.length){
  $('.stations').innerHTML=steps.map((s,i)=>`<li style="--i:${i}"><span class="micro"><b></b><span></span></span><strong></strong></li>`).join('')
}
all('.stations li').forEach((el,i)=>{
  el.querySelector('b').textContent=fmt(0)+''+fmt(i+1)
  el.querySelector('.micro span').textContent=tr(steps[i][0])
  el.querySelector('strong').textContent=tr(steps[i][1])
})
motionControl()
}
function menu(show){$('#links').classList.toggle('show',show);$('#menu').setAttribute('aria-expanded',show);$('#menu').textContent=show?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#links').classList.contains("show"))
$('#links').onclick=()=>menu(false)
$('#lng').onclick=()=>changeView(switchLanguage)
$('.close').onclick=()=>$('#dialog').close()
$('#dialog').onclick=e=>{if(e.target===$('#dialog')){let b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close()}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
$('#copy').onclick=async()=>{let adr=$('.email').textContent.trim();try{await navigator.clipboard.writeText(adr);$('#copy').textContent=tr('Copied ✓|تم النسخ ✓')}catch{let range=document.createRange();range.selectNodeContents($('.email'));let sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);$('#copy').textContent=tr('Selected · Ctrl+C|اضغط Ctrl+C للنسخ')}setTimeout(()=>$('#copy').textContent=tr($('#copy').dataset.t),2800)}
function setPhoto(e,url){e.onload=()=>{e.hidden=false;if(e.dataset.img==='award')$('#prize').setAttribute('hidden','')};e.onerror=()=>{e.hidden=true};e.src=url}
all('[data-img]').forEach(e=>{const name=e.dataset.img;if(photos[name])setPhoto(e,photos[name]);else if(location.protocol==='file:'){let forms={desk:'1001293728.jpg',face:'1001199409.png',award:'1001189584.jpg'},src=forms[name];e.onload=()=>{e.hidden=false;if(name==='award')$('#prize').setAttribute('hidden','')};e.onerror=()=>{e.onerror=null;e.src=src.replace(/\.[a-z]+$/,'.webp')};e.src=src}})
function scroll(){let y=window.scrollY;$('.track').style.transform='scaleX('+Math.min(1,y/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';all('nav a').forEach(a=>{let r=$(a.getAttribute('href')).getBoundingClientRect();a.classList.toggle('on',r.top<=130&&r.bottom>130)})}
const root=document.documentElement, dialog=$('#dialog'), pause=$('#pause')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let paused=false, running
const moving=()=>!paused&&!reduce.matches

function motionControl(){
  if(!moving()){
    running?.skipTransition()
    all('.waiting,.enter').forEach(el=>el.classList.remove('waiting','enter'))
    document.getAnimations?.().filter(a=>a.playState==='running').forEach(a=>a.cancel())
  }
  root.classList.toggle('still',!moving())
  pause.disabled=reduce.matches
  pause.setAttribute('aria-label',moving()?tr('Pause animation|إيقاف الحركة'):tr('Play animation|تشغيل الحركة'))
  pause.title=pause.getAttribute('aria-label')
  pause.innerHTML=moving()?'<svg viewBox="0 0 18 18"><path d="M6 3v12M12 3v12" stroke="currentColor" stroke-width="2.6"/></svg>':'<svg viewBox="0 0 18 18"><path d="M5 3l10 6-10 6Z" fill="currentColor"/></svg>'
}
pause.onclick=()=>{paused=!paused;motionControl()}
reduce.addEventListener('change',motionControl)

function revealSections(){
  if(!window.IntersectionObserver||!Element.prototype.getAnimations)return
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue
      observer.unobserve(target)
      target.classList.remove('waiting')
      if(!moving())continue
      target.classList.add('enter')
      const once=target.getAnimations({subtree:true}).map(a=>a.finished)
      Promise.allSettled(once).then(()=>target.classList.remove('enter'))
    }
  })
  all('.unit,.band,footer,.shelf').forEach(el=>{
    // Keep already painted content visible on engines without render blocking.
    if(!('blocking' in HTMLScriptElement.prototype)&&el.getBoundingClientRect().top<innerHeight)return
    if(moving())el.classList.add('waiting')
    observer.observe(el)
  })
}

// Transfer one snapshot name from the pressed card to the top-layer dialog.
function changeView(update,card){
  if(!moving()||!document.startViewTransition||running)return update()
  if(card){
    const {left,top,width,height}=card.getBoundingClientRect()
    card.style.viewTransitionName='project'
    root.style.setProperty('--start-pos','translate('+left+'px,'+top+'px)')
    running=document.startViewTransition(()=>{
      card.style.viewTransitionName=''
      update()
      dialog.style.viewTransitionName='project'
      const box=dialog.getBoundingClientRect()
      root.style.setProperty('--start-scale','scale('+width/box.width+','+height/box.height+')')
    })
  }else{
    running=document.startViewTransition(update)
  }
  running.finished.finally(()=>{
    dialog.style.viewTransitionName=''
    running=null
  })
}

function switchLanguage(){
  const anchor=all('.workflow,.unit,.band,.extra,.shelf,.award,footer').reverse()
    .find(el=>el.getBoundingClientRect().top<=100)
  const y=anchor?.getBoundingClientRect().top
  ar=!ar
  menu(false)
  render()
  if(anchor)window.scrollBy({top:anchor.getBoundingClientRect().top-y,behavior:'instant'})
  const u=new URL(location.href)
  u.searchParams.set('lang',ar?'ar':'en')
  if(u.hash==='#ar')u.hash=''
  history.replaceState(null,'',u)
}


render()
revealSections()
addEventListener('scroll',scroll,{passive:true});scroll()

// This small, fully local example models intent with hand-labelled topics.
function retrievalLab() {
  const items = [
    ['TN-081','Fire door inspections|فحص أبواب الحريق','inspect'],
    ['TN-104','Supply of FD60 doorsets|توريد أطقم أبواب FD60','supply'],
    ['TN-126','Fire alarm supply|توريد أجهزة إنذار الحريق','alarm']
  ]
  const queries = ['Fire door supply|توريد أبواب الحريق','TN-104']
  let example = 0, hybrid = true
  const pick = $('#query'), radios = all('input[name=ranking]'), list = $('#ranking')
  const words = str=>str.toLowerCase().trim().split(/\s+/)
  function rank(useTopic) {
    const query = tr(queries[example])
    const tokens = words(query)
    return items.map(([id,name,topic])=>{
      const exact = query===id
      const hits = words(tr(name)).filter(w=>tokens.includes(w)).length
      const boost = useTopic && example===0 && topic==='supply' ? 3 : 0
      return {id,title:tr(name),score:exact?10:hits+boost}
    }).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id))
  }
  function update(animate=false) {
    const boxes = new Map(Array.from(list.children,li=>[li.dataset.key,li.getBoundingClientRect().top]))
    const rows = rank(hybrid)
    list.innerHTML = rows.map(({id,title},i)=>
      '<li data-key="'+id+'"><small>'+fmt(i+1)+'</small><span>'+title.replace('FD60','<bdi dir="ltr">FD60</bdi>')+'</span><bdi dir="ltr">'+id+'</bdi></li>').join('')
    if(animate && moving() && list.animate) {
      for(const li of list.children){
        const dy=boxes.get(li.dataset.key)-li.getBoundingClientRect().top
        if(dy) li.animate([{transform:'translateY('+dy+'px)',opacity:.45},{transform:'translateY(0)',opacity:1}],{duration:470,easing:'cubic-bezier(.22,.78,.22,1)'})
      }
    }
    const note = example
      ? 'An exact ID wins in both modes. No semantic lookup needed.|عند البحث برقم المناقصة، تتصدّر النتيجة المطابقة في الحالتين.'
      : hybrid
      ? 'The supply contract ranks first because we tagged FD60 as a fire door.|تصدّرت مناقصة التوريد لأننا صنّفنا أبواب FD60 ضمن أبواب الحريق.'
      : 'An inspection ranks first on matching words. The buyer needs a supplier.|تصدّر إعلان الفحص لتشابه الكلمات، مع أن المطلوب توريد الأبواب.'
    $('#explain').textContent = tr(note)
    $('#announce').textContent = tr('First result|النتيجة الأولى')+' — '+rows[0].title+' '+rows[0].id+'. '+tr(note)
  }
  pick.onchange=()=>{example=pick.selectedIndex;pick.dir=example?"ltr":ar?"rtl":"ltr";update(true)}
  radios.forEach((el,i)=>el.onchange=()=>{hybrid=i===1;update(true)})
  pick.options[0].textContent=tr(queries[0])
  pick.dir=ar?"rtl":"ltr"
  update()
}
