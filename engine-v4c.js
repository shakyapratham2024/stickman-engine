/* ===== 0. TOOL SHELL (injected by boot) ===== */
const SHELL_CSS=":root{color-scheme:dark;--bg:#12141a;--card:#1b1e26;--line:#2b303b;--ink:#e9ecf2;--mute:#8e97a8;--acc:#3b82f6;--ok:#34d399;--warn:#fbbf24;--bad:#f87171}\n*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.45 system-ui,Segoe UI,sans-serif}\n#wrap{display:flex;gap:22px;padding:18px;flex-wrap:wrap;justify-content:center;align-items:flex-start}\n#stage{height:min(88vh,920px);aspect-ratio:9/16;background:#000;border-radius:14px;overflow:hidden;box-shadow:0 10px 40px #0008;position:relative}\n#cv{width:100%;height:100%;display:block}#cap{position:absolute;left:0;right:0;bottom:0;padding:8px 12px;font-size:12px;background:#000a;color:#fff;display:none}\n#panel{width:min(470px,100%);display:flex;flex-direction:column;gap:12px}h1{font-size:19px;margin:0}.sub{color:var(--mute);font-size:12px;margin-top:2px}\n.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px}.card h3{margin:0 0 8px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}\n.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0}button,.btn{background:#262b36;color:var(--ink);border:1px solid var(--line);border-radius:9px;padding:9px 12px;cursor:pointer;font:inherit}\nbutton:hover,.btn:hover{background:#2f3645}button.pri,.btn.pri{background:var(--acc);border-color:var(--acc);color:#fff}button.pri:hover{background:#4b8fff}button:disabled{opacity:.45;cursor:default}\n#scrub{flex:1;min-width:140px}#tl{font-variant-numeric:tabular-nums;color:var(--mute);min-width:96px;text-align:right}\n.chips{display:flex;gap:8px;flex-wrap:wrap}.chip{padding:4px 10px;border-radius:99px;font-size:12px;border:1px solid var(--line);background:#161922;color:var(--mute)}.chip.ok{color:var(--ok);border-color:#1f5f4a}.chip.warn{color:var(--warn);border-color:#6b5316}.chip.bad{color:var(--bad);border-color:#6b2a2a}\n#drop{border:2px dashed #3a4152;border-radius:12px;padding:14px;text-align:center;color:var(--mute)}#drop.hot{border-color:var(--acc);color:var(--ink);background:#1a2336}\n#prog{height:8px;background:#262b36;border-radius:6px;overflow:hidden;margin-top:6px}#bar{height:100%;width:0;background:var(--acc)}#ptxt{font-size:12px;color:var(--mute)}\n#msg{font-size:13px;white-space:pre-wrap}#msg.ok{color:var(--ok)}#msg.warn{color:var(--warn)}#msg.bad{color:var(--bad)}\n#list{max-height:260px;overflow:auto;font-size:12px}.shot{display:flex;gap:6px;align-items:center;padding:3px 4px;border-bottom:1px solid var(--line);cursor:pointer}.shot.on{background:#1e2a44}.shot span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.shot b{color:var(--mute);width:24px}.shot button{padding:1px 7px;font-size:12px}\npre{margin:0;font-size:12px;white-space:pre-wrap;color:#9bd}";
const SHELL_HTML="<div id=\"wrap\"><div id=\"stage\"><canvas id=\"cv\" width=\"1080\" height=\"1920\"></canvas></div>\n<div id=\"panel\"><div><h1 id=\"ttl\"></h1><div class=\"sub\">1080x1920 \u00b7 30 fps \u00b7 locked to your voiceover \u00b7 MP4 with audio</div></div>\n<div class=\"chips\"><span class=\"chip bad\" id=\"cAudio\">Voiceover: not loaded</span><span class=\"chip\" id=\"cSync\">Sync: estimated</span><span class=\"chip\" id=\"cCodec\">Export: ready</span></div>\n<div class=\"card\"><h3>1 \u00b7 Voiceover (the only thing you provide)</h3>\n<div id=\"drop\">Drop your voiceover MP3 anywhere on this page, or <label class=\"btn pri\" style=\"display:inline-block;margin-left:4px\">Choose MP3<input type=\"file\" id=\"fv\" accept=\"audio/*,.mp3,.wav,.m4a\" hidden></label></div></div>\n<div class=\"card\"><h3>2 \u00b7 Preview</h3><div class=\"row\"><button id=\"bPlay\" class=\"pri\">&#9654; Play</button><input type=\"range\" id=\"scrub\" min=\"0\" max=\"1000\" value=\"0\"><span id=\"tl\">0.0 / 0.0</span></div>\n<div class=\"row\"><button id=\"bSheet\">Expressions</button><button id=\"bPose\">Poses</button><button id=\"bThumb\">Save thumbnail</button></div></div>\n<div class=\"card\"><h3>3 \u00b7 Export (voiceover + music + sound effects are inside the MP4)</h3>\n<div class=\"row\"><button id=\"bExp\" class=\"pri\">Export MP4 with audio</button><button id=\"bTest\">Test 5 s</button><button id=\"bWav\">Audio only (WAV)</button><button id=\"bCancel\" hidden>Cancel</button></div>\n<div id=\"prog\" hidden><div id=\"bar\"></div></div><div id=\"ptxt\"></div><div id=\"msg\">Drop your MP3 first, then export. If you press Export before loading it, the tool asks for the MP3 and starts exporting by itself.</div></div>\n<div class=\"card\"><h3>Shots (timing nudges, 0.1 s)</h3><div id=\"list\"></div></div>\n<div class=\"card\"><h3>Report card <button id=\"bCopy\">Copy report</button></h3><pre id=\"qa\"></pre></div></div></div>";

/* ===== 1. CHARACTER MODULE (FROZEN in v2. Copy verbatim. Never edit. Never draw a person anywhere else.) ===== */
const INK='#0b0b0b',HEAD_FILL='#ffffff',HEAD_SHADE='#e3e3e3',D2R=Math.PI/180;
const CAST={ /* H = height, R = head radius (design units; feet at y=0) */
  TALL:{H:1000,R:148,eye:.21,pupil:.46,eyeGap:.34,hair:0,browW:.46},
  SHORT:{H:820,R:118,eye:.31,pupil:.40,eyeGap:.36,hair:3,browW:.42}};
/* lid 0 open..1 shut | bY brow lift | bA brow angle (+ angry V, - worried) | eS eye scale | pS pupil scale | fx eye effect | tint head colour */
const EXPR={
  neutral:{lidL:.12,lidR:.12,bYL:0,bYR:0,bAL:0,bAR:0,eS:1,pS:1,mouth:'line'},
  deadpan:{lidL:.42,lidR:.42,bYL:0,bYR:0,bAL:0,bAR:0,eS:1,pS:1,mouth:'line'},
  skeptical:{lidL:.5,lidR:.12,bYL:-.1,bYR:.55,bAL:14,bAR:-6,eS:1,pS:1,mouth:'flat-skew'},
  smug:{lidL:.5,lidR:.5,bYL:.1,bYR:.1,bAL:-4,bAR:-4,eS:1,pS:1,mouth:'smirk'},
  annoyed:{lidL:.35,lidR:.35,bYL:-.2,bYR:-.2,bAL:16,bAR:16,eS:1,pS:1,mouth:'frown'},
  worried:{lidL:0,lidR:0,bYL:.5,bYR:.5,bAL:-18,bAR:-18,eS:1.08,pS:.85,mouth:'wavy',sweat:1},
  shocked:{lidL:0,lidR:0,bYL:.9,bYR:.9,bAL:0,bAR:0,eS:1.25,pS:.45,mouth:'o'},
  scared:{lidL:0,lidR:0,bYL:.8,bYR:.8,bAL:-20,bAR:-20,eS:1.25,pS:.4,mouth:'teeth',sweat:1,shake:1},
  confused:{lidL:.15,lidR:.15,bYL:.7,bYR:-.1,bAL:-10,bAR:10,eS:1,pS:1,mouth:'wavy-small'},
  happy:{lidL:.1,lidR:.1,bYL:.4,bYR:.4,bAL:-6,bAR:-6,eS:1,pS:1.1,mouth:'smile'},
  laugh:{lidL:.6,lidR:.6,bYL:.5,bYR:.5,bAL:-8,bAR:-8,eS:1,pS:1,mouth:'laugh'},
  angry:{lidL:.3,lidR:.3,bYL:-.3,bYR:-.3,bAL:28,bAR:28,eS:1,pS:.8,mouth:'teeth'},
  sad:{lidL:.3,lidR:.3,bYL:.4,bYR:.4,bAL:-24,bAR:-24,eS:1,pS:1.1,mouth:'frown',tear:1},
  scream:{lidL:.2,lidR:.2,bYL:.8,bYR:.8,bAL:12,bAR:12,eS:1.15,pS:.5,mouth:'shout'},
  sleepy:{lidL:.8,lidR:.8,bYL:-.1,bYR:-.1,bAL:0,bAR:0,eS:1,pS:1,mouth:'line'},
  proud:{lidL:.35,lidR:.35,bYL:.5,bYR:.5,bAL:-5,bAR:-5,eS:1,pS:1,mouth:'smile'},
  sly:{lidL:.5,lidR:.5,bYL:-.1,bYR:.3,bAL:10,bAR:-8,eS:1,pS:.9,mouth:'smirk'},
  hopeful:{lidL:0,lidR:0,bYL:.6,bYR:.6,bAL:-12,bAR:-12,eS:1.12,pS:1.15,mouth:'smile'},
  sick:{lidL:.55,lidR:.55,bYL:.2,bYR:.2,bAL:-16,bAR:-16,eS:1,pS:.8,mouth:'wavy',sweat:1,tint:'#d2e6c6'},
  dizzy:{lidL:.1,lidR:.1,bYL:.3,bYR:.3,bAL:-8,bAR:-8,eS:1.1,pS:1,mouth:'wavy-small',fx:'spiral'},
  evil:{lidL:.35,lidR:.35,bYL:-.2,bYR:-.2,bAL:24,bAR:24,eS:1,pS:.8,mouth:'grin'},
  awe:{lidL:0,lidR:0,bYL:.8,bYR:.8,bAL:0,bAR:0,eS:1.3,pS:1.25,mouth:'o-small'},
  greedy:{lidL:.2,lidR:.2,bYL:.5,bYR:.5,bAL:-4,bAR:-4,eS:1.25,pS:1,mouth:'grin',fx:'coin'},
  pleading:{lidL:0,lidR:0,bYL:.7,bYR:.7,bAL:-26,bAR:-26,eS:1.3,pS:1.3,mouth:'wavy-small',tear:1}};
/* limb = [upper,lower] absolute angles: 0 hangs down, +90 points forward, +180 straight up. osc = hand wiggle in degrees */
const POSE={
  stand:{lean:0,tilt:0,armF:[9,16],armB:[-9,-16],legF:[9,3],legB:[-8,-3]},
  hips:{lean:0,tilt:0,armF:[48,-38],armB:[-48,38],legF:[9,3],legB:[-8,-3]},
  point:{lean:2,tilt:0,armF:[88,88],armB:[-9,-16],legF:[9,3],legB:[-8,-3]},
  armsUp:{lean:0,tilt:0,armF:[138,158],armB:[-138,-158],legF:[11,3],legB:[-10,-3]},
  shrug:{lean:0,tilt:4,armF:[40,150],armB:[-40,-150],legF:[9,3],legB:[-8,-3]},
  think:{lean:3,tilt:6,armF:[55,170],armB:[-30,-20],legF:[9,3],legB:[-8,-3]},
  hold:{lean:0,tilt:0,armF:[70,95],armB:[-9,-16],legF:[9,3],legB:[-8,-3]},
  slump:{lean:10,tilt:8,armF:[14,12],armB:[-4,-4],legF:[10,0],legB:[-2,0]},
  cower:{lean:14,tilt:6,armF:[62,118],armB:[-50,-120],legF:[24,-25],legB:[-4,-30]},
  flail:{lean:-6,tilt:-8,armF:[135,100],armB:[-125,-150],legF:[40,10],legB:[-30,-20],osc:25},
  sit:{lean:0,tilt:0,armF:[30,60],armB:[-20,-10],legF:[90,0],legB:[84,4]},
  lie:{lean:0,tilt:84,armF:[165,150],armB:[-165,-150],legF:[6,0],legB:[22,-40],rot:-88,hipY:.12},
  wave:{lean:0,tilt:4,armF:[150,168],armB:[-9,-16],legF:[9,3],legB:[-8,-3],osc:24},
  facepalm:{lean:6,tilt:8,armF:[35,178],armB:[-9,-16],legF:[9,3],legB:[-8,-3]},
  bow:{lean:34,tilt:10,armF:[24,12],armB:[-24,-12],legF:[9,3],legB:[-8,-3]},
  reach:{lean:9,tilt:0,armF:[104,104],armB:[-36,-30],legF:[16,5],legB:[-14,-8]},
  sneak:{lean:15,tilt:-5,armF:[32,74],armB:[-30,-80],legF:[34,-12],legB:[-22,-32]},
  sick:{lean:17,tilt:13,armF:[36,70],armB:[-6,-6],legF:[12,0],legB:[-4,0]},
  clap:{lean:0,tilt:0,armF:[58,100],armB:[60,102],legF:[9,3],legB:[-8,-3],osc:10},
  cheer:{lean:-4,tilt:-4,armF:[140,160],armB:[-140,-160],legF:[14,0],legB:[-12,0],osc:12}};

/* WORK / DAILY-LIFE POSES (v3): crouch & lean bend the whole body over a task; arms are then driven by IK when an actor has act+target */
Object.assign(POSE,{
  crouch:{lean:30,tilt:-6,armF:[60,85],armB:[40,70],legF:[82,-50],legB:[66,-62]},
  lean:{lean:22,tilt:-4,armF:[60,80],armB:[40,60],legF:[12,3],legB:[-10,-3]},
  whisper:{lean:8,tilt:6,armF:[115,-100],armB:[-9,-16],legF:[9,3],legB:[-8,-3]},
  type:{lean:12,tilt:-3,armF:[62,88],armB:[50,80],legF:[9,3],legB:[-8,-3]},
  push:{lean:16,tilt:-4,armF:[96,96],armB:[86,86],legF:[36,14],legB:[-30,-10]},
  carry:{lean:-4,tilt:0,armF:[62,125],armB:[52,115],legF:[10,3],legB:[-8,-3]},
  present:{lean:-2,tilt:3,armF:[100,40],armB:[-9,-16],legF:[9,3],legB:[-8,-3],osc:8},
  scratch:{lean:0,tilt:6,armF:[40,172],armB:[-9,-16],legF:[9,3],legB:[-8,-3],osc:14},
  lift:{lean:-6,tilt:-4,armF:[120,140],armB:[110,130],legF:[12,3],legB:[-8,-3]},
  phone:{lean:0,tilt:5,armF:[40,150],armB:[-9,-16],legF:[9,3],legB:[-8,-3]},
  kick:{lean:-6,tilt:-4,armF:[40,50],armB:[-40,-50],legF:[70,40],legB:[-4,-2]}});
/* IK for work: two-bone arm reaching a target. Angles: 0 hangs down, +90 forward, 180 up. */
function ik2(sx,sy,tx,ty,l1,l2){const dx=tx-sx,dy=ty-sy;let d=Math.hypot(dx,dy);const mx=l1+l2-1,mn=Math.abs(l1-l2)+1;d=Math.max(mn,Math.min(mx,d));
  const base=Math.atan2(dx,dy),cs=(l1*l1+d*d-l2*l2)/(2*l1*d),dl=Math.acos(Math.max(-1,Math.min(1,cs))),a1=base-dl,ex=sx+Math.sin(a1)*l1,ey=sy+Math.cos(a1)*l1;
  return[a1/D2R,Math.atan2(tx-ex,ty-ey)/D2R]}
const mixN=(a,b,k)=>a+(b-a)*k,lerpA=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
function blendPose(A,B,k){if(k>=1)return B;if(k<=0)return A;return{lean:mixN(A.lean,B.lean,k),tilt:mixN(A.tilt,B.tilt,k),armF:lerpA(A.armF,B.armF,k),armB:lerpA(A.armB,B.armB,k),legF:lerpA(A.legF,B.legF,k),legB:lerpA(A.legB,B.legB,k),
  rot:mixN(A.rot||0,B.rot||0,k),hipY:B.hipY||A.hipY,osc:mixN(A.osc||0,B.osc||0,k)}}
const EXN=['lidL','lidR','bYL','bYR','bAL','bAR','eS','pS'];
function blendExpr(A,B,k){if(k>=1)return B;if(k<=0)return A;const o=Object.assign({},k>.35?B:A);EXN.forEach(n=>o[n]=mixN(A[n],B[n],k));return o}
function blinkAt(t,seed){const p=(t+seed*1.7)%3.1;return p<.13?Math.sin(p/.13*Math.PI):0}
function walkPose(ph,run){const a=run?55:34,s=Math.sin(ph),c=Math.cos(ph),e=run?60:18;
  return{lean:run?12:2,tilt:0,armF:[-s*a*.9,-s*a*.9+e],armB:[s*a*.9,s*a*.9+e],
    legF:[s*a,s*a-Math.max(0,-c)*(run?60:30)],legB:[-s*a,-s*a-Math.max(0,c)*(run?60:30)],bob:Math.abs(c)*(run?.018:.01)}}
function charState(key,pose,expr,t,o={}){const P=pose,E=expr,seed=o.seed||0,bl=blinkAt(t,seed),sw=Math.sin(t*1.3+seed)*2.5,os=(P.osc||0)*Math.sin(t*11+seed);
  return Object.assign({},P,{armF:P.armF.map((v,i)=>v+sw*.6+(i?os:0)),armB:P.armB.map(v=>v-sw*.6),lean:P.lean+sw*.3,
    e:Object.assign({},E,{lidL:Math.min(1,E.lidL+bl),lidR:Math.min(1,E.lidR+bl)}),
    reach:o.reach,look:o.look||0,lookY:o.lookY||0,breath:Math.sin(t*2.2+seed)*.006,t,worn:o.worn,held:o.held})}
/* things a hand can hold (design units, drawn upright at the hand): {type,color,text} */
const HELD={
  watch:(c,h)=>{c.fillStyle='#e8e4dc';c.lineWidth=7;c.beginPath();c.arc(0,-70,58,0,7);c.fill();c.stroke();c.fillStyle='#4aa8e8';c.fillRect(-9,-140,18,18);c.strokeRect(-9,-140,18,18);c.lineWidth=6;const a=(h.t||0)*4;c.beginPath();c.moveTo(0,-70);c.lineTo(Math.sin(a)*40,-70-Math.cos(a)*40);c.stroke();c.beginPath();c.moveTo(0,-70);c.lineTo(Math.sin(a/12)*26,-70-Math.cos(a/12)*26);c.stroke()},
  paper:(c,h)=>{c.fillStyle='#fff';c.lineWidth=7;c.beginPath();c.roundRect(-70,-250,150,190,8);c.fill();c.stroke();c.lineWidth=5;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-45,-215+i*36);c.lineTo(55,-215+i*36);c.stroke()}},
  coin:(c,h)=>{c.fillStyle=h.color||'#f2c230';c.lineWidth=7;c.beginPath();c.arc(0,-70,62,0,7);c.fill();c.stroke();c.fillStyle=INK;c.font='900 70px Arial Black,Arial';c.textAlign='center';c.fillText(h.text||'$',0,-45)},
  bag:(c,h)=>{c.fillStyle=h.color||'#8a5a3b';c.lineWidth=7;c.beginPath();c.ellipse(0,-90,78,88,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(-26,-170);c.lineTo(-40,-215);c.lineTo(40,-215);c.lineTo(26,-170);c.fill();c.stroke();c.fillStyle='#f2c230';c.font='900 80px Arial Black,Arial';c.textAlign='center';c.fillText(h.text||'$',0,-62)},
  sign:(c,h)=>{c.lineWidth=9;c.beginPath();c.moveTo(0,0);c.lineTo(0,-330);c.stroke();c.fillStyle=h.color||'#fff';c.lineWidth=7;c.beginPath();c.roundRect(-150,-470,300,170,12);c.fill();c.stroke();c.fillStyle=INK;c.font='900 52px Arial Black,Arial';c.textAlign='center';c.fillText(h.text||'',0,-370,270)},
  flag:(c,h)=>{c.lineWidth=9;c.beginPath();c.moveTo(0,0);c.lineTo(0,-400);c.stroke();c.fillStyle=h.color||'#d94f3d';c.lineWidth=6;c.beginPath();c.moveTo(0,-400);c.lineTo(190,-355+Math.sin((h.t||0)*6)*12);c.lineTo(0,-300);c.closePath();c.fill();c.stroke()},
  cup:(c,h)=>{c.fillStyle=h.color||'#fff';c.lineWidth=7;c.beginPath();c.moveTo(-50,-130);c.lineTo(50,-130);c.lineTo(36,-30);c.lineTo(-36,-30);c.closePath();c.fill();c.stroke();c.beginPath();c.arc(54,-85,26,-1.5,1.5);c.stroke()},
  megaphone:(c,h)=>{c.fillStyle=h.color||'#d94f3d';c.lineWidth=7;c.beginPath();c.moveTo(-20,-70);c.lineTo(-20,-120);c.lineTo(130,-190);c.lineTo(130,0);c.closePath();c.fill();c.stroke()},
  gavel:(c,h)=>{c.lineWidth=12;c.beginPath();c.moveTo(0,0);c.lineTo(10,-120);c.stroke();c.fillStyle='#8a5a3b';c.lineWidth=7;c.beginPath();c.roundRect(-40,-175,100,64,10);c.fill();c.stroke()},
  magnifier:(c,h)=>{c.lineWidth=11;c.beginPath();c.moveTo(0,0);c.lineTo(40,-110);c.stroke();c.fillStyle='rgba(120,190,240,.45)';c.beginPath();c.arc(70,-190,78,0,7);c.fill();c.stroke()}};
/* TOOLS: drawn from the grip (0,0) along +x. L = length, th = default angle (deg, + points down-forward). Work tools are used with  act + target  (see ACTS). */
const TOOLDEF={wrench:{L:230,th:55},hammer:{L:240,th:60},torch:{L:215,th:40},screwdriver:{L:240,th:35},drill:{L:250,th:15},saw:{L:300,th:50},brush:{L:225,th:60},shovel:{L:340,th:70},pickaxe:{L:310,th:65},pen:{L:120,th:45},phone:{L:120,th:-80},flashlight:{L:160,th:20},broom:{L:350,th:70}};
const TOOLS={
  wrench:(c,h)=>{c.fillStyle=h.color||'#aab2bb';c.lineWidth=7;c.beginPath();c.roundRect(0,-13,185,26,13);c.fill();c.stroke();c.beginPath();c.arc(208,0,44,0,7);c.moveTo(224,0);c.arc(208,0,17,0,7,true);c.fill('evenodd');c.stroke()},
  hammer:(c,h)=>{c.fillStyle='#8a5a3b';c.lineWidth=7;c.beginPath();c.roundRect(0,-12,225,24,8);c.fill();c.stroke();c.fillStyle=h.color||'#8d949c';c.beginPath();c.roundRect(190,-54,64,108,9);c.fill();c.stroke()},
  torch:(c,h)=>{c.fillStyle='#2b2d31';c.lineWidth=7;c.beginPath();c.roundRect(0,-17,115,34,10);c.fill();c.stroke();c.fillStyle='#aab2bb';c.beginPath();c.moveTo(115,-13);c.lineTo(190,-7);c.lineTo(190,7);c.lineTo(115,13);c.closePath();c.fill();c.stroke();
    const t=h.t||0,fl=Math.sin(t*40)*6;c.save();c.globalAlpha=.28;c.fillStyle='#ffe38a';c.beginPath();c.arc(225,0,50+fl,0,7);c.fill();c.restore();
    c.fillStyle='#4aa8e8';c.beginPath();c.moveTo(190,-10);c.lineTo(236+fl,0);c.lineTo(190,10);c.closePath();c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(190,-5);c.lineTo(216+fl,0);c.lineTo(190,5);c.closePath();c.fill();
    c.fillStyle='#ffd23f';for(let i=0;i<14;i++){const ph=(t*2.8+i*.0714)%1,a=(rnd(i+3)*2-1)*1.25+.5,d=24+ph*130;c.globalAlpha=1-ph;c.fillRect(228+Math.cos(a)*d,Math.sin(a)*d+ph*ph*90,9*(1-ph)+2,9*(1-ph)+2)}c.globalAlpha=1},
  screwdriver:(c,h)=>{c.fillStyle='#f2c230';c.lineWidth=7;c.beginPath();c.roundRect(0,-21,92,42,17);c.fill();c.stroke();c.fillStyle='#aab2bb';c.beginPath();c.roundRect(92,-7,150,14,5);c.fill();c.stroke()},
  drill:(c,h)=>{c.fillStyle='#f2c230';c.lineWidth=7;c.beginPath();c.roundRect(0,-36,135,72,15);c.fill();c.stroke();c.fillStyle='#2b2d31';c.beginPath();c.roundRect(20,22,38,74,8);c.fill();c.stroke();c.fillStyle='#aab2bb';c.beginPath();c.roundRect(135,-20,34,40,5);c.fill();c.stroke();c.fillRect(169,-6,80,12);c.strokeRect(169,-6,80,12)},
  saw:(c,h)=>{c.fillStyle='#8a5a3b';c.lineWidth=7;c.beginPath();c.roundRect(0,-32,75,64,13);c.fill();c.stroke();c.fillStyle='#cfd6dd';c.beginPath();c.moveTo(75,-24);c.lineTo(315,-8);c.lineTo(315,22);for(let i=0;i<12;i++){c.lineTo(315-i*20-10,22+14);c.lineTo(315-i*20-20,22)}c.lineTo(75,30);c.closePath();c.fill();c.stroke()},
  brush:(c,h)=>{c.fillStyle='#8a5a3b';c.lineWidth=7;c.beginPath();c.roundRect(0,-10,155,20,8);c.fill();c.stroke();c.fillStyle='#aab2bb';c.fillRect(155,-16,30,32);c.strokeRect(155,-16,30,32);c.fillStyle=h.paint||'#d94f3d';c.beginPath();c.roundRect(185,-21,48,42,11);c.fill();c.stroke()},
  shovel:(c,h)=>{c.fillStyle='#8a5a3b';c.lineWidth=7;c.beginPath();c.roundRect(0,-9,240,18,7);c.fill();c.stroke();c.fillStyle='#aab2bb';c.beginPath();c.moveTo(232,-48);c.lineTo(335,-38);c.lineTo(352,0);c.lineTo(335,38);c.lineTo(232,48);c.closePath();c.fill();c.stroke()},
  pickaxe:(c,h)=>{c.fillStyle='#8a5a3b';c.lineWidth=7;c.beginPath();c.roundRect(0,-9,270,18,7);c.fill();c.stroke();c.fillStyle='#8d949c';c.beginPath();c.moveTo(255,-92);c.quadraticCurveTo(340,-20,330,0);c.quadraticCurveTo(340,20,255,92);c.lineTo(268,0);c.closePath();c.fill();c.stroke()},
  pen:(c,h)=>{c.fillStyle=h.color||'#4aa8e8';c.lineWidth=6;c.beginPath();c.roundRect(0,-7,100,14,5);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.moveTo(100,-6);c.lineTo(124,0);c.lineTo(100,6);c.closePath();c.fill()},
  phone:(c,h)=>{c.fillStyle='#2b2d31';c.lineWidth=7;c.beginPath();c.roundRect(0,-36,125,72,13);c.fill();c.stroke();c.fillStyle='#8fd0ff';c.beginPath();c.roundRect(10,-27,105,54,7);c.fill()},
  flashlight:(c,h)=>{c.save();c.globalAlpha=.22;c.fillStyle='#fff3a8';c.beginPath();c.moveTo(150,-32);c.lineTo(760,-230);c.lineTo(760,230);c.lineTo(150,32);c.closePath();c.fill();c.restore();c.fillStyle='#2b2d31';c.lineWidth=7;c.beginPath();c.roundRect(0,-22,112,44,10);c.fill();c.stroke();c.fillStyle='#f2c230';c.beginPath();c.moveTo(112,-30);c.lineTo(152,-40);c.lineTo(152,40);c.lineTo(112,30);c.closePath();c.fill();c.stroke()},
  broom:(c,h)=>{c.fillStyle='#8a5a3b';c.lineWidth=7;c.beginPath();c.roundRect(0,-8,285,16,6);c.fill();c.stroke();c.fillStyle='#e0b84a';c.beginPath();c.moveTo(270,-40);c.lineTo(360,-58);c.lineTo(360,58);c.lineTo(270,40);c.closePath();c.fill();c.stroke()}};
/* x,y = feet position, s = scale (1 = H px tall), dir = 1 faces right / -1 faces left. DRAW ORDER (v3): back leg, torso, HEAD, back arm, front leg, front arm: hands are always drawn on top of the head, never hidden behind it. */
function drawChar(ctx,key,S,x,y,s,dir){
  const C=CAST[key],H=C.H,R=C.R,LW=R*.075,AW=R*.1,torso=.3*H,leg=H-2*R-torso,th=leg/2,sh=leg/2,ua=.19*H,fa=.19*H;
  ctx.save();ctx.translate(x,y);ctx.scale(s*(dir||1),s);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=INK;ctx.fillStyle=INK;
  const yEnd=L=>th*Math.cos(L[0]*D2R)+sh*Math.cos(L[1]*D2R);
  const kk=Math.min(1,Math.abs(S.rot||0)/88),hipY=-mixN(Math.max(yEnd(S.legF),yEnd(S.legB)),(S.hipY||.12)*H,kk)-(S.bob?S.bob*H:0);
  ctx.translate(0,hipY);ctx.rotate((S.rot||0)*D2R);
  const seg=(sx,sy,a1,l1,a2,l2,w)=>{const x1=sx+Math.sin(a1*D2R)*l1,y1=sy+Math.cos(a1*D2R)*l1,x2=x1+Math.sin(a2*D2R)*l2,y2=y1+Math.cos(a2*D2R)*l2;
    ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();return[x2,y2]};
  const hand=(p,hd,sw)=>{if(hd){const td=TOOLDEF[hd.type];ctx.save();ctx.translate(p[0],p[1]);ctx.strokeStyle=INK;ctx.fillStyle=INK;ctx.lineJoin='round';
      if(td&&TOOLS[hd.type]){ctx.rotate(((hd.th??td.th)-S.lean)*D2R+(sw||0));TOOLS[hd.type](ctx,Object.assign({t:S.t},hd))}else if(HELD[hd.type])HELD[hd.type](ctx,Object.assign({t:S.t},hd));ctx.restore()}
    ctx.fillStyle=INK;ctx.beginPath();ctx.ellipse(p[0],p[1],.03*H,.026*H,0,0,7);ctx.fill()};
  const foot=(p,a)=>{ctx.save();ctx.translate(p[0]+.028*H,p[1]-.012*H);ctx.rotate(-a*.3*D2R);ctx.beginPath();ctx.ellipse(0,0,.05*H,.021*H,0,0,7);ctx.fill();ctx.restore()};
  const leg_=L=>foot(seg(0,0,L[0],th,L[1],sh,AW),L[1]),shY=-torso*.9,hd=S.held||{};
  /* an arm: pose angles, or IK toward a world-space target when the actor is working (S.reach[w]={x,y,k,sw}) */
  const arm=(w)=>{const base=w==='F'?S.armF:S.armB,r=S.reach&&S.reach[w];if(!r||r.k<=.001)return{a:base,sw:0};
    let tx=(r.x-x)/(s*(dir||1)),ty=(r.y-y)/s-hipY;const h=hd[w],td=h&&TOOLDEF[h.type];if(td){const a=((h.th??td.th)+(r.sw||0)*57.3)*D2R;tx-=Math.cos(a)*td.L;ty-=Math.sin(a)*td.L}
    const L=S.lean*D2R,c=Math.cos(L),n=Math.sin(L),px=tx*c+ty*n,py=-tx*n+ty*c,a=ik2(0,shY,px,py,ua,fa);return{a:[mixN(base[0],a[0],r.k),mixN(base[1],a[1],r.k)],sw:(r.sw||0)*r.k}};
  leg_(S.legB);
  ctx.save();ctx.rotate(S.lean*D2R);
  ctx.lineWidth=AW;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-S.lean*.4,-torso*.5,0,-torso);ctx.stroke();
  ctx.save();ctx.translate(0,-torso-R*.96+S.breath*H);ctx.rotate(S.tilt*D2R);drawHead(ctx,C,S,R,LW,AW);ctx.restore();
  const aB=arm('B');hand(seg(0,shY,aB.a[0],ua,aB.a[1],fa,AW),hd.B,aB.sw);ctx.restore();
  leg_(S.legF);ctx.save();ctx.rotate(S.lean*D2R);const aF=arm('F');hand(seg(0,shY,aF.a[0],ua,aF.a[1],fa,AW),hd.F,aF.sw);ctx.restore();
  ctx.restore()}
const WORN={ /* ONE worn item per character at a time: cap helmet goggles glasses crown tophat beret */
  cap:(c,R,LW,col)=>{const a=Math.asin(.55/1.05);c.fillStyle=col||'#d94f3d';c.lineWidth=LW;c.beginPath();c.arc(0,0,R*1.05,Math.PI+a,2*Math.PI-a);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(R*.1,-R*.55);c.quadraticCurveTo(R*1.1,-R*.62,R*1.5,-R*.42);c.lineTo(R*.1,-R*.46);c.closePath();c.fill();c.stroke()},
  helmet:(c,R,LW,col)=>{const a=Math.asin(.5/1.08);c.fillStyle=col||'#f2c230';c.lineWidth=LW;c.beginPath();c.arc(0,0,R*1.08,Math.PI+a,2*Math.PI-a);c.closePath();c.fill();c.stroke();
    c.beginPath();c.roundRect(-R*1.2,-R*.58,R*2.4,R*.16,R*.05);c.fill();c.stroke();c.beginPath();c.moveTo(0,-R*1.08);c.lineTo(0,-R*.58);c.stroke()},
  goggles:(c,R,LW,col,fx,fy)=>{c.lineWidth=LW*.8;c.beginPath();c.moveTo(-R*1.0,fy-R*.02);c.lineTo(R*1.0,fy-R*.02);c.stroke();c.fillStyle=col||'rgba(240,170,40,.45)';
    for(const sx of[-1,1]){c.beginPath();c.arc(fx+sx*R*.36,fy,R*.3,0,7);c.fill();c.lineWidth=LW;c.stroke()}},
  glasses:(c,R,LW,col,fx,fy)=>{c.lineWidth=LW*.7;for(const sx of[-1,1]){c.beginPath();c.arc(fx+sx*R*.36,fy,R*.28,0,7);c.stroke()}c.beginPath();c.moveTo(fx-R*.08,fy);c.lineTo(fx+R*.08,fy);c.stroke()},
  crown:(c,R,LW,col)=>{c.fillStyle=col||'#f2c230';c.lineWidth=LW;c.beginPath();c.moveTo(-R*.55,-R*.84);c.lineTo(-R*.64,-R*1.52);c.lineTo(-R*.28,-R*1.2);c.lineTo(0,-R*1.66);c.lineTo(R*.28,-R*1.2);c.lineTo(R*.64,-R*1.52);c.lineTo(R*.55,-R*.84);c.closePath();c.fill();c.stroke()},
  tophat:(c,R,LW,col)=>{c.fillStyle=col||'#2b2d31';c.lineWidth=LW;c.beginPath();c.roundRect(-R*.64,-R*1.95,R*1.28,R*1.05,R*.06);c.fill();c.stroke();c.fillStyle='#d94f3d';c.fillRect(-R*.64,-R*1.2,R*1.28,R*.2);c.strokeRect(-R*.64,-R*1.2,R*1.28,R*.2);
    c.fillStyle=col||'#2b2d31';c.beginPath();c.roundRect(-R*1.08,-R*1.0,R*2.16,R*.2,R*.08);c.fill();c.stroke()},
  beret:(c,R,LW,col)=>{c.fillStyle=col||'#3b5ba5';c.lineWidth=LW;c.beginPath();c.ellipse(-R*.1,-R*.95,R*.95,R*.38,-.15,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(-R*.1,-R*1.3);c.lineTo(-R*.05,-R*1.5);c.stroke()}};
function drawHead(ctx,C,S,R,LW,AW){
  const E=S.e,HF=E.tint||HEAD_FILL;
  if(C.hair){ctx.lineWidth=AW*.8;for(let i=0;i<C.hair;i++){const a=(-90+(i-(C.hair-1)/2)*26)*D2R,x0=Math.cos(a)*R,y0=Math.sin(a)*R,L=R*.34+(i%2)*R*.1,w=Math.sin(S.t*3+i)*.02;
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(x0+Math.cos(a)*L*.6+R*.1*(i-1),y0+Math.sin(a)*L*.7,x0+Math.cos(a+w)*L+R*.05*(i-1),y0+Math.sin(a)*L);ctx.stroke()}}
  ctx.fillStyle=HF;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.fill();
  ctx.save();ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.clip();ctx.fillStyle=HEAD_SHADE;ctx.beginPath();ctx.arc(-R*.22,-R*.2,R*1.08,0,7);ctx.arc(0,0,R*1.6,0,7,true);ctx.fill('evenodd');ctx.restore();
  ctx.lineWidth=LW;ctx.strokeStyle=INK;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.stroke();
  const fx=S.look*R*.3,fy=S.lookY*R*.12-R*.02,eR=R*C.eye*E.eS,pR=eR*C.pupil*E.pS,gap=R*C.eyeGap,sk=E.shake?Math.sin(S.t*60)*R*.012:0;
  const eyes=[[fx-gap*(1-.1*Math.max(0,S.look)),fy,E.lidL,E.bYL,E.bAL,-1],[fx+gap*(1-.1*Math.max(0,-S.look)),fy,E.lidR,E.bYR,E.bAR,1]];
  for(const[ex,ey,lid,by,ba,side]of eyes){
    ctx.save();ctx.translate(ex+sk,ey);ctx.fillStyle='#fff';ctx.lineWidth=LW*.6;ctx.beginPath();ctx.arc(0,0,eR,0,7);ctx.fill();
    ctx.save();ctx.beginPath();ctx.arc(0,0,eR,0,7);ctx.clip();
    const px=S.look*(eR-pR)*.85,py=S.lookY*(eR-pR)*.7;
    if(E.fx==='coin'){ctx.fillStyle='#f2c230';ctx.beginPath();ctx.arc(px,py,eR*.72,0,7);ctx.fill();ctx.lineWidth=LW*.5;ctx.stroke();ctx.fillStyle=INK;ctx.font='900 '+(eR*.95)+'px Arial Black,Arial';ctx.textAlign='center';ctx.fillText('$',px,py+eR*.33)}
    else if(E.fx==='spiral'){ctx.lineWidth=LW*.6;ctx.beginPath();for(let a=0;a<18;a+=.3){const r=eR*.05*a/1.1,aa=a+S.t*8*side;ctx.lineTo(px+Math.cos(aa)*r,py+Math.sin(aa)*r)}ctx.stroke()}
    else{ctx.fillStyle=INK;ctx.beginPath();ctx.arc(px,py,pR,0,7);ctx.fill()}
    const ly=-eR+lid*2*eR;if(lid>0){ctx.fillStyle=HF;ctx.fillRect(-eR*1.1,-eR*1.2,eR*2.2,ly+eR*1.2)}ctx.restore();
    ctx.beginPath();ctx.arc(0,0,eR,0,7);ctx.stroke();
    if(lid>0){const hw=Math.sqrt(Math.max(0,eR*eR-ly*ly));ctx.lineWidth=LW*.7;ctx.beginPath();ctx.moveTo(-hw,ly);ctx.lineTo(hw,ly);ctx.stroke()}
    const bw=R*C.browW*.5;ctx.lineWidth=AW*.8;ctx.save();ctx.translate(0,-eR*1.55-by*eR*.9);ctx.rotate(-ba*side*D2R);
    ctx.beginPath();ctx.moveTo(-bw,0);ctx.lineTo(bw,0);ctx.stroke();ctx.restore();ctx.restore()}
  ctx.save();ctx.translate(fx*.9,fy+R*.55);ctx.lineWidth=LW*.75;ctx.strokeStyle=INK;ctx.fillStyle=INK;
  const m=E.mouth,w=R*.26;ctx.beginPath();
  if(m==='line'){ctx.moveTo(-w,0);ctx.lineTo(w,0);ctx.stroke()}
  else if(m==='flat-skew'){ctx.moveTo(-w,R*.03);ctx.lineTo(w,-R*.04);ctx.stroke()}
  else if(m==='frown'){ctx.moveTo(-w,R*.06);ctx.quadraticCurveTo(0,-R*.12,w,R*.06);ctx.stroke()}
  else if(m==='smirk'){ctx.moveTo(-w,R*.02);ctx.quadraticCurveTo(w*.3,R*.08,w*1.1,-R*.1);ctx.stroke()}
  else if(m==='smile'){ctx.moveTo(-w*1.1,-R*.04);ctx.quadraticCurveTo(0,R*.22,w*1.1,-R*.04);ctx.stroke()}
  else if(m==='grin'){ctx.moveTo(-w*1.25,-R*.04);ctx.quadraticCurveTo(0,R*.3,w*1.25,-R*.04);ctx.closePath();ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.lineWidth=LW*.4;ctx.beginPath();ctx.moveTo(-w*1.2,R*.02);ctx.lineTo(w*1.2,R*.02);ctx.stroke()}
  else if(m==='wavy'||m==='wavy-small'){const k=m==='wavy'?1:.7;ctx.moveTo(-w*k,0);for(let i=1;i<=4;i++)ctx.lineTo(-w*k+i*w*k/2,(i%2?-1:1)*R*.04);ctx.stroke()}
  else if(m==='o'){ctx.ellipse(0,R*.04,R*.1,R*.14,0,0,7);ctx.fill()}
  else if(m==='o-small'){ctx.ellipse(0,R*.04,R*.06,R*.08,0,0,7);ctx.fill()}
  else if(m==='teeth'){const ww=w*1.05,hh=R*.17;ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(-ww,-hh/2,ww*2,hh,R*.04);ctx.fill();ctx.stroke();
    ctx.lineWidth=LW*.4;ctx.beginPath();for(let i=-2;i<=2;i++){ctx.moveTo(i*ww*.4,-hh/2);ctx.lineTo(i*ww*.4,hh/2)}ctx.stroke()}
  else{const ww=w*1.25,hh=R*(m==='shout'?.4:.3);ctx.ellipse(0,hh*.3,ww,hh,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-ww*.75,-hh*.55,ww*1.5,hh*.35)}
  ctx.restore();
  if(E.sweat){ctx.fillStyle='#4aa8e8';ctx.strokeStyle=INK;ctx.lineWidth=LW*.5;const sx=R*.95,sy=-R*.55+((S.t*1.2)%1)*R*.5;ctx.beginPath();ctx.moveTo(sx,sy-R*.2);ctx.quadraticCurveTo(sx+R*.16,sy+R*.02,sx,sy+R*.1);ctx.quadraticCurveTo(sx-R*.16,sy+R*.02,sx,sy-R*.2);ctx.fill();ctx.stroke()}
  if(E.tear){ctx.fillStyle='#4aa8e8';ctx.strokeStyle=INK;ctx.lineWidth=LW*.5;const ty=R*.1+((S.t*1.4)%1)*R*.6;ctx.beginPath();ctx.ellipse(-R*.5,ty,R*.06,R*.1,0,0,7);ctx.fill();ctx.stroke()}
  if(S.worn&&WORN[S.worn.type]){ctx.strokeStyle=INK;WORN[S.worn.type](ctx,R,LW,S.worn.color,fx,fy)}
}

/* ===== 2. HYPERFLOW ENGINE: camera, actors, transitions, motion blur ===== */
const W=1080,HH=1920,GROUND=1330,UNIT=.56,FPS=30; /* 9:16. TALL is 560 px tall at zoom 1. For 16:9 set W=1920,HH=1080 and lay scenes out again */
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=mixN,rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const EZ={lin:k=>k,in:k=>k*k*k,out:k=>1-Math.pow(1-k,3),inout:k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,
  expo:k=>k>=1?1:1-Math.pow(2,-10*k),back:k=>{const c=1.4;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)},
  flow:k=>{const s=k*k*(3-2*k);return k+(s-k)*.55}}; /* flow = never fully stops */
let CAM={x:540,y:1000,z:1,r:0},PAR=1,HEADS=[];      /* current camera, current layer parallax, head circles of the current shot */
const LOCKED_WORN={TALL:null,SHORT:null};            /* set ONE item per character once if the story needs it, e.g. LOCKED_WORN.SHORT={type:'tophat'} */
const tv=(a,k)=>Array.isArray(a)?mix(a[0],a[1],k):a;
function camAt(sh,t){const kf=sh._cam,k=clamp((t-sh.t0)/(sh.t1-sh.t0));let i=0;while(i<kf.length-2&&k>kf[i+1].k)i++;
  const a=kf[i],b=kf[i+1],u=clamp((k-a.k)/(b.k-a.k||1)),e=EZ[b.ease||'flow'](u),lt=t-sh.t0;let sx=0,sy=0;
  for(const s of sh._shake||[]){const d=lt-s.at;if(d>0&&d<1){const f=Math.exp(-d*7)*s.amp;sx+=Math.sin(d*83)*f;sy+=Math.cos(d*71)*f}}
  return{x:mix(a.x,b.x,e)+sx+Math.sin(t*2.3)*2.5,y:mix(a.y,b.y,e)+sy+Math.cos(t*1.9)*2.5,z:mix(a.z,b.z,e)*(1+Math.sin(t*1.7)*.004),r:mix(a.r||0,b.r||0,e)+Math.sin(t*1.1)*.25}}
function applyCam(ctx,c,par=1){ctx.translate(W/2,HH/2);ctx.rotate(c.r*Math.PI/180);const z=1+(c.z-1)*par;ctx.scale(z,z);ctx.translate(-(c.x-W/2)*par-W/2,-(c.y-HH/2)*par-HH/2)}
/* WORK ACTIONS: actor option  act:'weld', target:[x,y]  (target = where the tool TIP works, world coordinates). The body bends, the arm reaches with IK, the tool is in the hand and moves like the real job. seq entries may change act/target; act:'none' stops. */
const ACTS={bolt:{tool:'wrench',kind:'turn',pose:'crouch',ly:.6},screw:{tool:'screwdriver',kind:'turn',pose:'lean',ly:.5},weld:{tool:'torch',kind:'weld',pose:'crouch',ly:.6},hammer:{tool:'hammer',kind:'hit',pose:'lean',ly:.5},
  saw:{tool:'saw',kind:'saw',pose:'lean',ly:.5},paint:{tool:'brush',kind:'paint',pose:'lean',ly:.3},dig:{tool:'shovel',kind:'dig',pose:'lean',ly:.6},pick:{tool:'pickaxe',kind:'hit',pose:'lean',ly:.5},
  drill:{tool:'drill',kind:'drill',pose:'lean',ly:.4},sweep:{tool:'broom',kind:'sweep',pose:'lean',ly:.6},write:{tool:'pen',kind:'write',pose:'lean',ly:.5},light:{tool:'flashlight',kind:'hold',pose:'lean',ly:.3},
  type:{kind:'tap',pose:'type',both:1,ly:.4},touch:{kind:'hold',pose:'lean',ly:.3},phone:{tool:'phone',kind:'hold',pose:'phone',ly:0},none:{}};
const MOTION={turn:t=>[Math.cos(t*9)*12,Math.sin(t*9)*12,.45*Math.sin(t*9)],hit:t=>{const u=Math.pow(Math.max(0,Math.sin(t*7)),2);return[0,-130*u,-1.1*u]},weld:t=>[Math.sin(t*.9)*80,Math.sin(t*23)*4,.05*Math.sin(t*17)],
  saw:t=>[Math.sin(t*11)*55,Math.sin(t*11)*8,0],paint:t=>[Math.sin(t*4)*85,Math.sin(t*8)*22,.2*Math.sin(t*4)],dig:t=>{const u=(Math.sin(t*5)+1)/2;return[u*25,-140*u,.6*u]},drill:t=>[0,Math.sin(t*45)*4,0],
  sweep:t=>[Math.sin(t*4)*130,0,0],write:t=>[Math.sin(t*6)*30,Math.sin(t*12)*6,0],tap:t=>[0,Math.max(0,Math.sin(t*14))*-14,0],hold:t=>[0,0,0]};
/* what an actor does at shot-time lt: poses and expressions BLEND over 0.18 s (no popping) */
function actorNow(a,lt){const ks=a._ks;let i=0;while(i<ks.length-1&&lt>=ks[i+1].at)i++;const K=ks[i],P=ks[i-1]||K,u=i?EZ.inout(clamp((lt-K.at)/.18)):1;
  const rk=mix(P.target&&P.kind?1:0,K.target&&K.kind?1:0,u),src=(K.target&&K.kind)?K:P;let reach=null;
  if(rk>.001&&src.target){const m=MOTION[src.kind]||MOTION.hold,o=m(lt+(a.seed||0));reach={F:{tgt:src.target,dx:o[0],dy:o[1],sw:o[2],k:rk,both:false}};if(src.both)reach.B={tgt:src.target,dx:0,dy:(Math.max(0,Math.sin(lt*14+1.7))*-14),sw:0,k:rk,off:40,both:true};if(reach.F&&src.both)reach.F.off=-40}
  return{pose:blendPose(P.P,K.P,u),expr:blendExpr(P.E,K.E,u),look:mix(P.look,K.look,u),lookY:mix(P.lookY,K.lookY,u),held:K.held,worn:K.worn,reach,pop:i&&K.pop?Math.max(0,1-(lt-K.at)/.2):0}}
function strideOf(key,s,run){const C=CAST[key],L=(C.H-2*C.R-.3*C.H)*UNIT*s;return 2*L*Math.sin((run?55:34)*D2R)}
function drawShot(ctx,sh,t,camO){
  const c=camO||camAt(sh,t),sc=SCENES[sh.scene]||SCENES[Object.keys(SCENES)[0]],lt=Math.max(0,t-sh.t0),k=clamp((t-sh.t0)/(sh.t1-sh.t0));CAM=c;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=sc.bg;ctx.fillRect(0,0,W,HH);ctx.restore();
  const L=(par,fn)=>{ctx.save();applyCam(ctx,c,par);const o=PAR;PAR=par;try{fn()}finally{PAR=o}ctx.restore()};
  try{sc.draw(ctx,t,L,sh)}catch(e){SCENE_ERR.add(String(e.message).slice(0,90));ctx.restore&&0}
  HEADS=[];
  L(1,()=>{const v=VP(),acts=(sh.actors||[]).slice().sort((p,q)=>(q.dz||0)-(p.dz||0));
    for(const a of acts){const dz=a.dz||0,kk=kd(dz),X=tv(a.x,k),Y=tv(a.y??GROUND,k),px=v[0]+(X-v[0])*kk,py=v[1]+(Y-v[1])*kk,s=UNIT*(a.s||1)*kk,C=CAST[a.c];
      const st=actorNow(a,lt);let pose=st.pose;
      const moving=Array.isArray(a.x),wk=a.walk===true||(a.walk===undefined&&moving&&!a.still);
      if(typeof a.walk==='number')pose=walkPose(lt*a.walk,a.run);
      else if(wk&&moving)pose=walkPose(Math.abs(X-a.x[0])/strideOf(a.c,a.s||1,a.run)*Math.PI,a.run);
      const dir=a.dir??(moving?(Math.sign(a.x[1]-a.x[0])||1):1);
      const lk=st.look;
      let rch=null;if(st.reach){rch={};for(const w of['F','B']){const r=st.reach[w];if(!r)continue;let tx,ty;if(typeof r.tgt==='string'){const hx=px,hy=py-s*(C.H-C.R),R_=s*C.R;tx=hx+dir*R_*(r.tgt==='mouth'?.55:.95);ty=hy+R_*(r.tgt==='mouth'?.55:.1)}else{tx=tv(r.tgt[0],k);ty=tv(r.tgt[1],k)}rch[w]={x:tx+(r.off||0)+(r.dx||0)*(dir<0?-1:1),y:ty+(r.dy||0),sw:r.sw,k:r.k}}}
      const S=charState(a.c,pose,st.expr,t,{reach:rch,look:lk,lookY:st.lookY,seed:a.seed??(a.c==='TALL'?0:a.c==='SHORT'?1:2),worn:st.worn||LOCKED_WORN[a.c],held:st.held});
      HEADS.push([px,py-s*(C.H-C.R),s*C.R]);
      if(!a.noShadow){ctx.save();ctx.fillStyle='rgba(20,20,30,.11)';ctx.beginPath();ctx.ellipse(px,py+4,s*C.H*.17,s*C.H*.035,0,0,7);ctx.fill();ctx.restore()}
      ctx.save();ctx.translate(px,py);ctx.scale(1+st.pop*.07,1-st.pop*.07);ctx.translate(-px,-py);drawChar(ctx,a.c,S,px,py,s,dir);ctx.restore()}});
  if(sc.front){try{sc.front(ctx,t,L,sh)}catch(e){SCENE_ERR.add(String(e.message).slice(0,90))}}
  L(1,()=>{(sh._fx||[]).forEach(f=>FX[f.type]&&FX[f.type](ctx,t-sh.t0,f))});
}
/* transitions: a window of d seconds centred on each shot boundary */
function frameAt(ctx,t){
  let i=SHOTS.findIndex(s=>t>=s.t0&&t<s.t1);if(i<0)i=SHOTS.length-1;
  const A=SHOTS[i],nextS=SHOTS[i+1],prevS=SHOTS[i-1];let tr=null,u=0;
  if(nextS&&A.out&&A.out.type!=='cut'){const d=A.out.d||.4,s=A.t1-d/2;if(t>=s){tr=A;u=(t-s)/d}}
  if(!tr&&prevS&&prevS.out&&prevS.out.type!=='cut'){const d=prevS.out.d||.4,e=prevS.t1+d/2;if(t<e){tr=prevS;u=(t-(prevS.t1-d/2))/d}}
  if(!tr){drawShot(ctx,A,t);return}
  u=clamp(u);const a=tr,b=SHOTS[SHOTS.indexOf(tr)+1],o=a.out,e=EZ.in(u),e2=EZ.out(u);
  const ca=camAt(a,Math.min(t,a.t1)),cb=camAt(b,Math.max(t,b.t0));
  if(o.type==='zoom'){const P=o.at||[W/2,GROUND-300],f=Math.exp(Math.log(o.zmax||2.6)*e);
    const cA={x:mix(ca.x,P[0],e*.9),y:mix(ca.y,P[1],e*.9),z:ca.z*f,r:ca.r+e*(o.roll||0)};
    drawShot(ctx,a,Math.min(t,a.t1),cA);
    const sx=W/2+(P[0]-cA.x)*cA.z,sy=HH/2+(P[1]-cA.y)*cA.z,rad=Math.hypot(W,HH)*1.05*e2*e2+10;
    ctx.save();ctx.beginPath();ctx.arc(sx,sy,rad,0,7);ctx.clip();
    drawShot(ctx,b,Math.max(t,b.t0),{x:cb.x,y:cb.y,z:cb.z*(1+1.2*(1-e2)),r:cb.r});ctx.restore();
    ctx.lineWidth=14;ctx.strokeStyle=INK;ctx.beginPath();ctx.arc(sx,sy,rad,0,7);ctx.stroke();
  }else if(o.type==='flash'){drawShot(ctx,u<.5?a:b,u<.5?Math.min(t,a.t1):Math.max(t,b.t0));
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=Math.pow(1-Math.abs(u*2-1),1.6)*.95;ctx.fillStyle='#fff';ctx.fillRect(0,0,W,HH);ctx.restore();
  }else{ /* whip / fall: both scenes slide along one axis with roll and blur streaks */
    const vert=o.type==='fall',dir=o.dir||1,off=(vert?HH:W)*dir,mv=mix(0,off,EZ.flow(u));
    for(const[sh,cam,shift,tt]of[[a,ca,-mv,Math.min(t,a.t1)],[b,cb,off-mv,Math.max(t,b.t0)]]){ctx.save();ctx.beginPath();ctx.rect(vert?0:shift,vert?shift:0,W,HH);ctx.clip();
      ctx.translate(vert?0:shift,vert?shift:0);drawShot(ctx,sh,tt,Object.assign({},cam,{r:cam.r+(o.roll||4)*Math.sin(u*Math.PI)}));ctx.restore()}
    const sp=Math.sin(u*Math.PI);ctx.save();ctx.globalAlpha=.5*sp;ctx.strokeStyle=INK;ctx.lineWidth=5;
    for(let n=0;n<14;n++){const y=(n*137+t*900)%HH,l=300+sp*600,x0=(W-l)*((n*53)%10)/10;ctx.beginPath();ctx.moveTo(vert?y%W:x0,vert?0:y);ctx.lineTo(vert?y%W:x0+l,vert?l:y);ctx.stroke()}ctx.restore();
  }
}
/* motion blur: average 5 sub-frames while the camera or a transition moves fast (never disable) */
let ACC=null;
function renderFrame(t,cv,ctx,fast){if(!fast){frameAt(ctx,t);return}
  if(!ACC||ACC.width!==cv.width||ACC.height!==cv.height){ACC=document.createElement('canvas');ACC.width=cv.width;ACC.height=cv.height}
  const a=ACC.getContext('2d'),N=8;a.setTransform(1,0,0,1,0,0);a.clearRect(0,0,ACC.width,ACC.height);
  for(let k=0;k<N;k++){frameAt(ctx,t+(k/(N-1)-.5)*(1/FPS)*.8);a.globalAlpha=1/(k+1);a.drawImage(cv,0,0)}
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.drawImage(ACC,0,0)}
function isFast(t){for(const s of SHOTS){if(s.out&&s.out.type!=='cut'){const d=s.out.d||.4;if(Math.abs(t-s.t1)<d/2+.02)return true}}
  const i=SHOTS.findIndex(s=>t>=s.t0&&t<s.t1);if(i<0)return false;const a=camAt(SHOTS[i],t),b=camAt(SHOTS[i],t+1/FPS);
  return Math.hypot(a.x-b.x,a.y-b.y)>26||Math.abs(Math.log(b.z/a.z))>.035}

/* ---- short-hands for the story part ---- */
const K=(k,x,y,z,r,ease)=>({k,x,y,z,r,ease}),A=(c,x,o)=>Object.assign({c,x},o||{});
const headPos=(k,x,s=1)=>[x,GROUND-UNIT*s*(CAST[k].H-CAST[k].R)];   /* world position of a head centre: aim close-ups here */
/* camera move templates. k is 0..1 inside the shot, or 'w3' (when the 3rd word of the shot is spoken). dt = seconds offset */
const CAMS={
  push:(x,y,z0,z1,r0=0,r1=0)=>[K(0,x,y,z0,r0),K(1,x,y,z1,r1)],
  pull:(x,y,z0,z1,r0=0)=>[K(0,x,y,z0,r0),K(1,x,y,z1,0,'out')],
  slide:(x0,x1,y,z,r0=0,r1=0)=>[K(0,x0,y,z,r0),K(1,x1,y,z,r1)],
  crane:(x,y0,y1,z0,z1)=>[K(0,x,y0,z0),K(1,x,y1,z1,0,'out')],
  orbit:(x,y,z0,z1,r0=-5,r1=5)=>[K(0,x,y,z0,r0),K(1,x,y,z1,r1)],
  reveal:(hx,hy,x,y,z1=1)=>[K(0,hx,hy,3.1),K(1,x,y,z1,0,'out')],
  punch:(x,y,z0,hx,hy,z1,at='mid')=>[K(0,x,y,z0),K(at,x,y,z0),Object.assign(K(at,hx,hy,z1,0,'expo'),{dt:.2}),K(1,hx,hy,z1*1.04)],
  ramp:(x0,x1,y,z0,z1)=>[K(0,x0,y,z0),Object.assign(K(.35,mix(x0,x1,.8),y,mix(z0,z1,.8),0,'out')),K(1,x1,y,z1,0,'lin')]};

/* ===== 3. 3D WORLD KIT: real one-point perspective for the SURROUNDINGS. Characters stay flat 2D. ===== */
/* Every object is extruded toward the camera's vanishing point VP(), so when the camera moves, pans or dollies the sides, tops and floors change like real 3D. */
const FOC=()=>900/Math.pow(Math.max(.6,CAM.z),.7);                    /* focal distance: shrinks as the camera dollies in, so depth exaggerates */
const kd=d=>1/(1+Math.max(d,-FOC()*.8)/FOC());                        /* depth scale: 1 on the stage plane, <1 farther away, >1 nearer than the stage */
const VP=()=>[(CAM.x-W/2)*PAR+W/2,(CAM.y-HH/2)*PAR+HH/2];            /* vanishing point in the current layer */
function pj(p,d){const v=VP(),k=kd(d);return[v[0]+(p[0]-v[0])*k,v[1]+(p[1]-v[1])*k]}
function shade(hex,k){let h=String(hex).replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16),f=v=>Math.round(k<0?v*(1+k):v+(255-v)*k);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
function paint(mode,fill){fill=fill||'#cfd6dd';if(mode==='hero')return{f:fill,s:shade(fill,-.25),t:shade(fill,.2),line:INK,lw:6};
  const b=shade(fill,mode==='ghost'?.82:.7);return{f:b,s:shade(fill,mode==='ghost'?.7:.55),t:shade(fill,.84),line:mode==='ghost'?'#c3c8cf':'#8d949c',lw:mode==='ghost'?2.5:3.4}}
function poly(c,pts,fill,stroke=true){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();if(stroke)c.stroke()}
function txt(c,s,x,y,size,col,max){c.save();c.fillStyle=col||INK;c.font='900 '+size+'px Arial Black,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,max);c.restore()}
/* box: (x,y) = centre of the floor contact line of the FRONT face, w wide, h tall, d deep. z0 = how far behind the stage plane the front face sits. mode 'hero' (bold, the story object) | 'set' (pale) | 'ghost' (far, faint) */
function box3(c,x,y,w,h,d,fill,mode='set',z0=0){const P=paint(mode,fill),v=VP(),x0=x-w/2,x1=x+w/2,y0=y-h,y1=y;
  const fl=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(p=>pj(p,z0)),bk=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(p=>pj(p,z0+d));
  c.save();c.lineJoin='round';c.strokeStyle=P.line;c.lineWidth=P.lw;
  if(v[1]<fl[0][1])poly(c,[fl[0],fl[1],bk[1],bk[0]],P.t);
  if(v[1]>fl[3][1]&&d>0)poly(c,[fl[3],fl[2],bk[2],bk[3]],P.s);
  if(v[0]>fl[1][0])poly(c,[fl[1],fl[2],bk[2],bk[1]],P.s);
  if(v[0]<fl[0][0])poly(c,[fl[0],fl[3],bk[3],bk[0]],P.s);
  poly(c,fl,P.f);c.restore();return{x:fl[0][0],y:fl[0][1],w:fl[1][0]-fl[0][0],h:fl[3][1]-fl[0][1],k:(fl[1][0]-fl[0][0])/w}}
/* any outline extruded in depth: pts are [x,y] on the stage plane (convex-ish shapes look best) */
function prism3(c,pts,d,fill,mode='set',z0=0){const P=paint(mode,fill),v=VP(),F=pts.map(p=>pj(p,z0)),B=pts.map(p=>pj(p,z0+d)),n=F.length;let ar=0;
  for(let i=0;i<n;i++){const a=F[i],b=F[(i+1)%n];ar+=a[0]*b[1]-b[0]*a[1]}const sg=ar>0?1:-1;
  c.save();c.lineJoin='round';c.strokeStyle=P.line;c.lineWidth=P.lw;
  for(let i=0;i<n;i++){const a=F[i],b=F[(i+1)%n],ex=b[0]-a[0],ey=b[1]-a[1];if(ey*sg*(v[0]-a[0])-ex*sg*(v[1]-a[1])>0)poly(c,[a,b,B[(i+1)%n],B[i]],i%2?P.s:P.t)}
  poly(c,F,P.f);c.restore();return F}
function cyl3(c,x,y,r,h,fill,mode='set',z0=0){const P=paint(mode,fill),q=pj([x,y],z0),k=kd(z0),R=r*k,H=h*k,ry=R*.3;c.save();c.lineJoin='round';c.strokeStyle=P.line;c.lineWidth=P.lw;
  c.beginPath();c.moveTo(q[0]-R,q[1]-H);c.lineTo(q[0]-R,q[1]);c.ellipse(q[0],q[1],R,ry,0,Math.PI,0,true);c.lineTo(q[0]+R,q[1]-H);c.closePath();c.fillStyle=P.f;c.fill();c.stroke();
  c.beginPath();c.ellipse(q[0],q[1]-H,R,ry,0,0,7);c.fillStyle=P.t;c.fill();c.stroke();c.restore();return{x:q[0],y:q[1],r:R,h:H}}
function cone3(c,x,y,r,h,fill,mode='set',z0=0){const P=paint(mode,fill),q=pj([x,y],z0),k=kd(z0),R=r*k,H=h*k;c.save();c.lineJoin='round';c.strokeStyle=P.line;c.lineWidth=P.lw;
  poly(c,[[q[0]-R,q[1]],[q[0],q[1]-H],[q[0]+R,q[1]]],P.f);poly(c,[[q[0],q[1]-H],[q[0]+R,q[1]],[q[0]+R*.1,q[1]+R*.22]],P.s);c.restore()}
let ROOM=null;
/* a whole room in perspective: back wall, floor, ceiling, side walls. depth = how far away the back wall is. Call first inside L(1,...). */
function room3(c,o={}){const D=o.depth||1000,xL=o.xL??-700,xR=o.xR??1780,yT=o.top??GROUND-1500,yB=GROUND,v=VP(),k=kd(D),B=p=>[v[0]+(p[0]-v[0])*k,v[1]+(p[1]-v[1])*k];
  const wall=o.wall||'#F3F0EA',fl=o.floor||'#E4DED2',ln=o.line||'rgba(110,100,90,.28)',tl=B([xL,yT]),tr=B([xR,yT]),bl=B([xL,yB]),br=B([xR,yB]);
  ROOM={B,k,D,xL,xR,yT,yB};c.save();c.lineJoin='round';
  c.fillStyle=fl;c.fillRect(xL,yB,xR-xL,3200);poly(c,[[xL,yB],[xR,yB],br,bl],fl,false);
  poly(c,[tl,tr,br,bl],wall,false);
  if(v[1]>yT)poly(c,[[xL,yT],[xR,yT],tr,tl],shade(wall,-.05),false);
  if(v[0]>xL)poly(c,[[xL,yT],[xL,yB],bl,tl],shade(wall,-.08),false);
  if(v[0]<xR)poly(c,[[xR,yT],[xR,yB],br,tr],shade(wall,-.08),false);
  poly(c,[bl,br,[br[0],br[1]-70*k],[bl[0],bl[1]-70*k]],shade(wall,-.12),false);
  c.strokeStyle=ln;c.lineWidth=3;const near=-FOC()*.75;
  if(o.floorStyle!=='none'){for(let x=xL;x<=xR;x+=o.step||200){const a=pj([x,yB],D),b=pj([x,yB],near);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
    if(o.floorStyle!=='planks')for(const d of[near*.8,near*.5,near*.25,0,150,330,560,820]){if(d>D)continue;const a=pj([xL,yB],d),b=pj([xR,yB],d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}}
  c.strokeStyle='rgba(90,85,80,.45)';c.lineWidth=3.5;c.beginPath();c.moveTo(bl[0],bl[1]);c.lineTo(br[0],br[1]);c.moveTo(tl[0],tl[1]);c.lineTo(tr[0],tr[1]);c.stroke();c.restore();return ROOM}
/* things hung on the back wall (window, door, picture, map, clock, poster). x,y,w,h are on the wall plane: x,y = top-left in stage units */
function wallRect(c,x,y,w,h,fill,mode='set',draw){const R=ROOM,P=paint(mode,fill),a=R.B([x,y]),b=R.B([x+w,y+h]);c.save();c.lineJoin='round';c.strokeStyle=P.line;c.lineWidth=P.lw;
  c.fillStyle=mode==='hero'?fill:P.f;c.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);c.strokeRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);if(draw)draw(c,a[0],a[1],b[0]-a[0],b[1]-a[1]);c.restore();return{x:a[0],y:a[1],w:b[0]-a[0],h:b[1]-a[1]}}
/* outdoor ground plane to the horizon, with optional stripes (fields, road) */
function ground3(c,col,o={}){const v=VP(),D=o.depth||4200,hy=pj([0,GROUND],D)[1],lc=o.line||'rgba(60,90,60,.22)';c.save();c.fillStyle=col;c.fillRect(-2500,hy,6000,4000);
  c.strokeStyle=lc;c.lineWidth=3;for(const d of[-FOC()*.6,-FOC()*.3,0,200,500,900,1500,2400,3400]){const y=pj([0,GROUND],d)[1];c.beginPath();c.moveTo(-2500,y);c.lineTo(3600,y);c.stroke()}
  if(o.road){const a=o.road,L=pj([a[0],GROUND],D),R2=pj([a[1],GROUND],D),L2=pj([a[0],GROUND],-FOC()*.7),R3=pj([a[1],GROUND],-FOC()*.7);poly(c,[L,R2,R3,L2],o.roadCol||'#9aa0a8',false)}c.restore();return hy}
function hills(c,col,depth,amp,seed=1,base){const y0=pj([0,base??GROUND],depth)[1],k=kd(depth);c.save();c.fillStyle=col;c.beginPath();c.moveTo(-2500,y0+600);
  for(let x=-2500;x<=3600;x+=80)c.lineTo(x,y0-(Math.sin(x*.0021*seed+seed)*.5+Math.sin(x*.0053+seed*2)*.3+.8)*amp*k);c.lineTo(3600,y0+600);c.closePath();c.fill();c.restore()}
function cloud(c,x,y,s,t,spd=12){const X=((x+t*spd)%3200)-800;c.save();c.fillStyle='#fff';c.strokeStyle='#cfd6dd';c.lineWidth=3;c.beginPath();c.arc(X,y,50*s,0,7);c.arc(X+60*s,y-24*s,60*s,0,7);c.arc(X+130*s,y,48*s,0,7);c.arc(X+60*s,y+16*s,52*s,0,7);c.fill();c.restore()}
function sun(c,x,y,r,col){c.save();c.fillStyle=col||'#f6d36a';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore()}
/* water plane with moving waves, to the horizon */
function sea3(c,t,col,o={}){const D=o.depth||4200,hy=pj([0,GROUND],D)[1];c.save();c.fillStyle=col;c.fillRect(-2500,hy,6000,4000);c.strokeStyle=o.line||'rgba(255,255,255,.55)';c.lineWidth=5;c.lineCap='round';
  for(let i=0;i<16;i++){const d=-FOC()*.7+i*i*22,y=pj([0,GROUND],d)[1]+Math.sin(t*1.4+i)*5,k=kd(d);c.beginPath();for(let x=-2500;x<3600;x+=60){const yy=y+Math.sin(x*.012/k*.3+t*2+i)*7*k;x===-2500?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}c.restore();return hy}
/* ---- PROPS (x = centre, y = floor contact; mode 'hero' for THE story object, otherwise 'set') ---- */
function crate(c,x,y,s,mode,fill='#c58b55',z0=0){const f=box3(c,x,y,s,s*.9,s*.8,fill,mode,z0);c.save();c.strokeStyle=mode==='hero'?INK:'#8d949c';c.lineWidth=4;c.beginPath();c.moveTo(f.x,f.y);c.lineTo(f.x+f.w,f.y+f.h);c.moveTo(f.x+f.w,f.y);c.lineTo(f.x,f.y+f.h);c.stroke();c.restore();return f}
function barrel(c,x,y,r,h,mode,fill='#a8744a',z0=0){const q=cyl3(c,x,y,r,h,fill,mode,z0);c.save();c.strokeStyle=mode==='hero'?INK:'#8d949c';c.lineWidth=4;for(const f of[.3,.7]){c.beginPath();c.ellipse(q.x,q.y-q.h*f,q.r,q.r*.3,0,0,Math.PI);c.stroke()}c.restore()}
function table(c,x,y,w,mode,fill='#8a5a3b',z0=0){const h=w*.38,d=w*.55,lw=w*.06;for(const[dx,dz]of[[-1,1],[1,1]])box3(c,x+dx*(w/2-lw),y,lw,h,lw,fill,mode,z0+d);
  for(const dx of[-1,1])box3(c,x+dx*(w/2-lw),y,lw,h,lw,fill,mode,z0);return box3(c,x,y-h,w,w*.07,d,fill,mode,z0)}
function chair(c,x,y,s,mode,fill='#a8744a',z0=0){const lw=s*.09;box3(c,x-s*.4,y,lw,s*.5,lw,fill,mode,z0+s*.5);box3(c,x+s*.4,y,lw,s*.5,lw,fill,mode,z0+s*.5);box3(c,x-s*.4,y,lw,s*.5,lw,fill,mode,z0);box3(c,x+s*.4,y,lw,s*.5,lw,fill,mode,z0);
  box3(c,x,y-s*.5,s,s*.1,s*.55,fill,mode,z0);box3(c,x,y-s*.6,s,s*.7,s*.08,fill,mode,z0+s*.5)}
function sofa(c,x,y,w,mode,fill='#9fb4d4',z0=0){const h=w*.4;box3(c,x,y-h*.15,w,h*.55,w*.42,fill,mode,z0+w*.05);box3(c,x,y-h*.1,w,h*.9,w*.14,fill,mode,z0+w*.34);box3(c,x-w*.46,y-h*.15,w*.12,h*.7,w*.4,fill,mode,z0);box3(c,x+w*.46,y-h*.15,w*.12,h*.7,w*.4,fill,mode,z0)}
function counter3(c,x,y,w,mode,fill='#8a5a3b',z0=0){const f=box3(c,x,y,w,w*.3,w*.22,fill,mode,z0);box3(c,x,y-w*.3,w*1.04,w*.04,w*.26,shade(fill,.1),mode,z0-w*.02);return f}
function shelf(c,x,y,w,h,mode,fill='#a8744a',z0=0){box3(c,x,y,w,h,w*.25,fill,mode,z0);const cols=['#d94f3d','#4aa8e8','#f2c230','#5bb36a','#8a5a3b'];
  for(let r=0;r<3;r++)for(let i=0;i<7;i++){const q=pj([x-w*.42+i*w*.12,y-h*.1-r*h*.31],z0),k=kd(z0);c.save();c.fillStyle=mode==='hero'?cols[(i+r)%5]:shade(cols[(i+r)%5],.7);c.strokeStyle=mode==='hero'?INK:'#8d949c';c.lineWidth=3;c.fillRect(q[0],q[1]-h*.22*k,w*.09*k,h*.22*k);c.strokeRect(q[0],q[1]-h*.22*k,w*.09*k,h*.22*k);c.restore()}}
function lamp3(c,x,y,h,mode,z0=0){cyl3(c,x,y,h*.12,h*.03,'#cfd6dd',mode,z0);const q=pj([x,y],z0),k=kd(z0);c.save();c.strokeStyle=mode==='hero'?INK:'#8d949c';c.lineWidth=5;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0],q[1]-h*.75*k);c.stroke();c.restore();
  const a=pj([x-h*.17,y-h*.95],z0),b=pj([x+h*.17,y-h*.95],z0),cc=pj([x+h*.27,y-h*.7],z0),d=pj([x-h*.27,y-h*.7],z0);c.save();c.strokeStyle=mode==='hero'?INK:'#8d949c';c.lineWidth=4;poly(c,[a,b,cc,d],mode==='hero'?'#f2c230':'#f7ecc4');c.restore()}
function tv3(c,x,y,w,mode,screen,z0=0){const h=w*.62,f=box3(c,x,y-h*.1,w,h*.85,w*.22,'#2b2d31',mode==='ghost'?'ghost':'hero',z0);c.save();c.fillStyle=screen||'#16181b';c.fillRect(f.x+f.w*.05,f.y+f.h*.07,f.w*.9,f.h*.78);c.restore();return f}
function laptop(c,x,y,w,mode,screen,z0=0){box3(c,x,y,w,w*.05,w*.7,'#cfd6dd',mode,z0);const f=box3(c,x,y-w*.05,w*.94,w*.6,w*.04,'#2b2d31',mode,z0+w*.66);c.save();c.fillStyle=screen||'#4aa8e8';c.fillRect(f.x+f.w*.06,f.y+f.h*.08,f.w*.88,f.h*.8);c.restore()}
function podium(c,x,y,w,mode,fill='#8a5a3b',z0=0){box3(c,x,y,w,w*1.1,w*.7,fill,mode,z0);box3(c,x,y-w*1.1,w*1.15,w*.08,w*.8,shade(fill,.1),mode,z0-w*.04)}
function pillar(c,x,y,r,h,mode,fill='#e8e4dc',z0=0){cyl3(c,x,y,r*1.25,h*.05,fill,mode,z0);cyl3(c,x,y-h*.05,r,h*.88,fill,mode,z0);cyl3(c,x,y-h*.93,r*1.25,h*.07,fill,mode,z0)}
function signpost(c,x,y,text,mode,fill='#f2c230',z0=0){box3(c,x,y,28,300,28,'#8a5a3b',mode==='hero'?'hero':'set',z0);const f=box3(c,x,y-300,360,150,26,fill,mode,z0);txt(c,text,f.x+f.w/2,f.y+f.h/2,Math.min(56,f.w/(text.length*.62)),INK,f.w*.9);return f}
function tree3(c,x,y,h,mode,t=0,fill='#6fbf73',z0=0){box3(c,x,y,h*.08,h*.4,h*.08,'#8a5a3b',mode,z0);const q=pj([x,y-h*.62],z0),k=kd(z0),sw=Math.sin(t*1.6+x)*6*k;const P=paint(mode,fill);c.save();c.lineJoin='round';c.strokeStyle=P.line;c.lineWidth=P.lw;
  for(const[dx,dy,r]of[[0,0,.3],[-.2,.08,.22],[.2,.08,.22],[0,-.18,.2]]){c.beginPath();c.arc(q[0]+dx*h*k+sw,q[1]+dy*h*k,r*h*k,0,7);c.fillStyle=dy<-.1?P.t:P.f;c.fill();c.stroke()}c.restore()}
function palm3(c,x,y,h,mode,t=0,fill='#5bb36a',z0=0){const q=pj([x,y],z0),k=kd(z0),P=paint(mode,fill),sw=Math.sin(t*1.5+x)*8*k;c.save();c.lineJoin='round';c.lineCap='round';c.strokeStyle=mode==='hero'?INK:'#8d949c';c.lineWidth=(mode==='hero'?16:12)*k;c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[0]+h*.12*k,q[1]-h*.5*k,q[0]+h*.04*k+sw,q[1]-h*k);c.stroke();
  c.strokeStyle=mode==='hero'?'#8a5a3b':'#c9b8a4';c.lineWidth=(mode==='hero'?10:7)*k;c.stroke();const tx=q[0]+h*.04*k+sw,ty=q[1]-h*k;c.strokeStyle=P.line;c.lineWidth=P.lw;
  for(let i=0;i<6;i++){const a=(i/6)*Math.PI*2-Math.PI/2+Math.sin(t*2+i)*.05,L=h*.4*k;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+Math.cos(a)*L*.6,ty+Math.sin(a)*L*.6-L*.25,tx+Math.cos(a)*L,ty+Math.sin(a)*L*.8+L*.15);c.quadraticCurveTo(tx+Math.cos(a)*L*.6,ty+Math.sin(a)*L*.6+L*.05,tx,ty);c.fillStyle=P.f;c.fill();c.stroke()}c.restore()}
function building3(c,x,y,w,h,d,mode,fill='#e8d9c4',z0=0,rows=4,cols=3,roof){const f=box3(c,x,y,w,h,d,fill,mode,z0);c.save();c.fillStyle=mode==='hero'?'#9ec7e8':shade('#9ec7e8',.5);c.strokeStyle=mode==='hero'?INK:'#8d949c';c.lineWidth=3;
  for(let r=0;r<rows;r++)for(let i=0;i<cols;i++){const wx=f.x+f.w*(.12+i*(.76/cols)+.02),wy=f.y+f.h*(.08+r*(.78/rows)),ww=f.w*(.76/cols)*.62,wh=f.h*(.78/rows)*.62;c.fillRect(wx,wy,ww,wh);c.strokeRect(wx,wy,ww,wh)}c.restore();
  if(roof){const a=pj([x-w/2-20,y-h],z0),b=pj([x+w/2+20,y-h],z0),m=pj([x,y-h-w*.28],z0);c.save();c.strokeStyle=mode==='hero'?INK:'#8d949c';c.lineWidth=4;poly(c,[a,b,m],mode==='hero'?'#b5543f':shade('#b5543f',.6));c.restore()}return f}
function house3(c,x,y,w,mode,fill='#efe0c8',z0=0){return building3(c,x,y,w,w*.7,w*.7,mode,fill,z0,1,2,true)}
function press3(c,x,y,w,t,mode,z0=0){box3(c,x,y,w,w*.3,w*.55,'#6b6f76',mode,z0);const f=box3(c,x,y-w*.3,w*.8,w*.12,w*.5,'#2b2d31',mode,z0+w*.03);cyl3(c,x-w*.36,y-w*.42,w*.05,w*.5,'#6b6f76',mode,z0+w*.1);cyl3(c,x+w*.36,y-w*.42,w*.05,w*.5,'#6b6f76',mode,z0+w*.1);
  const pr=(Math.sin(t*5)+1)/2;box3(c,x,y-w*.42-pr*w*.1,w*.76,w*.1,w*.46,'#d94f3d',mode,z0+w*.05);return f}
function paper3(c,x,y,w,h,text,mode,z0=0,tilt=0){const q=pj([x,y],z0),k=kd(z0);c.save();c.translate(q[0],q[1]);c.rotate(tilt);c.scale(k,k);c.fillStyle='#fff';c.strokeStyle=mode==='hero'?INK:'#8d949c';c.lineWidth=mode==='hero'?6:3.5;c.beginPath();c.roundRect(-w/2,-h,w,h,6);c.fill();c.stroke();
  if(text)txt(c,text,0,-h/2,Math.min(h*.35,w/(text.length*.6)),INK,w*.88);c.restore()}
function ship3(c,x,y,s,t,mode,z0=0,flag='#d94f3d'){const bob=Math.sin(t*1.6)*8*s,rot=Math.sin(t*1.2)*.03;c.save();const q=pj([x,y],z0);c.translate(q[0],q[1]+bob);c.rotate(rot);c.translate(-q[0],-(q[1]+bob));
  prism3(c,[[x-210*s,y-130*s],[x+240*s,y-130*s],[x+160*s,y-10*s],[x-150*s,y-10*s]],150*s,'#8a5a3b',mode,z0);
  cyl3(c,x,y-110*s,9*s,420*s,'#6b4a33',mode,z0+60*s);prism3(c,[[x-110*s,y-500*s],[x+130*s,y-480*s],[x+120*s,y-230*s],[x-120*s,y-210*s]],18*s,'#f6efe0',mode,z0+60*s);
  prism3(c,[[x,y-535*s],[x+80*s,y-510*s],[x,y-488*s]],10*s,flag,mode,z0+60*s);c.restore()}
function boat3(c,x,y,s,t,mode,z0=0){const bob=Math.sin(t*1.8+x)*6*s;c.save();prism3(c,[[x-130*s,y-80*s+bob],[x+130*s,y-80*s+bob],[x+90*s,y+bob],[x-90*s,y+bob]],110*s,'#a8744a',mode,z0);c.restore()}
function gate3(c,x,y,w,h,mode,fill='#8a5a3b',z0=0){box3(c,x-w/2,y,w*.12,h,w*.12,fill,mode,z0);box3(c,x+w/2,y,w*.12,h,w*.12,fill,mode,z0);box3(c,x,y-h,w*1.1,w*.12,w*.12,fill,mode,z0)}
function fence3(c,x,y,w,mode,z0=0){const n=Math.round(w/70);for(let i=0;i<=n;i++)box3(c,x-w/2+i*w/n,y,28,150,18,'#c9b8a4',mode,z0);box3(c,x,y-100,w,22,14,'#c9b8a4',mode,z0)}
function bench3(c,x,y,w,mode,fill='#8a5a3b',z0=0){box3(c,x,y-w*.2,w,w*.07,w*.25,fill,mode,z0);box3(c,x,y-w*.27,w,w*.18,w*.05,fill,mode,z0+w*.2);box3(c,x-w*.4,y,w*.06,w*.2,w*.2,fill,mode,z0);box3(c,x+w*.4,y,w*.06,w*.2,w*.2,fill,mode,z0)}
function rock3(c,x,y,w,mode,fill='#b8bcc2',z0=0){prism3(c,[[x-w/2,y],[x-w*.38,y-w*.4],[x,y-w*.55],[x+w*.4,y-w*.3],[x+w/2,y]],w*.5,fill,mode,z0)}
function map3(c,x,y,w,h,mode,t=0,z0=0,draw){const f=box3(c,x,y,w,h,12,'#f3e4bf',mode,z0);if(draw)draw(c,f);return f}

/* ===== 3b. DEMONSTRATION KIT (v3): things that CHANGE while the narrator explains them. Generic: rails, thermometer, bolts, locomotive, heat. ===== */
/* TIMELINE: one number that follows the narration across ALL shots, so the world never jumps between shots.
   ST(sentence,word) = time when that word is spoken (sentence = 0-based line of NARRATION, word = 0-based or 'end').
   TL(t,[[sentence,word,value],...]) = smooth value over time, e.g. heat: TL(t,[[5,0,0],[6,'end',1],[14,0,1],[15,'end',0]]) */
const ST=(s,w=0)=>{const L=LINES[s];if(!L||!WORDS.length){SCENE_ERR.add('TL/ST: sentence '+s+' does not exist (sentences are numbered from 0)');return(s||0)*3}const n=L.w1-L.w0;let i=w==='end'?n-1:typeof w==='string'?(parseInt(w.replace(/\D/g,''))||0):w;i=Math.max(0,Math.min(n-1,i));const q=WORDS[L.w0+i];return w==='end'?q.t1:q.t0};
const TL=(t,pts)=>{const P=pts.map(p=>[ST(p[0],p[1]),p[2]]);if(t<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(t<=P[i][0]){const u=clamp((t-P[i-1][0])/Math.max(.001,P[i][0]-P[i-1][0])),e=u*u*(3-2*u);return mix(P[i-1][1],P[i][1],e)}return P[P.length-1][1]};
const hexMix=(a,b,k)=>{const f=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]},A=f(a),B=f(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'};
/* RAILS running away from the camera on the ground (one-point perspective). Everything that happens to a rail happens ON THE GROUND PLANE:
   kink = sideways buckle (the rails bend left/right, never up/down), heat = steel colour + shimmer, gap = joint gap in px (0 = welded: a visible weld lump is drawn),
   weld = 0..1 glowing weld seam, push = red arrows squeezing the rail ends. xc = centre of the track, gauge = distance between rails, near/far = depth range. */
function track3(c,o={}){const xc=o.x??540,g=o.gauge??260,z0=o.near??-60,z1=o.far??2600,kink=o.kink||0,heat=o.heat||0,gap=o.gap??0,weld=o.weld||0,mode=o.mode||'set',N=70,sec=o.section??300,
  amp=o.amp??230,ka=o.kinkAt??.5,kw=o.kinkW??.3,hero=mode==='hero';
  const off=z=>{const u=(z-z0)/(z1-z0),d=(u-ka)/kw;return kink*amp*(Math.abs(d)<1?Math.sin(d*Math.PI)*Math.cos(d*Math.PI/2):0)};
  const P=(x,z)=>pj([x,GROUND],z),col=hexMix(hero?'#8d949c':'#b4bac2','#e4572e',heat),ln=hero?INK:'#8d949c',tie=hero?'#a98763':'#cdb89c';
  c.save();c.lineJoin='round';c.lineCap='butt';
  /* ballast bed */
  const bed=[];for(let i=0;i<=N;i++){const z=mix(z0,z1,i/N);bed.push(P(xc+off(z)-g*.95,z))}for(let i=N;i>=0;i--){const z=mix(z0,z1,i/N);bed.push(P(xc+off(z)+g*.95,z))}
  c.fillStyle=hero?'#cfc7b8':'#e4ded2';c.beginPath();bed.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();
  /* sleepers, far to near */
  const nt=Math.floor((z1-z0)/140);for(let i=nt;i>=0;i--){const z=z0+i*140,k=kd(z),cx=xc+off(z),sl=(off(z+20)-off(z-20))/40,a=P(cx-g*.78-sl*20,z),b=P(cx+g*.78-sl*20,z),th=14*k;
    c.strokeStyle=tie;c.lineWidth=Math.max(2,15*k);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  /* rails: sections with joint gaps (or continuous when gap=0) */
  const sections=[];if(gap>0){for(let z=z0;z<z1;z+=sec)sections.push([z,Math.min(z1,z+sec-gap)])}else sections.push([z0,z1]);
  for(const sx of[-1,1]){for(const[za,zb]of sections){const n=Math.max(2,Math.ceil((zb-za)/45)),pts=[];for(let i=0;i<=n;i++){const z=mix(za,zb,i/n);pts.push([P(xc+off(z)+sx*g/2,z),kd(z)])}
      c.strokeStyle=ln;c.lineWidth=0;for(let i=0;i<n;i++){const[a,ka_]=pts[i],[b,kb_]=pts[i+1],w=Math.max(3,(hero?36:28)*(ka_+kb_)/2);
        c.strokeStyle=ln;c.lineWidth=w+(hero?7:4);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();}
      for(let i=0;i<n;i++){const[a,ka_]=pts[i],[b,kb_]=pts[i+1],w=Math.max(3,(hero?36:28)*(ka_+kb_)/2);c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
        c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=Math.max(1,w*.22);c.beginPath();c.moveTo(a[0],a[1]-w*.18);c.lineTo(b[0],b[1]-kb_*5);c.stroke()}}
    /* joints: fishplate bars at gaps, weld lumps when welded */
    for(let z=z0+sec;z<z1;z+=sec){const q=P(xc+off(z)+sx*g/2,z),k=kd(z);
      if(gap>0){c.fillStyle='#6b6f76';c.fillRect(q[0]-17*k,q[1]-9*k-6,34*k,12*k+2);c.strokeStyle=ln;c.lineWidth=2.5;c.strokeRect(q[0]-17*k,q[1]-9*k-6,34*k,12*k+2)}
      else{const wd=Math.abs(z)<1?weld:0;c.fillStyle=wd>.01?hexMix('#6b6f76','#ffcf4a',wd):'#5d6168';c.strokeStyle=ln;c.lineWidth=hero?5:3;c.beginPath();c.ellipse(q[0],q[1]-3*k,(hero?30:24)*k,(hero?16:12)*k,0,0,7);c.fill();c.stroke();
        if(wd>.01){c.save();c.globalAlpha=wd*.55;c.fillStyle='#ffb02e';c.beginPath();c.arc(q[0],q[1]-3*k,52*k,0,7);c.fill();c.restore()}}}}
  /* heat shimmer */
  if(heat>.25){c.save();c.strokeStyle='rgba(228,87,46,'+(.18+heat*.25)+')';c.lineWidth=5;for(let j=0;j<5;j++){c.beginPath();for(let i=0;i<=24;i++){const z=mix(z0+200,z1*.7,i/24),q=P(xc+(j-2)*g*.4+off(z),z);const y=q[1]-60*kd(z)-Math.sin(i*.9+(o.t||0)*5+j)*9*kd(z)-j*5;i?c.lineTo(q[0],y):c.moveTo(q[0],y)}c.stroke()}c.restore()}
  c.restore()}
/* a locomotive on the ground (x,z = where it stands, tilt = derail roll in degrees, size 1 = about as tall as a TALL stickman) */
function loco3(c,x,y,s,mode='hero',z0=0,tilt=0,fill='#4aa8e8'){const q=pj([x,y],z0),k=kd(z0);c.save();c.translate(q[0],q[1]);c.rotate(tilt*D2R);c.translate(-q[0],-q[1]);
  box3(c,x,y-40*s,420*s,380*s,520*s,fill,mode,z0);box3(c,x-90*s,y-420*s,260*s,200*s,260*s,shade(fill,-.1),mode,z0+60*s);cyl3(c,x+100*s,y-420*s,48*s,170*s,'#2b2d31',mode,z0+120*s);
  const f=pj([x,y-250*s],z0);c.fillStyle='#fff7c2';c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(f[0],f[1],40*s*k,0,7);c.fill();c.stroke();
  for(const dx of[-150,150]){const w=pj([x+dx*s,y-6],z0);c.fillStyle='#2b2d31';c.beginPath();c.arc(w[0],w[1],48*s*k,0,7);c.fill()}c.restore()}
/* thermometer: level 0..1 (the red column rises), x,y = bottom centre on the floor line */
function thermo3(c,x,y,h,level,mode='hero',z0=0){const q=pj([x,y],z0),k=kd(z0),H=h*k,R=h*.07*k;c.save();c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=6;
  c.fillStyle='#fff';c.beginPath();c.roundRect(q[0]-R*.75,q[1]-H,R*1.5,H-R,R*.75);c.fill();c.stroke();c.fillStyle='#e4572e';c.beginPath();c.arc(q[0],q[1]-R,R*1.3,0,7);c.fill();c.stroke();
  const fh=(H-R*3)*clamp(level);c.fillRect(q[0]-R*.38,q[1]-R*1.6-fh,R*.76,fh+R*.8);c.lineWidth=3;for(let i=1;i<6;i++){const yy=q[1]-R*2-(H-R*4)*i/6;c.beginPath();c.moveTo(q[0]+R*.75,yy);c.lineTo(q[0]+R*1.25,yy);c.stroke()}c.restore()}
/* a bolt head / nut on a surface. turn = rotation in turns (use t*1.2 while someone works on it). x,y = centre ON SCREEN (world), r = radius */
function bolt3(c,x,y,r,turn=0,mode='hero',z0=0){const q=pj([x,y],z0),R=r*kd(z0),P=paint(mode,'#aab2bb');c.save();c.translate(q[0],q[1]);c.lineJoin='round';c.strokeStyle=P.line;c.lineWidth=P.lw;
  c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(0,R*.9,R*1.1,R*.35,0,0,7);c.fill();c.rotate(turn*Math.PI*2);c.fillStyle=P.f;c.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;i?c.lineTo(Math.cos(a)*R,Math.sin(a)*R):c.moveTo(Math.cos(a)*R,Math.sin(a)*R)}c.closePath();c.fill();c.stroke();
  c.fillStyle=P.t;c.beginPath();c.arc(0,0,R*.45,0,7);c.fill();c.stroke();c.restore()}
/* sparks / heat glow at a work point (use together with act:'weld'): glow(c,t,x,y,r,col) */
function glow(c,t,x,y,r,col='#ffcf4a',a=.5){c.save();c.globalAlpha=a*(.75+.25*Math.sin(t*37));const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,200,80,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore()}
/* ground-level arrows pushing in a direction (e.g. squeezing rail ends): pushArrows(c,x,y,dir,k) */
function pushArrows(c,x,y,dir,k,col='#d94f3d'){if(k<.02)return;c.save();c.fillStyle=col;c.strokeStyle=INK;c.lineWidth=6;c.lineJoin='round';const L=120*k+30;c.translate(x,y);c.scale(dir,1);c.beginPath();c.moveTo(-L,-26);c.lineTo(0,-26);c.lineTo(0,-54);c.lineTo(60,0);c.lineTo(0,54);c.lineTo(0,26);c.lineTo(-L,26);c.closePath();c.fill();c.stroke();c.restore()}
/* ===== PROP LIBRARY v4: everyday things that read clearly. All sit on y=GROUND, depth by z0. mode 'hero' | 'set' | 'ghost' ===== */
/* old open car, side view, drives to the right. turn = wheel rotation (use t*2). s = size (1 = about a stickman's chest high) */
function car3(c,x,y,s=1,mode='hero',z0=0,fill='#d94f3d',turn=0){const P=paint(mode,fill),q=pj([x,y],z0),k=kd(z0)*s*1.15;c.save();c.translate(q[0],q[1]);c.scale(k,k);c.lineJoin='round';c.strokeStyle=P.line;c.lineWidth=P.lw/k;
  const body=(pts,f)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=f;c.fill();c.stroke()};
  body([[-170,-70],[-170,-150],[-40,-160],[-10,-250],[90,-250],[110,-160],[190,-150],[200,-70]],P.f);body([[-20,-160],[0,-235],[80,-235],[95,-160]],mode==='hero'?'#cfe9f7':P.t);
  c.fillStyle=P.s;c.fillRect(-175,-85,380,16);c.strokeRect(-175,-85,380,16);
  for(const wx of[-105,115]){c.save();c.translate(wx,-42);c.fillStyle='#2b2d31';c.beginPath();c.arc(0,0,48,0,7);c.fill();c.stroke();c.rotate(turn*6.28);c.fillStyle='#e8e4dc';c.beginPath();c.arc(0,0,24,0,7);c.fill();c.lineWidth=5;for(let i=0;i<4;i++){c.rotate(Math.PI/4);c.beginPath();c.moveTo(-24,0);c.lineTo(24,0);c.stroke()}c.restore()}
  c.fillStyle='#fff7c2';c.beginPath();c.arc(198,-118,13,0,7);c.fill();c.stroke();c.restore()}
/* REAR-VIEW car for roads that run INTO the screen. x = lane (fixed), z = depth (animate z, never x). brake 0..1 lights up red. */
function traffic3(c,x,z=300,mode='hero',fill='#d94f3d',brake=0,s=1){const P=paint(mode,fill),q=pj([x,GROUND],z),k=kd(z)*s;c.save();c.translate(q[0],q[1]);c.scale(k,k);c.lineJoin='round';c.strokeStyle=P.line;c.lineWidth=P.lw/k;
  const poly=(pts,f)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=f;c.fill();c.stroke()};
  c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,0,150,16,0,0,7);c.fill();
  for(const wx of[-120,120]){c.fillStyle='#2b2d31';c.fillRect(wx-24,-62,48,62);c.strokeRect(wx-24,-62,48,62)}
  poly([[-150,-40],[-150,-130],[-120,-150],[120,-150],[150,-130],[150,-40]],P.f);
  poly([[-105,-150],[-85,-235],[85,-235],[105,-150]],P.f);poly([[-90,-158],[-76,-226],[76,-226],[90,-158]],mode==='hero'?'#cfe9f7':P.t);
  for(const sx of[-1,1]){c.fillStyle=brake>.05?'rgb(255,'+Math.round(70*(1-brake))+',50)':'#a83a2c';c.fillRect(sx*125-(sx>0?0:38),-128,38,26);c.strokeRect(sx*125-(sx>0?0:38),-128,38,26);
    if(brake>.05){c.save();c.globalAlpha=.35*brake;c.fillStyle='#ff4030';c.beginPath();c.arc(sx*106,-115,52,0,7);c.fill();c.restore()}}
  c.fillStyle=P.s;c.fillRect(-36,-100,72,22);c.strokeRect(-36,-100,72,22);c.restore()}
/* dog, side view. run = 0..1 leg motion speed, dir = 1 faces right */
function dog3(c,x,y,s=1,t=0,mode='hero',z0=0,dir=1,fill='#8a5a3b',run=1){const P=paint(mode,fill),q=pj([x,y],z0),k=kd(z0)*s;c.save();c.translate(q[0],q[1]);c.scale(k*dir,k);c.lineJoin='round';c.lineCap='round';c.strokeStyle=P.line;c.lineWidth=P.lw/k;
  const ph=t*14*run;c.lineWidth=14;for(const[lx,o]of[[-60,0],[-40,Math.PI],[55,Math.PI],[75,0]]){const a=Math.sin(ph+o)*.7;c.beginPath();c.moveTo(lx,-62);c.lineTo(lx+Math.sin(a)*52,-62+Math.cos(a)*52);c.stroke()}
  c.lineWidth=P.lw/k;c.fillStyle=P.f;c.beginPath();c.ellipse(5,-86,98,42,0,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(108,-122,38,32,0,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(140,-112,22,16,0,0,7);c.fill();c.stroke();
  c.fillStyle=P.s;c.beginPath();c.moveTo(92,-148);c.lineTo(80,-95);c.lineTo(112,-110);c.closePath();c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(122,-128,5,0,7);c.fill();c.beginPath();c.arc(158,-116,6,0,7);c.fill();
  c.lineWidth=12;c.strokeStyle=P.line;c.beginPath();c.moveTo(-92,-98);c.quadraticCurveTo(-130,-130+Math.sin(t*20)*18,-120,-160);c.stroke();c.restore()}
/* a crowd of tiny cheering stickmen along the back: x0..x1, n people, z0 = depth */
function crowd3(c,t,x0,x1,y,n=9,z0=500,mode='set'){const k=kd(z0);for(let i=0;i<n;i++){const key=i%3?'TALL':'SHORT',px=mix(x0,x1,i/Math.max(1,n-1))+Math.sin(i*5.1)*20,q=pj([px,y],z0),st=charState(key,POSE[i%2?'cheer':'clap'],EXPR[['happy','laugh','awe'][i%3]],t+i*.37,{seed:i});
    c.save();c.globalAlpha=mode==='ghost'?.55:.9;drawChar(c,key,st,q[0],q[1]+Math.abs(Math.sin(t*5+i))*-8*k,UNIT*.55*k*(1+(i%3)*.06),i%2?1:-1);c.restore()}}
/* gold medal on a ribbon. x,y = centre */
function medal3(c,x,y,r=60,mode='hero',z0=0,t=0){const q=pj([x,y],z0),R=r*kd(z0),P=paint(mode,'#f2c230');c.save();c.translate(q[0],q[1]);c.rotate(Math.sin(t*3)*.08);c.lineJoin='round';c.strokeStyle=P.line;c.lineWidth=P.lw;
  c.fillStyle='#d94f3d';c.beginPath();c.moveTo(-R*.7,-R*2.4);c.lineTo(-R*.15,-R*.8);c.lineTo(R*.15,-R*.8);c.lineTo(R*.7,-R*2.4);c.closePath();c.fill();c.stroke();c.fillStyle=P.f;c.beginPath();c.arc(0,0,R,0,7);c.fill();c.stroke();c.fillStyle=P.t;c.beginPath();c.arc(0,0,R*.68,0,7);c.fill();c.stroke();
  c.fillStyle=INK;c.font='900 '+R*.9+'px Arial Black,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('1',0,R*.05);c.restore()}
/* water bottle / cup on the ground */
function bottle3(c,x,y,h=120,mode='hero',z0=0,fill='#4aa8e8'){cyl3(c,x,y,h*.22,h*.7,fill,mode,z0);cyl3(c,x,y-h*.7,h*.1,h*.3,shade(fill,.2),mode,z0);cyl3(c,x,y-h,h*.12,h*.06,'#fff',mode,z0)}
/* finish tape / banner between two posts: x0..x1 at height h. k = 0 intact .. 1 broken */
function tape3(c,x0,x1,y,h=300,mode='hero',z0=0,k=0,text='FINISH'){box3(c,x0,y,26,h,26,'#b4bac2',mode,z0);box3(c,x1,y,26,h,26,'#b4bac2',mode,z0);const a=pj([x0,y-h],z0),b=pj([x1,y-h],z0),P=paint(mode,'#d94f3d');c.save();c.strokeStyle=P.line;c.lineWidth=P.lw;
  c.fillStyle='#fff';c.beginPath();c.roundRect(a[0],a[1]-8,(b[0]-a[0])*(1-k*.5),44,8);c.fill();c.stroke();c.fillStyle=INK;c.font='900 30px Arial Black,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(text,(a[0]+b[0])/2-(b[0]-a[0])*k*.25,a[1]+14);c.restore()}
/* water station: table with cups and a sign */
function station3(c,x,y,w=300,mode='set',z0=0,text='WATER'){table(c,x,y,w,mode,'#a98a6a',z0);for(let i=0;i<4;i++)cyl3(c,x-w*.3+i*w*.2,y-w*.38,w*.035,w*.07,'#fff',mode,z0+20);const q=pj([x,y-w*.9],z0),k=kd(z0);c.save();c.fillStyle='#4aa8e8';c.strokeStyle=paint(mode).line;c.lineWidth=4;c.beginPath();c.roundRect(q[0]-w*.3*k,q[1]-30*k,w*.6*k,60*k,8);c.fill();c.stroke();c.restore();txt(c,text,q[0],q[1],34*k,'#fff',w*.55*k)}

/* ===== 4. EFFECTS: every action word gets one. All are pure functions of shot time lt. f.at = when it starts ('w3' = the 3rd word of the shot) ===== */
const FX={};
const pop=(lt,at,d=.22)=>EZ.back(clamp((lt-at)/d));
FX.mark=(c,lt,f)=>{if(lt<f.at)return;const s=pop(lt,f.at,.2);c.save();c.translate(f.x,f.y);c.scale(s,s);c.rotate((f.rot||0)*D2R);c.fillStyle=f.col||INK;c.font='900 150px Arial Black,Impact,sans-serif';c.textAlign='center';c.fillText(f.text,0,0);c.restore()};
/* label: auto-sized, kept inside the safe area, and pushed up so it NEVER covers a face */
FX.label=(c,lt,f)=>{if(lt<f.at||(f.dur&&lt>f.at+f.dur))return;const s=pop(lt,f.at);c.save();c.font='900 64px Arial Black,Impact,sans-serif';c.textAlign='center';
  let tx=String(f.text);if(f.counter)tx=(f.counter.pre||'')+Math.round(mix(f.counter.from,f.counter.to,EZ.out(clamp((lt-f.at)/(f.counter.dur||1))))).toLocaleString('en-US')+(f.counter.post||'');
  const w0=c.measureText(tx).width+56,fit=Math.min(1,(W*.8/CAM.z)/w0),hw=w0*fit/2;let x=f.x,y=f.y;
  for(let n=0;n<14;n++){let hit=null;for(const h of HEADS)if(Math.abs(x-h[0])<hw+h[2]*1.05&&y+28>h[1]-h[2]*1.1&&y-62<h[1]+h[2]*1.1)hit=h;if(!hit)break;y=hit[1]-hit[2]*1.15-34}
  const z=CAM.z,sx=clamp(W/2+(x-CAM.x)*z,W*.05+hw*z,W*.95-hw*z),sy=clamp(HH/2+(y-CAM.y)*z,HH*.075,HH*.76);x=CAM.x+(sx-W/2)/z;y=CAM.y+(sy-HH/2)/z;
  c.translate(x,y);c.scale(s*fit,s*fit);c.rotate((f.rot||0)*D2R);const w=w0;c.fillStyle=f.bg||'#fff';c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.roundRect(-w/2,-62,w,90,18);c.fill();c.stroke();c.fillStyle=f.col||INK;c.fillText(tx,0,10);c.restore()};
FX.burst=(c,lt,f)=>{const p=(lt-f.at)/.35;if(p<0||p>1)return;c.save();c.translate(f.x,f.y);c.strokeStyle=INK;c.lineWidth=8;c.lineCap='round';
  for(let i=0;i<10;i++){const a=i/10*6.283,r0=60+p*120,r1=r0+50*(1-p);c.beginPath();c.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);c.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);c.stroke()}c.restore()};
FX.lines=(c,lt,f)=>{if(lt<f.at||lt>f.at+(f.dur||.6))return;c.save();c.strokeStyle=INK;c.lineWidth=6;c.lineCap='round';c.globalAlpha=.7;for(let i=0;i<8;i++){const y=f.y+(i-4)*46,o=((lt*1400)+i*97)%260;c.beginPath();c.moveTo(f.x-o-150*(f.dir||1),y);c.lineTo(f.x-o-380*(f.dir||1),y);c.stroke()}c.restore()};
FX.ring=(c,lt,f)=>{const p=(lt-f.at)/(f.dur||.5);if(p<0||p>1)return;c.save();c.strokeStyle=f.col||INK;c.lineWidth=14*(1-p)+2;c.globalAlpha=1-p*.6;c.beginPath();c.arc(f.x,f.y,40+EZ.out(p)*(f.r||260),0,7);c.stroke();c.restore()};
FX.coins=(c,lt,f)=>{const n=f.n||10;c.save();c.lineWidth=5;c.strokeStyle=INK;for(let i=0;i<n;i++){const t=lt-f.at-i*.035;if(t<0||t>(f.dur||1.6))continue;const x=f.x+(rnd(i)-.5)*2*(f.spread||320)*t*.8,y=f.y-(260+rnd(i+9)*420)*t+.5*1500*t*t;
  const sq=Math.abs(Math.cos(t*9+i));c.fillStyle='#f2c230';c.beginPath();c.ellipse(x,y,30*Math.max(.25,sq),30,0,0,7);c.fill();c.stroke()}c.restore()};
FX.confetti=(c,lt,f)=>{const cols=['#d94f3d','#f2c230','#4aa8e8','#5bb36a'];c.save();for(let i=0;i<(f.n||40);i++){const t=lt-f.at;if(t<0||t>(f.dur||2.2))continue;const x=f.x+(rnd(i)-.5)*(f.spread||800)+Math.sin(t*3+i)*30,y=f.y-100+(t*(260+rnd(i+3)*300))-(rnd(i+7)*200);
  c.save();c.translate(x,y);c.rotate(t*5+i);c.fillStyle=cols[i%4];c.fillRect(-9,-5,18,10);c.restore()}c.restore()};
FX.stars=(c,lt,f)=>{if(lt<f.at||lt>f.at+(f.dur||1.2))return;c.save();c.fillStyle='#f2c230';c.strokeStyle=INK;c.lineWidth=4;for(let i=0;i<(f.n||6);i++){const a=rnd(i)*6.283,r=(f.r||140)*(.6+rnd(i+4)*.6),s=(.5+.5*Math.sin((lt-f.at)*9+i*2))*30+8,x=f.x+Math.cos(a)*r,y=f.y+Math.sin(a)*r;
  c.beginPath();for(let j=0;j<8;j++){const rr=j%2?s*.35:s,aa=j*Math.PI/4;c.lineTo(x+Math.cos(aa)*rr,y+Math.sin(aa)*rr)}c.closePath();c.fill();c.stroke()}c.restore()};
FX.puff=(c,lt,f)=>{c.save();c.strokeStyle=INK;c.lineWidth=5;c.fillStyle='#fff';for(let i=0;i<(f.n||5);i++){const t=(lt-f.at-i*.07)/(f.dur||.9);if(t<0||t>1)continue;const x=f.x+(rnd(i)-.5)*160*t,y=f.y-t*(f.rise||160)-rnd(i+2)*30,r=(30+rnd(i+5)*30)*(.5+t);c.globalAlpha=1-t*.8;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke()}c.restore()};
FX.swarm=(c,lt,f)=>{if(lt<f.at)return;c.save();for(let i=0;i<(f.n||8);i++){const a=lt*(2+rnd(i)*3)+i*1.7,r=(f.r||150)*(.5+rnd(i+3)),x=f.x+Math.cos(a)*r,y=f.y+Math.sin(a*1.3)*r*.6,fl=Math.sin(lt*60+i)*.5;
  c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=3;for(const sd of[-1,1]){c.beginPath();c.ellipse(x+sd*10,y-10,14,7+fl*6,sd*.6,0,7);c.fill();c.stroke()}c.fillStyle=INK;c.beginPath();c.ellipse(x,y,15,8,0,0,7);c.fill();c.lineWidth=3;c.beginPath();c.moveTo(x+14,y);c.lineTo(x+30,y+7);c.stroke()}c.restore()};
FX.stamp=(c,lt,f)=>{if(lt<f.at)return;const p=clamp((lt-f.at)/.16),s=3-2*EZ.out(p);c.save();c.translate(f.x,f.y);c.rotate((f.rot??-8)*D2R);c.scale(s,s);c.globalAlpha=Math.min(1,p*1.5);c.font='900 110px Arial Black,Impact,sans-serif';c.textAlign='center';
  const w=c.measureText(f.text).width+60;c.strokeStyle=f.col||'#d94f3d';c.lineWidth=12;c.strokeRect(-w/2,-100,w,140);c.fillStyle=f.col||'#d94f3d';c.fillText(f.text,0,0);c.restore()};
FX.arrow=(c,lt,f)=>{if(lt<f.at)return;const b=Math.sin(lt*9)*14,L=f.len||150;c.save();c.translate(f.x,f.y);c.rotate((f.ang||0)*D2R);c.translate(b,0);c.fillStyle=f.col||'#d94f3d';c.strokeStyle=INK;c.lineWidth=7;c.lineJoin='round';
  c.beginPath();c.moveTo(0,0);c.lineTo(-40,-38);c.lineTo(-40,-16);c.lineTo(-L,-16);c.lineTo(-L,16);c.lineTo(-40,16);c.lineTo(-40,38);c.closePath();c.fill();c.stroke();c.restore()};
FX.zzz=(c,lt,f)=>{if(lt<f.at)return;c.save();c.fillStyle=INK;c.font='900 70px Arial Black,sans-serif';for(let i=0;i<3;i++){const t=((lt-f.at)*.7+i/3)%1;c.globalAlpha=1-t;c.font='900 '+(40+i*22)+'px Arial Black,sans-serif';c.fillText('Z',f.x+i*40+Math.sin(t*6)*10,f.y-t*160)}c.restore()};
FX.flash=(c,lt,f)=>{const p=(lt-f.at)/(f.dur||.18);if(p<0||p>1)return;c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=(1-p)*.9;c.fillStyle='#fff';c.fillRect(0,0,W,HH);c.restore()};

/* ===== 5. TIMING: sentence, clause and WORD timeline locked to the loaded voiceover ===== */
/* The narration (NARRATION = array of sentences) is the master script. The tool finds the real pauses in the MP3, matches each sentence to its real position (not by guessing from word counts),
   then spreads the words of every sentence over its real speech. Shots take their words from consecutive pieces of the narration, so a shot starts exactly when its first word is spoken. */
let WORDS=[],LINES=[],SYNC={ok:false,msg:'No voiceover loaded: using an ESTIMATED timeline. Load the MP3 to lock the timing.'},TOTAL=0,QA=[];
function syl(o){let w=o.toLowerCase().replace(/[^a-z0-9']/g,'');if(!w)return/\S/.test(o)?Math.max(1,Math.ceil(o.length/2)):.3;if(/^\d+$/.test(w))return Math.ceil(w.length*1.1)+1;
  let n=(w.replace(/'/g,'').match(/[aeiouy]+/g)||[]).length;if(n>1&&(/[^aeiouyl]e$/.test(w)||/[^aeiouytdl]ed$/.test(w)))n--;return Math.max(1,n)}
function buildWords(){WORDS=[];LINES=[];NARRATION.forEach((ln,li)=>{const raw=ln.trim().split(/\s+/).filter(Boolean),ws=[],soft=new Set(),w0=WORDS.length;raw.forEach(t=>{if(t==='|')soft.add(ws.length-1);else ws.push(t)});let cl=0;
  ws.forEach((w,i)=>{const brk=(/[,;:\u2014\u2013]$/.test(w)||soft.has(i))&&i<ws.length-1;WORDS.push({w,line:li,clause:cl,wt:syl(w)+.45,end:brk?'c':i===ws.length-1?'l':''});if(brk)cl++});
  LINES.push({w0,w1:WORDS.length,wt:WORDS.slice(w0).reduce((a,b)=>a+b.wt,0)})})}
function estimateTimeline(K=.18){let t=.15;WORDS.forEach(w=>{w.t0=t;t+=w.wt*K;w.t1=t;if(w.end==='c')t+=.18;if(w.end==='l')t+=.42});TOTAL=t+.1}
/* voice activity: 10 ms energy frames, adaptive threshold -> speech parts and pauses */
function vad(buf){const sr=buf.sampleRate,n=buf.length,w=Math.round(sr*.01),m=Math.floor(n/w),db=new Float32Array(m),a=buf.getChannelData(0),b=buf.numberOfChannels>1?buf.getChannelData(1):a;
  for(let i=0;i<m;i++){let s=0;for(let j=0;j<w;j++){const v=(a[i*w+j]+b[i*w+j])*.5;s+=v*v}db[i]=10*Math.log10(s/w+1e-10)}
  const so=Array.from(db).sort((x,y)=>x-y),p10=so[Math.floor(m*.1)],p90=so[Math.floor(m*.9)],thr=Math.max(p10+9,p90-32);
  const on=Array.from(db,v=>v>thr);for(let i=0;i<m;){if(!on[i]){let j=i;while(j<m&&!on[j])j++;if(j-i<7&&i>0&&j<m)for(let k=i;k<j;k++)on[k]=true;i=j}else i++}
  const parts=[];for(let i=0;i<m;){if(on[i]){let j=i;while(j<m&&on[j])j++;if(j-i>=5)parts.push([i*.01,j*.01]);i=j}else i++}
  return{parts:parts.length?parts:[[0,buf.duration]],thr,p10,p90}}
/* choose the real pause for each sentence boundary: compares the SPACING between pauses with the expected sentence lengths (no drift, no one-off shifts) */
function pickBoundaries(gaps,Wt,t0,t1,pw){const n=Wt.length,m=n-1,G=gaps.length;if(m<=0)return[];if(G<m)return null;
  const rate=(t1-t0)/(Wt.reduce((a,b)=>a+b,0)+pw*m),cost=(d,e)=>Math.pow((d-e)/(.25*e+.4),2),bon=g=>2*Math.min(g.dur,.6)/.6,INF=1e12;
  const D=[],B=[];for(let i=0;i<m;i++){D.push(new Float64Array(G).fill(INF));B.push(new Int16Array(G).fill(-1))}
  for(let j=0;j<G;j++)D[0][j]=cost(gaps[j].mid-t0,rate*(Wt[0]+pw/2))-bon(gaps[j]);
  for(let i=1;i<m;i++)for(let j=i;j<G;j++){const e=rate*(Wt[i]+pw);let best=INF,bj=-1;for(let q=i-1;q<j;q++){if(D[i-1][q]>=INF||gaps[j].mid<gaps[q].mid+.3)continue;const c=D[i-1][q]+cost(gaps[j].mid-gaps[q].mid,e);if(c<best){best=c;bj=q}}if(bj>=0){D[i][j]=best-bon(gaps[j]);B[i][j]=bj}}
  let bj=-1,bc=INF;for(let j=0;j<G;j++){if(D[m-1][j]>=INF)continue;const c=D[m-1][j]+cost(t1-gaps[j].mid,rate*(Wt[m]+pw/2));if(c<bc){bc=c;bj=j}}
  if(bj<0)return null;const out=new Array(m);for(let i=m-1;i>=0;i--){out[i]=bj;bj=B[i][bj]}return out}
function alignAll(buf){const V=vad(buf),parts=V.parts,gaps=[];for(let k=0;k<parts.length-1;k++){const a=parts[k][1],b=parts[k+1][0];if(b-a>=.08)gaps.push({a,b,mid:(a+b)/2,dur:b-a})}
  const s0=parts[0][0],s1=parts[parts.length-1][1],L=LINES.length,cand=gaps.filter(g=>g.dur>=.12),idx=pickBoundaries(cand,LINES.map(l=>l.wt),s0,s1,2.2);
  let bounds,matched=0;
  if(idx){bounds=idx.map(j=>cand[j]);matched=bounds.filter(g=>g.dur>=.2).length}
  else{const tot=LINES.reduce((a,l)=>a+l.wt,0);let cw=0;bounds=[];for(let i=0;i<L-1;i++){cw+=LINES[i].wt;const t=s0+cw/tot*(s1-s0);bounds.push({a:t-.05,b:t+.05,mid:t,dur:.1})}}
  const devs=[];for(let i=0;i<L;i++){const ls=i===0?s0:bounds[i-1].b,le=i===L-1?s1:bounds[i].a,ln=LINES[i],ws=WORDS.slice(ln.w0,ln.w1);ln.t0=ls;ln.t1=le;
    const nc=ws[ws.length-1].clause+1,cw=[];for(let c=0;c<nc;c++)cw.push(ws.filter(w=>w.clause===c).reduce((a,w)=>a+w.wt,0));
    const inner=gaps.filter(g=>g.a>ls+.08&&g.b<le-.08),win=[];let from=ls;
    for(let c=0;c<nc-1;c++){const tot=cw.reduce((a,b)=>a+b,0),pre=cw.slice(0,c+1).reduce((a,b)=>a+b,0),e=ls+pre/tot*(le-ls);let best=null;
      for(const g of inner)if(g.mid>from+.2&&Math.abs(g.mid-e)<Math.max(.3,.22*(le-ls))&&(!best||Math.abs(g.mid-e)<Math.abs(best.mid-e)))best=g;
      if(best){win.push([from,best.a]);from=best.b}else{win.push([from,e-.03]);from=e+.03}}
    win.push([from,le]);
    for(let c=0;c<nc;c++){const cs=ws.filter(w=>w.clause===c),tw=cs.reduce((a,w)=>a+w.wt,0);let t=win[c][0];for(const w of cs){w.t0=t;t+=w.wt/tw*(win[c][1]-win[c][0]);w.t1=t}}}
  for(let i=0;i<L-1;i++){const e=(LINES[i].t1-LINES[i].t0),exp=(LINES[i].wt/LINES.reduce((a,l)=>a+l.wt,0))*(s1-s0);devs.push(Math.abs(e/exp-1))}
  const dv=devs.length?devs.reduce((a,b)=>a+b,0)/devs.length:0,conf=idx?Math.round(clamp(matched/Math.max(1,L-1)*100-dv*40,0,100)):0;
  TOTAL=Math.max(buf.duration,s1)+.3;
  SYNC={ok:!!idx&&conf>=70,conf,msg:(idx?`Voiceover locked: ${L} sentences matched to ${L-1} real pauses (confidence ${conf}%).`:`WARNING: found ${cand.length} pauses for ${L} sentences. Timing is approximate: use the +/- nudges or re-record with clear pauses at sentence ends.`)+(conf<70&&idx?' Low confidence: check the shot list.':''),pauses:gaps.length,speech:[s0,s1]}}
/* shots take consecutive words of the narration */
function mapShots(){QA=[];let cw=0;SHOTS.forEach((sh,i)=>{sh.w0=cw;sh.n=Math.max(1,(sh.text||'').trim().split(/\s+/).filter(Boolean).length);cw+=sh.n});
  if(cw!==WORDS.length)QA.push(`Shot texts hold ${cw} words but the narration has ${WORDS.length}: shot timing is shifted. Every narration word must belong to exactly one shot, in order.`);
  SHOTS.forEach((sh,i)=>{const a=WORDS[Math.min(sh.w0,WORDS.length-1)],b=WORDS[Math.min(sh.w0+sh.n-1,WORDS.length-1)];
    if(a&&b&&a.line!==b.line)QA.push(`Shot ${i+1} spans two sentences: split it so every cut falls on a sentence start.`)})}
function layoutShots(){const n=SHOTS.length;let cw=0;
  for(let i=0;i<n;i++){const sh=SHOTS[i];if(i===0){sh.t0=0;continue}const p=SHOTS[i-1],d=p.out&&p.out.type!=='cut'?(p.out.d||.4):0,ws=WORDS[Math.min(sh.w0,WORDS.length-1)];
    let B=ws.t0-(d?d/2+.03:.05);if(B<p.t0+.7){B=p.t0+.7;QA.push(`Shot ${i} is shorter than 0.7 s: merge it with a neighbour.`)}sh.t0=B;p.t1=B}
  SHOTS[n-1].t1=Math.max(TOTAL,SHOTS[n-1].t0+.6)}
function atT(sh,v){if(typeof v==='number')return v;if(v==='end')return Math.max(0,sh.t1-sh.t0-.3);if(v==='mid')return(sh.t1-sh.t0)/2;
  const m=/^w(\d+)$/.exec(v||'');if(m&&WORDS.length){const wi=Math.min(sh.w0+(+m[1]),sh.w0+sh.n-1,WORDS.length-1);return Math.max(0,WORDS[wi].t0-sh.t0-.05)}return 0}
function resolveShot(sh){const dur=Math.max(.2,sh.t1-sh.t0);
  let kf=(sh.cam&&sh.cam.length?sh.cam:[{k:0,x:540,y:1000,z:1.2},{k:1,x:540,y:1000,z:1.5}]).map(k=>Object.assign({},k,{k:typeof k.k==='number'?k.k:clamp((atT(sh,k.k)+(k.dt||0))/dur),z:k.z*(sh._zs||1)}));
  kf.sort((a,b)=>a.k-b.k);if(kf[0].k>0)kf.unshift(Object.assign({},kf[0],{k:0,ease:undefined}));if(kf[kf.length-1].k<1)kf.push(Object.assign({},kf[kf.length-1],{k:1,ease:undefined}));if(kf.length<2)kf.push(Object.assign({},kf[0],{k:1}));
  sh._cam=kf;sh._fx=(sh.fx||[]).map(f=>Object.assign({},f,{at:atT(sh,f.at)}));sh._sfx=(sh.sfx||[]).map(f=>({type:f.type,at:atT(sh,f.at)}));sh._shake=(sh.shake||[]).map(s=>({at:atT(sh,s.at),amp:s.amp||18}));
  for(const a of sh.actors||[]){const base={at:0,pose:a.pose,expr:a.expr||'neutral',look:a.look,lookY:a.lookY,held:a.held||null,worn:a.worn||null,act:a.act,target:a.target},list=[base].concat((a.seq||[]).map(e=>Object.assign({},e,{at:atT(sh,e.at)}))).sort((p,q)=>p.at-q.at);let prev=null;
    a._ks=list.map(e=>{const act=e.act!==undefined?(e.act==='none'?null:e.act):(prev?prev.act:null),pr=act&&ACTS[act];if(act&&!pr){QA.push(`Unknown act "${act}"`);}
      const target=e.target!==undefined?e.target:(prev?prev.target:null);
      let held=e.held!==undefined?e.held:(prev?prev.held:null);if(pr&&pr.tool)held=Object.assign({},held||{},{F:Object.assign({type:pr.tool},(held&&held.F)||{},{type:pr.tool})});if(act===null&&prev&&prev.act&&ACTS[prev.act]&&ACTS[prev.act].tool&&e.held===undefined)held=Object.assign({},held||{},{F:null});
      const K={at:e.at,pose:e.pose??(pr&&pr.pose)??prev?.pose??'stand',expr:e.expr??prev?.expr??'neutral',look:e.look??(pr&&pr.ly!==undefined?.45:undefined)??prev?.look??.25,lookY:e.lookY??(pr&&pr.ly)??prev?.lookY??0,held,worn:e.worn!==undefined?e.worn:(prev?prev.worn:null),act,target,kind:pr?pr.kind:null,both:pr?pr.both:0};
      if(act&&pr&&!target)QA.push(`act "${act}" needs a target:[x,y] (shot "${(sh.text||'').slice(0,24)}")`);
      if(!POSE[K.pose]){QA.push(`Unknown pose "${K.pose}" (shot "${(sh.text||'').slice(0,20)}")`);K.pose='stand'}if(!EXPR[K.expr]){QA.push(`Unknown expression "${K.expr}"`);K.expr='neutral'}
      {const x0=Array.isArray(a.x)?a.x[0]:a.x;if(typeof K.look==='number'&&Math.abs(K.look)>1.5)K.look=clamp(((K.look-x0)/300)*(a.dir||1),-1,1);if(typeof K.lookY==='number'&&Math.abs(K.lookY)>1.5)K.lookY=clamp((K.lookY-850)/300,-1,1);K.look=clamp(K.look,-1,1);K.lookY=clamp(K.lookY,-1,1)}
      K.P=POSE[K.pose];K.E=EXPR[K.expr];K.pop=!!prev&&prev.expr!==K.expr;prev=K;return K})}}
function autoFrame(){const log=[];SHOTS.forEach((sh,n)=>{const f=sh.focus||'body';let steps=0;
  const bad=()=>{for(const k of[0,.5,1]){const c=camAt(sh,sh.t0+k*(sh.t1-sh.t0)),sx=v=>W/2+(v-c.x)*c.z,sy=v=>HH/2+(v-c.y)*c.z;
    for(const a of sh.actors||[]){if(a.main===false||a.dz)continue;const C=CAST[a.c],s=UNIT*(a.s||1),x=tv(a.x,k),y=tv(a.y??GROUND,k);let l,t,r,b;
      if(f==='face'){const h=[x,y-s*(C.H-C.R)];l=h[0]-s*C.R*1.4;r=h[0]+s*C.R*1.4;t=h[1]-s*C.R*1.5;b=h[1]+s*C.R*1.3}
      else{l=x-.3*C.H*s;r=x+.3*C.H*s;t=y-C.H*s*1.12;b=f==='mid'?y-C.H*s*.35:y+.02*C.H*s}
      if(sx(l)<W*.05||sx(r)>W*.95||sy(t)<HH*.06||sy(b)>HH*.82)return true}}return false};
  while(bad()&&steps<20){sh._zs=(sh._zs||1)*.93;resolveShot(sh);steps++}if(steps)log.push(`shot ${n+1}: zoom reduced ${steps} step(s) to keep the actors in the safe area`)});return log}
function relayout(){mapShots();autoDirect();layoutShots();SHOTS.forEach(resolveShot);return autoFrame()}

/* ===== 5b. AUTO-DIRECTOR + REPORT CARD (v4): fills in what the story leaves out, and checks the story against every rule ===== */
const SCENE_ERR=new Set();
const KEYMAP=[ /* [pattern, expression, pose, reaction expression for the other character] */
 [/laugh|joke|funny|champion|proud|medal|surviv|celebrat|cheer|won\b|win\b|victory/,'laugh','cheer','happy'],
 [/poison|danger|dog|chas|crash|derail|snap|wreck|burn|fire|explod|scream|slid off|collaps/,'scared','flail','scream'],
 [/\bhot\b|heat|dust|sick|cramp|tired|thirst|weak|cold|freez|exhaust|nap\b/,'sick','slump','worried'],
 [/weird|strange|confus|\bwait\b|never|why\b|what\b|\?/,'confused','shrug','skeptical'],
 [/money|gold|rich|pay|coin|treasure|greed|prize|reward/,'greedy','reach','hopeful'],
 [/\blie|trick|fake|cheat|secret|sneak|hid|sly|stole|rode a car|car\b/,'sly','sneak','shocked'],
 [/call|named|this is|engineers|doctors|officials|rule/,'smug','point','awe'],
 [/lost|fail|broke|nothing|\bno\b|without|empty/,'sad','slump','worried'],
 [/then|suddenly|still|\bso\b|but\b|next time|only/,'smug','hips','confused']];
const ACT_VERBS=[[/weld|solder/,'weld'],[/\bbolt|tighten|wrench/,'bolt'],[/hammer|nail|built|build\b/,'hammer'],[/\bsaw\b|sawed|sawing/,'saw'],[/\bdug\b|dig|shovel/,'dig'],[/paint/,'paint'],[/drill/,'drill'],[/sweep|swept/,'sweep'],[/typed|typing/,'type'],[/phone call|on the phone|dialed/,'phone']];
function dirKey(txt){const t=' '+txt.toLowerCase()+' ';for(const k of KEYMAP)if(k[0].test(t))return k;return null}
function autoDirect(){let nz=0;SHOTS.forEach((sh,i)=>{if(sh._ad)return;sh._ad=1;const txt=sh.text||'',n=Math.max(1,txt.trim().split(/\s+/).length),k=dirKey(txt);
  const acts=sh.actors||[];let mx=540;if(acts.length){mx=acts.reduce((s,a)=>s+(Array.isArray(a.x)?(a.x[0]+a.x[1])/2:a.x),0)/acts.length}
  acts.forEach(a=>{if(a.focus&&!sh.focus)sh.focus=a.focus});
  acts.forEach((a,j)=>{const lead=j===0;if(!a.act){if(a.pose===undefined){a.pose=k?(lead?k[2]:(k[2]==='cheer'?'armsUp':k[2]==='point'?'hips':'stand')):(lead?'hips':'stand');a._autoPose=1}
    if(a.expr===undefined){a.expr=k?(lead?k[1]:k[3]):(lead?'deadpan':'worried');a._autoExpr=1}}
    if(a.expr===undefined)a.expr='neutral';
    if(!a.seq&&n>=6&&!a.act){const e0=a.expr,alt={laugh:'proud',scared:'scream',sick:'sad',confused:'skeptical',greedy:'happy',sly:'smug',smug:'laugh',sad:'worried',deadpan:'smug',worried:'sad',happy:'laugh',proud:'laugh'}[e0]||'smug';a.seq=[{at:'w'+Math.max(2,Math.floor(n*.6)),expr:alt}];a._autoSeq=1}});
  if(!sh.cam){const T=['push','punch','orbit','pull','slide'][i%5],w='w'+Math.max(1,Math.floor(n*.5));
    sh.cam=T==='push'?CAMS.push(mx,1060,1.5,1.85,-2,1):T==='punch'?CAMS.punch(mx,1060,1.6,mx,960,2.2,w):T==='orbit'?CAMS.orbit(mx,1060,1.5,1.75):T==='pull'?CAMS.pull(mx,1080,1.85,1.4):CAMS.slide(mx-70,mx+70,1070,1.65,-1,1);sh._autoCam=1}
  if(sh.out===undefined&&i<SHOTS.length-1){const T=['whip','zoom','fall','whip','zoom'][nz++%5];sh.out=T==='whip'?{type:'whip',d:.35,dir:nz%2?1:-1}:T==='zoom'?{type:'zoom',d:.5,at:[mx,1040]}:{type:'fall',d:.4,dir:nz%2?1:-1};sh._autoOut=1}
  if(!SCENES[sh.scene])sh.scene=Object.keys(SCENES)[0]})}
/* REPORT CARD: every rule of the skill, checked on the real page. Lines starting WARN must be fixed. */
function reportCard(){const R=[],ok=m=>R.push('OK    '+m),bad=m=>R.push('WARN  '+m),n=SHOTS.length;
  ok('Engine v4 loaded. '+n+' shots, '+WORDS.length+' words, '+LINES.length+' sentences.');
  if(Object.keys(SCENES).length<3&&n>16)bad('Only '+Object.keys(SCENES).length+' locations. Use at least 3 different scenes.');
  let mid=[],shortS=[],longS=[];SHOTS.forEach((s,i)=>{if(i&&s.w0>0&&s.w0<WORDS.length){const a=WORDS[s.w0],b=WORDS[s.w0-1];if(a.line===b.line&&b.end!=='c')mid.push(i+1)}if(s.n<4)shortS.push(i+1);if(s.t1-s.t0>4.2)longS.push(i+1)});
  mid.length?bad('Shots '+mid.join(', ')+' start in the middle of a sentence with no pause. Merge them with the shot before, or put | in NARRATION at a natural breath.'):ok('Every cut falls on a sentence start or a pause.');
  shortS.length?bad('Shots '+shortS.join(', ')+' have fewer than 4 words. Merge them with a neighbour.'):ok('No shot is too short.');
  longS.length?bad('Shots '+longS.join(', ')+' last more than 4.2 s. Split them at a comma or breath.'):ok('No shot is too long.');
  const cutBad=[];SHOTS.forEach((s,i)=>{if(s.out&&s.out.type==='cut'&&SHOTS[i+1]){const a=s._cam&&s._cam[s._cam.length-1],b=SHOTS[i+1]._cam&&SHOTS[i+1]._cam[0];if(a&&b&&(s.scene!==SHOTS[i+1].scene||Math.abs(a.x-b.x)>40||Math.abs(a.z/b.z-1)>.08))cutBad.push(i+1)}});
  cutBad.length?bad('Shots '+cutBad.join(', ')+' use a hard cut but the camera jumps. Use whip, zoom or fall, or make the next shot start where this one ends.'):ok('No jarring hard cuts.');
  if(n>=20){const c=t=>SHOTS.filter(s=>s.out&&s.out.type===t).length;(c('zoom')<3||c('whip')<3||c('fall')<2)?bad('Transitions: '+c('zoom')+' zoom, '+c('whip')+' whip, '+c('fall')+' fall. Need at least 3, 3 and 2.'):ok('Transition variety is good.')}
  const need=[];SHOTS.forEach((s,i)=>{const t=(s.text||'').toLowerCase();for(const[re,a]of ACT_VERBS)if(re.test(t)&&!(s.actors||[]).some(x=>x.act||(x.seq||[]).some(q=>q.act)))need.push((i+1)+' ('+a+')')});
  need.length?bad('Work sentences with no act: shot '+need.join(', ')+'. Give the actor act and target so they really do the job.'):ok('Every work sentence has a real action (or there are none).');
  const stat=SHOTS.filter(s=>(s.t1-s.t0)>2&&!(s.actors||[]).some(a=>a.seq&&a.seq.length||a.act)).length;
  stat>n*.25?bad(stat+' shots have actors that never change pose or expression. Add seq on the key word.'):ok('Acting changes during the shots.');
  const poses={};let tot=0;SHOTS.forEach(s=>(s.actors||[]).forEach(a=>{if(a.pose){poses[a.pose]=(poses[a.pose]||0)+1;tot++}}));const top=Object.entries(poses).sort((a,b)=>b[1]-a[1])[0];
  top&&tot>8&&top[1]>tot*.35?bad('The pose "'+top[0]+'" is used in '+Math.round(top[1]/tot*100)+'% of the shots. Vary the poses.'):ok('Poses are varied.');
  const auto=SHOTS.filter(s=>s._autoCam||(s.actors||[]).some(a=>a._autoPose||a._autoExpr)).length;if(auto)R.push('INFO  The auto-director filled in the camera, pose or expression of '+auto+' shots that the story left empty.');
  const mainS=SHOTS.filter(s=>(s.actors||[]).some(a=>a.main!==false)).length;mainS<n*.6?bad('Only '+mainS+' of '+n+' shots have a character as the main subject. Need at least 60%.'):ok('Characters are the main subject of most shots.');
  const used=SHOTS.filter(s=>(s.actors||[]).some(a=>a.act)).length;R.push('INFO  '+used+' shots use real work actions.');
  const badH=new Set();SHOTS.forEach(s=>(s.actors||[]).forEach(a=>{for(const w of['F','B']){const h=a.held&&a.held[w];if(h&&!HELD[h.type]&&!TOOLDEF[h.type])badH.add(h.type)}}));badH.forEach(h=>bad('Unknown held item "'+h+'". Allowed: paper coin bag sign flag cup megaphone magnifier gavel watch + the tools.'));
  SCENE_ERR.forEach(m=>bad('Scene drawing error: '+m+'. A prop was called with wrong arguments; fix that line.'));
  return R}

/* ===== 6. AUDIO: voiceover + synthesized music bed + SFX. Music and SFX are locked to HALF the voice level. ===== */
function noiseBuf(c,sec){const b=c.createBuffer(1,Math.ceil(c.sampleRate*sec),c.sampleRate),d=b.getChannelData(0);let s=12345;for(let i=0;i<d.length;i++){s=(s*1664525+1013904223)>>>0;d[i]=s/2147483648-1}return b}
function env(g,t,a,d,v){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function tone(c,o,t,f0,f1,dur,v,type='sine'){const os=c.createOscillator(),g=c.createGain();os.type=type;os.frequency.setValueAtTime(f0,t);os.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);env(g,t,.005,dur,v);os.connect(g).connect(o);os.start(t);os.stop(t+dur+.05)}
function burst(c,o,t,dur,f0,f1,v,type='bandpass',q=1){const s=c.createBufferSource();s.buffer=noiseBuf(c,dur+.1);const f=c.createBiquadFilter();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=c.createGain();env(g,t,dur*.3,dur*.7,v);s.connect(f).connect(g).connect(o);s.start(t)}
const SFX={whoosh:(c,o,t)=>burst(c,o,Math.max(0,t-.12),.3,300,3500,.9,'bandpass',.8),pop:(c,o,t)=>tone(c,o,t,520,900,.09,.6),boing:(c,o,t)=>tone(c,o,t,200,520,.28,.6,'triangle'),
  thud:(c,o,t)=>{tone(c,o,t,140,40,.25,1);burst(c,o,t,.12,900,200,.3,'lowpass')},ding:(c,o,t)=>{tone(c,o,t,1320,1320,.7,.5);tone(c,o,t,1980,1980,.5,.2)},
  crash:(c,o,t)=>{burst(c,o,t,.5,3000,200,1,'lowpass');tone(c,o,t,110,35,.4,.8)},sting:(c,o,t)=>{tone(c,o,t,880,880,.5,.4,'square');tone(c,o,t,660,660,.5,.4,'square')},
  scratch:(c,o,t)=>burst(c,o,t,.35,2500,900,.7,'bandpass',4),squeak:(c,o,t)=>tone(c,o,t,900,1500,.12,.4,'triangle'),sizzle:(c,o,t)=>burst(c,o,t,.6,6000,5000,.4,'highpass'),
  coins:(c,o,t)=>{for(let i=0;i<5;i++)tone(c,o,t+i*.06,2200+i*180,2200+i*180,.18,.25)},buzz:(c,o,t)=>tone(c,o,t,180,170,.6,.25,'sawtooth')};
const FXSFX={mark:'pop',label:'pop',burst:'thud',stamp:'thud',coins:'coins',confetti:'ding',flash:'whoosh',ring:'pop'};
function musicBed(c,o,dur,stopAt){const bpm=100,beat=60/bpm,roots=[130.8,98,110,87.3],pent=[523,587,659,784,880];let n=0;
  for(let t=0;t<Math.min(dur,stopAt);t+=beat/2,n++){const bar=Math.floor(n/8)%4,step=n%8;
    if(step%4===0)tone(c,o,t,120,45,.22,.9);
    if(step%2===1)burst(c,o,t,.05,9000,9000,.25,'highpass');
    if(step%2===0)tone(c,o,t,roots[bar],roots[bar],beat*.9,.5,'triangle');
    if(step%2===1||step===4)tone(c,o,t,pent[(n*3+bar)%5],pent[(n*3+bar)%5],.35,.22)}}
async function renderStem(dur,fn){const c=new OfflineAudioContext(2,Math.ceil(dur*48000),48000),m=c.createGain();m.connect(c.destination);fn(c,m);return c.startRendering()}
function gatedRms(b,floor=.02){let s=0,n=0,pk=0;for(let ch=0;ch<b.numberOfChannels;ch++){const d=b.getChannelData(ch);for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);pk=Math.max(pk,v);if(v>floor){s+=v*v;n++}}}return{rms:n?Math.sqrt(s/n):1e-6,peak:pk||1e-6}}
function buildCues(){const q=[];SHOTS.forEach(s=>{if(s.out&&s.out.type!=='cut'&&s!==SHOTS[SHOTS.length-1])q.push({t:s.t1,type:s.out.type==='flash'?'crash':'whoosh'});
  (s._fx||[]).forEach(f=>{if(FXSFX[f.type])q.push({t:s.t0+f.at,type:FXSFX[f.type]})});(s._sfx||[]).forEach(x=>q.push({t:s.t0+x.at,type:x.type}))});return q}
/* returns a stereo 48 kHz AudioBuffer: voice at full level + music at 50% of the voice RMS + SFX peaks at 50% of the voice peak, one linear gain keeps it below 0.95 */
async function mixAudio(voice,dur,cues,musicStop){
  const v=gatedRms(voice),music=await renderStem(dur,(c,o)=>{if(typeof MUSIC==='undefined'||MUSIC)musicBed(c,o,dur,musicStop)}),sfx=await renderStem(dur,(c,o)=>cues.forEach(q=>SFX[q.type]&&SFX[q.type](c,o,Math.max(0,q.t))));
  const mOn=typeof MUSIC==='undefined'||MUSIC,gm=mOn?.5*v.rms/gatedRms(music).rms:0,gs=Math.min(.5*v.peak/gatedRms(sfx).peak,gm*2),c=new OfflineAudioContext(2,Math.ceil(dur*48000),48000);
  for(const[b,g]of[[voice,1],[music,gm],[sfx,gs]]){const s=c.createBufferSource(),gn=c.createGain();s.buffer=b;gn.gain.value=g;s.connect(gn).connect(c.destination);s.start(0)}
  const out=await c.startRendering(),pk=gatedRms(out).peak;if(pk>.95){const k=.95/pk;for(let ch=0;ch<2;ch++){const d=out.getChannelData(ch);for(let i=0;i<d.length;i++)d[i]*=k}}
  return out}

/* ===== 7. TOOL: player, voiceover loading, shot list, sheets, thumbnail, export WITH AUDIO ===== */
const $=id=>document.getElementById(id);let cv,ctx;
let VOICE=null,MIX=null,dirty=false,playing=false,tpos=0,ac=null,src=null,t0ac=0,base=0,wall0=0,cancelled=false,pendingExport=null,busyNow=false;
const AC=()=>ac||(ac=new(window.AudioContext||window.webkitAudioContext)({sampleRate:48000}));
const slug=()=>String(TITLE).toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,60)||'video';
function say(m,cls=''){const e=$('msg');e.textContent=m;e.className=cls}
function chip(id,txt,cls){const e=$(id);e.textContent=txt;e.className='chip '+cls}
window.addEventListener('error',e=>say('Error: '+e.message,'bad'));window.addEventListener('unhandledrejection',e=>say('Error: '+(e.reason&&e.reason.message||e.reason),'bad'));
function draw(t){renderFrame(t,cv,ctx,isFast(t));const i=Math.max(0,SHOTS.findIndex(s=>t>=s.t0&&t<s.t1));
  $('scrub').value=TOTAL?t/TOTAL*1000:0;$('tl').textContent=t.toFixed(1)+' / '+TOTAL.toFixed(1);document.querySelectorAll('.shot').forEach((e,k)=>e.classList.toggle('on',k===i))}
async function remix(){if(!VOICE)return;MIX=await mixAudio(VOICE,TOTAL,buildCues(),SHOTS[SHOTS.length-1].t0);dirty=false}
async function play(){if(playing)return;const a=AC();await a.resume();if(VOICE&&(dirty||!MIX))await remix();if(tpos>=TOTAL-.05)tpos=0;playing=true;$('bPlay').innerHTML='&#10074;&#10074; Pause';
  if(MIX){src=a.createBufferSource();src.buffer=MIX;src.connect(a.destination);t0ac=a.currentTime+.02;base=tpos;src.start(t0ac,tpos)}else wall0=performance.now()/1000-tpos;requestAnimationFrame(loop)}
function pause(){playing=false;$('bPlay').innerHTML='&#9654; Play';try{src&&src.stop()}catch(e){}src=null}
function loop(){if(!playing)return;tpos=MIX&&src?Math.max(0,base+(ac.currentTime-t0ac)):performance.now()/1000-wall0;if(tpos>=TOTAL){pause();tpos=TOTAL;draw(TOTAL-.001);return}draw(tpos);requestAnimationFrame(loop)}
function list(){const L=$('list');L.innerHTML='';SHOTS.forEach((s,i)=>{const d=document.createElement('div');d.className='shot';d.innerHTML=`<b>${i+1}</b><span>${s.t0.toFixed(1)}s &nbsp;${(s.text||'').slice(0,44)}</span>`;
  if(i>0)for(const dt of[-.1,.1]){const b=document.createElement('button');b.textContent=(dt>0?'+':'−')+'0.1';b.onclick=e=>{e.stopPropagation();const n=Math.min(SHOTS[i].t1-.5,Math.max(SHOTS[i-1].t0+.5,SHOTS[i].t0+dt));SHOTS[i].t0=SHOTS[i-1].t1=n;SHOTS.forEach(resolveShot);dirty=true;list();draw(tpos)};d.appendChild(b)}
  d.onclick=()=>{pause();tpos=s.t0+.05;draw(tpos)};L.appendChild(d)})}
function report(log){$('qa').textContent=['REPORT CARD (send the WARN lines back to the AI: "fix these")',SYNC.msg,...QA.map(q=>'WARN  '+q),...(log||[]).map(q=>'INFO  '+q),...reportCard(),`${TOTAL.toFixed(1)} s total`].join('\n');
  chip('cSync',SYNC.ok?`Sync: locked ${SYNC.conf}%`:(VOICE?'Sync: CHECK':'Sync: estimated'),SYNC.ok?'ok':(VOICE?'warn':'')) }
async function loadVoice(file){try{pause();say('Decoding the voiceover...');const buf=await AC().decodeAudioData(await file.arrayBuffer());VOICE=buf;alignAll(buf);const log=relayout();
    chip('cAudio',`Voiceover: ${file.name.slice(0,26)} (${buf.duration.toFixed(1)} s)`,'ok');report(log);say(SYNC.msg+' Mixing music and sound effects...',SYNC.ok?'ok':'warn');await remix();list();tpos=0;draw(0);
    say(SYNC.msg+' Ready: press Play to check, then Export MP4.',SYNC.ok?'ok':'warn');
    if(pendingExport!==null){const l=pendingExport;pendingExport=null;exportMp4(l)}}catch(e){say('Could not read the voiceover: '+(e.message||e),'bad')}}
function dl(b,name){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),8000)}
function busy(on){busyNow=on;$('prog').hidden=!on;$('bCancel').hidden=!on;$('bExp').disabled=$('bTest').disabled=on}
function prog(p,t){$('bar').style.width=(p*100)+'%';$('ptxt').textContent=t}
function wavBlob(b){const n=b.length,v=new DataView(new ArrayBuffer(44+n*4)),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};w(0,'RIFF');v.setUint32(4,36+n*4,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,b.sampleRate,true);v.setUint32(28,b.sampleRate*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*4,true);
  const L=b.getChannelData(0),R=b.numberOfChannels>1?b.getChannelData(1):L;let o=44;for(let i=0;i<n;i++)for(const d of[L,R]){const s=Math.max(-1,Math.min(1,d[i]));v.setInt16(o,s<0?s*32768:s*32767,true);o+=2}return new Blob([v.buffer],{type:'audio/wav'})}
async function exportMp4(limit){
  if(!VOICE){pendingExport=limit||0;say('Choose your voiceover MP3: the export starts by itself as soon as it is loaded.','warn');$('fv').click();return}
  if(typeof VideoEncoder==='undefined'||typeof AudioEncoder==='undefined'||typeof Mp4Muxer==='undefined')return recordRealtime(limit);
  pause();busy(true);cancelled=false;let ve,ae;
  try{if(dirty||!MIX)await remix();const dur=limit?Math.min(limit,TOTAL):TOTAL,N=Math.round(dur*FPS);
    let vc=null;for(const[codec,name]of[['avc1.640033','avc'],['avc1.64002A','avc'],['avc1.4d002A','avc'],['vp09.00.40.08','vp9']]){try{const r=await VideoEncoder.isConfigSupported({codec,width:W,height:HH,bitrate:8e6,framerate:FPS});if(r&&r.supported){vc=[codec,name];break}}catch(e){}}
    let aud=null;for(const[codec,name]of[['mp4a.40.2','aac'],['opus','opus']]){try{const r=await AudioEncoder.isConfigSupported({codec,numberOfChannels:2,sampleRate:48000,bitrate:192000});if(r&&r.supported){aud=[codec,name];break}}catch(e){}}
    if(!vc||!aud){busy(false);return recordRealtime(limit)}
    chip('cCodec',`Export: ${vc[1].toUpperCase()} + ${aud[1].toUpperCase()}`,'ok');
    const muxer=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:vc[1],width:W,height:HH,frameRate:FPS},audio:{codec:aud[1],numberOfChannels:2,sampleRate:48000},fastStart:'in-memory',firstTimestampBehavior:'offset'});
    let err=null,nV=0,nA=0;ve=new VideoEncoder({output:(c,m)=>{nV++;muxer.addVideoChunk(c,m)},error:e=>err=e});ae=new AudioEncoder({output:(c,m)=>{nA++;muxer.addAudioChunk(c,m)},error:e=>err=e});
    ve.configure({codec:vc[0],width:W,height:HH,bitrate:8e6,framerate:FPS});ae.configure({codec:aud[0],numberOfChannels:2,sampleRate:48000,bitrate:192000});
    const Lc=MIX.getChannelData(0),Rc=MIX.getChannelData(1),total=Math.min(MIX.length,Math.round(dur*48000));let ap=0;
    const pushAudio=upTo=>{const end=Math.min(total,Math.round(upTo*48000));while(ap<end){const n=Math.min(2048,end-ap),d=new Float32Array(n*2);d.set(Lc.subarray(ap,ap+n),0);d.set(Rc.subarray(ap,ap+n),n);
      const ad=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(ap/48000*1e6),data:d});ae.encode(ad);ad.close();ap+=n}};
    for(let i=0;i<N&&!cancelled&&!err;i++){const t=i/FPS;renderFrame(t,cv,ctx,isFast(t));const vf=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});ve.encode(vf,{keyFrame:i%60===0});vf.close();pushAudio((i+3)/FPS);
      while(ve.encodeQueueSize>6||ae.encodeQueueSize>40)await new Promise(r=>setTimeout(r,3));if(i%5===0){prog(i/N,`Rendering frame ${i+1} / ${N}  (video + audio together)`);await new Promise(r=>setTimeout(r))}}
    if(cancelled){try{ve.close();ae.close()}catch(e){}say('Export cancelled.','warn');return}if(err)throw err;
    pushAudio(dur);await ve.flush();await ae.flush();muxer.finalize();if(err)throw err;
    if(!nA||!nV)throw new Error(`The file has no ${nA?'video':'audio'} track. It was NOT saved. Use "Audio only (WAV)" and add it in your editor, or try desktop Chrome or Edge.`);
    const buf=muxer.target.buffer;dl(new Blob([buf],{type:'video/mp4'}),limit?'test_5s.mp4':slug()+'.mp4');prog(1,'Done');
    say(`Done: ${limit?'test_5s':slug()}.mp4 (${(buf.byteLength/1048576).toFixed(1)} MB, ${dur.toFixed(1)} s). Audio track verified: ${nA} ${aud[1].toUpperCase()} packets muxed with ${nV} video frames. The voiceover is already inside the video.`,'ok');
  }catch(e){say('Export failed: '+(e.message||e),'bad')}finally{busy(false);draw(tpos)}}
/* fallback when the browser cannot encode MP4 (Firefox, Safari): real-time recording with the audio mixed in. Keep the tab open and visible. */
async function recordRealtime(limit){busy(true);cancelled=false;try{pause();const a=AC();await a.resume();if(dirty||!MIX)await remix();const dur=limit?Math.min(limit,TOTAL):TOTAL,dest=a.createMediaStreamDestination(),s=a.createBufferSource();s.buffer=MIX;s.connect(dest);
    const st=cv.captureStream(FPS);dest.stream.getAudioTracks().forEach(t=>st.addTrack(t));const mt=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));
    const rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:12e6}),ch=[];rec.ondataavailable=e=>e.data.size&&ch.push(e.data);const done=new Promise(r=>rec.onstop=r);
    say('This browser cannot write MP4 directly, so the tool is recording in real time (WebM with audio). Keep this tab open and visible.','warn');rec.start(250);const T=a.currentTime+.05;s.start(T);
    await new Promise(res=>{const tick=()=>{const t=Math.max(0,a.currentTime-T);if(t>=dur||cancelled){res();return}renderFrame(t,cv,ctx,isFast(t));prog(t/dur,'Recording '+t.toFixed(1)+' / '+dur.toFixed(1)+' s');requestAnimationFrame(tick)};tick()});
    try{s.stop()}catch(e){}rec.stop();await done;if(!cancelled){dl(new Blob(ch,{type:'video/webm'}),slug()+'.webm');say('Saved '+slug()+'.webm with audio. Convert to MP4 in any editor if needed.','ok')}}catch(e){say('Recording failed: '+(e.message||e),'bad')}finally{busy(false);draw(tpos)}}
function sheet(kind){pause();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#f3f0ea';ctx.fillRect(0,0,W,HH);ctx.font='22px system-ui';
  if(kind==='expr'){Object.keys(EXPR).forEach((n,i)=>{const row=Math.floor(i/2),col=(i%2)*2;for(const[k,c]of[['TALL',col],['SHORT',col+1]]){const x=c*270,y=row*160,C=CAST[k],s=.5;ctx.save();ctx.beginPath();ctx.rect(x,y,270,160);ctx.clip();
      drawChar(ctx,k,charState(k,POSE.stand,EXPR[n],.5,{look:.5,worn:LOCKED_WORN[k]}),x+135,y+82+s*(C.H-C.R),s,1);ctx.restore()}ctx.fillStyle='#444';ctx.fillText(n,col*270+8,row*160+24)});$('qa').textContent='Expression sheet: TALL and SHORT, every expression.'}
  else{Object.keys(POSE).forEach((n,i)=>{const x=(i%4)*270,y=Math.floor(i/4)*320;ctx.save();ctx.beginPath();ctx.rect(x,y,270,320);ctx.clip();let px=x+80;for(const k of['TALL','SHORT']){drawChar(ctx,k,charState(k,POSE[n],EXPR.neutral,.5,{look:.5}),px,y+290,.25,1);px+=110}ctx.restore();ctx.fillStyle='#444';ctx.fillText(n,x+8,y+26)});$('qa').textContent='Pose sheet: both characters in every pose.'}}
function loadMuxer(){if(typeof Mp4Muxer!=='undefined')return;const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.min.js';document.head.appendChild(s)}
function boot(){document.head.insertAdjacentHTML('beforeend','<style>'+SHELL_CSS+'</style>');document.body.insertAdjacentHTML('afterbegin',SHELL_HTML);cv=$('cv');ctx=cv.getContext('2d');loadMuxer();$('ttl').textContent=TITLE;document.title=TITLE;buildWords();estimateTimeline();const log=relayout();report(log);list();draw(0);
  $('bCopy').onclick=()=>{report(window.__log);navigator.clipboard&&navigator.clipboard.writeText($('qa').textContent)};$('bPlay').onclick=()=>playing?pause():play();$('scrub').oninput=()=>{pause();tpos=$('scrub').value/1000*TOTAL;draw(tpos)};
  $('fv').onchange=e=>{const f=e.target.files[0];if(f)loadVoice(f);e.target.value=''};
  const dz=$('drop');['dragenter','dragover'].forEach(n=>document.addEventListener(n,e=>{e.preventDefault();dz.classList.add('hot')}));['dragleave','drop'].forEach(n=>document.addEventListener(n,e=>{e.preventDefault();dz.classList.remove('hot')}));
  document.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files[0];if(f)loadVoice(f)});
  $('bSheet').onclick=()=>sheet('expr');$('bPose').onclick=()=>sheet('pose');$('bThumb').onclick=()=>{pause();draw(SHOTS[0].t0+.9);cv.toBlob(b=>dl(b,slug()+'_thumbnail.png'))};
  $('bExp').onclick=()=>exportMp4(0);$('bTest').onclick=()=>exportMp4(5);$('bCancel').onclick=()=>cancelled=true;
  $('bWav').onclick=async()=>{if(!VOICE){say('Load the voiceover first.','warn');return}if(dirty||!MIX)await remix();dl(wavBlob(MIX),slug()+'_audio_mix.wav')};
  document.addEventListener('keydown',e=>{if(e.code==='Space'&&e.target===document.body){e.preventDefault();playing?pause():play()}});
  if(typeof VideoEncoder==='undefined')chip('cCodec','Export: real-time fallback','warn');
  if(typeof VOICE_B64!=='undefined'){const bin=atob(VOICE_B64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);loadVoice(new File([u],'voiceover.mp3',{type:'audio/mpeg'}))}}
