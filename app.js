{
// 重點色：[淺色模式, 深色模式]
const LOOK={bio:['#1f5a66','#8cc6cf'],sense:['#9a3a26','#f0a088'],cog:['#7a4a1c','#e6b77f'],learn:['#7a5410','#e8c069'],dev:['#2a5f70','#93c8d6'],soc:['#a03324','#f2a08c'],pers:['#96352a','#f0a092'],clin:['#2e6464','#94cdc6'],couns:['#93402a','#efa98d'],org:['#28566a','#92c3d6']};
// 門縫要露出的焦點；由 art-src/cut.py 印出
const OFF={bio:[0.0,0.036,0.0,0.246,0.0,0.0],sense:[0.0,0.0,0.246,0.0,0.0,-0.197],cog:[0.0,0.0,-0.197,0.0,0.167,0.0],learn:[-0.042,0.0,0.0,-0.224,0.154,0.233],dev:[-0.052,-0.224,0.0,0.0,0.0,0.259],soc:[0.0,0.0,-0.197,0.207,0.0,0.0],pers:[0.0,0.0,0.0,-0.263,0.0,0.272],clin:[0.0,-0.105,0.22,0.0,-0.145,0.0],couns:[0.0,0.0,0.0,0.0,0.0,0.286],org:[0.0,0.0,0.0,0.0,0.259,0.0]};
const $=s=>document.querySelector(s),M=$('#main'),Q=$('#q');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// 標題只在詞和詞之間換行
const SG=window.Intl?.Segmenter&&new Intl.Segmenter('zh-Hant',{granularity:'word'}),wrap=s=>{if(!SG)return esc(s);let o='';for(const x of SG.segment(s))o+=(o&&x.isWordLike&&!/[「『（《]$/.test(o)?'<wbr>':'')+esc(x.segment);return`<span class="kw">${o}</span>`};
const ALL=[];VOLS.forEach((v,vi)=>{v.vi=vi;v.items=[];v.c.forEach((c,ci)=>c.i.forEach(o=>{o.v=v;o.ci=ci;o.no=v.items.length+1;o.id=v.id+'-'+o.no;v.items.push(o);ALL.push(o)}))});
const store={get(k,d){try{return JSON.parse(localStorage.getItem('psy10-'+k))??d}catch{return d}},set(k,x){try{localStorage.setItem('psy10-'+k,JSON.stringify(x))}catch{}}};
const read=new Set(store.get('read',[]));
const ink=v=>`--c:${LOOK[v.id][0]};--cd:${LOOK[v.id][1]}`;
// 條目頁橫幅要對準的位置（每章 x%）
const AT={bio:[89,67,100,47,16],sense:[50,100,17,55,0],cog:[32,0,61,99,79],learn:[30,35,0,98,100],dev:[0,19,34,56,100],soc:[50,0,100,66,32],pers:[32,27,0,54,100],clin:[6,100,85,3,49],couns:[47,44,24,85,100],org:[83,40,24,100,38]};
const pic=(v,n)=>`img/${v.id}${n==null?'':'-'+n}.webp`;
const title=s=>document.title=s?s+'｜心理學十間房':'心理學十間房';

// 每科門上的一個問題
const ASK={bio:'睡不夠，身體會怎樣？',sense:'你看到的，有多少是大腦拼的？',cog:'記憶為什麼會記錯？',learn:'怎樣讀書才記得住？',dev:'還不會說話的寶寶，懂多少？',soc:'大家都選錯，你敢說對嗎？',pers:'長大以後，性格還會變嗎？',clin:'擔心到什麼程度，該找人幫忙？',couns:'找諮商師談，真的有用嗎？',org:'面試選得出對的人嗎？'};

// 拉門：一排只開一扇。d={n 名稱, src 圖, off 焦點, c 色, body 開門後的內容, cls}
const doors=(list,open,cls)=>`<div class="doors ${cls}">${list.map((d,i)=>`<section class="door ${d.cls||''}${i===open?' open':''}" style="${d.c?`--c:${d.c};`:''}--off:${d.off||0}"><h2><button type="button" aria-expanded="${i===open}" aria-controls="d${i}">${d.src?`<img src="${d.src}" alt="">`:''}<span${d.n.length>8?' class="long"':''}>${d.n}</span></button></h2><div class="in" id="d${i}"><div class="sheet">${d.src?`<div class="pic"><img src="${d.src}" alt=""></div>`:''}<div class="txt">${d.body}</div></div></div></section>`).join('')}</div>`;
const slide=()=>{const box=$('.doors'),all=[...box.children];let t;
const open=d=>{clearTimeout(t);if(d.classList.contains('open'))return;all.forEach(x=>{const y=x===d;x.classList.toggle('open',y);x.querySelector('button').setAttribute('aria-expanded',y)});if(innerWidth<=800)t=setTimeout(()=>{if(d.getBoundingClientRect().top<0)d.scrollIntoView({behavior:'smooth'})},580)};
all.forEach(d=>{d.querySelector('button').addEventListener('click',()=>open(d));
d.addEventListener('pointerenter',e=>{clearTimeout(t);if(e.pointerType==='mouse'&&innerWidth>800)t=setTimeout(open,90,d)})});
box.addEventListener('pointerleave',()=>clearTimeout(t))};

function home(){title();const last=ALL.find(o=>o.id===store.get('last'));
M.innerHTML=doors([{n:'十個房間',src:'img/head.webp',cls:'cover',c:'#142f3a',body:`<h1>你的腦袋裡有十個房間</h1><p class="ask">拉開一扇門看看</p>${last?`<a class="go" href="#${last.id}">接著上次看</a>`:''}`},
...VOLS.map(v=>({n:v.n,src:pic(v,0),off:OFF[v.id][0],c:LOOK[v.id][0],body:`<p class="nm">${v.n}</p><p class="ask">${wrap(ASK[v.id])}</p><a class="enter" href="#${v.id}">進去看</a>`}))],0,'big');slide()}

function vol(v){title(v.n);const last=v.items.find(o=>o.id===store.get('last'));
const next=c=>c.i.find(o=>!read.has(o.id))||c.i[0];
M.innerHTML=`<header class="name"><h1>${v.n}</h1></header>`+doors(v.c.map((c,i)=>{const o=next(c);return{n:esc(c.n),src:pic(v,i+1),off:OFF[v.id][i+1],c:LOOK[v.id][0],body:`<p class="nm">${esc(c.n)}</p><p class="ask">${wrap(o.t)}</p><a class="enter" href="#${o.id}">看這一條</a>`}}),last?last.ci:0,'five');slide()}

// 畫好專屬插畫的條目；其他先用該章的圖
const ART={bio:50,sense:50,cog:50,learn:50,dev:50,soc:50,pers:50,clin:50,couns:50,org:50};/* 每科已有專屬插畫的條數（從第 1 條算起） */
// 長說明拆成一小段一小段，每段約兩句
const beats=s=>{const p=[];for(const x of s.match(/[^。？！]+[。？！」]*/g)){const l=p.length-1;l>=0&&(p[l]+x).length<=62?p[l]+=x:p.push(x)}return p.map(x=>`<p>${esc(x)}</p>`).join('')};
function item(o){title(o.t);const v=o.v,c=v.c[o.ci],p=v.items[o.no-2],n=v.items[o.no];read.add(o.id);store.set('read',[...read]);store.set('last',o.id);
const own=+o.id.split('-')[1]<=(ART[o.id.split('-')[0]]||0),A=own?`img/t/${o.id}a.webp`:pic(v,o.ci+1),B=own?`img/t/${o.id}b.webp`:'';
M.innerHTML=`<div class="room" style="${ink(v)};--room:url(${pic(v)});--x:${AT[v.id][o.ci]}%"><article class="book">
<div class="where"><a class="up" href="#${v.id}">回${v.n}</a><button type="button" id="list">換一條 ${o.no-o.ci*10}/10</button></div>
<section class="open1"><div><h1>${wrap(o.t)}</h1><p class="ans">${esc(o.a)}</p></div><img src="${A}" width="1232" height="652" alt=""></section>
<section class="why"><h2>怎麼回事</h2><div>${beats(o.b)}</div></section>
<section class="life${B?'':' solo'}">${B?`<img src="${B}" width="1232" height="652" alt="" loading="lazy">`:''}<div><h2>換個例子想</h2><p>${esc(o.e)}</p></div></section>
${o.m?`<section class="why"><h2>再多知道一點</h2><div>${beats(o.m)}</div></section>`:''}
${o.n?`<section class="care"><h2>要小心</h2><p>${esc(o.n)}</p></section>`:''}
<details><summary>出處</summary><p>${esc(o.k)}</p>${o.r.map(r=>`<p class="src"><a href="${esc(r[1])}" target="_blank" rel="noopener">${esc(r[0])}</a></p>`).join('')}</details>
<nav class="pn" aria-label="前後條">${p?`<a class="prev" href="#${p.id}">上一條</a>`:''}${n?`<a class="enter" href="#${n.id}">下一條</a>`:`<a class="enter" href="#${v.id}">回${v.n}</a>`}</nav></article>
<dialog class="drawer" aria-label="${esc(c.n)}"><h2>${esc(c.n)}</h2><ol>${c.i.map((x,i)=>`<li><a href="#${x.id}"${x===o?' aria-current="page"':''}><span class="num">${i+1}</span><span>${esc(x.t)}</span></a></li>`).join('')}</ol><button type="button" id="shut">關上</button></dialog></div>`;
const D=$('.drawer');$('#list').addEventListener('click',()=>D.showModal());$('#shut').addEventListener('click',()=>D.close());D.addEventListener('click',e=>{if(e.target===D)D.close()})}

let show=20;
function search(q){title('搜尋');const w=q.toLowerCase().split(/\s+/).filter(Boolean);
const hit=ALL.map(o=>{let s=0;for(const x of w){const a=o.t.toLowerCase().includes(x)?6:o.k.toLowerCase().includes(x)?5:o.a.toLowerCase().includes(x)?3:(o.b+o.e+(o.n||'')+o.v.n).toLowerCase().includes(x)?1:0;if(!a)return[0];s+=a}return[s,o]}).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
M.innerHTML=`<section class="plain wide"><h1>${hit.length?`「${esc(q)}」有 ${hit.length} 條`:`找不到「${esc(q)}」`}</h1>${hit.length?'':'<p>換短一點的詞試試，例如「睡眠」「從眾」。</p>'}<ol class="res">${hit.slice(0,show).map(o=>`<li><a href="#${o.id}"><img src="${pic(o.v,o.ci+1)}" width="1140" height="645" alt="" loading="lazy"><span><small>${o.v.n}</small><b>${esc(o.t)}</b><small>${esc(o.a)}</small></span></a></li>`).join('')}</ol>${hit.length>show?'<button class="more" id="more">再列 20 條</button>':''}</section>`;
$('#more')?.addEventListener('click',()=>{const k=show;show+=20;search(q);M.querySelectorAll('.res a')[k]?.focus()})}

function about(){title('內容怎麼查證');M.innerHTML=`<section class="plain wide"><h1>內容怎麼查證</h1><ol class="how"><li>每一條都先找到文獻或官方資料，讀過摘要或內文才寫。有些老論文查不到摘要，內容是依後來論文的描述寫的。</li><li>期刊論文的作者、年份、篇名直接取自 Crossref 登錄資料，點出處會連到原文頁。</li><li>重複實驗結果不一致、只有相關、只做過動物研究的，寫在「要小心」那一段。</li><li>文字由 AI 協助撰寫並對照文獻檢查，沒有經過心理學者逐條審訂；插畫由 AI 繪製。</li></ol><p>查證日期：2026 年 12 月 27 日。</p></section>`}

const route=first=>{let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch{}
if(h==='main'||h==='skip')return;
if(h==='random'){location.replace('#'+ALL[Math.floor(Math.random()*ALL.length)].id);return}
const v=VOLS.find(x=>x.id===h),o=ALL.find(x=>x.id===h);
if(h.startsWith('q/')){const q=h.slice(2);if(Q.value.trim()!==q)Q.value=q;show=20;search(q);scrollTo(0,0);return}
Q.value='';o?item(o):v?vol(v):h==='about'?about():home();
if(first!==true){scrollTo(0,0);M.focus({preventScroll:true})}};
let t;const go=()=>{clearTimeout(t);const q=Q.value.trim();if(!q){if(location.hash.startsWith('#q/'))location.hash='';return}const h='#q/'+encodeURIComponent(q);location.hash.startsWith('#q/')?(history.replaceState(null,'',h),route()):location.hash=h};
Q.addEventListener('input',e=>{if(!e.isComposing){clearTimeout(t);t=setTimeout(go,220)}});Q.addEventListener('compositionend',()=>{clearTimeout(t);t=setTimeout(go,220)});
$('#sf').addEventListener('submit',e=>{e.preventDefault();go()});
$('#skip').addEventListener('click',e=>{e.preventDefault();M.focus()});
addEventListener('keydown',e=>{if(e.target===Q||$('.drawer[open]')||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;const o=ALL.find(x=>'#'+x.id===location.hash);if(!o)return;const n=o.v.items[o.no-1+(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:NaN)];if(n)location.hash=n.id});
addEventListener('hashchange',route);route(true);
}
