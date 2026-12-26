// Small deterministic demonstrations. No model calls, storage or external actions.
;(() => {
  const studio = $('#studio')
  if (!studio || !window.HTMLDialogElement) return
  const colors = ['#71e4ca','#ffb664','#b4a3ff','#ff8d86','#82caff','#c8e985']
  const roles = ['Plan|تخطيط','Research|بحث','Code|برمجة','Review|مراجعة','Test|اختبار','Deploy|نشر']
  // Each cartridge contains an initial question and two branches. Station IDs
  // determine which specialists move. A direct lookup uses no agents at all.
  const games = [
    {
      name:'Smart Search|البحث الذكي', project:0, start:[],
      ask:'A contractor needs fire doors. What do you know about the tender?|مقاول يبحث عن مناقصة لتوريد أبواب حريق. ما المعلومة المتاحة؟',
      options:[
        ['ID · TN-104|رقمها TN-104',[], 'TN-104 · FD60 doorsets|TN-104 · توريد أطقم أبواب FD60',
         'An exact match in the tender register. One lookup, no agent needed.|رقم المناقصة كافٍ للوصول إلى الإعلان مباشرة. استعلام واحد، من غير وكلاء.'],
        ['Only the description|وصف الطلب فقط',[1,3], 'Supply ranked above inspection|التوريد يتقدّم على الفحص',
         'TN-081 matches the words but covers inspections. A product tag links FD60 to fire doors, so TN-104 wins.|وردت نفس الكلمات في إعلان الفحص TN-081. ربط تصنيف المنتج بين FD60 وأبواب الحريق، فتصدّر إعلان التوريد TN-104.']
      ]
    },
    {
      name:'Agent Team|فريق الوكلاء', project:2, start:[0],
      ask:'The team needs a tender brief. Who checks the deadline before it goes in?|الفريق محتاج ملخّص المناقصة. مين هيراجع الموعد قبل إضافته؟',
      options:[
        ['Split and verify|وزّع المهام وراجع',[0,1,2,3,4], 'A gap caught in review|المراجع اكتشف معلومة ناقصة',
         'The planner split the work. Research found the notice, code extracted its fields, and a check flagged the missing deadline. The brief marks it unknown.|قسّم المخطّط المهمة، وجلب الباحث الإعلان، واستخرج الكود بياناته. اكتشف المراجع غياب الموعد وتأكّد الاختبار أن الملخّص تركه غير محدّد.'],
        ['Draft only|مسوّدة فقط',[1], 'Draft held for review|المسوّدة بانتظار المراجعة',
         'The researcher found the notice. Its deadline is missing, so the draft stays private until someone checks the source.|وصل الباحث للإعلان، لكن الموعد مش مذكور. تفضل المسوّدة داخل الفريق لحد ما يتراجع المصدر.',true]
      ]
    },
    {
      name:'AI Security|صلاحيات الوكلاء', project:1, start:[1,2,3],
      ask:'The report is ready. The agent can draft but cannot send. Allow this one delivery?|التقرير جاهز. الوكيل يقدر يكتب المسوّدة، لكن الإرسال محتاج إذنك. توافق للمرة دي؟',
      options:[
        ['Approve once|أوافق مرة واحدة',[3,5], 'Approved once|موافقة لمرة واحدة',
         'Read → draft → review → one approval recorded. The next request still needs permission. Nothing was sent.|قراءة ثم إعداد ثم مراجعة. سُجّلت موافقة واحدة، والطلب التالي يحتاج إذنًا جديدًا. لم تُرسل أي رسالة.'],
        ['Decline|أرفض',[3], 'Draft retained|احتفظنا بالمسوّدة',
         'The permission check stopped the send action. The decision log records the refusal and the draft remains editable.|منعت الصلاحيات الإرسال. اتسجّل الرفض، والمسودة لسه متاحة للتعديل.',true]
      ]
    },
    {
      name:'Debug Mode|خطأ في الكود', project:3, start:[4],
      ask:'The cat hit a key. The filter now hides zero as well as missing values. What fixes it?|القطة داست على الكيبورد. الفلتر بقى بيخفي الصفر مع القيم الناقصة. هتصلّحه إزاي؟',
      options:[
        ['Keep all values|اعرض كل القيم',[2,4], '1/2 · Empty values leaked|١ من ٢ · ظهرت قيم فارغة',
         'Zero is back, but missing values are visible too. The second test catches the regression.|الصفر رجع، لكن القيم الناقصة ظهرت معاه. الاختبار التاني كشف المشكلة.',true],
        ['Exclude null only|استبعد القيم الناقصة فقط',[2,3,4], '2/2 · Both checks pass|٢ من ٢ · نجح الاختباران',
         'The filter checks for missing data explicitly. Zero stays visible and an empty entry stays out.|الفلتر بيتحقق من غياب القيمة بشكل صريح. الصفر يفضل ظاهر والخانة الفارغة تختفي.']
      ]
    },
    {
      name:'Model Routing|اختيار النموذج', project:2, start:[0],
      ask:'Plan, write and format a lesson. A small model costs 2 units per step and a large one costs 8. Which route?|تخطيط درس وكتابته وتنسيقه. النموذج الصغير يكلّف وحدتين للخطوة والكبير ٨ وحدات. تختار إيه؟',
      options:[
        ['Large for all steps|الكبير لكل الخطوات',[0,2,3], '8 + 8 + 8 = 24|٨ + ٨ + ٨ = ٢٤',
         'All three steps use the large model. This gives us a baseline to compare against a cheaper route.|استخدمنا النموذج الكبير في الخطوات الثلاث. دي نقطة البداية لمقارنة الجودة والتكلفة.'],
        ['Large for writing|الكبير للكتابة فقط',[0,2,4], '2 + 8 + 2 = 12|٢ + ٨ + ٢ = ١٢',
         'Half the cost in this example. The next step is a blind review of both lessons against the same rubric.|التكلفة انخفضت للنصف في المثال ده. الخطوة التالية تقييم الدرسين بنفس المعايير من غير معرفة النموذج المستخدم.']
      ]
    },
    {
      name:'Ship It|إطلاق النسخة', project:3, start:[0,1,2,3,4,5],
      ask:'A release passed its tests, but errors rose in the pilot. What happens next?|النسخة عدّت الاختبارات، لكن الأخطاء زادت عند أول مجموعة مستخدمين. هتعمل إيه؟',
      options:[
        ['Roll back|ارجع للنسخة السابقة',[5,4,2], 'Stable version restored|رجعت النسخة المستقرة',
         'The rollout stopped. The team restored the previous build and turned the failing request into a regression test.|وقفنا التوسّع، ورجّعنا النسخة السابقة، وحوّلنا الطلب اللي فشل لاختبار يمنع تكرار المشكلة.'],
        ['Expand rollout|وسّع الإطلاق',[4,5], 'Release blocked|الإطلاق متوقّف',
         'The health check blocked expansion. A passing build is only one part of a safe release.|مؤشرات التشغيل منعت تعميم النسخة. نجاح الاختبارات لوحده مش كفاية بعد ظهور أخطاء فعلية.',true]
      ]
    }
  ]

  const ink='#15172f', cream='#fff1c1'
  const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
  const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
  const group=(x,y,art,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const svg=(w,h,art)=>`<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${art}</svg>`
  const pad=svg(26,16,path('M3 1H23V3H25V15H20V13H18V11H8V13H6V15H1V3H3Z',ink)+
    path('M4 2H22V4H24V13H21V11H19V9H7V11H5V13H2V4H4Z','#fff0c9')+
    path('M5 4H7V6H9V8H7V10H5V8H3V6H5Z',ink)+rect(16,6,3,3,'#128b82')+rect(20,4,3,3,'#c4433a')+rect(11,7,3,1,ink))

  // Original 16-pixel sprites. The same glyph sits on the cartridge and its console.
  const icons=[
    '....aaaaa......./..aa*****aa...../.a**.....**a..../.a*..**...*a..../a*..**.....*a.../a*.........*a.../a*.........*a.../a*.........*a.../.a*.......*a..../.a**.....**aa.../..aa*****aaaaa../....aaaaa..***a./...........a***a/............a**a/.............aa.',
    '.......**......./.......aa......./....aaaaaaa...../..aa*******aa.../..a*********a.../aaa.........aaa./a*a..aa..aa.a*a./a*a..aa..aa.a*a./aaa.........aaa./..a*********a.../..aa*******aa.../....aaaaaaa...../.....*...*....../...aaa...aaa....',
    '......aaa......./....aa***aa...../..aa*******aa.../.a*****aaaaaaa../.a****aaaaaaaa../.a****a*aaaaaa../.a*aa**aaaaaaa../.a**a*aaaaaaaa../.a***aaaaaaaaa../..a***aaaaaaa.../..a****aaaaaa.../...a***aaaaa..../....a**aaaa...../.....a*aaa....../......aaa......./.......a........',
    '......a.a......./.......a......../.....****......./..a.******.a..../...a******a...../..aaaaaaaaaa..../...a***.**a...../.aaa***.**aaa.../...a***.**a...../..aa***.**aa..../.a.a***.**a.a.../...a***.**a...../....aa*.aa....../.....aaaa.......',
    '......****....../......*aa*....../......*aa*....../......****....../.......aa......./..aaaaaaaaaaaa../..a....aa....a../..a....aa....a../..a....aa....a../*****.****.*****/**a**.*aa*.**a**/**a**.*aa*.**a**/*****.****.*****',
    '...........****./.........*****a./........*****aa./.......**aa**aa./......***aa**aa./...aa*******aa../..aa*******aaa../.aaa******aaa.../....a****aaa..../.....a**aa.a..../...a..aaa..a..../..**a.....aa..../.***......a...../.*a............./a...............'
  ]
  function sprite(rows,palette){
    return rows.split('/').map((row,y)=>Array.from(row,(ch,x)=>palette[ch]?rect(x,y,1,1,palette[ch]):'').join('')).join('')
  }
  const badge=i=>sprite(icons[i],{a:colors[i],'*':cream})
  const chip=i=>svg(70,48,
    path('M3 0H67V3H70V45H67V48H3V45H0V3H3Z',ink)+rect(2,2,66,42,'#515776')+
    rect(4,2,62,2,'#8994aa')+rect(8,5,54,34,ink)+rect(10,7,50,30,'#272643')+
    rect(10,7,50,2,colors[i])+repeat(5,k=>rect(2,8+k*4,5,2,ink)+rect(63,8+k*4,5,2,ink))+
    rect(15,40,40,7,ink)+repeat(10,k=>rect(16+k*4,42,2,4,'#f2ae56'))+
    group(23,11,badge(i),1.5)+path('M13 30h2v2h2v2h-4zM57 13h-2v-2h-2v-1h4z',colors[i]))

  const engineer=sprite(
    '.....hhhhhhhh...../...hhhhhhhhhhhh.../..hhhbbhhhhhhhhh../.hhbbhhhhhhhhhhhh./.hhhhhhhhhhhhhhhh./.hhhhssssssshhhhh./.hhhsssssssssshhh./.hhsssssssssssshh./.hhshhhsssshhhshh./.shsssssssssssshs./.sssshsssssshssss./..hsshsstssshssh../..hssssstssssssh../..hhsssssssssshh../...hhhshhhhshhh.../...hhhh****hhhh.../....hhhhhhhhhh..../.....hhhhhhhh...../......tttttt....../...ddddssssdddd.../.dddddssssssddddd./.daddddssssddddad./ddddadddssdddadddd/ddddaddddddddadddd/ddddaddddddddadddd/sssddddddddddddsss/sssddddddddddddsss',
    {h:'#201a2b',b:'#533443',s:'#edac77',t:'#b96546',d:'#237073',a:'#63c6a9','*':cream})
  function worker(i){
    const c=colors[i]
    const headgear=[
      rect(3,0,10,2,c)+rect(1,2,14,2,cream),
      rect(6,-2,4,3,c)+rect(7,1,2,3,cream),
      rect(1,1,14,2,c)+rect(0,3,2,6,cream)+rect(14,3,2,6,cream),
      rect(0,1,6,2,c)+rect(10,1,6,2,c),
      rect(2,2,12,2,cream)+rect(5,0,6,2,c),
      path('M2 1h3v2h6V1h3v6H2Z',c)
    ][i]
    return rect(1,3,14,10,ink)+rect(2,3,12,9,c)+rect(3,5,10,5,ink)+
      rect(5,6,2,3,cream)+rect(10,6,2,3,cream)+headgear+
      rect(4,12,8,6,ink)+rect(5,13,6,3,c)+rect(3,17,4,2,c)+rect(9,17,4,2,c)+
      rect(1,13,2,3,cream)+rect(13,13,2,3,cream)
  }
  const tools=[
    'aaaaaaa/a*****a/a*aaa*a/a*****a/a*aaa*a/a*****a/aaaaaaa',
    '.***.../*...*../*...*../*...*../.***a../.....a./......a',
    '..a.a../.a...a./a..*..a/.a...a./..a.a..',
    '......./.....**/....**./a..**../aa**.../.aa....',
    '..***../...*.../..*.*../..*a*../.*aaa*./*aaaaa*/*******',
    '...*.../..***../.**a**./**aaa**/...a.../...a.../...a...'
  ]
  const cat=sprite('.............a...a/............aa..aa/..aaaaaaa...aaaaaa/.aaabaaabaa.a*a*a*/.aaaaaaaaaa.aaaaaa/a*aaaaaaaaaaaaaa*./a*aaaaaaaaaaaaaaa./.****************.',{a:'#feaa53',b:'#a85a41','*':cream})
  const sky=rect(0,0,320,118,'#171b39')+rect(6,5,308,79,'#644776')+
    repeat(6,k=>rect(6,13+k*11,308,11,['#875581','#be6682','#ef8074','#ff9c69','#ffc26e','#ffcc85'][k]))+
    path('M212 8h13v2h4v3h4v5h2v14h-3v4h-4v3h-18v-3h-4v-4h-3V18h2v-5h3v-3h4Z',cream)+
    path('M14 21h16v-3h11v-3h12v4h7v2h18v2H14zM180 26h18v-3h8v-2h11v2h9v3h12v2h-58zM260 17h16v-4h8v-2h7v3h4v3h16v1h-51Z','#ffd89b')+
    repeat(32,k=>{
      const h=12+(k*17)%29,x=6+k*9.5
      return rect(x,72-h,12,h,'#503761')+rect(x+3,68-h,3,4,'#503761')+rect(x+2,75-h,2,2,'#ffc17a')
    })+
    repeat(23,k=>{
      const x=6+k*13.3,h=15+(k*7)%28
      return rect(x,83-h,15,h,'#303054')+repeat(4,j=>rect(x+2+j*3,86-h,1,3,j%2?'#926078':'#f5a66f'))
    })+
    repeat(5,k=>rect(k*79,0,5,83,ink)+rect(5+k*79,0,1,83,'#994b4f'))+
    rect(0,36,320,3,ink)+rect(0,70,320,15,ink)+rect(0,72,320,2,'#975052')+
    rect(0,86,320,32,'#30304c')+rect(0,86,320,2,'#b5664d')+
    repeat(8,i=>rect(i*47,89,1,29,'#171d39')+rect(i*47+3,90,40,1,'#524462'))
  function frame(i,active,outcome){
    const warning=outcome?.[4], light=warning?'#ff987e':colors[i]
    const selected=outcome!==null
    const mark=selected?path(warning?'M1 5h14v5H1Z':'M0 7h4v3h2V7h3V4h3V1h4v5h-3v3h-3v3H7v3H4v-2H2v-2H0Z',light):badge(i)
    const gate=i===2&&!selected
    let art=sky+group(142,12,engineer,2)+rect(122,65,76,16,ink)+rect(122,65,76,3,'#ffbb6e')+
      rect(128,68,64,11,'#844146')+rect(124,80,8,18,ink)+rect(188,80,8,18,ink)+
      rect(135,47,50,20,ink)+rect(137,49,46,16,'#374563')+rect(139,50,42,1,'#9292a2')+
      rect(156,55,8,5,cream)+rect(158,53,4,9,cream)+
      rect(144,72,32,5,ink)+rect(145,73,30,1,'#d79d69')+
      '<g class="insert">'+rect(149,65,22,10,ink)+rect(151,66,18,6,light)+rect(154,68,12,2,ink)+'</g>'+
      rect(134,84,52,29,ink)+rect(136,86,48,24,'#434663')+rect(139,88,42,20,'#0c2134')+
      repeat(3,k=>rect(141,92+k*4,3,2,light)+rect(176,92+k*4,3,2,light))+
      '<g class="ac-mark">'+group(152,91,mark)+'</g>'
    const xs=[24,62,100,220,258,296]
    xs.forEach((x,k)=>{
      const order=active.indexOf(k), on=order>=0
      const c=on?colors[k]:'#72768a', start=Math.min(160,x)
      art+=rect(x-15,93,30,9,ink)+rect(x-13,94,26,2,c)+rect(x-8,98,16,2,'#4e4a65')+
        rect(x-1,102,2,7,'#171b39')+rect(start,108,Math.abs(x-160),2,'#171b39')
      if(on)art+=`<g class="wire" style="--delay:${order};--travel:${x-160}px">${rect(158,107,5,3,c)}</g>`
      const tool=sprite(tools[k],{a:c,'*':cream})
      art+=`<g class="${on?'ac-worker':'asleep'}" style="--delay:${order}">`+
        group(x-12,65,worker(k),1.5)+(on?group(x-7,44,tool,2):rect(x-4,74,8,3,ink)+rect(x-4,75,8,1,'#afbdcc'))+'</g>'
    })
    if(gate)art+='<g class="ac-gate">'+rect(131,82,4,31,ink)+rect(185,82,4,31,ink)+rect(131,90,58,9,ink)+repeat(7,n=>rect(132+n*8,92,8,5,n%2?cream:'#ee624f'))+'</g>'
    if(i===2&&selected){
      art+=rect(144,89,32,19,'#f1c388')+rect(146,90,28,16,cream)+rect(148,92,15,2,'#b08372')+
        rect(148,96,17,1,'#b08372')+rect(148,99,11,1,'#b08372')+
        '<g class="ac-seal">'+rect(162,96,10,9,warning?'#b34142':'#0a695b')+
        (warning?rect(164,100,6,2,cream):path('M164 100h2v1h1v-2h2v-1h2v3h-2v2h-4v-1h-1Z',cream))+'</g>'+
        '<g class="ac-stamp">'+rect(162,79,10,10,ink)+rect(163,80,8,6,'#c95441')+rect(164,87,6,6,ink)+
        rect(159,92,16,7,ink)+rect(160,93,14,3,'#ffbd5b')+'</g>'
    }
    if(i===3){
      art+='<g class="ac-cat">'+group(109,55,cat,1.5)+'</g>'
      art+=repeat(2,n=>rect(142+31*n,95,5,5,selected&&(!n||!warning)?'#7ee2b2':'#ff715f'))
    }
    if(i===5&&selected&&!warning)art+='<g class="ac-launch">'+group(187,27,badge(5),1.5)+'</g>'
    if(!active.length)art+='<g class="ac-file">'+group(180,45,sprite(tools[0],{a:ink,'*':cream}),3)+'</g>'
    return svg(320,118,art)
  }

  const button=document.createElement('button')
  button.id='ac-open'
  button.type='button'
  button.setAttribute('aria-haspopup','dialog')
  button.setAttribute('aria-controls','arcade')
  button.innerHTML=pad+'<span lang="en">AI Arcade</span><span lang="ar">جرّب المعمل</span>'
  studio.insertBefore(button,studio.querySelector('.doors'))
  // The console is another hit area of the same button, with a single tab stop.
  const deck=document.createElement('span')
  deck.className='ac-console'
  deck.innerHTML=svg(75,52,
    path('M30 21h3v13h10v5h14v-4h11v3h-9v4H40v-5H30z',ink)+
    rect(2,22,54,3,'#281936')+rect(1,9,40,14,ink)+rect(3,10,36,10,'#948998')+
    rect(3,10,36,5,'#ffdb9d')+rect(5,12,22,2,ink)+rect(7,3,18,10,ink)+
    rect(9,5,14,7,'#49748a')+rect(11,6,10,4,'#70e8c6')+
    rect(30,12,6,2,'#e0644a')+rect(4,17,9,2,ink)+rect(17,17,4,2,'#68ffcd')+
    rect(29,17,8,4,ink)+repeat(3,k=>rect(42+k*5,8+k,6,15-k,ink)+rect(43+k*5,10+k,3,8,colors[3+k])))
  button.append(deck)

  const box=document.createElement('dialog')
  box.id='arcade'
  box.setAttribute('aria-labelledby','ac-title')
  document.body.append(box)
  const close=()=>box.close()
  let current=-1
  function chrome(title,content){
    box.innerHTML=`
      <div class="ac-top">
        <div class="ac-brand">${pad} <span dir="ltr">AI ARCADE</span></div>
        <button id="ac-motion" aria-label="${pause.getAttribute('aria-label')}" ${reduce.matches?'disabled':''}>${pause.innerHTML}</button>
        <button id="ac-close" aria-label="${tr('Close|إغلاق')}">×</button>
      </div>
      <div class="ac-body">
        <h2 id="ac-title" tabindex="-1">${title}</h2>
        ${content}
      </div>`
    box.scrollTop=0
    if(box.open)box.querySelector('h2').focus({preventScroll:true})
  }
  function library(){
    const previous=current
    current=-1
    chrome(tr('Choose a cartridge|اختار شريط وجرّبه'),
      `<p class="ac-info">${tr('Interactive simulations · No live agents or external actions|محاكاة تفاعلية من غير تشغيل وكلاء حقيقيين أو إرسال بيانات')}</p>
      <div class="ac-rack">${games.map((game,i)=>`
        <button data-cart="${i}" style="--tint:${colors[i]};--order:${i}">
          <small dir="ltr">0${i+1}</small>${chip(i)}<strong>${tr(game.name)}</strong>
        </button>`).join('')}</div>`)
    if(previous!==-1)box.querySelector('[data-cart="'+previous+'"]').focus({preventScroll:true})
  }
  function play(i,choice=null){
    current=i
    const game=games[i], result=game.options[choice]||null
    const active=result?result[1]:game.start
    const example=game.project
    box.style.setProperty('--accent',colors[i])
    chrome(tr(game.name),`
      <div class="ac-stage${result?' completed':''}">
        ${frame(i,active,result)}
        <div class="ac-roles">${roles.map((r,n)=>`<span style="--delay:${active.indexOf(n)};--tint:${colors[n]}" class="${active.includes(n)?'on':''}">${tr(r)}</span>`).join('')}</div>
      </div>
      <div class="ac-text" role="status">
        ${result?'<strong class="'+(result[4]?'ac-held':'')+'">'+tr(result[2])+'</strong>':''}
        <p>${tr(result?result[3]:game.ask)}</p>
      </div>
      <div class="ac-options">${result?
        `<button id="ac-retry">${tr('Try again|جرّب تاني')}</button><button id="ac-case">${tr('Project|المشروع')} · <bdi>${cases[example][0]}</bdi></button>`:
        game.options.map(([label],k)=>`<button data-answer="${k}">${tr(label)}</button>`).join('')}
      </div>
      <div class="ac-bottom"><button id="ac-back">${tr('All cartridges|كل الشرائط')}</button>
        <small>${tr('Local simulation|محاكاة محلية')}</small></div>`)
  }
  function syncPause(){
    const control=box.querySelector('#ac-motion')
    if(!control)return
    control.disabled=reduce.matches
    control.innerHTML=pause.innerHTML
    control.setAttribute('aria-label',pause.getAttribute('aria-label'))
  }
  reduce.addEventListener('change',syncPause)
  button.onclick=()=>{
    library()
    box.showModal()
    box.querySelector('h2').focus({preventScroll:true})
  }
  box.onclick=e=>{
    const b=e.target.closest('button')
    if(!b){
      const r=box.getBoundingClientRect()
      if(e.target===box && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))close()
      return
    }
    if(b.id==='ac-close')close()
    else if(b.id==='ac-back')library()
    else if(b.id==='ac-retry')play(current)
    else if(b.id==='ac-motion'){pause.click();syncPause()}
    else if(b.id==='ac-case'){const id=games[current].project;close();openCase(id)}
    else if(b.hasAttribute('data-cart'))play(Number(b.dataset.cart))
    else if(b.hasAttribute('data-answer'))play(current,Number(b.dataset.answer))
  }
  box.addEventListener('close',()=>{if(!box.open){current=-1;box.replaceChildren()}})
  if(new URLSearchParams(location.search).get('arcade')==='1')button.click()
})()
