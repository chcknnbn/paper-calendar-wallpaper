// 일본 내각부 https://www8.cao.go.jp/chosei/shukujitsu/syukujitsu.csv
const JP={"2026-01-01":"元日","2026-01-12":"成人の日","2026-02-11":"建国記念の日","2026-02-23":"天皇誕生日","2026-03-20":"春分の日","2026-04-29":"昭和の日","2026-05-03":"憲法記念日","2026-05-04":"みどりの日","2026-05-05":"こどもの日","2026-05-06":"休日","2026-07-20":"海の日","2026-08-11":"山の日","2026-09-21":"敬老の日","2026-09-22":"休日","2026-09-23":"秋分の日","2026-10-12":"スポーツの日","2026-11-03":"文化の日","2026-11-23":"勤労感謝の日",
"2027-01-01":"元日","2027-01-11":"成人の日","2027-02-11":"建国記念の日","2027-02-23":"天皇誕生日","2027-03-21":"春分の日","2027-03-22":"休日","2027-04-29":"昭和の日","2027-05-03":"憲法記念日","2027-05-04":"みどりの日","2027-05-05":"こどもの日","2027-07-19":"海の日","2027-08-11":"山の日","2027-09-20":"敬老の日","2027-09-23":"秋分の日","2027-10-11":"スポーツの日","2027-11-03":"文化の日","2027-11-23":"勤労感謝の日"};
// 한국천문연구원 월력요항 및 관공서의 공휴일에 관한 규정
// https://astro.kasi.re.kr/kor/life/post/almanac
const KR={"2026-01-01":"신정","2026-02-16":"설 연휴","2026-02-17":"설날","2026-02-18":"설 연휴","2026-03-01":"3·1절","2026-03-02":"대체공휴일","2026-05-01":"노동절","2026-05-25":"대체공휴일","2026-06-03":"전국동시지방선거","2026-07-17":"제헌절","2026-08-17":"대체공휴일","2026-10-05":"대체공휴일","2026-05-05":"어린이날","2026-05-24":"부처님오신날","2026-06-06":"현충일","2026-08-15":"광복절","2026-09-24":"추석 연휴","2026-09-25":"추석","2026-09-26":"추석 연휴","2026-10-03":"개천절","2026-10-09":"한글날","2026-12-25":"기독탄신일",
"2027-01-01":"신정","2027-02-06":"설 연휴","2027-02-07":"설날","2027-02-08":"설 연휴","2027-02-09":"대체공휴일","2027-03-01":"3·1절","2027-05-01":"노동절","2027-05-03":"대체공휴일","2027-05-05":"어린이날","2027-05-13":"부처님오신날","2027-06-06":"현충일","2027-07-17":"제헌절","2027-07-19":"대체공휴일","2027-08-15":"광복절","2027-08-16":"대체공휴일","2027-09-14":"추석 연휴","2027-09-15":"추석","2027-09-16":"추석 연휴","2027-10-03":"개천절","2027-10-04":"대체공휴일","2027-10-09":"한글날","2027-10-11":"대체공휴일","2027-12-25":"기독탄신일","2027-12-27":"대체공휴일"};
function torn(x,y,w,h,r){ctx.beginPath();let n=26;for(let i=0;i<=n;i++){let px=x+w*i/n,py=y+Math.sin(i*7.3)*r;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}
for(let i=1;i<=n;i++)ctx.lineTo(x+w+Math.sin(i*5.1)*r,y+h*i/n);for(let i=1;i<=n;i++)ctx.lineTo(x+w-w*i/n,y+h+Math.sin(i*6.7)*r);
for(let i=1;i<n;i++)ctx.lineTo(x+Math.sin(i*4.3)*r,y+h-h*i/n);ctx.closePath()}
function shapePath(t,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();
if(t=='heart'){ctx.moveTo(0,55);ctx.bezierCurveTo(-95,-15,-55,-85,0,-38);ctx.bezierCurveTo(55,-85,95,-15,0,55)}
else if(t=='star'){for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,r=i%2?34:78;let px=Math.cos(a)*r,py=Math.sin(a)*r;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath()}
else if(t=='flower'){for(let i=0;i<6;i++){let a=i*Math.PI/3;ctx.moveTo(Math.cos(a)*48+38,Math.sin(a)*48);ctx.arc(Math.cos(a)*48,Math.sin(a)*48,38,0,7)}}
else if(t=='cloud'){ctx.arc(-45,18,42,0,7);ctx.arc(0,-12,55,0,7);ctx.arc(52,18,40,0,7);ctx.rect(-82,10,170,42)}
else if(t=='pudding'){ctx.moveTo(-105,-20);ctx.lineTo(105,-20);ctx.lineTo(78,82);ctx.lineTo(-78,82);ctx.closePath()}
else{ctx.arc(0,0,72,0,7)}
ctx.restore()}
const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const sets = {
  custard:{name:'체리 푸딩', bg:'#fbebcf', inks:['#e8b64e','#c95043','#799163'], shapes:['pudding','heart','flower']},
  picnic:{name:'피크닉', bg:'#e3ecd8', inks:['#cb5847','#7c985c','#f1c362'], shapes:['flower','star','heart']},
  midnight:{name:'달빛 소다', bg:'#dfe9f3', inks:['#677ea2','#d6a542','#a58daf'], shapes:['star','cloud','star']}
};
const kinds = ['pudding','heart','star','flower','cloud','circle'];
const palette = ['#ff8fab','#ffd166','#8ecae6','#95b58b','#a896c1','#da7562'];
const bgColors = ['#fbebcf','#ffe5ec','#dfe9f3','#e3ecd8','#efe6ff'];
const swatchNames = ['크림','분홍','하늘','민트','라벤더'];
const clamp = (n,min,max) => Math.min(max,Math.max(min,n));
const pad = n => String(n).padStart(2,'0');
const dateKey = (y,m,d) => [y,pad(m),pad(d)].join('-');
function pieces(key) {
  const {shapes,inks}=sets[key];
  return [[0,552,335,1.65,-5],[1,175,370,.85,-18],[2,887,297,.95,15],[1,855,1720,.8,12],[2,144,1750,1,-17]].map(([i,x,y,s,r])=>({t:shapes[i],x,y,s,r,c:inks[i]}));
}
function initial(key='custard') {
  const now=new Date(), y=clamp(now.getFullYear(),2026,2027);
  return {y,m:y===now.getFullYear()?now.getMonth()+1:1,theme:key,bg:sets[key].bg,title:'우리 달력',style:'circle',shapes:pieces(key),ann:[]};
}
const validColor = c => /^#[\da-f]{6}$/i.test(c);
function restore(raw) {
  const v=JSON.parse(raw);
  if(!v || !Number.isInteger(v.y)||v.y<2026||v.y>2027||!Number.isInteger(v.m)||v.m<1||v.m>12) throw Error('date');
  const s=initial(Object.hasOwn(sets,v.theme)?v.theme:'custard');
  s.y=v.y; s.m=v.m; s.title=String(v.title??s.title).slice(0,14);
  if(validColor(v.bg)) s.bg=v.bg;
  if(['circle','tape','dot'].includes(v.style)) s.style=v.style;
  if(Array.isArray(v.shapes)) s.shapes=v.shapes.filter(p=>p&&kinds.includes(p.t)&&[p.x,p.y,p.s].every(Number.isFinite)&&validColor(p.c)).slice(0,100).map(p=>({t:p.t,c:p.c,x:clamp(p.x,0,1080),y:clamp(p.y,0,1920),s:clamp(p.s,.4,2.6),r:Number.isFinite(p.r)?p.r%360:0}));
  if(Array.isArray(v.ann)) s.ann=v.ann.filter(a=>a&&/^202[67]-\d\d-\d\d$/.test(a.date)&&typeof a.text==='string').slice(0,80).map(a=>({date:a.date,text:a.text.slice(0,12)}));
  return s;
}
let ctx;
function paintPiece(p,active) {
  const {t,s,c}=p;
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate((p.r||0)*Math.PI/180);ctx.scale(s,s);
  ctx.shadowColor='#5d432e35';ctx.shadowBlur=5;ctx.shadowOffsetY=6;
  shapePath(t,0,0,1);ctx.fillStyle=c;ctx.fill();ctx.shadowColor='transparent';
  ctx.save();ctx.clip();ctx.fillStyle='#ffffff60';
  for(let y=-85;y<90;y+=25)for(let x=-110;x<110;x+=25){ctx.beginPath();ctx.arc(x+(y%2)*6,y,3,0,Math.PI*2);ctx.fill()}
  ctx.restore();
  if(t==='pudding'){
    ctx.fillStyle='#945036';ctx.beginPath();ctx.ellipse(0,-20,105,25,0,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#486246';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(4,-59);ctx.quadraticCurveTo(7,-95,32,-97);ctx.stroke();
    ctx.beginPath();ctx.arc(0,-56,24,0,Math.PI*2);ctx.fillStyle='#c74739';ctx.fill();
    ctx.beginPath();ctx.arc(-7,-64,5,0,Math.PI*2);ctx.fillStyle='#ffc1a5';ctx.fill();
  }
  if(t==='flower'){ctx.fillStyle='#f9d16c';ctx.beginPath();ctx.arc(0,0,29,0,Math.PI*2);ctx.fill()}
  if(active){ctx.strokeStyle='#345e4a';ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.strokeRect(-115,-115,230,226)}
  ctx.restore();
}
function lettering(text,x,y,font,color,maxWidth) {
  ctx.font=font;ctx.fillStyle=color;ctx.fillText(text,x,y,maxWidth);
}
function paint(canvas,state,selected=-1) {
  ctx=canvas.getContext('2d');
  const {bg,y,m,theme,title,ann,style,shapes}=state, accent=sets[theme].inks[1];
  ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1920);
  ctx.fillStyle='#fff7';for(let i=0;i<1080;i+=48)ctx.fillRect(i,0,16,1920);
  for(let i=0;i<1920;i+=48)ctx.fillRect(0,i,1080,14);
  ctx.fillStyle='#62462918';for(let i=0;i<2000;i++)ctx.fillRect((i*313)%1080,(i*i*17+i*113)%1920,2+i%3,2);
  ctx.textAlign='center';
  lettering('P A P E R   C A L E N D A R   C L U B',540,110,'600 26px sans-serif','#4b5445',905);
  ctx.fillStyle='#fffaf1';ctx.shadowColor='#523c252b';ctx.shadowBlur=12;ctx.shadowOffsetY=7;torn(59,504,962,1150,5);ctx.fill();ctx.shadowColor='transparent';ctx.shadowOffsetY=0;ctx.shadowBlur=0;
  ctx.fillStyle=accent+'88';ctx.save();ctx.translate(550,509);ctx.rotate(-.04);ctx.fillRect(-110,-21,220,42);ctx.restore();
  lettering(months[m-1],540,735,'italic bold 148px Georgia,serif','#2c4434',850);
  lettering(y+'   /   '+(title||'우리 달력'),540,818,'600 40px sans-serif','#535946',840);
  ctx.fillStyle='#adb3a0';ctx.fillRect(124,860,832,2);
  const first=new Date(y,m-1,1).getDay(),days=new Date(y,m,0).getDate(),notes=[];
  for(let i=0;i<7;i++)lettering(['일','월','화','수','목','금','토'][i],150+i*130,938,'600 36px sans-serif',i===0?'#a73732':'#626858',108);
  for(let d=1;d<=days;d++){
    const idx=first+d-1,col=idx%7,x=150+col*130,cy=1048+Math.floor(idx/7)*107,k=dateKey(y,m,d);
    const kr=KR[k],jp=JP[k],entries=ann.filter(a=>a.date===k);
    if(kr||jp||entries.length){
      ctx.fillStyle=entries.length?'#f5c3ba':kr?'#f8d8aa':'#ccdfeb';ctx.beginPath();
      if(style==='circle'){ctx.arc(x,cy-16,39,0,Math.PI*2);ctx.fill()}
      if(style==='tape'){ctx.save();ctx.translate(x,cy-16);ctx.rotate(-.09);ctx.fillRect(-48,-29,96,58);ctx.restore()}
      if(style==='dot'){ctx.arc(x+32,cy-35,8,0,Math.PI*2);ctx.fill()}
      lettering([kr?'한':'',jp?'일':'',entries.length?'♥':''].filter(Boolean).join('·'),x,cy+33,'600 22px sans-serif','#6b4b47',112);
      entries.forEach(a=>notes.push(d+'일  '+a.text));
    }
    lettering(String(d),x,cy,'bold 51px Georgia,serif',kr||col===0?'#aa4339':col===6?'#486685':'#293d30',110);
  }
  shapes.forEach((piece,i)=>paintPiece(piece,i===selected));
  ctx.textAlign='center';
  const holidayNotes=[];
  for(let day=1;day<=days;day++){
    const key=dateKey(y,m,day);
    if(KR[key])holidayNotes.push(day+' '+KR[key]);
    if(JP[key])holidayNotes.push(day+' '+JP[key]);
  }
  if(holidayNotes.length){
    const split=Math.ceil(holidayNotes.length/2);
    [holidayNotes.slice(0,split),holidayNotes.slice(split)].forEach((part,i)=>{
      if(part.length)lettering(part.join('  ·  '),540,1705+44*i,'500 27px sans-serif','#3b493a',660);
    });
  }
  if(notes.length)lettering(notes.slice(0,3).join('   ·   ')+(notes.length>3?'  +'+(notes.length-3):''),540,1831,'600 32px sans-serif','#2c4434',910);
  lettering('PAPER CALENDAR CLUB    ✳    '+y+' — '+pad(m),540,1887,'600 22px sans-serif','#505c49',890);
}
function studio() {
  const $=id=>document.getElementById(id), cv=$('cv'),draftKey='paper-calendar-draft-v1';
  let state=initial(),sel=-1,ink=palette[0],drag=null,blobUrl='',file=null;
  const history=[];
  const tell=msg=>{$('status').textContent=msg};
  function checkpoint(){history.push(JSON.stringify(state));if(history.length>32)history.shift()}
  function edit(fn){checkpoint();fn();refresh()}
  function changeMonth(y,m){state.y=y;state.m=m}
  async function fromLink(hash){
    if(hash.length>150000)throw Error();
    const zipped=hash.startsWith('z.'),code=zipped?hash.slice(2):hash;
    const bytes=Uint8Array.from(atob(code.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
    if(!zipped)return restore(new TextDecoder().decode(bytes));
    const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
    let length=0,chunks=[];
    while(true){const {value,done}=await reader.read();if(done)break;length+=value.length;if(length>120000){await reader.cancel();throw Error()}chunks.push(value)}
    return restore(await new Blob(chunks).text());
  }
  function group(id,options,action,swatches=false) {
    options.forEach(([label,val])=>{
      const b=document.createElement('button');b.textContent=label;b.dataset.val=val;
      if(swatches){b.textContent='';b.className='sw';b.title=label;b.setAttribute('aria-label',label);b.style.setProperty('--swatch',val)}
      b.onclick=()=>action(val);$(id).append(b);
    });
  }
  group('bgs',bgColors.map((v,i)=>[swatchNames[i],v]),v=>edit(()=>state.bg=v),true);
  group('colors',palette.map((v,i)=>[['분홍','노랑','하늘','초록','보라','산호'][i],v]),v=>{
    ink=v;if(sel>=0)edit(()=>state.shapes[sel].c=v);else refresh();
  },true);
  group('shapes',kinds.map((v,i)=>[['푸딩','하트','별','꽃','구름','원'][i],v]),v=>{
    if(state.shapes.length>=100)return tell('한 달력에는 조각 100개까지 붙일 수 있어요.');
    edit(()=>{state.shapes.push({t:v,x:390+Math.random()*280,y:280+Math.random()*100,s:1,c:ink,r:0});sel=state.shapes.length-1});
  });
  group('styles',[['동그라미','circle'],['테이프','tape'],['점','dot']],v=>edit(()=>state.style=v));
  group('themes',Object.entries(sets).map(([k,v])=>[v.name,k]),v=>edit(()=>{
    state.theme=v;state.bg=sets[v].bg;state.shapes=pieces(v);sel=-1;tell('종이 세트를 바꿨어요. 실행 취소로 이전 조각을 되돌릴 수 있어요.');
  }));
  [...$('themes').children].forEach(b=>{const s=document.createElement('span');s.className='sample';sets[b.dataset.val].inks.forEach((c,i)=>s.style.setProperty('--'+['a','b','c'][i],c));b.prepend(s)});
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('[data-tab]').forEach(n=>{const active=n===b;n.setAttribute('aria-pressed',active);$(n.dataset.tab).hidden=!active});
  });
  for(let y=2026;y<=2027;y++)for(let m=1;m<=12;m++)$('ym').add(new Option(y+'년 '+m+'월',y+'-'+m));
  $('ym').onchange=()=>edit(()=>changeMonth(...$('ym').value.split('-').map(Number)));
  for(const [id,delta] of [['prev',-1],['next',1]])$(id).onclick=()=>{const d=new Date(state.y,state.m-1+delta,1);edit(()=>changeMonth(d.getFullYear(),d.getMonth()+1))};
  $('title').onfocus=checkpoint;$('title').oninput=e=>{state.title=e.target.value;refresh()};
  $('annAdd').onclick=()=>{
    const date=$('annDate').value,text=$('annText').value.trim();
    if(!date||!text||!$('annDate').validity.valid)return tell('2026~2027년 날짜와 기념일 이름을 넣어 주세요.');
    if(state.ann.length>=80)return tell('기념일은 80개까지 담을 수 있어요.');
    edit(()=>{state.ann.push({date,text});changeMonth(...date.split('-').slice(0,2).map(Number));$('annText').value='';tell('기념일을 붙였어요.')});
  };
  $('undo').onclick=()=>{if(history.length){state=restore(history.pop());sel=-1;refresh();tell('이전 모습으로 되돌렸어요.')}};
  for(const [id,fn] of Object.entries({rotate:p=>p.r=((p.r||0)+15)%360,bigger:p=>p.s=clamp(p.s+.15,.4,2.6),smaller:p=>p.s=clamp(p.s-.15,.4,2.6),del:()=>{state.shapes.splice(sel,1);sel=-1}}))$(id).onclick=()=>{if(sel>=0)edit(()=>fn(state.shapes[sel]))};
  const proof=cv.closest('.proof');
  function expand(on){
    proof.classList.toggle('expanded',on);document.body.classList.toggle('zoomed',on);
    $('expand').textContent=on?'작게 보기':'크게 보기';$('expand').setAttribute('aria-expanded',on);
    document.querySelector('header').inert=on;document.querySelector('.editor').inert=on;
  }
  $('expand').onclick=()=>expand(!proof.classList.contains('expanded'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&proof.classList.contains('expanded'))expand(false)});
  function point(e){const b=cv.getBoundingClientRect();return [(e.clientX-b.left)*1080/b.width,(e.clientY-b.top)*1920/b.height]}
  cv.onpointerdown=e=>{
    if(drag)return;
    const [x,y]=point(e);sel=state.shapes.findLastIndex(p=>Math.hypot(p.x-x,p.y-y)<115*p.s);
    if(sel>=0){const p=state.shapes[sel];drag={id:e.pointerId,dx:x-p.x,dy:y-p.y,moved:false};cv.setPointerCapture(e.pointerId)}
    refresh();
  };
  cv.onpointermove=e=>{if(drag?.id!==e.pointerId)return;if(!drag.moved){checkpoint();drag.moved=true}const [x,y]=point(e),p=state.shapes[sel];p.x=clamp(x-drag.dx,0,1080);p.y=clamp(y-drag.dy,0,1920);paint(cv,state,sel)};
  cv.onlostpointercapture=cv.onpointercancel=cv.onpointerup=e=>{if(drag?.id===e.pointerId){drag=null;refresh()}};
  function refresh(){
    paint(cv,state,sel);
    $('ym').value=state.y+'-'+state.m;$('title').value=state.title;
    $('edition').textContent=months[state.m-1]+' Edition';
    $('prev').disabled=state.y===2026&&state.m===1;$('next').disabled=state.y===2027&&state.m===12;
    for(const id of ['del','bigger','smaller','rotate'])$(id).disabled=sel<0;
    $('undo').disabled=!history.length;
    for(const [id,val] of [['themes',state.theme],['styles',state.style],['colors',state.shapes[sel]?.c||ink],['bgs',state.bg]])for(const b of $(id).children)b.setAttribute('aria-pressed',b.dataset.val===val);
    $('annList').replaceChildren();
    state.ann.forEach((a,i)=>{const b=document.createElement('button');b.textContent=a.date.slice(5)+' '+a.text+' ×';b.onclick=()=>edit(()=>state.ann.splice(i,1));$('annList').append(b)});
    const list=[];for(let d=1;d<=31;d++){const k=dateKey(state.y,state.m,d);if(KR[k])list.push(d+'일 한국 '+KR[k]);if(JP[k])list.push(d+'일 일본 '+JP[k])}
    $('holidays').textContent=list.join(' · ')||'이번 달에는 등록된 휴일이 없어요.';
    try{localStorage.setItem(draftKey,JSON.stringify(state))}catch{}
  }
  $('shareBtn').onclick=async()=>{
    const raw=JSON.stringify(state);let bytes=new TextEncoder().encode(raw),prefix='';
    if(typeof CompressionStream==='function'&&typeof DecompressionStream==='function'){
      try{bytes=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());prefix='z.'}catch{}
    }
    const link=new URL(location.href);link.hash=prefix+btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
    try{await navigator.clipboard.writeText(link.href);tell('링크를 복사했어요. 친구 DM이나 스토리 링크 스티커에 붙여 주세요.')}
    catch{prompt('이 링크를 복사해 친구에게 건네세요.',link.href)}
  };
  $('exportBtn').onclick=()=>{
    const output=document.createElement('canvas');output.width=1080;output.height=1920;paint(output,state);
    const name='paper-calendar-'+state.y+'-'+pad(state.m)+'.png';
    output.toBlob(blob=>{
      if(!blob)return tell('이미지를 만들지 못했어요. 다시 눌러 주세요.');
      if(blobUrl)URL.revokeObjectURL(blobUrl);
      blobUrl=URL.createObjectURL(blob);$('result').src=blobUrl;$('download').href=blobUrl;$('download').download=name;
      file=typeof File==='function'?new File([blob],name,{type:'image/png'}):null;
      $('sendFile').hidden=!(file&&navigator.canShare?.({files:[file]}));$('out').showModal();
    },'image/png');
  };
  $('sendFile').onclick=async()=>{try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')alert('PNG 다운로드를 눌러 저장해 주세요.')}};
  async function start(){
    let saved;try{saved=localStorage.getItem(draftKey);if(saved)state=restore(saved)}catch{}
    if(location.hash.length>1){try{state=await fromLink(location.hash.slice(1));history.length=0;window.history.replaceState(null,'',location.pathname+location.search);tell('친구가 건넨 달력이에요. 내 조각을 붙여 보세요.')}catch{tell('공유 링크를 읽지 못했어요. 친구에게 다시 건네 달라고 해주세요.')}}
    refresh();$('workspace').inert=false;
  }
  start();
}
if(typeof document!=='undefined')studio();
