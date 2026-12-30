const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let uid = 0;

// ---------- ISO insert code reader ----------
const SHAPE={T:'Triangle, 60°',C:'Rhombic, 80°',D:'Rhombic, 55°',V:'Rhombic, 35°',S:'Square, 90°',W:'Trigon, 80°'};
const CLEAR={N:0,A:3,B:5,C:7,P:11,D:15,E:20,F:25,G:30};
const TYPE={G:'Hole, chip breaker on both sides',M:'Hole, chip breaker on one side',A:'Hole, no chip breaker',N:'No hole, no chip breaker',R:'No hole, chip breaker on one side',T:'Countersunk hole, chip breaker on one side',W:'Countersunk hole, no chip breaker'};
const IC={T:{11:6.35,16:9.525,22:12.7,27:15.875},C:{'06':6.35,'09':9.525,12:12.7,16:15.875,19:19.05},D:{'07':6.35,11:9.525,15:12.7},V:{11:6.35,16:9.525,22:12.7},S:{'09':9.525,12:12.7,15:15.875,19:19.05},W:{'06':9.525,'08':12.7}};
const THICK={'02':2.38,'T3':3.97,'03':3.18,'04':4.76,'05':5.56,'06':6.35};
const RAD={'02':0.2,'04':0.4,'08':0.8,12:1.2,16:1.6};
function decode(raw){
  const m=/^([TCDVSW])([NABCPDEFG])([A-Z])([GMANRTW])(\d\d)(\d\d|T3)(\d\d|[A-Z]{2}[A-Z]?)?/.exec(String(raw).toUpperCase().replace(/[\s-]/g,''));
  if(!m) return null;
  const mm=v=>v===undefined?'Check catalogue':v+' mm';
  const d={shape:m[1],type:m[4],ic:(IC[m[1]]||{})[m[5]],rows:[[m[1],'Shape',SHAPE[m[1]]],[m[2],'Clearance angle',CLEAR[m[2]]+'°'],[m[3],'Tolerance class',m[3]],[m[4],'Hole and chip breaker',TYPE[m[4]]],[m[5],'Inscribed circle',mm((IC[m[1]]||{})[m[5]])],[m[6],'Thickness',mm(THICK[m[6]])]]};
  if(d.ic){
    const f={T:1.732,S:1,C:1/Math.sin(80*Math.PI/180),D:1/Math.sin(55*Math.PI/180),V:1/Math.sin(35*Math.PI/180),W:.684}[m[1]];
    d.rows.push(['','Cutting edge length','about '+(d.ic*f).toFixed(1)+' mm']);
    const h={9.525:3.81,12.7:5.16,15.875:6.35,19.05:7.94}[d.ic];
    if(m[2]==='N'&&m[4]==='G'&&h) d.rows.push(['','Hole diameter',h+' mm']);
  }
  if(m[7]) d.rows.push(/\d/.test(m[7])?[m[7],'Corner radius',mm(RAD[m[7]])]:[m[7],'Corner and cutting direction','Flat corner facet'+(m[7][2]==='R'?', right hand':m[7][2]==='L'?', left hand':'')]);
  return d;
}

// ---------- original drawings ----------
function points(s){
  const p=(r,a)=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)];
  if(s==='T') return [-90,30,150].map(a=>p(2,a));
  if(s==='S') return [45,135,225,315].map(a=>p(1.414,a));
  if(s==='W') return [0,1,2,3,4,5].map(i=>p(i%2?1.0154:1.5557,-90+i*60));
  const h={C:40,D:27.5,V:17.5}[s]*Math.PI/180;
  return [p(1/Math.sin(h),-25),p(1/Math.cos(h),65),p(1/Math.sin(h),155),p(1/Math.cos(h),245)];
}
function insert(s,hole,flat,pos){ // pos: tapered sides and countersunk hole
  const P=points(s), xs=P.map(p=>p[0]), ys=P.map(p=>p[1]), mid=a=>(Math.max(...a)+Math.min(...a))/2;
  const k=150/Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)), ox=100-mid(xs)*k, oy=94-mid(ys)*k;
  const d=f=>'M'+P.map(p=>(ox+p[0]*k*f).toFixed(1)+' '+(oy+p[1]*k*f).toFixed(1)).join('L')+'Z';
  if(flat) return `<svg viewBox="0 0 200 190" role="img" aria-label="Outline showing the inscribed circle"><path d="${d(1)}" fill="#dfe9f2" stroke="#063e73" stroke-width="3" stroke-linejoin="round"/><circle cx="${ox}" cy="${oy}" r="${k}" fill="none" stroke="#0a5ea8" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M${ox-k} ${oy}H${ox+k}" stroke="#c8202f" stroke-width="1.5"/><text x="${ox}" y="${oy-5}" text-anchor="middle" font-size="11" font-weight="700" fill="#14202b">IC</text></svg>`;
  const g='i'+(uid++), r=k*.4;
  let side=''; for(let y=16;y>0;y-=2) side+=`<path d="${d(pos?1-y*.011:1)}" transform="translate(0 ${y})"/>`;
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe59a"/><stop offset=".5" stop-color="#e7b02a"/><stop offset="1" stop-color="#b98210"/></linearGradient></defs>
  <g fill="#7d5605" stroke="#7d5605" stroke-width="12" stroke-linejoin="round">${side}</g><path d="${d(1)}" fill="url(#${g})" stroke="#edbb3c" stroke-width="12" stroke-linejoin="round"/>
  ${hole?`<path d="${d(.8)}" fill="#c9931b" stroke="#c9931b" stroke-width="7" stroke-linejoin="round"/><path d="${d(.7)}" fill="url(#${g})" stroke="#f3cd68" stroke-width="5" stroke-linejoin="round"/>${pos?`<circle cx="${ox}" cy="${oy}" r="${r*1.4}" fill="#a87a10"/><circle cx="${ox}" cy="${oy+1}" r="${r*1.22}" fill="#f6d77f"/>`:''}<circle cx="${ox}" cy="${oy}" r="${r}" fill="#6b4a05"/><circle cx="${ox}" cy="${oy+r*.13}" r="${r*.84}" fill="#1d2831"/>`:''}</svg>`;
}
function tool(t){
  const k='g'+(uid++), gold=t==='mill'||t==='drill', c=gold?['#9a6c08','#ffe08a','#dba21c','#7d5605']:['#76838e','#fbfdfe','#aab5be','#56636e'];
  const head={mill:'M10 200H70V396H10Z',drill:'M10 160H70V378L40 398L10 378Z',burr:'M4 290Q4 268 40 268Q76 268 76 290V362Q76 398 40 398Q4 398 4 362Z',rod:'M10 10H70V396H10Z'}[t];
  let f=''; const step=t==='drill'?74:62;
  if(gold) for(let y=90;y<470;y+=step) f+=`<path d="M4 ${y+58}C26 ${y+52} 54 ${y+14} 76 ${y-8}V${y+16}C56 ${y+38} 28 ${y+76} 4 ${y+84}Z" fill="#17222c" opacity=".72"/><path d="M4 ${y+58}C26 ${y+52} 54 ${y+14} 76 ${y-8}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>`;
  if(t==='burr') for(let y=200;y<470;y+=13) f+=`<path d="M0 ${y+50}L80 ${y}M0 ${y}L80 ${y+50}" stroke="#22303b" stroke-width="2.5" opacity=".6"/>`;
  const st=a=>a.map((v,i)=>`<stop offset="${[0,.3,.62,1][i]}" stop-color="${v}"/>`).join('');
  return `<svg class="tool" viewBox="0 0 80 402" aria-hidden="true"><defs><linearGradient id="s${k}">${st(['#7b8893','#fff','#b4bec6','#5a6772'])}</linearGradient><linearGradient id="h${k}">${st(c)}</linearGradient><clipPath id="c${k}"><path d="${head}"/></clipPath></defs>${t==='burr'?`<rect x="25" y="4" width="30" height="272" fill="url(#s${k})"/>`:`<path d="M14 4H66L70 10V240H10V10Z" fill="url(#s${k})"/>`}<path d="${head}" fill="url(#h${k})"/><g clip-path="url(#c${k})">${f}</g></svg>`;
}
const picture = f => f.photo ? `<img src="${f.photo}" alt="${esc(f.title)}">` : f.tool ? tool(f.tool) : insert(f.shape,f.group==='Turning',false,/^.[BCP]/.test(f.id)&&f.group==='Turning');

// ---------- what each tool does, as a picture ----------
function use(f,anim){
  const k='u'+(uid++), kind=f.tool||f.group;
  const at=(svg,x,y,w,h)=>svg.replace(/<svg (class="tool" )?/,`<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
  const defs=`<defs><linearGradient id="${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7e8b96"/><stop offset=".3" stop-color="#f7fafc"/><stop offset="1" stop-color="#5d6974"/></linearGradient><clipPath id="${k}c"><path d="M58 46H196V58H310V122H196V134H58Z"/></clipPath></defs>`;
  const block=(d)=>`<path d="${d}" fill="#a9b5bf"/>`, chips=(x,y)=>`<g class="chips" fill="none" stroke="#e2571c" stroke-width="5" stroke-linecap="round"><path d="M${x} ${y}q16 -20 30 -4"/><path d="M${x+6} ${y+12}q22 -8 30 10"/></g>`;
  let b='';
  if(kind==='Turning'){let l='';for(let y=-30;y<150;y+=22)l+=`<path d="M58 ${y+40}H310" stroke="#3c4853" stroke-width="2" opacity=".35"/>`;
    b=`<path d="M0 18H46V162H0Z" fill="#33414d"/><path d="M46 34H72V68H46ZM46 112H72V146H46Z" fill="#53626f"/><path d="M58 46H196V58H310V122H196V134H58Z" fill="url(#${k})"/><g clip-path="url(#${k}c)"><g class="spin">${l}</g></g><path d="M196 46V134" stroke="#e2571c" stroke-width="3"/><g class="feed"><path d="M196 150L226 146L262 220H214Z" fill="#2b3843"/><path d="M194 121L226 128L214 158L190 150Z" fill="#f0b92e" stroke="#7d5605" stroke-width="3" stroke-linejoin="round"/>${chips(150,152)}</g>`;}
  if(kind==='Milling') b=block('M0 150H320V220H0Z')+`<path d="M0 132H130V150H0Z" fill="#c3ccd3"/><g class="feed"><path d="M168 0H212V52H168Z" fill="url(#${k})"/><path d="M126 52H254L262 112H118Z" fill="#3d4b57"/>${[124,176,228].map(x=>`<path d="M${x} 104H${x+30}L${x+15} 134Z" fill="#f0b92e" stroke="#7d5605" stroke-width="3" stroke-linejoin="round"/>`).join('')}${chips(84,118)}</g>`;
  if(kind==='mill') b=block('M0 118H122V180H198V118H320V220H0Z')+`<path d="M122 180H198V118" fill="none" stroke="#6d7a85" stroke-width="3"/><g class="feed">${at(tool('mill'),126,-150,68,330)}${chips(200,104)}</g>`;
  if(kind==='drill') b=block('M0 96H320V220H0Z')+`<path d="M129 96H191V180L160 198L129 180Z" fill="#53626f"/><g class="down">${at(tool('drill'),130,-122,60,310)}${chips(196,84)}</g>`;
  if(kind==='burr') b=block('M0 150H150L170 118H320V220H0Z')+`<path d="M150 150L170 118" stroke="#e2571c" stroke-width="6"/><g class="feed"><g transform="rotate(38 150 120)">${at(tool('burr'),112,-150,58,290)}</g><g class="chips" stroke="#f59a1b" stroke-width="4" stroke-linecap="round"><path d="M196 104l26 -18M204 112l34 -4M190 92l12 -26"/></g></g>`;
  if(kind==='rod') b=at(tool('rod'),40,14,44,192)+`<path d="M122 98H176V78L212 110L176 142V122H122Z" fill="#e2571c"/>`+at(tool('mill'),240,14,44,192);
  return `<svg class="use${anim?' anim':''}" viewBox="0 0 320 220" aria-hidden="true">${defs}<rect width="320" height="220" fill="#eef2f5"/>${b}</svg>`;
}
