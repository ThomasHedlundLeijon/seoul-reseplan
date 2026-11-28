/* Inspirationsfilm: "En vecka i Seoul" – ca 62 s, canvas + WebAudio, kan spelas in som .webm */
(function(){
const SCENES=[
 {f:'Q31178924 ICN Terminal 2 01.jpg',k:'Dag 1',t:'Landning i Incheon',s:'Välkomna till Korea – AREX in till stan på 45 minuter',c:'*Youngjin · CC BY-SA 3.0',z:[1.0,1.12],p:[[.5,.5],[.45,.55]]},
 {f:'Seoul from Namsan.jpg',k:'Dag 1',t:'Seoul breder ut sig',s:'Tio miljoner människor, berg och Hanfloden',c:'kallerna · CC BY-SA 4.0',z:[1.15,1.0],p:[[.6,.5],[.5,.5]]},
 {f:'Seoul, Gangnam District, COEX Mall, Starfield Library.jpg',k:'Dag 2–3',t:'Kongress vid COEX',s:'AMWC, KIMES och Cosmobeauty – framtidens estetik',c:'Dr. Thomas Liptak · CC BY-SA 4.0',z:[1.0,1.14],p:[[.5,.45],[.5,.5]]},
 {f:'Gangnam-daero.jpg',k:'Dag 4',t:'Klinikbesök i Gangnam',s:'Se hur världens skönhetskliniker arbetar',c:'Christophe95 · CC BY-SA 4.0',z:[1.12,1.0],p:[[.45,.5],[.55,.5]]},
 {f:'Lotte World Tower near Cheongdam Bridge.jpg',k:'Dag 5',t:'Longevity i Cheongdam',s:'Mätning, uppföljning och medlemskap – Chaum-modellen',c:'Ox1997cow · CC BY 3.0',z:[1.0,1.1],p:[[.4,.5],[.6,.5]]},
 {f:'Myeongdong night market seoul 4.jpg',k:'Kväll',t:'K-beauty i Myeongdong',s:'Serum, SPF och ampuller – hudvårdens huvudstad',c:'Sgroey · CC BY-SA 4.0',z:[1.12,1.0],p:[[.5,.5],[.5,.45]]},
 {f:'Bongeunsa Seoul 9.jpg',k:'Paus',t:'Andrum vid Bongeunsa',s:'Ett tusenårigt tempel mitt emot mässhallen',c:'kallerna · CC BY-SA 4.0',z:[1.0,1.12],p:[[.5,.5],[.55,.45]]},
 {f:'Front view of the Imperial Throne Hall Geunjeongjeon at Gyeongbokgung Palace with blue sky in Seoul.jpg',k:'Helg',t:'Kungliga Gyeongbokgung',s:'Historia, hanbok och färger att inspireras av',c:'Basile Morin · CC BY-SA 4.0',z:[1.12,1.0],p:[[.5,.55],[.5,.5]]},
 {f:'Traditional hanok houses at golden hour in Bukchon Hanok Village in Seoul.jpg',k:'Helg',t:'Vlogg i Bukchon',s:'Gyllene timmen bland hanok-husen',c:'Basile Morin · CC BY-SA 4.0',z:[1.0,1.12],p:[[.4,.5],[.55,.5]]},
 {f:'Flowery cafe in Seongsu-dong.jpg',k:'Stil',t:'Kaféer i Seongsu',s:'Seouls kreativa kvarter – stil, mode och trender',c:'CartoonChess · CC BY-SA 4.0',z:[1.12,1.0],p:[[.5,.5],[.5,.55]]},
 {f:'Bibimbap at restaurant Korean Kitchen.jpg',k:'Smaka',t:'Koreansk mat',s:'Bibimbap, kimchi och långa middagar',c:'JIP · CC BY-SA 4.0',z:[1.0,1.15],p:[[.5,.5],[.5,.5]]},
 {f:'Banpo Bridge Moonlight Rainbow Fountain at night - 2023-08-14.jpg',k:'Kväll',t:'Regnbågsfontänen vid Hanfloden',s:'Ljusshow över Banpo-bron',c:'Wvdp · CC0',z:[1.1,1.0],p:[[.55,.5],[.45,.5]]},
 {f:'N Seoul Tower view 2.jpg',k:'Hemresa',t:'Hem med nya idéer',s:'Nya behandlingar, partners – och en publik som vill följa med',c:'kallerna · CC BY-SA 4.0',z:[1.0,1.1],p:[[.5,.5],[.5,.45]]}
];
const INTRO=3,SCN=3.9,OUTRO=4.6,FADE=.8; // totalt ca 58 s (under 60 s för Instagram-flödet)
const TOTAL=INTRO+SCENES.length*SCN+OUTRO;
/* Svenska undertexter (TikTok-versionen) – två repliker per scen */
const SUBLINES=[
 ['Dag ett – vi landar i Incheon!','45 minuter med tåget in till stan'],
 ['Seoul – tio miljoner människor','och världens skönhetshuvudstad'],
 ['Kongress vid COEX','här visas framtidens estetik'],
 ['Vi besöker kliniker i Gangnam','hur jobbar de allra bästa?'],
 ['Longevity i Cheongdam','mätning, uppföljning och medlemskap'],
 ['K-beauty i Myeongdong','serum, SPF och ampuller överallt'],
 ['En paus vid Bongeunsa','ett tusenårigt tempel mitt i Gangnam'],
 ['Helg vid Gyeongbokgung','färger att inspireras av'],
 ['Gyllene timmen i Bukchon','perfekt för vloggen'],
 ['Kaféer och stil i Seongsu','Seouls kreativa kvarter'],
 ['Och maten…','bibimbap, kimchi och långa middagar'],
 ['Regnbågsfontänen vid Hanfloden','kvällens höjdpunkt'],
 ['Hem med nya idéer','till kliniken i Nacka']];
/* English texts */
const EN_SCENES=[
 ['Day 1','Landing at Incheon','Welcome to Korea – AREX to the city in 45 minutes'],
 ['Day 1','Seoul unfolds','Ten million people, mountains and the Han River'],
 ['Day 2–3','Congress at COEX','AMWC, KIMES and Cosmobeauty – the future of aesthetics'],
 ['Day 4','Clinic visits in Gangnam','See how the world’s beauty clinics work'],
 ['Day 5','Longevity in Cheongdam','Measurement, follow-up and membership – the Chaum model'],
 ['Evening','K-beauty in Myeongdong','Serums, SPF and ampoules – the capital of skincare'],
 ['Pause','A breather at Bongeunsa','A thousand-year-old temple across from the expo hall'],
 ['Weekend','Royal Gyeongbokgung','History, hanbok and colours to be inspired by'],
 ['Weekend','Vlogging in Bukchon','Golden hour among the hanok houses'],
 ['Style','Cafés in Seongsu','Seoul’s creative district – style, fashion and trends'],
 ['Taste','Korean food','Bibimbap, kimchi and long dinners'],
 ['Evening','Rainbow Fountain on the Han','Light show over Banpo Bridge'],
 ['Heading home','Home with new ideas','New treatments, partners – and an audience that wants to follow along']];
const EN_SUBLINES=[
 ['Day one – we land in Incheon!','45 minutes by train into the city'],
 ['Seoul – ten million people','and the world’s beauty capital'],
 ['Congress at COEX','the future of aesthetics on show'],
 ['Visiting clinics in Gangnam','how do the very best work?'],
 ['Longevity in Cheongdam','measurement, follow-up and membership'],
 ['K-beauty in Myeongdong','serums, SPF and ampoules everywhere'],
 ['A break at Bongeunsa','a thousand-year-old temple in Gangnam'],
 ['Weekend at Gyeongbokgung','colours to be inspired by'],
 ['Golden hour in Bukchon','perfect for the vlog'],
 ['Cafés and style in Seongsu','Seoul’s creative district'],
 ['And the food…','bibimbap, kimchi and long dinners'],
 ['The Rainbow Fountain on the Han','the highlight of the evening'],
 ['Home with new ideas','for our clinic in Sweden']];
const TX={
 sv:{intro:'Vi tar med vår klinik till Seoul',follow:'Följ Anna & Saga på resan',bio:'Länk i bio · snyggochstil.com',sub:'Prenumerera för nästa avsnitt',glow:'Seoul Glow · snyggochstil.com',
  title:'Anna & Saga i Seoul',tag:'EN MÖJLIG VISTELSE · JOBBRESA 2027',photo:'Foto: ',clinic:'Anna & Saga · Estetisk Longevityklinik, Nacka',
  yt:'prenumerera på YouTube för fler avsnitt',tt:'följ resan på TikTok, YouTube & Instagram',ig:'följ resan på YouTube & Instagram'},
 en:{intro:'We’re taking our clinic to Seoul',follow:'Follow Anna & Saga on the trip',bio:'Link in bio · snyggochstil.com',sub:'Subscribe for the next episode',glow:'Seoul Glow · snyggochstil.com',
  title:'Anna & Saga in Seoul',tag:'A POSSIBLE STAY · BUSINESS TRIP 2027',photo:'Photo: ',clinic:'Anna & Saga · Aesthetic Longevity Clinic, Nacka, Sweden',
  yt:'subscribe on YouTube for more episodes',tt:'follow the trip on TikTok, YouTube & Instagram',ig:'follow the trip on YouTube & Instagram'}};
let LANG='sv';const T=()=>TX[LANG];
function setLang(l){LANG=l==='en'?'en':'sv';if(!playing&&ready>=SCENES.length)render(0)}
window._filmLang=setLang;
function sceneText(i){const s=SCENES[i];return LANG==='en'?Object.assign({},s,{k:EN_SCENES[i][0],t:EN_SCENES[i][1],s:EN_SCENES[i][2]}):s}
function subsFor(shorts){const tx=TX[LANG],lines=LANG==='en'?EN_SUBLINES:SUBLINES,o=INTRO+SCENES.length*SCN;
 const L=[{a:.3,b:INTRO,t:tx.intro}];lines.forEach((p,i)=>{const s0=INTRO+i*SCN;L.push({a:s0+.15,b:s0+SCN/2,t:p[0]},{a:s0+SCN/2,b:s0+SCN,t:p[1]})});
 L.push({a:o+.2,b:o+2.4,t:shorts?tx.sub:tx.follow},{a:o+2.4,b:TOTAL-.5,t:shorts?tx.glow:tx.bio});return L}
function srtTime(x){const ms=Math.round(x*1000),h=Math.floor(ms/3600000),m=Math.floor(ms/60000)%60,s=Math.floor(ms/1000)%60;return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')+','+String(ms%1000).padStart(3,'0')}
window._filmSRT=(sh)=>subsFor(sh).map((u,i)=>(i+1)+'\n'+srtTime(u.a)+' --> '+srtTime(u.b)+'\n'+u.t+'\n').join('\n');
function rrect(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function drawSubs(t){
 const u=subsFor(LY.shorts).find(q=>t>=q.a&&t<q.b);if(!u)return;
 const k=Math.min(1,(t-u.a)/.12),sc=.92+.08*k,CX=500,CY=1170,font='800 56px Inter, sans-serif';
 ctx.font=font;const lines=wrap(u.t,780);const lh=76,y0=CY-(lines.length-1)*lh/2;
 ctx.save();ctx.translate(CX,CY);ctx.scale(sc,sc);ctx.translate(-CX,-CY);ctx.globalAlpha=k;
 lines.forEach((l,j)=>{ctx.font=font;const w=ctx.measureText(l).width,y=y0+j*lh;
  ctx.fillStyle='rgba(0,0,0,.62)';rrect(CX-w/2-22,y-50,w+44,68,14);ctx.fill();
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(l,CX,y)});
 ctx.restore();ctx.textAlign='left'}
window.FILM_SCENES=SCENES;

const cv=document.getElementById('filmCanvas'),ctx=cv.getContext('2d');
let W=1280,H=720,V=false,F=1,MODE=0,LY={base:55,cred:16,fy:70,dots:40,g0:.45,g1:1,suffix:''};
const FORMATS=[{W:1280,H:720,F:1,ar:'16/9',mw:'',LY:{base:55,cred:16,fy:70,dots:40,g0:.45,g1:1,suffix:''}},
 {W:1080,H:1920,F:1.7,ar:'9/16',mw:'420px',LY:{base:520,cred:300,fy:250,dots:170,g0:.35,g1:.8,suffix:'-reels'}},
 {W:1080,H:1350,F:1.5,ar:'4/5',mw:'560px',LY:{base:120,cred:36,fy:120,dots:56,g0:.4,g1:1,suffix:'-4x5'}},
 {W:1080,H:1080,F:1.4,ar:'1/1',mw:'600px',LY:{base:100,cred:30,fy:100,dots:46,g0:.35,g1:1,suffix:'-1x1'}},
 {W:1080,H:1920,F:1.7,ar:'9/16',mw:'420px',LY:{base:0,cred:0,fy:400,dots:215,g0:0,g1:1,suffix:'-tiktok',tiktok:true}},
 {W:1080,H:1920,F:1.7,ar:'9/16',mw:'420px',LY:{base:0,cred:0,fy:400,dots:215,g0:0,g1:1,suffix:'-shorts',tiktok:true,shorts:true}},
 {W:1080,H:1920,F:1.7,ar:'9/16',mw:'420px',LY:{base:0,cred:0,fy:400,dots:215,g0:0,g1:1,suffix:'-reels',tiktok:true,ig:true}}];
function setFormat(m){m=+m||0;MODE=m;const f=FORMATS[m];V=m>0;W=f.W;H=f.H;F=f.F;LY=f.LY;cv.width=W;cv.height=H;
 const bx=document.getElementById('filmBox');bx.style.aspectRatio=f.ar;bx.style.maxWidth=f.mw;bx.style.margin=V?'0 auto':'';
 if(!playing&&ready>=SCENES.length)render(0)}
window._filmFormat=setFormat;cv.width=W;cv.height=H;
const faces=new Image();faces.src='assets/anna-saga.webp';
let ready=0;const imgs=[];
const status=document.getElementById('filmStatus');

// hämta direkta (CORS-vänliga) miniatyr-URL:er från Wikimedia Commons API
fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=1600&titles='+encodeURIComponent(SCENES.map(s=>'File:'+s.f).join('|')))
 .then(r=>r.json()).then(j=>{
  const u={};Object.values(j.query.pages).forEach(p=>{if(p.imageinfo)u[p.title.replace('File:','')]=p.imageinfo[0].thumburl});
  // API normaliserar titlar (understreck→mellanslag) – matcha robust
  const norm=s=>s.replace(/_/g,' ');
  SCENES.forEach((s,i)=>{const im=new Image();im.crossOrigin='anonymous';im.onload=im.onerror=()=>{ready++;upd()};im.src=u[norm(s.f)]||('https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(s.f)+'?width=1600');imgs[i]=im});
 }).catch(()=>{status.textContent='Kunde inte hämta bilderna – kontrollera internetanslutningen.'});
function upd(){status.textContent=ready<SCENES.length?`Laddar bilder ${ready}/${SCENES.length}…`:'Klar – tryck på Spela upp';if(ready>=SCENES.length&&!playing)render(0)}

const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function cover(im,z,px,py,alpha){
 if(!im||!im.naturalWidth)return;
 const r=Math.max(W/im.naturalWidth,H/im.naturalHeight)*z,w=im.naturalWidth*r,h=im.naturalHeight*r;
 const x=(W-w)*px,y=(H-h)*py;ctx.globalAlpha=alpha;ctx.drawImage(im,x,y,w,h);ctx.globalAlpha=1}
function face(cx,cy,r,fx,fy){
 ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=20;ctx.fill();ctx.shadowBlur=0;ctx.clip();
 if(faces.naturalWidth){const iw=faces.naturalWidth,ih=faces.naturalHeight,cs=iw*.42;ctx.drawImage(faces,fx*iw-cs/2,fy*ih-cs/2,cs,cs,cx-r,cy-r,r*2,r*2)}
 ctx.restore();ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke()}
function grad(){const g=ctx.createLinearGradient(0,H*LY.g0,0,H*LY.g1);g.addColorStop(0,'rgba(10,14,28,0)');g.addColorStop(1,'rgba(10,14,28,.82)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
function wrap(s,maxW){ctx.font=arguments[2]||ctx.font;const w=s.split(' '),out=[];let l='';for(const x of w){const t=l?l+' '+x:x;if(ctx.measureText(t).width>maxW&&l){out.push(l);l=x}else l=t}if(l)out.push(l);return out}
function px(n){return Math.round(n*F)+'px'}
function text(s,x,y,font,col,a,align){ctx.globalAlpha=a;ctx.font=font;ctx.fillStyle=col;ctx.textAlign=align||'left';ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=12;ctx.fillText(s,x,y);ctx.shadowBlur=0;ctx.globalAlpha=1;ctx.textAlign='left'}

function render(t){
 ctx.fillStyle='#0b1020';ctx.fillRect(0,0,W,H);
 if(t<INTRO){ // intro-kort
  const a=Math.min(1,t/.8);
  cover(imgs[1],1.25-t*.03,.5,.5,.35);ctx.fillStyle='rgba(11,16,32,.55)';ctx.fillRect(0,0,W,H);
  const IY=LY.tiktok?-380:0;
  face(W/2-80*F,H/2-60*F+IY,70*F,.30,.43);face(W/2+80*F,H/2-60*F+IY,70*F,.715,.47);
  text(T().title,W/2,H/2+90*F+IY,'italic 600 '+px(64)+' "Cormorant Garamond", Georgia, serif','#fff',a,'center');
  text(T().tag,W/2,H/2+135*F+IY,'600 '+px(20)+' Inter, sans-serif','#ffd2c8',a,'center');
 } else if(t<INTRO+SCENES.length*SCN){
  const st=t-INTRO,i=Math.floor(st/SCN),lt=st-i*SCN,s=sceneText(i);
  const draw=(k,l)=>{const S=SCENES[k],u=Math.min(1,l/(SCN+FADE)),e=ease(u);
   cover(imgs[k],S.z[0]+(S.z[1]-S.z[0])*e,S.p[0][0]+(S.p[1][0]-S.p[0][0])*e,S.p[0][1]+(S.p[1][1]-S.p[0][1])*e,1)};
  draw(i,lt);
  if(i>0&&lt<FADE){ctx.save();ctx.globalAlpha=1-lt/FADE;draw(i-1,lt+SCN);ctx.restore()}
  if(i===0&&lt<FADE){ctx.fillStyle=`rgba(11,16,32,${1-lt/FADE})`;ctx.fillRect(0,0,W,H)}
  const a=Math.max(0,Math.min(1,(lt-.35)/.6))*Math.min(1,(SCN-lt)/.5),dy=(1-a)*18;
  if(LY.tiktok){
   let g=ctx.createLinearGradient(0,0,0,H*.4);g.addColorStop(0,'rgba(10,14,28,.78)');g.addColorStop(1,'rgba(10,14,28,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H*.4);
   g=ctx.createLinearGradient(0,H*.7,0,H);g.addColorStop(0,'rgba(10,14,28,0)');g.addColorStop(1,'rgba(10,14,28,.6)');ctx.fillStyle=g;ctx.fillRect(0,H*.7,W,H*.3);
   const X=70,tf='600 88px "Cormorant Garamond", Georgia, serif';ctx.font=tf;const tl=wrap(s.t,W-2*X-60);
   text(s.k.toUpperCase(),X,300+dy,'700 30px Inter, sans-serif','#ffb4a5',a);
   tl.forEach((l,j)=>text(l,X-2,385+j*88+dy,tf,'#fff',a));
   text(T().photo+s.c+' · Wikimedia Commons',X,385+tl.length*88-20,'500 20px Inter, sans-serif','rgba(255,255,255,.7)',a);
   const dw=(W-2*X)/SCENES.length;for(let d=0;d<SCENES.length;d++){ctx.fillStyle=d<=i?'#ff8a73':'rgba(255,255,255,.3)';ctx.fillRect(X+d*dw,LY.dots,dw-6,6)}
  } else {
  grad();
  const X=V?70:64,base=H-LY.base,tf='600 '+px(58)+' "Cormorant Garamond", Georgia, serif',sf='500 '+px(22)+' Inter, sans-serif';
  ctx.font=tf;const tl=V?wrap(s.t,W-2*X):[s.t];ctx.font=sf;const sl=V?wrap(s.s,W-2*X):[s.s];
  const lh=58*F*1.05,sh=22*F*1.4,yS=base-(sl.length-1)*sh,yT=yS-40*F-(tl.length-1)*lh;
  text(s.k.toUpperCase(),X,yT-lh+8*F+dy,'700 '+px(18)+' Inter, sans-serif','#ffb4a5',a);
  tl.forEach((l,j)=>text(l,X-2,yT+j*lh+dy,tf,'#fff',a));
  sl.forEach((l,j)=>text(l,X,yS+j*sh+dy,sf,'rgba(255,255,255,.92)',a));
  text(T().photo+s.c+' · Wikimedia Commons',V?W/2:W-20,H-LY.cred,'500 '+px(12)+' Inter, sans-serif','rgba(255,255,255,.65)',1,V?'center':'right');
  // små porträtt i hörnet
  const fr=32*F,fy=LY.fy;face(W-fr*3.4,fy,fr,.30,.43);face(W-fr*1.5,fy,fr,.715,.47);
  // dagsindikator
  const dw=V?(W-2*X)/SCENES.length:26;for(let d=0;d<SCENES.length;d++){ctx.fillStyle=d<=i?'#ff8a73':'rgba(255,255,255,.3)';ctx.fillRect(X+d*dw,LY.dots,dw-6,V?6:4)}
  }
 } else { // slutkort
  const lt=t-INTRO-SCENES.length*SCN,a=Math.min(1,lt/.9);
  cover(imgs[SCENES.length-1],1.1+lt*.01,.5,.45,1);ctx.fillStyle=`rgba(11,16,32,${.35+.4*a})`;ctx.fillRect(0,0,W,H);
  const OY=LY.tiktok?-380:0;
  face(W/2-75*F,H/2-90*F+OY,62*F,.30,.43);face(W/2+75*F,H/2-90*F+OY,62*F,.715,.47);
  text('Seoul Glow',W/2,H/2+40*F+OY,'italic 600 '+px(76)+' "Cormorant Garamond", Georgia, serif','#fff',a,'center');
  text(T().clinic,W/2,H/2+88*F+OY,'500 '+px(V?20:24)+' Inter, sans-serif','#fff',a,'center');
  if(V){text('snyggochstil.com',W/2,H/2+132*F+OY,'600 '+px(22)+' Inter, sans-serif','#ffd2c8',a,'center');text(LY.shorts?T().yt:LY.ig?T().ig:LY.tiktok?T().tt:T().ig,W/2,H/2+168*F+OY,'500 '+px(18)+' Inter, sans-serif','#ffd2c8',a,'center')}
  else text('snyggochstil.com  ·  '+T().ig,W/2,H/2+128,'600 20px Inter, sans-serif','#ffd2c8',a,'center');
  if(lt>OUTRO-1){ctx.fillStyle=`rgba(0,0,0,${lt-(OUTRO-1)})`;ctx.fillRect(0,0,W,H)}
 }
 if(LY.tiktok)drawSubs(t);
 // progress
 ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(0,H-4*F,W,4*F);ctx.fillStyle='#e2715f';ctx.fillRect(0,H-4*F,W*Math.min(1,t/TOTAL),4*F);
}

/* ---------- musik (genererad, inga upphovsrättsskyddade spår) ---------- */
let ac=null,master=null,dest=null;
function startMusic(){
 ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0;
 dest=ac.createMediaStreamDestination();master.connect(ac.destination);master.connect(dest);
 const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;lp.connect(master);
 const dl=ac.createDelay();dl.delayTime.value=.375;const fb=ac.createGain();fb.gain.value=.35;dl.connect(fb);fb.connect(dl);dl.connect(lp);
 const now=ac.currentTime+.05;
 master.gain.setValueAtTime(0,now);master.gain.linearRampToValueAtTime(.22,now+2);master.gain.setValueAtTime(.22,now+TOTAL-3);master.gain.linearRampToValueAtTime(0,now+TOTAL);
 const mtof=m=>440*Math.pow(2,(m-69)/12);
 const prog=[[53,57,60,64],[57,60,64,67],[50,53,57,60,64],[48,52,55,59],[46,50,53,57],[48,52,55,60]]; // Fmaj7 Am7 Dm9 Cmaj7 Bbmaj7 C
 const bar=SCN;
 for(let b=0;b*bar<TOTAL;b++){
  const ch=prog[b%prog.length],t0=now+b*bar;
  ch.forEach(n=>{[ -6,6].forEach(det=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=mtof(n);o.detune.value=det;
   g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.035,t0+1.2);g.gain.linearRampToValueAtTime(.0,t0+bar+.6);o.connect(g);g.connect(lp);o.start(t0);o.stop(t0+bar+.7)})});
  const bass=ac.createOscillator(),bg=ac.createGain();bass.type='sine';bass.frequency.value=mtof(ch[0]-12);bg.gain.setValueAtTime(0,t0);bg.gain.linearRampToValueAtTime(.12,t0+.3);bg.gain.linearRampToValueAtTime(0,t0+bar);bass.connect(bg);bg.connect(lp);bass.start(t0);bass.stop(t0+bar+.1);
  if(b>0&&b*bar<TOTAL-5){const arp=[0,2,1,3,2,1,3,2];for(let k=0;k<8;k++){const tt=t0+k*bar/8,n=ch[arp[k]%ch.length]+12,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=mtof(n);
   g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.06,tt+.01);g.gain.exponentialRampToValueAtTime(.0005,tt+.9);o.connect(g);g.connect(lp);g.connect(dl);o.start(tt);o.stop(tt+1)}}
 }
}
function stopMusic(){if(ac){try{ac.close()}catch(e){}ac=null}}

/* ---------- uppspelning ---------- */
let playing=false,t0=0,rec=null,raf=0;
const playBtn=document.getElementById('filmPlay'),recBtn=document.getElementById('filmRec'),musicChk=document.getElementById('filmMusic');
// Worker-baserad klocka: ritar ~30 bilder/s även om fliken ligger i bakgrunden (jämn inspelning)
let ticker=null;try{ticker=new Worker(URL.createObjectURL(new Blob(['let i=null;onmessage=e=>{clearInterval(i);if(e.data)i=setInterval(()=>postMessage(0),33)}'],{type:'text/javascript'})))}catch(e){}
function tick(){if(!playing)return;const t=(performance.now()-t0)/1000;render(Math.min(t,TOTAL));if(t>=TOTAL)end()}
if(ticker)ticker.onmessage=tick;
function loop(){if(ticker){ticker.postMessage(1);return}const t=(performance.now()-t0)/1000;render(Math.min(t,TOTAL));if(t<TOTAL&&playing){raf=requestAnimationFrame(loop)}else end()}
function play(){if(ready<SCENES.length){status.textContent='Bilderna laddar fortfarande – vänta ett ögonblick.';return}
 cancelAnimationFrame(raf);stopMusic();if(musicChk.checked)startMusic();playing=true;t0=performance.now();playBtn.textContent='■ Stoppa';status.textContent='Spelar… ca '+Math.round(TOTAL)+' sekunder';loop()}
function end(){playing=false;if(ticker)ticker.postMessage(0);stopMusic();playBtn.textContent='▶ Spela upp filmen';if(rec&&rec.state==='recording')rec.stop();else status.textContent='Klar – tryck på Spela upp'}
playBtn.onclick=()=>playing?end():play();
recBtn.onclick=()=>{
 if(!cv.captureStream||!window.MediaRecorder){alert('Videoinspelning stöds inte i den här webbläsaren. Prova Chrome eller Edge.');return}
 if(ready<SCENES.length)return;
 play();const vs=cv.captureStream(30);const tracks=[...vs.getVideoTracks()];if(dest)tracks.push(...dest.stream.getAudioTracks());
 const mime=['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));const ext=mime.startsWith('video/mp4')?'mp4':'webm';
 const chunks=[];rec=new MediaRecorder(new MediaStream(tracks),{mimeType:mime,videoBitsPerSecond:V?7e6:6e6,audioBitsPerSecond:160000});
 rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
 rec.onstop=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(chunks,{type:mime.split(';')[0]}));a.download=(LANG==='en'?'anna-saga-a-week-in-seoul':'anna-saga-en-vecka-i-seoul')+LY.suffix+'.'+ext;a.click();status.textContent='Videon är nedladdad ✔';recBtn.disabled=false;rec=null};
 rec.start();recBtn.disabled=true;status.textContent='Spelar in hela filmen (ca '+Math.round(TOTAL)+' s) – låt fliken vara öppen…';
};
document.getElementById('filmFull').onclick=()=>{const b=document.getElementById('filmBox');(b.requestFullscreen||b.webkitRequestFullscreen).call(b)};
window._filmRender=render;
})();
