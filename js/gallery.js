{
const SECONDS=6; // time for each product while playing
const FIELD={Turning:'linear-gradient(135deg,#0f6fc2,#063e73)',Milling:'linear-gradient(135deg,#14807a,#07403f)','Solid carbide':'linear-gradient(135deg,#5b6975,#26323c)'};
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const PLAY=icon('<path d="M7 4l13 8-13 8z" fill="currentColor"/>'),PAUSE=icon('<path d="M8 5v14M16 5v14"/>');
const WA=`<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 2.4a10.6 10.6 0 1 1-5.6 19.6l-.5-.3-3.5.9.9-3.4-.3-.5A10.6 10.6 0 0 1 16 5.400z"/><path fill="#fff" d="M11.700 9.500c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.400-1.400 1.300-1.400 3.200s1.400 3.700 1.600 4c.2.200 2.700 4.300 6.700 5.900 3.300 1.300 4 1 4.700 1 .7-.1 2.300-.9 2.600-1.900.3-.9.3-1.700.2-1.900-.1-.2-.4-.3-.8-.5l-2.700-1.300c-.4-.1-.6-.2-.9.200l-1.200 1.500c-.2.300-.5.300-.8.100-.4-.2-1.700-.6-3.200-2-1.200-1-2-2.300-2.200-2.700-.2-.4 0-.6.200-.8l.6-.7.4-.7c.1-.2 0-.5 0-.7z"/></svg>`;
const HI={T:'तिकोना',C:'अस्सी डिग्री वाला',W:'छह किनारों वाला',D:'हीरे के आकार का',S:'चौकोर',V:'पतला, हीरे के आकार का'};
const EN={T:'Triangle',C:'80 degree diamond',W:'Six sided',D:'Diamond shaped',S:'Square',V:'Thin diamond shaped'};
const TALK={mill:['Solid carbide end mill, for milling slots.','सॉलिड कार्बाइड एंड मिल। मिलिंग के लिए।'],drill:['Solid carbide drill, for making holes.','सॉलिड कार्बाइड ड्रिल। छेद करने के लिए।'],burr:['Rotary burr, for grinding and cleaning metal.','रोटरी बर। धातु को घिसने और साफ़ करने के लिए।'],rod:['Carbide rod, for making cutting tools.','कार्बाइड रॉड। कटिंग टूल बनाने के लिए।']};
const label=f=>f.tool?{mill:'End mill',drill:'Drill',burr:'Burr',rod:'Rod'}[f.tool]:f.id;
const words=(f,hi)=>f.tool?TALK[f.tool][hi?1:0]:hi?`${f.id.split('').join(' ')}। ${HI[f.shape]} कार्बाइड इन्सर्ट। ${f.group==='Turning'?'लेथ मशीन पर टर्निंग के लिए':'मिलिंग मशीन के लिए'}।`:`${f.id.split('').join(' ')}. ${EN[f.shape]} carbide insert, for ${f.group==='Turning'?'turning on a lathe':'a milling machine'}.`;

let kind='',list=FAMILIES,at=0,code='',qty=10,timer=0,lang='hi';
try{lang=localStorage.getItem('voice')||'hi'}catch{}
const V=$('view');

function wall(){
  const kinds=[['','All',FAMILIES[0]],['Turning','Turning',FAMILIES[0]],['Milling','Milling',FAMILIES.find(f=>f.group==='Milling')],['Solid carbide','Solid tools',FAMILIES.find(f=>f.tool==='drill')]];
  const all=`<svg viewBox="0 0 320 220" aria-hidden="true"><rect width="320" height="220" fill="#eef2f5"/>${[FAMILIES[0],FAMILIES[1],FAMILIES.find(f=>f.id==='SPKN')||FAMILIES[4],FAMILIES.find(f=>f.id==='WNMG')||FAMILIES[2]].map((f,i)=>insert(f.shape,f.group==='Turning').replace('<svg ',`<svg x="${55+(i%2)*110}" y="${8+(i>1)*104}" width="100" height="100" `)).join('')}</svg>`;
  $('kinds').innerHTML=kinds.map(([v,l,f])=>`<button data-k="${v}" aria-pressed="${v===kind}">${v?use(f):all}<span>${l}</span></button>`).join('')+`<button class="play" id="play">${PLAY}<span>Play all</span></button>`;
  list=FAMILIES.filter(f=>!kind||f.group===kind);
  $('wall').innerHTML=list.map((f,i)=>`<button data-i="${i}" style="--f:${FIELD[f.group]}" aria-label="${esc(f.title)}"><span class="big">${picture(f)}</span><b>${esc(label(f))}</b>${use(f)}</button>`).join('');
}
// outline drawn to scale, so bigger inserts look bigger
function outline(f,c){
  const d=decode(c); if(!d||!d.ic) return '';
  const P=points(f.shape),e=a=>Math.max(...a)-Math.min(...a),mm=Math.max(e(P.map(p=>p[0])),e(P.map(p=>p[1])))*d.ic/2,px=Math.round(mm*2.1*200/150);
  return insert(f.shape,false,true).replace('<svg ',`<svg width="${px}" height="${px}" `).replace(/<text.*?<\/text>/,'').replace(/<path d="M[\d.]+ [\d.]+H[\d.]+" stroke="#c8202f".*?\/>/,'').replace(/ role="img" aria-label="[^"]*"/,' aria-hidden="true"');
}
function draw(){
  const f=list[at]; if(!f.codes.includes(code)) code=f.codes[0];
  V.style.setProperty('--f',FIELD[f.group]);V.classList.toggle('auto',!!timer);
  V.innerHTML=`<button class="rnd close" data-a="close" aria-label="Close">${icon('<path d="M5 5l14 14M19 5L5 19"/>')}</button><div class="lay"><div class="big" id="v-big">${picture(f)}
  <button class="rnd pp" data-a="play" aria-label="${timer?'Pause':'Play all'}">${timer?PAUSE:PLAY}</button><button class="rnd prev" data-a="prev" aria-label="Previous product">${icon('<path d="M15 4l-8 8 8 8"/>')}</button><button class="rnd next" data-a="next" aria-label="Next product">${icon('<path d="M9 4l8 8-8 8"/>')}</button><div class="num">${at+1} / ${list.length}</div></div>
  <div class="side"><div class="head"><h2 id="v-name">${esc(label(f))}</h2><button class="lang" data-a="lang" aria-label="Voice language">${lang==='hi'?'हिंदी':'ENG'}</button><button class="rnd" data-a="talk" aria-label="Listen">${icon('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/>')}</button></div>${use(f,true)}
  ${f.tool?'':`<div class="scale">${f.codes.map(c=>`<button data-c="${c}" aria-pressed="${c===code}" aria-label="${c}">${outline(f,c)}${c.split(' ')[1]}</button>`).join('')}</div>`}
  <div class="order"><button class="rnd" data-a="less" aria-label="Fewer">−</button><output id="v-qty">${qty}</output><button class="rnd" data-a="more" aria-label="More">+</button><button class="wa" data-a="send" aria-label="Ask price on WhatsApp">${WA}Price?</button></div></div></div>`;
}
function talk(){
  if(!('speechSynthesis' in window)) return;
  const vs=speechSynthesis.getVoices(),hi=lang==='hi'&&vs.some(v=>/^hi/i.test(v.lang)),u=new SpeechSynthesisUtterance(words(list[at],hi));
  u.lang=hi?'hi-IN':'en-IN';const v=vs.find(v=>v.lang.toLowerCase().startsWith(hi?'hi':'en-in'));if(v)u.voice=v;u.rate=.9;
  speechSynthesis.cancel();speechSynthesis.speak(u);
}
const hush=()=>{if('speechSynthesis' in window)speechSynthesis.cancel();};
const stop=()=>{clearInterval(timer);timer=0;};
const go=n=>{at=(at+n+list.length)%list.length;hush();draw();V.scrollTop=0;};
const start=()=>{stop();timer=setInterval(()=>go(1),SECONDS*1000);};
function open(i,play){at=i;if(play)start();draw();if(!V.open)V.showModal();document.body.style.overflow='hidden';}
function send(){
  const f=list[at],what=f.tool?f.title:code,link=location.protocol==='https:'?`\nPicture: ${location.origin+location.pathname}?p=${f.id}`:'';
  window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Price request for ${SITE.name}\n- ${what}: ${qty} pcs${link}`)}`,'_blank','noopener');
}
const act={close:()=>V.close(),prev:()=>{stop();go(-1)},next:()=>{stop();go(1)},play:()=>{timer?stop():start();draw();},talk,send,
  lang:()=>{lang=lang==='hi'?'en':'hi';try{localStorage.setItem('voice',lang)}catch{}draw();talk();},
  less:()=>{qty=Math.max(1,qty>10?qty-10:qty-1);$('v-qty').textContent=qty;},more:()=>{qty=qty<10?qty+1:qty+10;$('v-qty').textContent=qty;}};
V.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c){code=b.dataset.c;draw();V.querySelector(`[data-c="${code}"]`).focus();}else{const a=b.dataset.a;act[a]();if(V.open){const n=V.querySelector(`[data-a="${a}"]`);if(n)n.focus();}}};
V.onclose=()=>{stop();hush();document.body.style.overflow='';const b=document.querySelector(`#wall [data-i="${at}"]`);if(b)b.focus();};
V.onkeydown=e=>{if(e.key==='ArrowRight')act.next();if(e.key==='ArrowLeft')act.prev();};
let x0=null;V.addEventListener('pointerdown',e=>{x0=e.target.closest('#v-big')&&!e.target.closest('button')?e.clientX:null;});
V.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>50)act[d<0?'next':'prev']();});
V.addEventListener('dragstart',e=>e.preventDefault());
$('kinds').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='play')return open(0,true);kind=b.dataset.k;wall();document.querySelector(`[data-k="${kind}"]`).focus();};
$('wall').onclick=e=>{const b=e.target.closest('button');if(b)open(+b.dataset.i);};
document.querySelectorAll('[data-name]').forEach(e=>e.textContent=SITE.name);
$('contact').textContent=[SITE.address,SITE.phone,SITE.email,SITE.gst&&'GST '+SITE.gst].filter(Boolean).join(' | ');
wall();
const p=FAMILIES.findIndex(f=>f.id===new URLSearchParams(location.search).get('p'));if(p>=0)open(p);
}
