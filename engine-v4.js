/* ENGINE v4.0.0 - characters (section 1) are byte-identical to v3. */
const ENGINE_VERSION='4.0.0';
/* ===== 0. TOOL SHELL (injected by boot) ===== */
const SHELL_CSS=":root{color-scheme:dark;--bg:#12141a;--card:#1b1e26;--line:#2b303b;--ink:#e9ecf2;--mute:#8e97a8;--acc:#3b82f6;--ok:#34d399;--warn:#fbbf24;--bad:#f87171}\n*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.45 system-ui,Segoe UI,sans-serif}\n#wrap{display:flex;gap:22px;padding:18px;flex-wrap:wrap;justify-content:center;align-items:flex-start}\n#stage{height:min(88vh,920px);aspect-ratio:9/16;background:#000;border-radius:14px;overflow:hidden;box-shadow:0 10px 40px #0008;position:relative}\n#cv{width:100%;height:100%;display:block}#cap{position:absolute;left:0;right:0;bottom:0;padding:8px 12px;font-size:12px;background:#000a;color:#fff;display:none}\n#panel{width:min(470px,100%);display:flex;flex-direction:column;gap:12px}h1{font-size:19px;margin:0}.sub{color:var(--mute);font-size:12px;margin-top:2px}\n.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px}.card h3{margin:0 0 8px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}\n.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0}button,.btn{background:#262b36;color:var(--ink);border:1px solid var(--line);border-radius:9px;padding:9px 12px;cursor:pointer;font:inherit}\nbutton:hover,.btn:hover{background:#2f3645}button.pri,.btn.pri{background:var(--acc);border-color:var(--acc);color:#fff}button.pri:hover{background:#4b8fff}button:disabled{opacity:.45;cursor:default}\n#scrub{flex:1;min-width:140px}#tl{font-variant-numeric:tabular-nums;color:var(--mute);min-width:96px;text-align:right}\n.chips{display:flex;gap:8px;flex-wrap:wrap}.chip{padding:4px 10px;border-radius:99px;font-size:12px;border:1px solid var(--line);background:#161922;color:var(--mute)}.chip.ok{color:var(--ok);border-color:#1f5f4a}.chip.warn{color:var(--warn);border-color:#6b5316}.chip.bad{color:var(--bad);border-color:#6b2a2a}\n#drop{border:2px dashed #3a4152;border-radius:12px;padding:14px;text-align:center;color:var(--mute)}#drop.hot{border-color:var(--acc);color:var(--ink);background:#1a2336}\n#prog{height:8px;background:#262b36;border-radius:6px;overflow:hidden;margin-top:6px}#bar{height:100%;width:0;background:var(--acc)}#ptxt{font-size:12px;color:var(--mute)}\n#msg{font-size:13px;white-space:pre-wrap}#msg.ok{color:var(--ok)}#msg.warn{color:var(--warn)}#msg.bad{color:var(--bad)}\n#list{max-height:260px;overflow:auto;font-size:12px}.shot{display:flex;gap:6px;align-items:center;padding:3px 4px;border-bottom:1px solid var(--line);cursor:pointer}.shot.on{background:#1e2a44}.shot span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.shot b{color:var(--mute);width:24px}.shot button{padding:1px 7px;font-size:12px}\npre{margin:0;font-size:12px;white-space:pre-wrap;color:#9bd}#narr{width:100%;box-sizing:border-box;background:#12141a;color:#e9ecf3;border:1px solid #2b303b;border-radius:8px;padding:8px;font:13px/1.5 system-ui,sans-serif;resize:vertical}pre .e{color:#ff8b8b}pre .w{color:#ffd37a}";
const SHELL_HTML="<div id=\"wrap\"><div id=\"stage\"><canvas id=\"cv\" width=\"1080\" height=\"1920\"></canvas></div>\n<div id=\"panel\"><div><h1 id=\"ttl\"></h1><div class=\"sub\">1080x1920 \u00b7 30 fps \u00b7 locked to your voiceover \u00b7 MP4 with audio</div></div>\n<div class=\"chips\"><span class=\"chip bad\" id=\"cAudio\">Voiceover: not loaded</span><span class=\"chip\" id=\"cSync\">Sync: estimated</span><span class=\"chip\" id=\"cCodec\">Export: ready</span><span class=\"chip\" id=\"cQA\">Checks</span></div>\n<div class=\"card\"><h3>0 \u00b7 Narration for ElevenLabs (one plain paragraph)</h3><textarea id=\"narr\" rows=\"7\" readonly></textarea><div class=\"row\"><button id=\"bCopy\" class=\"pri\">Copy narration</button><span id=\"wc\" style=\"font-size:12px;color:var(--mute)\"></span></div></div>\n<div class=\"card\"><h3>1 \u00b7 Voiceover (the only thing you provide)</h3>\n<div id=\"drop\">Drop your voiceover MP3 anywhere on this page, or <label class=\"btn pri\" style=\"display:inline-block;margin-left:4px\">Choose MP3<input type=\"file\" id=\"fv\" accept=\"audio/*,.mp3,.wav,.m4a\" hidden></label></div></div>\n<div class=\"card\"><h3>2 \u00b7 Preview</h3><div class=\"row\"><button id=\"bPlay\" class=\"pri\">&#9654; Play</button><input type=\"range\" id=\"scrub\" min=\"0\" max=\"1000\" value=\"0\"><span id=\"tl\">0.0 / 0.0</span></div>\n<div class=\"row\"><button id=\"bSheet\">Expressions</button><button id=\"bPose\">Poses</button><button id=\"bThumb\">Save thumbnail</button></div></div>\n<div class=\"card\"><h3>3 \u00b7 Export (voiceover + music + sound effects are inside the MP4)</h3>\n<div class=\"row\"><button id=\"bExp\" class=\"pri\">Export MP4 with audio</button><button id=\"bTest\">Test 5 s</button><button id=\"bWav\">Audio only (WAV)</button><button id=\"bCancel\" hidden>Cancel</button></div>\n<div id=\"prog\" hidden><div id=\"bar\"></div></div><div id=\"ptxt\"></div><div id=\"msg\">Drop your MP3 first, then export. If you press Export before loading it, the tool asks for the MP3 and starts exporting by itself.</div></div>\n<div class=\"card\"><h3>Shots (timing nudges, 0.1 s)</h3><div id=\"list\"></div></div>\n<div class=\"card\"><h3>Quality check</h3><pre id=\"qa\"></pre></div></div></div>";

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

const EXPR_ALIAS={tired:'sleepy',exhausted:'sleepy',bored:'deadpan',curious:'confused',puzzled:'confused',excited:'hopeful',nervous:'worried',anxious:'worried',surprised:'shocked',amazed:'awe',joy:'happy',joyful:'happy',strained:'annoyed',strain:'annoyed',panic:'scared',terrified:'scared',furious:'angry',cheeky:'sly',thinking:'skeptical',relieved:'happy',disgusted:'sick'};
const POSE_ALIAS={idle:'stand',standing:'stand',pointing:'point',lifting:'lift',carrying:'carry',sitting:'sit',waving:'wave',celebrate:'cheer',cheering:'cheer',panic:'flail',arms_up:'armsUp',handsup:'armsUp',hand_on_hips:'hips',thinking:'think',pushing:'push',kneel:'crouch',hide:'cower'};
const ACT_ALIAS={fix:'bolt',repair:'bolt',tighten:'bolt',nail:'hammer',build:'hammer',cut:'saw',draw:'paint',clean:'sweep',sign:'write',note:'write',call:'phone',check:'touch',press:'touch',mine:'pick',shovel:'dig',shine:'light'};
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
  const c=camO||camAt(sh,t),sc=(typeof SCENES!=='undefined'&&SCENES[sh.scene])||SCENE_KIT[sh.scene]||SCENE_KIT.vault,lt=Math.max(0,t-sh.t0),k=clamp((t-sh.t0)/(sh.t1-sh.t0));CAM=c;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=sc.bg;ctx.fillRect(0,0,W,HH);ctx.restore();
  const L=(par,fn)=>{ctx.save();applyCam(ctx,c,par);const o=PAR;PAR=par;try{fn()}finally{PAR=o}ctx.restore()};
  sc.draw(ctx,t,L,sh);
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
  if(sc.front)sc.front(ctx,t,L,sh);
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
  const a=ACC.getContext('2d'),N=fast===2?20:8,SHT=fast===2?.55:.8;a.setTransform(1,0,0,1,0,0);a.clearRect(0,0,ACC.width,ACC.height);
  for(let k=0;k<N;k++){frameAt(ctx,t+(k/(N-1)-.5)*(1/FPS)*SHT);a.globalAlpha=1/(k+1);a.drawImage(cv,0,0)}
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.drawImage(ACC,0,0)}
function isFast(t){for(const s of SHOTS){if(s.out&&s.out.type!=='cut'){const d=s.out.d||.4;if(Math.abs(t-s.t1)<d/2+.02)return s.out.type==='flash'?1:(Math.abs(t-s.t1)<d*.4?2:1)}}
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
const ST=(s,w=0)=>{const L=LINES[s];if(!L||!WORDS.length)return s*3;const n=L.w1-L.w0,i=Math.max(0,Math.min(n-1,w==='end'?n-1:w)),q=WORDS[L.w0+i];return w==='end'?q.t1:q.t0};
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
/* ===== v4 PROP KIT + SCENE TEMPLATES: write scene:'vault' | 'factory' | 'exchange' | 'grove' | 'lab' | 'dusk' in a shot, no scene code needed.
   Hero props are switched on with p:{...} (see the skill). A story's own SCENES[name] still wins over these. ===== */
const KIT={};
const _wall=(x,y)=>ROOM.B([x,y]);
KIT.ingot=(c,x,y,w,h,d,gold,z0=170,mode='hero')=>{const col=gold?'#f5b800':'#cfd6de',hi=gold?'#ffe27a':'#f5f8fc',lh=h*.56,uh=h*.44,uw=w*.84,ud=d*.84;box3(c,x,y,w,lh,d,col,mode,z0);box3(c,x,y-lh,uw,uh,ud,hi,mode,z0+(d-ud)/2)};
KIT.ingots=(c,x,y,rows,gold,z0=170,s=1)=>{const w=76*s,h=32*s,d=46*s;for(let r=0;r<rows;r++)for(let i=0;i<rows-r;i++)KIT.ingot(c,x+(i-(rows-r-1)/2)*(w+6),y-r*h,w,h,d,gold,z0)};
KIT.backpack=(c,x,y,s=1,z0=170)=>{box3(c,x,y,150*s,190*s,90*s,'#3f6fb5','hero',z0);box3(c,x,y-14*s,106*s,76*s,22*s,'#5a8fd8','hero',z0-16*s);box3(c,x,y-190*s,70*s,22*s,50*s,'#2e5594','hero',z0+20*s);KIT.ingot(c,x,y-200*s,64*s,26*s,36*s,true,z0+8*s)};
KIT.vaultDoor=(c,x,y,r)=>{const q=_wall(x,y),R=r*ROOM.k;c.save();c.lineWidth=6;c.strokeStyle='#4a5563';
  c.fillStyle='#7f8ea0';c.beginPath();c.arc(q[0],q[1],R,0,7);c.fill();c.stroke();c.fillStyle='#97a6b8';c.beginPath();c.arc(q[0],q[1],R*.78,0,7);c.fill();c.stroke();
  c.lineWidth=R*.07;c.strokeStyle='#5a6778';c.lineCap='round';for(let i=0;i<4;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(q[0]-Math.cos(a)*R*.62,q[1]-Math.sin(a)*R*.62);c.lineTo(q[0]+Math.cos(a)*R*.62,q[1]+Math.sin(a)*R*.62);c.stroke()}
  c.lineWidth=5;c.strokeStyle='#4a5563';c.fillStyle='#5a6778';c.beginPath();c.arc(q[0],q[1],R*.17,0,7);c.fill();c.stroke();c.fillStyle='#4a5563';for(let i=0;i<12;i++){const a=i*Math.PI/6;c.beginPath();c.arc(q[0]+Math.cos(a)*R*.9,q[1]+Math.sin(a)*R*.9,R*.035,0,7);c.fill()}c.restore()};
KIT.lockers=(c,x,y,cols,rows,cw=70,ch=60)=>{for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){wallRect(c,x+i*(cw+10),y+j*(ch+10),cw,ch,'#8d9bad','set',(cx,px,py,w,h)=>{cx.fillStyle='#5a6778';cx.fillRect(px+w*.4,py+h*.42,w*.2,h*.14)})}};
KIT.solar=(c,x,y,w,h,z0=170,mode='hero')=>{box3(c,x,y,w,h,14,'#1f4e8c',mode,z0);const a=pj([x-w/2,y-h],z0),b=pj([x+w/2,y],z0);c.save();c.strokeStyle='#8fd0ff';c.lineWidth=3;c.beginPath();for(let i=1;i<4;i++){const xx=a[0]+(b[0]-a[0])*i/4;c.moveTo(xx,a[1]);c.lineTo(xx,b[1])}for(let j=1;j<3;j++){const yy=a[1]+(b[1]-a[1])*j/3;c.moveTo(a[0],yy);c.lineTo(b[0],yy)}c.stroke();c.restore()};
KIT.conveyor=(c,x,y,w,t,items)=>{const z=110,hh=84;box3(c,x,y,w,hh,150,'#5e6c7a','set',z);c.save();c.strokeStyle='#38424d';c.lineWidth=3;c.beginPath();for(let u=-w/2+((t*70)%64);u<w/2;u+=64){const a=pj([x+u,y-hh],z),b=pj([x+u,y-hh],z+150);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1])}c.stroke();c.restore();
  const n=4,Z=z+40;for(let i=0;i<n;i++){const ix=x-w/2+40+((t*90+i*w/n)%(w-80));if(items==='panels')KIT.solar(c,ix,y-hh,96,76,Z,'hero');else KIT.ingot(c,ix,y-hh,104,44,60,false,Z)}
  box3(c,x-w/2-60,y,120,230,170,'#8a97a3','set',z-10);cyl3(c,x-w/2-60,y-230,22,110,'#6f7d89','set',z+20)};
KIT.gear=(c,x,y,r,t)=>{const q=_wall(x,y),R=r*ROOM.k,n=12;c.save();c.fillStyle='#9aa8b4';c.strokeStyle='#4a5563';c.lineWidth=5;c.beginPath();for(let i=0;i<n*2;i++){const a=t*.5+i*Math.PI/n,rr=i%2?R*.82:R;c.lineTo(q[0]+Math.cos(a)*rr,q[1]+Math.sin(a)*rr)}c.closePath();c.fill();c.stroke();c.fillStyle='#dfe7ea';c.beginPath();c.arc(q[0],q[1],R*.3,0,7);c.fill();c.stroke();c.restore()};
KIT.chart=(c,x,y,w,h,series,reveal=1,z0=200)=>{box3(c,x,y,w,h,14,'#26323f','hero',z0);const a=pj([x-w/2,y-h],z0),b=pj([x+w/2,y],z0),W=b[0]-a[0],H=b[1]-a[1];c.save();c.lineWidth=Math.max(4,W*.018);c.lineCap='round';c.lineJoin='round';
  series.forEach(s=>{const n=s.v.length,last=Math.max(1,Math.floor((n-1)*reveal)+1);c.strokeStyle=s.col;c.beginPath();for(let i=0;i<last;i++){const px=a[0]+W*(.08+.84*i/(n-1)),py=a[1]+H*(.9-.8*s.v[i]);i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()});c.restore()};
KIT.scale=(c,x,y,tilt,leftFn,rightFn,z0=170)=>{box3(c,x,y,160,26,70,'#7b6a52','hero',z0);box3(c,x,y-26,26,300,26,'#a98a6a','hero',z0+22);const piv=[x,y-326],L=170,ex=Math.cos(tilt)*L,ey=Math.sin(tilt)*L,A=[piv[0]-ex,piv[1]-ey],B=[piv[0]+ex,piv[1]+ey],pa=pj(A,z0+30),pb=pj(B,z0+30),pp=pj(piv,z0+30);
  c.save();c.strokeStyle='#26323f';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(pa[0],pa[1]);c.lineTo(pb[0],pb[1]);c.stroke();c.lineWidth=4;c.beginPath();for(const P of[A,B]){const s=pj(P,z0+30),d=pj([P[0],P[1]+150],z0+30);c.moveTo(s[0],s[1]);c.lineTo(d[0],d[1])}c.stroke();c.restore();
  for(const[P,fn]of[[A,leftFn],[B,rightFn]]){box3(c,P[0],P[1]+170,150,16,60,'#c9d0d8','hero',z0+4);if(fn)fn(c,P[0],P[1]+154)}};
KIT.beaker=(c,x,y,s=1,level=.6,col='#6fcf97',z0=170)=>{cyl3(c,x,y,40*s,110*s,'#dff3fa','hero',z0);cyl3(c,x,y,34*s,110*s*level,col,'hero',z0+4)};
KIT.microscope=(c,x,y,s=1,z0=170)=>{box3(c,x,y,120*s,18*s,90*s,'#5a6778','hero',z0);box3(c,x+34*s,y-18*s,20*s,170*s,24*s,'#7b8896','hero',z0+30*s);box3(c,x-6*s,y-150*s,22*s,100*s,22*s,'#2c3640','hero',z0+30*s)};
KIT.telescope=(c,x,y,s=1,ang=-.7,z0=170)=>{const px=x,py=y-210*s,L=260*s,pv=pj([px,py],z0);c.save();c.strokeStyle='#4b5575';c.lineWidth=8;c.lineCap='round';c.beginPath();for(const dx of[-110,0,110]){const a=pj([px,py+10],z0+30),b=pj([px+dx*s,y],z0+(dx?0:60));c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1])}c.stroke();c.restore();
  const w2=34*s,C=Math.cos(ang),S=Math.sin(ang),pts=[[-L*.35,-w2],[L*.65,-w2*.8],[L*.65,w2*.8],[-L*.35,w2]].map(p=>[px+p[0]*C-p[1]*S,py+p[0]*S+p[1]*C]);prism3(c,pts,50*s,'#c9d0e2','hero',z0+10)};
KIT.banana=(c,x,y,s=1,rot=0,col='#f2c230')=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.moveTo(-70,-10);c.bezierCurveTo(-40,60,40,60,78,-30);c.bezierCurveTo(52,10,-10,24,-52,-26);c.closePath();c.fillStyle=col;c.fill();c.lineWidth=7;c.strokeStyle='#2a2a2a';c.lineJoin='round';c.stroke();c.fillStyle='#5a4630';c.fillRect(70,-46,18,20);c.restore()};
KIT.stars=(c,t,n=60)=>{let s=11;c.save();c.fillStyle='#fff';for(let i=0;i<n;i++){s=(s*1664525+1013904223)>>>0;const x=-500+(s/4294967296)*2100;s=(s*1664525+1013904223)>>>0;const y=-200+(s/4294967296)*1100,r=2+(i%3)+Math.sin(t*2+i)*.8;c.globalAlpha=.7+.3*Math.sin(t*1.7+i*2);c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.restore()};
const PRICE=(t,k,up)=>{const v=[];for(let i=0;i<14;i++)v.push(Math.max(.05,Math.min(.97,.5+(up?(i-7)*.045:0)+Math.sin(i*1.7+k)*.18+Math.sin(t*3+i)*.03)));return v};
const SCENE_KIT={
 vault:{bg:'#DCE6F0',draw(c,t,L,sh){const p=sh.p||{};L(1,()=>{room3(c,{wall:'#CBD6E2',floor:'#A9B8C9',floorStyle:'tiles'});KIT.vaultDoor(c,540,GROUND-880,330);KIT.lockers(c,-380,GROUND-1150,2,5);KIT.lockers(c,1000,GROUND-1150,2,5);
   pillar(c,60,GROUND,30,880,'set','#b4c0cc',700);pillar(c,1020,GROUND,30,880,'set','#b4c0cc',700);
   if(p.silver)KIT.ingots(c,p.x||540,GROUND,p.silver,false,50,p.s||1.9);if(p.gold)KIT.ingots(c,p.x||540,GROUND,p.gold,true,50,p.s||1.9);if(p.backpack)KIT.backpack(c,p.x||540,GROUND,p.s||1.7,50)})}},
 factory:{bg:'#E4ECE6',draw(c,t,L,sh){const p=sh.p||{};L(1,()=>{room3(c,{wall:'#D3E2DA',floor:'#A8BFB2',floorStyle:'tiles'});
   wallRect(c,60,GROUND-1250,440,330,'#cfe9f7','set',(cx,x,y,w,h)=>{cx.fillStyle='#8a97a3';cx.fillRect(x+w*.62,y+h*.36,w*.1,h*.64);cx.fillStyle='rgba(255,255,255,.9)';[[.67,.3,.07],[.75,.18,.09]].forEach(a=>{cx.beginPath();cx.arc(x+w*a[0],y+h*a[1]-((t*10)%12),w*a[2],0,7);cx.fill()})});
   KIT.gear(c,860,GROUND-1010,130,t);KIT.gear(c,990,GROUND-860,80,-t*1.4);crate(c,80,GROUND,140,'set','#a98a6a',640);
   if(p.conveyor!==0)KIT.conveyor(c,p.x||540,GROUND,700,t,p.items||'silver');
   if(p.chart)KIT.chart(c,540,GROUND-430,360,230,[{v:PRICE(t,1),col:'#e86a5a'}],1,260)})}},
 exchange:{bg:'#F6E9DD',draw(c,t,L,sh){const p=sh.p||{};L(1,()=>{room3(c,{wall:'#F4E6D6',floor:'#D9B48A',floorStyle:'planks'});
   wallRect(c,150,GROUND-1280,780,420,'#26323f','hero',(cx,x,y,w,h)=>{const up=p.up!==0;[['#5bd08a',2,up],['#e86a5a',5,false]].forEach(s=>{const v=PRICE(t,s[1],s[2]);cx.strokeStyle=s[0];cx.lineWidth=w*.012;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();v.forEach((q,i)=>{const px=x+w*(.06+.88*i/13),py=y+h*(.92-.82*q);i?cx.lineTo(px,py):cx.moveTo(px,py)});cx.stroke()})});
   lamp3(c,980,GROUND,560,'set',700);counter3(c,540,GROUND,560,'set','#9a6b43',300);podium(c,120,GROUND,150,'set','#b9895b',640);
   if(p.gold)KIT.ingots(c,540,GROUND-205,p.gold,true,230,1.15);if(p.cash)paper3(c,540,GROUND-120,150,100,'$','hero',300)})}},
 grove:{bg:'#CFE8F6',draw(c,t,L,sh){const p=sh.p||{};L(.15,()=>{sun(c,820,260,90,'#f6cf5a');cloud(c,200,240,1.3,t,7);cloud(c,620,150,1,t,5)});L(.5,()=>{hills(c,'#a8cf92',2600,70,3)});
   L(1,()=>{ground3(c,'#b9d9a5',{depth:4200});palm3(c,40,GROUND,900,'set',t,'#6fb37a',900);palm3(c,1010,GROUND,860,'set',t,'#6fb37a',820);palm3(c,200,GROUND,760,'set',t,'#78bd84',1500);palm3(c,880,GROUND,720,'set',t,'#78bd84',1400);signpost(c,540,GROUND,p.sign||'BANANA GROVE','set',undefined,380);
   if(p.bunch){const n=p.bunch;for(let i=0;i<n;i++)KIT.banana(c,540+(i-(n-1)/2)*70,GROUND-130,2.2,(i-(n-1)/2)*.28-.5)}})}},
 lab:{bg:'#E6E3F2',draw(c,t,L,sh){const p=sh.p||{};L(1,()=>{room3(c,{wall:'#E4E0F2',floor:'#C9C3DE',floorStyle:'tiles'});
   wallRect(c,70,GROUND-1220,400,300,'#ffffff','set',(cx,x,y,w,h)=>{[['#6aa8e8',.2,.45],['#6fcf97',.4,.7],['#f2b705',.6,.3],['#e86a5a',.8,.55]].forEach(b=>{cx.fillStyle=b[0];cx.fillRect(x+w*(b[1]-.07),y+h*(.9-b[2]*.8),w*.14,h*b[2]*.8)})});
   shelf(c,900,GROUND,300,720,'set','#8a7fb0',860);counter3(c,640,GROUND,480,'set','#8a7fb0',300);
   if(p.beaker!==0)KIT.beaker(c,540,GROUND-110,1.7,p.level??.6,p.col||'#6fcf97',250);if(p.microscope!==0)KIT.microscope(c,740,GROUND-110,1.5,250)})}},
 dusk:{bg:'#7684B6',draw(c,t,L,sh){const p=sh.p||{};L(.12,()=>{KIT.stars(c,t);c.save();c.fillStyle='#f6f1d6';c.beginPath();c.arc(830,330,110,0,7);c.fill();c.fillStyle='#e0d9b4';[[790,290,22],[870,380,30],[850,300,13]].forEach(a=>{c.beginPath();c.arc(a[0],a[1],a[2],0,7);c.fill()});c.fillStyle='#e8956a';c.beginPath();c.arc(230,380,70,0,7);c.fill();c.strokeStyle='#f3c9a8';c.lineWidth=12;c.beginPath();c.ellipse(230,380,125,28,-.35,0,7);c.stroke();c.restore()});
   L(.5,()=>{hills(c,'#8892c4',2600,60,5)});L(1,()=>{ground3(c,'#9AA4CF',{depth:4200});bench3(c,150,GROUND,260,'set','#6c5b8a',300);KIT.telescope(c,p.x||540,GROUND,1,p.ang??-.7+Math.sin(t*.6)*.05,170)})}}
};
function splitSentences(s){return(String(s).replace(/\s+/g,' ').trim().match(/.+?(?:[.!?]+["')\]]*(?=\s|$)|$)/g)||[]).map(x=>x.trim()).filter(Boolean)}
const NARR_LINES=()=>typeof NARRATION==='string'?splitSentences(NARRATION):NARRATION;
const narrParagraph=()=>NARR_LINES().join(' ').replace(/\s*\|\s*/g,' ').replace(/\s+/g,' ').trim();
function buildWords(){WORDS=[];LINES=[];NARR_LINES().forEach((ln,li)=>{const raw=ln.trim().split(/\s+/).filter(Boolean),ws=[],soft=new Set(),w0=WORDS.length;raw.forEach(t=>{if(t==='|')soft.add(ws.length-1);else ws.push(t)});let cl=0;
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
function mapShots(){QA=[];let cw=0;SHOTS.forEach((sh,i)=>{sh.w0=cw;sh.n=Math.max(1,(sh.text||'').trim().split(/\s+/).filter(w=>w&&w!=='|').length);cw+=sh.n});
  {const st=[];SHOTS.forEach(sh=>(sh.text||'').trim().split(/\s+/).forEach(w=>{if(w&&w!=='|')st.push(w)}));
   for(let i=0;i<Math.min(st.length,WORDS.length);i++)if(normW(st[i])!==normW(WORDS[i].w)){QA.push(`ERROR: shot texts and narration differ at word ${i+1}: narration says "${WORDS[i].w}" but the shots say "${st[i]}". The shot texts, joined in order, must equal the narration word for word.`);break}}
  if(cw!==WORDS.length)QA.push(`Shot texts hold ${cw} words but the narration has ${WORDS.length}: shot timing is shifted. Every narration word must belong to exactly one shot, in order.`);
  SHOTS.forEach((sh,i)=>{const a=WORDS[Math.min(sh.w0,WORDS.length-1)],b=WORDS[Math.min(sh.w0+sh.n-1,WORDS.length-1)];
    if(a&&b&&a.line!==b.line)QA.push(`Shot ${i+1} spans two sentences: split it so every cut falls on a sentence start.`)})}
function layoutShots(){const n=SHOTS.length;let cw=0;
  for(let i=0;i<n;i++){const sh=SHOTS[i];if(i===0){sh.t0=0;continue}const p=SHOTS[i-1],d=p.out&&p.out.type!=='cut'?(p.out.d||.4):0,ws=WORDS[Math.min(sh.w0,WORDS.length-1)];
    let B=ws.t0-(d?d/2+.03:.05);if(B<p.t0+.7){B=p.t0+.7;QA.push(`Shot ${i} is shorter than 0.7 s: merge it with a neighbour.`)}sh.t0=B;p.t1=B}
  SHOTS[n-1].t1=Math.max(TOTAL,SHOTS[n-1].t0+.6)}
const normW=w=>String(w).toLowerCase().replace(/[^a-z0-9']/g,'');
function atT(sh,v){if(typeof v==='number')return v;if(v==='end')return Math.max(0,sh.t1-sh.t0-.3);if(v==='mid')return(sh.t1-sh.t0)/2;
  if(typeof v==='string'&&v[0]==='~'&&WORDS.length){const mm=/^~(.+?)(?::(\d+))?$/.exec(v),key=normW(mm[1]),nth=+(mm[2]||1);let c=0;
    for(let i=0;i<sh.n;i++){const w=WORDS[sh.w0+i];if(!w)break;const nw=normW(w.w);if(nw===key||(key.length>=4&&nw.startsWith(key))||(nw.length>=4&&key.startsWith(nw))){c++;if(c===nth)return Math.max(0,w.t0-sh.t0-.05)}}
    QA.push(`ERROR: anchor "${v}" is not a word of shot ${SHOTS.indexOf(sh)+1} ("${(sh.text||'').slice(0,40)}"). Use a word that is spoken in that shot, or 'w3'.`);return 0}
  const m=/^w(\d+)$/.exec(v||'');if(m&&WORDS.length){const wi=Math.min(sh.w0+(+m[1]),sh.w0+sh.n-1,WORDS.length-1);return Math.max(0,WORDS[wi].t0-sh.t0-.05)}return 0}
function resolveShot(sh){const dur=Math.max(.2,sh.t1-sh.t0);
  let kf=(sh.cam&&sh.cam.length?sh.cam:[{k:0,x:540,y:1000,z:1.2},{k:1,x:540,y:1000,z:1.5}]).map((k,ix)=>Object.assign({},k,{k:typeof k.k==='number'?k.k:clamp((atT(sh,k.k)+(k.dt||0))/dur),z:k.z*(sh._zs||1)*((sh._zks&&sh._zks[ix])||1)}));
  kf.sort((a,b)=>a.k-b.k);if(kf[0].k>0)kf.unshift(Object.assign({},kf[0],{k:0,ease:undefined}));if(kf[kf.length-1].k<1)kf.push(Object.assign({},kf[kf.length-1],{k:1,ease:undefined}));if(kf.length<2)kf.push(Object.assign({},kf[0],{k:1}));
  sh._cam=kf;sh._fx=(sh.fx||[]).map(f=>Object.assign({},f,{at:atT(sh,f.at)}));sh._sfx=(sh.sfx||[]).map(f=>({type:f.type,at:atT(sh,f.at)}));sh._shake=(sh.shake||[]).map(s=>({at:atT(sh,s.at),amp:s.amp||18}));
  for(const a of sh.actors||[]){const base={at:0,pose:a.pose,expr:a.expr||'neutral',look:a.look,lookY:a.lookY,held:a.held||null,worn:a.worn||null,act:a.act,target:a.target},list=[base].concat((a.seq||[]).map(e=>Object.assign({},e,{at:atT(sh,e.at)}))).sort((p,q)=>p.at-q.at);let prev=null;
    for(const e of list){if(e.expr&&!EXPR[e.expr]&&EXPR_ALIAS[e.expr])e.expr=EXPR_ALIAS[e.expr];if(e.pose&&!POSE[e.pose]&&POSE_ALIAS[e.pose])e.pose=POSE_ALIAS[e.pose];
      if(e.act&&e.act!=='none'&&!ACTS[e.act]){const al=ACT_ALIAS[e.act]||e.act;if(ACTS[al])e.act=al;else if(POSE[al]){if(!e.pose)e.pose=al;e.act='none'}}}
    a._ks=list.map(e=>{const act=e.act!==undefined?(e.act==='none'?null:e.act):(prev?prev.act:null),pr=act&&ACTS[act];if(act&&!pr){QA.push(`ERROR: unknown act "${act}" (shot ${SHOTS.indexOf(sh)+1}). Allowed: ${Object.keys(ACTS).join(', ')}.`);}
      const target=e.target!==undefined?e.target:(prev?prev.target:null);
      let held=e.held!==undefined?e.held:(prev?prev.held:null);if(pr&&pr.tool)held=Object.assign({},held||{},{F:Object.assign({type:pr.tool},(held&&held.F)||{},{type:pr.tool})});if(act===null&&prev&&prev.act&&ACTS[prev.act]&&ACTS[prev.act].tool&&e.held===undefined)held=Object.assign({},held||{},{F:null});
      const K={at:e.at,pose:e.pose??(pr&&pr.pose)??prev?.pose??'stand',expr:e.expr??prev?.expr??'neutral',look:e.look??(pr&&pr.ly!==undefined?.45:undefined)??prev?.look??.25,lookY:e.lookY??(pr&&pr.ly)??prev?.lookY??0,held,worn:e.worn!==undefined?e.worn:(prev?prev.worn:null),act,target,kind:pr?pr.kind:null,both:pr?pr.both:0};
      if(act&&pr&&!target)QA.push(`ERROR: act "${act}" needs target:[x,y] (shot ${SHOTS.indexOf(sh)+1}).`);
      if(!POSE[K.pose]){QA.push(`ERROR: unknown pose "${K.pose}" (shot ${SHOTS.indexOf(sh)+1}). Allowed: ${Object.keys(POSE).join(', ')}.`);K.pose='stand'}if(!EXPR[K.expr]){QA.push(`ERROR: unknown expression "${K.expr}" (shot ${SHOTS.indexOf(sh)+1}). Allowed: ${Object.keys(EXPR).join(', ')}.`);K.expr='neutral'}
      K.P=POSE[K.pose];K.E=EXPR[K.expr];K.pop=!!prev&&prev.expr!==K.expr;prev=K;return K})}}
function autoFrame(){const log=[];SHOTS.forEach((sh,n)=>{const f=sh.focus||'body';let steps=0;
  const badAt=ks=>{for(const k of ks){const c=camAt(sh,sh.t0+k*(sh.t1-sh.t0)),sx=v=>W/2+(v-c.x)*c.z,sy=v=>HH/2+(v-c.y)*c.z;
    for(const a of sh.actors||[]){if(a.main===false||a.dz)continue;const C=CAST[a.c],s=UNIT*(a.s||1),x=tv(a.x,k),y=tv(a.y??GROUND,k);let l,t,r,b;
      if(f==='face'){const h=[x,y-s*(C.H-C.R)];l=h[0]-s*C.R*1.4;r=h[0]+s*C.R*1.4;t=h[1]-s*C.R*1.5;b=h[1]+s*C.R*1.3}
      else{l=x-.3*C.H*s;r=x+.3*C.H*s;t=y-C.H*s*1.12;b=f==='mid'?y-C.H*s*.35:y+.02*C.H*s}
      if(sx(l)<W*.05||sx(r)>W*.95||sy(t)<HH*.06||sy(b)>HH*.82)return true}}return false},bad=()=>badAt([0,.25,.5,.75,1]);
  if(bad()&&!sh._packed){sh._packed=1;const acts=(sh.actors||[]).filter(a=>a.main!==false&&!a.dz);if(acts.length>1&&!sh.spread&&!acts.some(isWorking)){const xs=acts.map(a=>tv(a.x,.5)),lo=Math.min(...xs),hi=Math.max(...xs),m=(lo+hi)/2,G=f==='mid'||f==='face'?260:340;if(hi-lo>G){const q=G/(hi-lo),sx=v=>m+(v-m)*q;acts.forEach(a=>{a.x=Array.isArray(a.x)?a.x.map(sx):sx(a.x)});log.push(`info: shot ${n+1}: characters moved closer together (${Math.round(hi-lo)} px to ${G} px) so they stay large`)}}}
  if(bad()&&sh.cam&&sh.cam.length){sh._zks=sh.cam.map(()=>1);const dur=Math.max(.2,sh.t1-sh.t0);sh.cam.forEach((kf,i)=>{const fk=typeof kf.k==='number'?kf.k:clamp((atT(sh,kf.k)+(kf.dt||0))/dur);let st=0;while(badAt([fk])&&st<40){sh._zks[i]*=.95;resolveShot(sh);st++}steps+=st?1:0})}
  while(bad()&&steps<24){sh._zs=(sh._zs||1)*.96;resolveShot(sh);steps++}if(steps){const mz=Math.min(...sh._cam.map(k=>k.z)),bad2=steps>=3&&mz<1.15;if(bad2||mz<1.3)log.push((bad2?'WARNING: ':'info: ')+`shot ${n+1}: zoom reduced ${steps} step(s) to keep the actors in the safe area (zoom now ${mz.toFixed(2)})`+(bad2?'; the characters are too far apart or too low: move them closer, about 330 px, or use size:"medium"':''))}});return log}
/* ---- v4: compact actors ("T300 hips smug"), auto shot sizes, automatic camera, checks ---- */
function parseActor(str){const t=String(str).trim().split(/\s+/),m=/^(TALL|SHORT|T|S)@?(-?\d+(?:\.\d+)?)(?:[>,-](-?\d+(?:\.\d+)?))?$/i.exec(t[0]);
  if(!m){QA.push(`ERROR: actor "${str}" must start with T or S and an x position, like "T300" or "S820".`);return null}
  const c=/^T/i.test(m[1])?'TALL':'SHORT',o={c,x:m[3]!==undefined?[+m[2],+m[3]]:+m[2]};if(c==='SHORT')o.dir=-1;
  for(const w of t.slice(1)){const e=w.indexOf('=');if(e<0){if(POSE[w]||POSE_ALIAS[w])o.pose=w;else if(EXPR[w]||EXPR_ALIAS[w])o.expr=w;else QA.push(`ERROR: unknown word "${w}" in actor "${str}".`);continue}
    const k=w.slice(0,e),v=w.slice(e+1);if(k==='dir'||k==='look'||k==='lookY'||k==='dz'||k==='s'||k==='y')o[k]=+v;else if(k==='held')o.held={F:{type:v}};else if(k==='worn')o.worn={type:v};
    else if(k==='act'){const p=v.split('@');o.act=p[0];if(p[1])o.target=p[1].split(',').map(Number)}else QA.push(`ERROR: unknown option "${k}" in actor "${str}".`)}
  return o}
function expandShot(sh){if(sh._expanded)return;sh._expanded=1;sh.actors=(sh.actors||[]).map(a=>typeof a==='string'?parseActor(a):a).filter(Boolean)}
const isWorking=a=>{const ok=x=>{if(!x||x==='none')return false;const al=ACTS[x]?x:ACT_ALIAS[x];return !!(al&&ACTS[al])};return ok(a.act)||(a.seq||[]).some(e=>ok(e.act))};
const SIZES={wide:{z:1.25,gap:540,foc:'body'},medium:{z:1.55,gap:330,foc:'body'},close:{z:2.4,gap:250,foc:'mid'},insert:{z:2.9,gap:300,foc:'mid'}};
function autoStage(sh,i){if(sh._staged)return;sh._staged=1;const size=sh.size||(sh.cam&&sh.cam.length?null:'medium');if(!size)return;const S=SIZES[size];
  if(!S){QA.push(`ERROR: unknown size "${size}" (shot ${i+1}). Use wide, medium, close or insert.`);return}
  const acts=(sh.actors||[]).filter(a=>a.main!==false&&!a.dz),working=acts.some(isWorking);
  if(acts.length>1&&!working&&!sh.spread){const xs=acts.map(a=>tv(a.x,.5)),lo=Math.min(...xs),hi=Math.max(...xs),m=(lo+hi)/2;if(hi-lo>S.gap){const f=S.gap/(hi-lo),sx=v=>m+(v-m)*f;acts.forEach(a=>{a.x=Array.isArray(a.x)?a.x.map(sx):sx(a.x)})}}
  const xs=acts.map(a=>tv(a.x,.5));let cx=sh.at?sh.at[0]:(xs.length?(Math.min(...xs)+Math.max(...xs))/2:540);
  if(!sh.focus&&S.foc!=='body')sh.focus=S.foc;if(sh.cam&&sh.cam.length)return;
  const z=S.z,cy=sh.at?sh.at[1]:size==='wide'?GROUND-.30*HH/z:size==='medium'?GROUND-.26*HH/z:853+230/z,mv=sh.move||['push','pull','slide','push','orbit'][i%5],r=(i%2?1:-1)*1.2;
  sh.cam=sh.punch!==undefined?CAMS.punch(cx,cy,z*.98,cx,cy-30,z*1.3,sh.punch):mv==='pull'?CAMS.pull(cx,cy,z*1.1,z*.97):mv==='slide'?CAMS.slide(cx-45,cx+45,cy,z,-r,r):mv==='orbit'?CAMS.orbit(cx,cy,z*.97,z*1.05,-2,2):CAMS.push(cx,cy,z*.95,z*1.06,-r,r)}
function lint(){const out=[],tgt=typeof TARGET_SECONDS==='number'?TARGET_SECONDS:60,wps=2.7,n=WORDS.length,per=SHOTS.length/Math.max(1,TOTAL)*60;
  if(n>tgt*wps*1.18)out.push(`WARNING: the narration has ${n} words (about ${Math.round(n/wps)} s); the target is ${tgt} s (about ${Math.round(tgt*wps)} words). Shorten it.`);
  if(n<tgt*wps*.8)out.push(`WARNING: the narration has only ${n} words (about ${Math.round(n/wps)} s); the target is ${tgt} s (about ${Math.round(tgt*wps)} words).`);
  if(per<20)out.push(`WARNING: only ${per.toFixed(0)} shots per minute (aim for 24 to 32). Add shots or split long sentences at a comma.`);
  SHOTS.forEach((sh,i)=>{if(sh.n<4&&SHOTS.length>1)out.push(`WARNING: shot ${i+1} has only ${sh.n} word(s) (minimum 4). Merge it with its neighbour.`);
    for(const f of sh.fx||[])if(f.type==='label'&&String(f.text).length>24)out.push(`WARNING: label "${f.text}" in shot ${i+1} is long (max 24 characters).`);
    if(i>1&&sh.out&&SHOTS[i-1].out&&SHOTS[i-2].out&&sh.out.type===SHOTS[i-1].out.type&&sh.out.type===SHOTS[i-2].out.type&&sh.out.type!=='cut')out.push(`WARNING: shots ${i-1} to ${i+1} use the same transition "${sh.out.type}" three times in a row.`)});
  const sc=new Set(SHOTS.map(s=>s.scene)).size,need=Math.max(3,Math.round(tgt/14));if(sc<need)out.push(`WARNING: only ${sc} location(s) for a ${tgt} s video; use at least ${need} different scenes.`);
  return out}
function relayout(){mapShots();SHOTS.forEach((sh,i)=>{if(!((typeof SCENES!=='undefined'&&SCENES[sh.scene])||SCENE_KIT[sh.scene]))QA.push(`ERROR: unknown scene "${sh.scene}" (shot ${i+1}). Built-in scenes: ${Object.keys(SCENE_KIT).join(', ')}.`)});SHOTS.forEach(expandShot);SHOTS.forEach(autoStage);layoutShots();SHOTS.forEach(resolveShot);const log=autoFrame();lint().forEach(m=>QA.push(m));return log}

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
async function renderStem(dur,fn){const c=new OfflineAudioContext(2,Math.ceil(dur*48000),48000),m=c.createGain();m.connect(c.destination);fn(c,m);return c.startRendering()}
function gatedRms(b,floor=.02){let s=0,n=0,pk=0;for(let ch=0;ch<b.numberOfChannels;ch++){const d=b.getChannelData(ch);for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);pk=Math.max(pk,v);if(v>floor){s+=v*v;n++}}}return{rms:n?Math.sqrt(s/n):1e-6,peak:pk||1e-6}}
function buildCues(){const q=[];SHOTS.forEach(s=>{if(s.out&&s.out.type!=='cut'&&s!==SHOTS[SHOTS.length-1])q.push({t:s.t1,type:s.out.type==='flash'?'crash':'whoosh'});
  (s._fx||[]).forEach(f=>{if(FXSFX[f.type])q.push({t:s.t0+f.at,type:FXSFX[f.type]})});(s._sfx||[]).forEach(x=>q.push({t:s.t0+x.at,type:x.type}))});return q}
const MOODS={
 curious:{bpm:104,root:48,prog:[[0,[0,4,7]],[7,[0,4,7]],[9,[0,3,7]],[5,[0,4,7]]],kick:'x.......x.....x.',snare:'....x.......x...',hat:'..x...x...x...x.',bass:'x.......x.....x.',arp:[0,-1,1,-1,2,-1,1,-1,0,-1,1,-1,2,-1,3,-1],arpType:'triangle',pad:1,padLp:1100,swing:0},
 tense:{bpm:118,root:45,prog:[[0,[0,3,7]],[0,[0,3,7]],[8,[0,4,7]],[7,[0,4,7]]],kick:'x.....x.x.......',snare:'....x.......x...',hat:'x.x.x.x.x.x.x.x.',bass:'x.x.x.x.x.x.x.x.',bassLen:.4,arp:[0,1,2,1,0,1,2,1,0,1,2,1,0,2,1,2],arpType:'sawtooth',pad:1,padLp:700,swing:0},
 comedic:{bpm:126,root:43,prog:[[0,[0,4,7]],[9,[0,3,7]],[5,[0,4,7]],[7,[0,4,7]]],kick:'x.......x.......',snare:'',hat:'..x...x...x...x.',bass:'x.......x.......',bassAlt:1,bassLen:.5,stab:'....x.......x...',stabType:'square',arp:[-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,2,-1,1],arpType:'triangle',arpLen:.16,pad:0,swing:0},
 epic:{bpm:90,root:38,prog:[[0,[0,3,7]],[8,[0,4,7]],[3,[0,4,7]],[10,[0,4,7]]],kick:'x.....x.x.......',snare:'........x.......',hat:'',bass:'x...............',bassLen:3.6,arp:[0,-1,1,-1,2,-1,3,-1,2,-1,1,-1,0,-1,1,-1],arpType:'sawtooth',pad:1,padLp:1400,swing:0},
 lofi:{bpm:78,root:41,prog:[[0,[0,4,7,11]],[9,[0,3,7,10]],[2,[0,3,7,10]],[7,[0,4,7,10]]],kick:'x.......x.x.....',snare:'....x.......x...',hat:'x.x.x.x.x.x.x.x.',bass:'x.......x.......',bassLen:1.6,stab:'x.....x...x.....',stabType:'sine',arp:[],arpType:'sine',pad:0,swing:.2}};
function musicBed(c,o,dur,stopAt){const M=MOODS[typeof MOOD==='string'&&MOODS[MOOD]?MOOD:'curious'],beat=60/M.bpm,sx=beat/4,bar=beat*4,end=Math.min(dur,stopAt),nb=Math.ceil(end/bar),hz=n=>440*Math.pow(2,(n-69)/12);
  const pans=[-.45,0,.45].map(p=>{const s=c.createStereoPanner();s.pan.value=p;s.connect(o);return s}),rv=c.createConvolver();
  {const len=Math.ceil(c.sampleRate*1.8),ib=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ib.getChannelData(ch);let s=777+ch*31;for(let i=0;i<len;i++){s=(s*1664525+1013904223)>>>0;d[i]=(s/2147483648-1)*Math.pow(1-i/len,2.6)}}rv.buffer=ib}
  const rvOut=c.createGain();rvOut.gain.value=.3;rv.connect(rvOut);rvOut.connect(o);const rvIn=c.createGain();rvIn.gain.value=.5;rvIn.connect(rv);
  const padN=(t,f,d,v)=>{for(const dt of[-7,7]){const os=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();os.type='sawtooth';os.frequency.value=f;os.detune.value=dt;lp.type='lowpass';lp.frequency.value=M.padLp||1100;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.4);g.gain.setValueAtTime(v,Math.max(t+.4,t+d-.5));g.gain.linearRampToValueAtTime(0,t+d);os.connect(lp);lp.connect(g);g.connect(pans[1]);g.connect(rvIn);os.start(t);os.stop(t+d+.05)}};
  const plk=(t,f,d,v,type,pn)=>{const os=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();os.type=type;os.frequency.value=f;lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(9000,f*6),t);lp.frequency.exponentialRampToValueAtTime(Math.max(200,f*1.5),t+d);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(lp);lp.connect(g);g.connect(pn);g.connect(rvIn);os.start(t);os.stop(t+d+.05)};
  const clap=(t,v)=>{burst(c,o,t,.12,1700,1200,v,'bandpass',1.2);tone(c,o,t,190,140,.1,v*.45,'triangle')};
  for(let b=0;b<nb;b++){const t0=b*bar,pr=M.prog[b%4],root=M.root+pr[0],chord=pr[1].map(i=>root+12+i),inten=b<2?.4:b<4?.75:1,brk=b%16===15,fill=b%8===7&&b>3;
    if(M.pad)chord.forEach(n=>padN(t0,hz(n),bar*1.02,.045*inten));
    for(let s=0;s<16;s++){const t=t0+s*sx+(s%2?M.swing*sx:0);if(t>=end)break;const on=p=>p&&p[s]==='x';
      if(!brk&&inten>.5){if(on(M.kick))tone(c,o,t,150,45,.24,.9*inten);if(on(M.snare))clap(t,.5*inten);
        if(on(M.bass)){const bn=root+(M.bassAlt&&s>=8?7:0);tone(c,o,t,hz(bn),hz(bn),beat*(M.bassLen||.9),.55*inten,'triangle')}}
      if(on(M.hat))burst(c,o,t,.05,9000,9000,(M.swing?.1:.2)*inten,'highpass');
      if(M.stab&&on(M.stab))chord.forEach(n=>plk(t,hz(n),beat*.5,.07*inten,M.stabType,pans[(s+1)%3]));
      const ai=M.arp[s];if(ai!==undefined&&ai>=0&&inten>.4){const n=chord[ai%chord.length]+12*Math.floor(ai/chord.length)+12;plk(t,hz(n),M.arpLen||.3,.065*inten,M.arpType,pans[s%3])}
      if(fill&&s>=8)clap(t,.15+.05*(s-8))}}
  if(end>3){const te=end-.45,pr=M.prog[0],ch=pr[1].map(i=>M.root+pr[0]+12+i);ch.forEach(n=>plk(te,hz(n),.7,.09,'triangle',pans[1]));tone(c,o,te,150,45,.3,1);burst(c,o,te,.6,5000,400,.4,'lowpass')}}
function kfilt(x){const y=new Float32Array(x.length);let x1=0,x2=0,y1=0,y2=0;
  for(let i=0;i<x.length;i++){const v=x[i],r=1.53512485958697*v-2.69169618940638*x1+1.19839281085285*x2+1.69065929318241*y1-.73248077421585*y2;x2=x1;x1=v;y2=y1;y1=r;y[i]=r}
  x1=x2=y1=y2=0;for(let i=0;i<y.length;i++){const v=y[i],r=v-2*x1+x2+1.99004745483398*y1-.99007225036621*y2;x2=x1;x1=v;y2=y1;y1=r;y[i]=r}return y}
function lufsOf(buf){const sr=buf.sampleRate,ch=[];for(let c=0;c<buf.numberOfChannels;c++)ch.push(kfilt(buf.getChannelData(c)));
  const bl=Math.round(.4*sr),hop=Math.round(.1*sr),n=buf.length,ps=ch.map(a=>{const p=new Float64Array(a.length+1);for(let i=0;i<a.length;i++)p[i+1]=p[i]+a[i]*a[i];return p}),B=[];
  for(let s=0;s+bl<=n;s+=hop){let z=0;for(const p of ps)z+=(p[s+bl]-p[s])/bl;B.push(z)}if(!B.length)return-70;
  const L=z=>-.691+10*Math.log10(z+1e-12),g1=B.filter(z=>L(z)>-70);if(!g1.length)return-70;const m1=g1.reduce((a,b)=>a+b,0)/g1.length,g2=g1.filter(z=>L(z)>L(m1)-10);
  return g2.length?L(g2.reduce((a,b)=>a+b,0)/g2.length):L(m1)}
/* look-ahead peak limiter: never lets a sample go above the ceiling, without clicks */
function limitBuf(buf,ceil=.891,la=240,rel=.09){const n=buf.length,nc=buf.numberOfChannels,d=[];for(let c=0;c<nc;c++)d.push(buf.getChannelData(c));
  const need=new Float32Array(n);for(let i=0;i<n;i++){let m=0;for(let c=0;c<nc;c++){const v=Math.abs(d[c][i]);if(v>m)m=v}need[i]=m>ceil?ceil/m:1}
  const mn=new Float32Array(n),dq=new Int32Array(n);let h=0,t=0;
  for(let i=n-1;i>=0;i--){while(t>h&&need[dq[t-1]]>=need[i])t--;dq[t++]=i;while(dq[h]>i+la)h++;mn[i]=need[dq[h]]}
  const a=Math.exp(-1/(rel*48000));let sum=0,prev=1;
  for(let i=0;i<n;i++){sum+=mn[i];if(i>=la)sum-=mn[i-la];const g=sum/Math.min(i+1,la);prev=g<prev?g:g+(prev-g)*a;for(let c=0;c<nc;c++)d[c][i]*=prev}}
function voiceEnv(voice,dur){const fps=100,n=Math.ceil(dur*fps)+3,e=new Float32Array(n);for(const[a,b]of vad(voice).parts)for(let i=Math.floor(a*fps);i<=Math.min(n-1,Math.floor(b*fps));i++)e[i]=1;
  let y=0;const ka=1-Math.exp(-1/4),kr=1-Math.exp(-1/30);for(let i=0;i<n;i++){y+=(e[i]>y?ka:kr)*(e[i]-y);e[i]=y}return e}
let LASTMIX=null;
/* stereo 48 kHz mix: voice + music (ducked under the voice, about half the voice level in the gaps) + SFX, then normalised to LOUDNESS LUFS (default -14) and peak-limited to -1 dBFS */
async function mixAudio(voice,dur,cues,musicStop){
  const v=gatedRms(voice),mOn=typeof MUSIC==='undefined'||MUSIC,music=await renderStem(dur,(c,o)=>{if(mOn)musicBed(c,o,dur,musicStop)}),sfx=await renderStem(dur,(c,o)=>cues.forEach(q=>SFX[q.type]&&SFX[q.type](c,o,Math.max(0,q.t))));
  const env=voiceEnv(voice,dur),sr=48000,DUCK=.4;
  for(let ch=0;ch<music.numberOfChannels;ch++){const d=music.getChannelData(ch);for(let i=0;i<d.length;i++){const x=i/sr*100,k=Math.floor(x),f=x-k,e=env[k]*(1-f)+(env[k+1]||0)*f;d[i]*=1-DUCK*e}}
  const gm=mOn?.5*v.rms/gatedRms(music).rms:0,gs=Math.min(.5*v.peak/gatedRms(sfx).peak,gm*2||1),c=new OfflineAudioContext(2,Math.ceil(dur*sr),sr);
  for(const[b,g]of[[voice,1],[music,gm],[sfx,gs]]){const s=c.createBufferSource(),gn=c.createGain();s.buffer=b;gn.gain.value=g;s.connect(gn);gn.connect(c.destination);s.start(0)}
  const out=await c.startRendering(),tgt=typeof LOUDNESS==='number'?LOUDNESS:-14,scale=k=>{for(let ch=0;ch<2;ch++){const d=out.getChannelData(ch);for(let i=0;i<d.length;i++)d[i]*=k}};
  let cur=lufsOf(out);if(cur>-69)scale(Math.pow(10,(tgt-cur)/20));limitBuf(out);let aft=lufsOf(out);
  for(let it=0;it<2&&aft<tgt-.4&&aft>-69;it++){scale(Math.pow(10,Math.min(4,tgt-aft)/20));limitBuf(out);aft=lufsOf(out)}
  let pk=0;for(let ch=0;ch<2;ch++){const d=out.getChannelData(ch);for(let i=0;i<d.length;i++)pk=Math.max(pk,Math.abs(d[i]))}
  LASTMIX={lufs:aft,peak:20*Math.log10(pk||1e-9),before:cur};return out}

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
function report(log){const L=[SYNC.msg,...QA,...(log||[]),`${SHOTS.length} shots, ${WORDS.length} words, ${LINES.length} sentences, ${TOTAL.toFixed(1)} s, engine ${ENGINE_VERSION}`+(typeof LASTMIX!=='undefined'&&LASTMIX?`, mix ${LASTMIX.lufs.toFixed(1)} LUFS`:'')];
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),ne=L.filter(s=>/^ERROR/.test(s)).length,nw=L.filter(s=>/^WARNING/.test(s)).length;
  $('qa').innerHTML=L.map(s=>/^ERROR/.test(s)?'<span class="e">&#9940; '+esc(s.replace(/^ERROR:\s*/,''))+'</span>':/^WARNING/.test(s)?'<span class="w">&#9888; '+esc(s.replace(/^WARNING:\s*/,''))+'</span>':esc(s)).join('\n');
  chip('cQA',ne?'Checks: '+ne+' error(s)':nw?'Checks: '+nw+' warning(s)':'Checks: all passed',ne?'bad':nw?'warn':'ok');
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
function boot(){document.head.insertAdjacentHTML('beforeend','<style>'+SHELL_CSS+'</style>');document.body.insertAdjacentHTML('afterbegin',SHELL_HTML);cv=$('cv');ctx=cv.getContext('2d');loadMuxer();$('ttl').textContent=TITLE;document.title=TITLE;$('narr').value=narrParagraph();$('wc').textContent=narrParagraph().split(' ').length+' words';
  $('bCopy').onclick=async()=>{const n=$('narr');try{await navigator.clipboard.writeText(n.value);say('Narration copied.','ok')}catch(e){n.select();try{document.execCommand('copy');say('Narration copied.','ok')}catch(e2){say('Select the narration text and copy it.','warn')}}};
  buildWords();estimateTimeline();const log=relayout();report(log);list();draw(0);
  $('bPlay').onclick=()=>playing?pause():play();$('scrub').oninput=()=>{pause();tpos=$('scrub').value/1000*TOTAL;draw(tpos)};
  $('fv').onchange=e=>{const f=e.target.files[0];if(f)loadVoice(f);e.target.value=''};
  const dz=$('drop');['dragenter','dragover'].forEach(n=>document.addEventListener(n,e=>{e.preventDefault();dz.classList.add('hot')}));['dragleave','drop'].forEach(n=>document.addEventListener(n,e=>{e.preventDefault();dz.classList.remove('hot')}));
  document.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files[0];if(f)loadVoice(f)});
  $('bSheet').onclick=()=>sheet('expr');$('bPose').onclick=()=>sheet('pose');$('bThumb').onclick=()=>{pause();draw(SHOTS[0].t0+.9);cv.toBlob(b=>dl(b,slug()+'_thumbnail.png'))};
  $('bExp').onclick=()=>exportMp4(0);$('bTest').onclick=()=>exportMp4(5);$('bCancel').onclick=()=>cancelled=true;
  $('bWav').onclick=async()=>{if(!VOICE){say('Load the voiceover first.','warn');return}if(dirty||!MIX)await remix();dl(wavBlob(MIX),slug()+'_audio_mix.wav')};
  document.addEventListener('keydown',e=>{if(e.code==='Space'&&e.target===document.body){e.preventDefault();playing?pause():play()}});
  if(typeof VideoEncoder==='undefined')chip('cCodec','Export: real-time fallback','warn');
  if(typeof VOICE_B64!=='undefined'){const bin=atob(VOICE_B64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);loadVoice(new File([u],'voiceover.mp3',{type:'audio/mpeg'}))}}
