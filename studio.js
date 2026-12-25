// The studio uses a 300 x 222 pixel grid. Keep the objects and their hit areas together.
function studioArt(){
  const r=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
  const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const ink='#151932',wood='#783f38',edge='#ffbf72',dark='#32243b',pine='#205357',gold='#f39450'
  const box=(x,y,w,h,c,hi,lo)=>r(x,y,w,h,ink)+r(x+2,y+2,w-4,h-4,lo)+r(x+2,y+2,w-6,h-6,hi)+r(x+4,y+4,w-8,h-8,c)
  const sparkle=(x,y,c)=>path(`M${x} ${y}h2v3h3v2h-3v3h-2v-3h-3v-2h3z`,c)
  const piece=(id,x,y,w,h,dx,dy,n,art)=>`
    <g class="part ${id}" style="--dx:${dx}px;--dy:${dy}px;--beat:${n}">
      <g class="actual">${art}</g>
      <g class="guide"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity=".1" stroke="currentColor" stroke-dasharray="3 2"/>
        ${r(x-1,y-1,3,3,'currentColor')+r(x+w-1,y-1,3,3,'currentColor')+r(x-1,y+h-1,3,3,'currentColor')}</g>
      <use class="pencil" href="#pixel-pointer" x="${x+w-3}" y="${y+h-2}"/>
    </g>`
  const skyline=many(23,i=>{
    const x=100+i*6,y=68-(i*17%12)
    return r(x,y,7,25,'#8b5169')+r(x+2,y-2,1,4,'#8b5169')+r(x+2,y+3,2,1,'#ffc773')
  })+many(16,i=>{
    const x=100+i*9,y=76-(i*13%15)
    return r(x,y,10,25,'#403855')+r(x+2,y-3,4,4,'#403855')+many(3,j=>r(x+1+j*3,y+3,1,2,(i+j)%2?'#fb9a61':'#98576c'))
  })
  const tower=(x,y)=>`<g transform="translate(${x} ${y})">${path('M0 0h1v5h1v4h1v9h2v3H4v12h2v3H5v26h-9V36h-1v-3h2V21h-1v-3h2V9h1V5h1z',dark)+r(1,13,1,4,edge)+r(1,24,1,5,gold)}</g>`
  const bookColors=['#d05e4f','#2e9089','#e8b667','#9b5261','#487799','#ed9862','#a64a41']
  const books=(x,y,n)=>many(n,i=>{
    const h=14+i*19%9,b=x+i*6
    return r(b,y-h,6,h,ink)+r(b+1,y-h+1,5,h-1,bookColors[i%7])+r(b+2,y-h+2,3,1,'#ffdda1')+r(b+1,y-4,5,1,edge)+r(b+1,y-h+4,1,h-8,'#ffffff38')
  })
  const leaves=path('M0 0v-12h-6v-5h-3v-8h6v3h4v7h2v-12h4v-5h6v9h-3v6H6v8h2v-4h5v-4h8v5h-4v4h-6v3H6v5z','#35967a')+
    path('M1 0v-6h-8v-3h-5v-4h-4v-5h8v3h5v4h4v6h3v-12h3v-4h4v5H9v6H7v10z','#174851')+
    path('M-8 -25h4v3h3v4h-3v-3h-4zM7 -30h4v3H8v4H6v-4h1zM15 -17h6v2h-6z','#a5ce83')
  const plant=(x,y,scale)=>`<g transform="translate(${x} ${y}) scale(${scale})">${leaves+box(-7,-1,20,16,'#c66646','#f9ae60',wood)+r(-8,0,22,4,'#f8a45a')+r(-5,7,16,2,'#843f42')}</g>`
  const scene=`
  <defs>
    <path id="pixel-pointer" d="M0 0v15h2v-2h2v-2h2v4h2v3h4v-4h-2v-4h5V8h-3V6H9V4H6V2H3V0z" fill="currentColor" stroke="#171733" stroke-width="1"/>
    <clipPath id="glass"><rect x="110" y="19" width="122" height="78"/></clipPath>
    <clipPath id="mat"><rect x="47" y="36" width="37" height="40"/></clipPath>
    <linearGradient id="walls" x2="0" y2="1"><stop stop-color="#173140"/><stop offset=".6" stop-color="#3a5657"/><stop offset="1" stop-color="#233747"/></linearGradient>
    <radialGradient id="bulb"><stop stop-color="#ffdf85" stop-opacity=".91"/><stop offset="1" stop-color="#ff9639" stop-opacity="0"/></radialGradient>
    <pattern id="planks" width="65" height="16" patternUnits="userSpaceOnUse"><rect width="65" height="16" fill="#78423f"/><path d="M0 0h65v1H0zM0 8h65v1H0zM0 0h1v8H0zM39 8h1v8h-1z" fill="#381f36"/><path d="M2 1h62v1H2zM4 4h17v1H4zM24 6h11v1H24zM42 9h34v1H42zM0 9h38v1H0zM3 11h14v1H3z" fill="#b96746"/></pattern>
  </defs>
  ${r(0,0,300,222,'url(#walls)')}
  ${many(20,i=>r(i*16,0,1,165,'#13213838')+r(i*16+1,0,1,165,'#e3e8ae0d'))}
  ${r(0,0,300,6,ink)+r(0,6,300,2,'#6d5150')+r(0,8,300,3,dark)}
  ${r(0,128,300,36,'#213142')+r(0,126,300,4,dark)+r(0,124,300,2,wood)+r(0,159,300,6,ink)}
  ${r(0,165,300,58,'url(#planks)')}
  ${box(102,11,138,95,wood,'#a35e42',dark)+r(107,16,128,84,ink)}
  <g clip-path="url(#glass)">
    ${r(110,19,122,78,'#7269ac')+r(110,29,122,69,'#ba7196')+r(110,37,122,60,'#ef8581')+r(110,45,122,52,'#ffa065')+r(110,53,122,46,'#ffcb73')}
    ${path('M164 32h12v2h4v3h3v4h2v12h-2v4h-3v3h-4v2h-12v-2h-4v-3h-3v-4h-2V41h2v-4h3v-3h4z','#fff6b4')}
    <g class="sky-night">${r(110,19,122,78,'#25255b')+r(110,48,122,38,'#373c7d')+r(110,57,122,34,'#685481')+many(31,i=>r(112+((i*37)%119),20+(i*19)%34,1,1,'#ffe9a1'))+path('M192 26h5v2h-3v4h-1v4h2v3h3v1h5v-1h2v3h-3v2h-10v-2h-3v-3h-2V31h2v-3h3z','#ffeab2')}</g>
    <g class="clouds">${path('M100 38h17v-3h6v-3h10v2h4v3h17v2h-54zM177 44h14v-2h8v-4h9v-3h15v2h7v4h14v4h-67zM118 41h22v1h-22zM159 51h18v1h-18z','#ffddac')}</g>
    ${skyline+tower(128,35)+tower(204,31)+tower(224,42)}
    ${path('M186 75V62h2v-6h3v-3h4v-6h1v6h4v3h3v6h2v22h-19z',dark)}
    ${r(103,80,132,18,'#593e65')+many(29,i=>r(111+i*4,81+(i*7%15),2+i*5%10,1,['#ffbd72','#c9897c','#e3a975'][i%3]))}
    ${r(145,16,4,88,dark)+r(210,16,4,88,dark)+r(105,62,134,3,dark)+r(110,19,122,3,'#443853')}
  </g>
  ${r(98,97,146,6,dark)+r(98,97,146,2,edge)+r(102,100,136,2,wood)}
  <g class="sunbeams">${path('M111 103h33l-72 62H37zM149 103h58l-67 62H78zM214 103h17l-68 62h-18z','#ffc56824')+path('M38 165h128l-31 15H8z','#ffa1574a')}</g>
  ${path('M12 8h11v29h-3v25h-4v15h-4zM274 8h13v76h-5V47h-4V31h-4z',ink)}
  ${r(19,183,259,26,dark)+r(24,180,250,26,'#b15343')+r(28,182,242,22,'#f29557')+r(30,183,238,19,'#833848')+r(31,186,236,13,'#21535a')+many(17,i=>path('M'+(38+i*14)+' 188h4v2h2v2h2v2h-2v2h-2v2h-4v-2h-2v-2h-2v-2h2v-2h2z',i%2?edge:'#6eafa1'))}
  ${r(60,166,176,6,'#26193699')+r(13,170,55,6,'#26193699')}
  ${piece('table-top',66,131,164,44,-63,20,0,box(73,136,12,37,wood,gold,dark)+box(202,135,23,39,wood,edge,dark)+box(68,130,163,13,'#ad5b3d',edge,dark)+many(3,i=>r(205,143+i*9,17,8,'#b86341')+r(209,145+i*9,8,2,dark))+r(68,129,163,3,'#ef9c5a')+r(74,130,112,1,'#ffdc80')+r(113,125,54,6,ink)+r(114,126,52,4,'#a9b7a0')+many(10,i=>r(116+i*5,127,3,1,ink))+r(169,127,8,4,'#f9e2a4'))}
  ${piece('machine',100,73,82,54,63,-49,1,r(134,112,13,13,ink)+r(138,112,7,13,'#57526b')+r(123,123,35,3,ink)+box(100,72,81,46,'#2d3351','#8e7d77',dark)+r(105,77,71,35,'#0e2636')+r(166,114,4,1,'#8bd771')+many(6,i=>r(109,82+i*4,5+i*7%14,2,['#7ecebf',edge,'#a88bd0'][i%3]))+`<g class="net"><path stroke="#55b6a0" fill="none" d="M134 85L149 92 165 83M134 105L149 92 166 105M134 85L151 104 165 83M134 105L151 104 166 105M149 92L170 94 151 104"/>${[[134,85],[134,105],[149,92],[151,104],[165,83],[166,105],[170,94]].map(([x,y],i)=>r(x-2,y-2,4,4,i%2?'#ff975b':'#7ceac3')+r(x-1,y-1,2,2,'#fdf7c8')).join('')}</g>`)}
  ${piece('shelves',14,97,47,75,-33,-55,2,box(14,97,47,75,wood,gold,dark)+r(18,102,38,65,ink)+books(19,125,6)+r(17,125,40,3,'#ba6748')+books(19,151,6)+r(17,151,40,3,'#ba6748')+r(21,156,31,10,wood)+r(32,159,9,2,edge)+plant(31,82,.96))}
  ${piece('picture',39,28,53,56,42,-42,3,box(39,28,53,56,wood,edge,dark)+r(44,33,43,46,'#ffe2a3')+'<image href="assets/face.webp" clip-path="url(#mat)" x="44" y="23" width="43" height="64" preserveAspectRatio="xMidYMid slice"/>'+r(43,80,45,1,gold))}
  ${piece('greenery',239,105,44,66,27,36,4,plant(257,148,1.4)+r(247,154,25,3,edge)+r(247,159,25,2,edge))}
  ${piece('lamp',185,82,42,48,29,-71,2,r(207,92,3,36,dark)+r(208,94,1,29,edge)+r(199,125,19,4,dark)+r(199,125,19,1,'#f6b75d')+'<circle class="halo" cx="208" cy="104" r="33" fill="url(#bulb)"/>'+path('M197 85h23v6h3v6h3v7h-32v-7h1v-6h2z',dark)+path('M199 87h19v5h2v6h2v4h-26v-4h1v-6h2z','#ed8751')+r(200,88,5,12,edge)+r(195,101,28,3,'#ffe894')+r(206,104,5,3,'#fff3b0')+r(219,104,1,9,gold)+r(218,113,3,3,edge))}
  ${piece('cup',76,112,18,17,-21,-37,4,box(77,116,17,10,'#331e32',edge,dark)+r(77,115,13,13,'#ffe8b5')+r(77,115,13,2,wood)+r(85,117,5,11,'#ce8757')+r(77,127,13,2,ink))}
  <g class="kitten">${r(96,185,43,4,'#192136')+path('M99 184v-9h3v-4h4v-3h16v2h4v6h3v-8h3v3h4v-4h3v15h-3v3h-35z',ink)+path('M101 181v-6h3v-3h4v-2h12v3h4v4h6v-5h2v2h3v-2h2v9h-3v2h-32z',gold)+r(108,171,3,4,wood)+r(115,170,3,5,wood)+r(129,178,2,1,ink)+r(134,178,2,1,ink)+r(126,181,9,2,'#ffdc97')+path('M98 178h4v4h14v2h-19v-2h-2v-6h3z',edge)}</g>
  <g class="stars">${sparkle(23,47,edge)+sparkle(261,32,'#cde7d2')+sparkle(245,67,edge)+sparkle(75,90,'#cfeade')}</g>`
  return scene
}
function studioLabels(){
  const route=$('#process')
  $('#swap span').textContent=tr(route.hidden?'How I build|كيف أعمل':'Back to studio|المكتب')
  for(const [id,title] of Object.entries({
    '#studio':'Interactive studio|المكتب التفاعلي',
    '#replay':'Replay the build|إعادة المشهد',
    '#speed':'Animation speed|سرعة الحركة',
    '.hit.profile':'About me|نبذة عني',
    '.hit.writing':'Writing|كتاباتي',
    '.hit.projects':'Projects|مشاريعي',
    '.hit.light':'Night mode|المشهد الليلي',
    '.hit.cat':'Pet the cat|داعب القطة'
  })){
    const el=$(id)
    el.setAttribute('aria-label',tr(title))
    if(!el.classList.contains('hit')&&id!=='#studio')el.title=tr(title)
  }
}
function setupStudio(){
  const room=$('#studio'),route=$('#process')
  $('.room').innerHTML=studioArt()
  function toggleView(){
    route.hidden=!route.hidden
    room.hidden=!route.hidden
    $('#swap').setAttribute('aria-expanded',String(!route.hidden))
    studioLabels()
  }
  $('#swap').onclick=()=>{window.rebuild?.stop();toggleView()}
  $('#replay').addEventListener('click',()=>{if(room.hidden)toggleView()},{capture:true})
  $('.hit.light').onclick=e=>e.currentTarget.setAttribute('aria-pressed',room.classList.toggle('night'))
  $('.hit.cat').onclick=()=>{
    if(!moving())return
    room.classList.remove('purr')
    void room.offsetWidth
    room.classList.add('purr')
  }
  const reset=()=>{room.style.removeProperty('--mx');room.style.removeProperty('--my')}
  room.onpointerleave=reset
  room.onpointermove=e=>{
    if(!moving()||e.pointerType==='touch')return
    const b=room.getBoundingClientRect()
    room.style.setProperty('--mx',((e.clientX-b.left)/b.width-.5).toFixed(3))
    room.style.setProperty('--my',((e.clientY-b.top)/b.height-.5).toFixed(3))
  }
  function controls(){
    $('#speed').disabled=$('#replay').disabled=!moving()
    if(!moving())reset()
  }
  studioLabels()
  controls()
  pause.addEventListener('click',controls)
  reduce.addEventListener('change',controls)
  if(moving()&&!location.hash)window.rebuild?.start()
}
