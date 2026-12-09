/* ============================================================================
   STICKMAN HYPERFLOW ENGINE  ·  v4.1 PRO GRADE  ·  SINGLE FILE
   Characters, 3D kit, hyperflow camera, effects, physics, lighting, grade,
   word-accurate timing, audio mix, MP4 export, live grading panel.
   Load once, then write the story part, then call boot().
   ========================================================================== */

/* ===== 0. TOOL SHELL ===== */
const SHELL_CSS = `
:root{color-scheme:dark;--bg:#12141a;--card:#1b1e26;--line:#2b303b;--ink:#e9ecf2;--mute:#8e97a8;--acc:#3b82f6;--ok:#34d399;--warn:#fbbf24;--bad:#f87171}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.45 system-ui,Segoe UI,sans-serif}
#wrap{display:flex;gap:22px;padding:18px;flex-wrap:wrap;justify-content:center;align-items:flex-start}
#stage{height:min(88vh,920px);aspect-ratio:9/16;background:#000;border-radius:14px;overflow:hidden;box-shadow:0 10px 40px #0008;position:relative}
#cv{width:100%;height:100%;display:block}
#cap{position:absolute;left:0;right:0;bottom:0;padding:8px 12px;font-size:12px;background:#000a;color:#fff;display:none}
#panel{width:min(470px,100%);display:flex;flex-direction:column;gap:12px}
h1{font-size:19px;margin:0}
.sub{color:var(--mute);font-size:12px;margin-top:2px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px}
.card h3{margin:0 0 8px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0}
button,.btn{background:#262b36;color:var(--ink);border:1px solid var(--line);border-radius:9px;padding:9px 12px;cursor:pointer;font:inherit}
button:hover,.btn:hover{background:#2f3645}
button.pri,.btn.pri{background:var(--acc);border-color:var(--acc);color:#fff}
button.pri:hover{background:#4b8fff}
button:disabled{opacity:.45;cursor:default}
#scrub{flex:1;min-width:140px}
#tl{font-variant-numeric:tabular-nums;color:var(--mute);min-width:96px;text-align:right}
.chips{display:flex;gap:8px;flex-wrap:wrap}
.chip{padding:4px 10px;border-radius:99px;font-size:12px;border:1px solid var(--line);background:#161922;color:var(--mute)}
.chip.ok{color:var(--ok);border-color:#1f5f4a}
.chip.warn{color:var(--warn);border-color:#6b5316}
.chip.bad{color:var(--bad);border-color:#6b2a2a}
#drop{border:2px dashed #3a4152;border-radius:12px;padding:14px;text-align:center;color:var(--mute)}
#drop.hot{border-color:var(--acc);color:var(--ink);background:#1a2336}
#prog{height:8px;background:#262b36;border-radius:6px;overflow:hidden;margin-top:6px}
#bar{height:100%;width:0;background:var(--acc)}
#ptxt{font-size:12px;color:var(--mute)}
#msg{font-size:13px;white-space:pre-wrap}
#msg.ok{color:var(--ok)}#msg.warn{color:var(--warn)}#msg.bad{color:var(--bad)}
#list{max-height:260px;overflow:auto;font-size:12px}
.shot{display:flex;gap:6px;align-items:center;padding:3px 4px;border-bottom:1px solid var(--line);cursor:pointer}
.shot.on{background:#1e2a44}
.shot span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.shot b{color:var(--mute);width:24px}
.shot button{padding:1px 7px;font-size:12px}
pre{margin:0;font-size:12px;white-space:pre-wrap;color:#9bd}
#proCard .prow{display:flex;align-items:center;gap:9px;margin:7px 0}
#proCard .prow label{width:100px;font-size:12px;color:var(--mute);flex:none}
#proCard .prow output{width:52px;text-align:right;font-size:12px;font-variant-numeric:tabular-nums;color:var(--ink);flex:none}
#proCard input[type=range]{flex:1;min-width:80px;-webkit-appearance:none;appearance:none;height:6px;border-radius:99px;background:linear-gradient(90deg,#f2c230,#d94f3d 45%,#4aa8e8);outline:none;cursor:pointer}
#proCard input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#fff;border:2px solid #0b0b0b;box-shadow:0 0 0 2px #3b82f6aa;cursor:pointer}
#proCard input[type=range]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid #0b0b0b;cursor:pointer}
#proCard input[type=color]{width:38px;height:26px;padding:0;border:1px solid var(--line);border-radius:7px;background:#161922;cursor:pointer}
#proToggles{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px}
#proToggles button{padding:5px 10px;font-size:12px;border-radius:99px}
#proToggles button.on{background:#1f5f4a;border-color:#34d399;color:#eafff6}
#proToggles button.off{background:#262b36;color:var(--mute)}
#proMsg{font-size:12px;color:var(--ok);min-height:15px;margin-top:4px}
#list::-webkit-scrollbar,#qa::-webkit-scrollbar,body::-webkit-scrollbar{width:10px;height:10px}
#list::-webkit-scrollbar-track,#qa::-webkit-scrollbar-track,body::-webkit-scrollbar-track{background:#161922;border-radius:99px}
#list::-webkit-scrollbar-thumb,#qa::-webkit-scrollbar-thumb,body::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#f2c230,#d94f3d);border-radius:99px;border:2px solid #161922}
#list::-webkit-scrollbar-thumb:hover,#qa::-webkit-scrollbar-thumb:hover,body::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,#4aa8e8,#3b82f6)}
#list,#qa,body{scrollbar-width:thin;scrollbar-color:#d94f3d #161922}
`;

const SHELL_HTML = `
<div id="wrap">
  <div id="stage"><canvas id="cv" width="1080" height="1920"></canvas><div id="cap"></div></div>
  <div id="panel">
    <div><h1 id="ttl"></h1><div class="sub">1080x1920 &middot; 30 fps &middot; locked to your voiceover &middot; MP4 with audio</div></div>
    <div class="chips">
      <span class="chip bad" id="cAudio">Voiceover: not loaded</span>
      <span class="chip" id="cSync">Sync: estimated</span>
      <span class="chip" id="cCodec">Export: ready</span>
      <span class="chip ok" id="cPro">PRO GRADE</span>
    </div>
    <div class="card"><h3>1 &middot; Voiceover (the only thing you provide)</h3>
      <div id="drop">Drop your voiceover MP3 anywhere on this page, or
        <label class="btn pri" style="display:inline-block;margin-left:4px">Choose MP3
          <input type="file" id="fv" accept="audio/*,.mp3,.wav,.m4a" hidden></label>
      </div>
    </div>
    <div class="card"><h3>2 &middot; Preview</h3>
      <div class="row"><button id="bPlay" class="pri">&#9654; Play</button>
        <input type="range" id="scrub" min="0" max="1000" value="0"><span id="tl">0.0 / 0.0</span></div>
      <div class="row"><button id="bSheet">Expressions</button><button id="bPose">Poses</button>
        <button id="bThumb">Save thumbnail</button>
        <label><input type="checkbox" id="capT"> Preview captions (never exported)</label></div>
    </div>
    <div class="card"><h3>3 &middot; Export (voiceover + music + sound effects are inside the MP4)</h3>
      <div class="row"><button id="bExp" class="pri">Export MP4 with audio</button>
        <button id="bTest">Test 5 s</button><button id="bWav">Audio only (WAV)</button>
        <button id="bCancel" hidden>Cancel</button></div>
      <div id="prog" hidden><div id="bar"></div></div><div id="ptxt"></div>
      <div id="msg">Drop your MP3 first, then export. If you press Export before loading it, the tool asks for the MP3 and starts exporting by itself.</div>
    </div>
    <div class="card"><h3>Shots (timing nudges, 0.1 s)</h3><div id="list"></div></div>
    <div class="card"><h3>Quality check</h3><pre id="qa"></pre></div>
  </div>
</div>`;

/* ===== 1. CHARACTER MODULE (FROZEN. Never edit. Never draw a person elsewhere.) ===== */
const INK = '#0b0b0b', HEAD_FILL = '#ffffff', HEAD_SHADE = '#e3e3e3', D2R = Math.PI / 180;

const CAST = {
  TALL:  { H: 1000, R: 148, eye: .21, pupil: .46, eyeGap: .34, hair: 0, browW: .46 },
  SHORT: { H: 820,  R: 118, eye: .31, pupil: .40, eyeGap: .36, hair: 3, browW: .42 }
};

const EXPR = {
  neutral:   { lidL:.12, lidR:.12, bYL:0,   bYR:0,   bAL:0,   bAR:0,   eS:1,    pS:1,   mouth:'line' },
  deadpan:   { lidL:.42, lidR:.42, bYL:0,   bYR:0,   bAL:0,   bAR:0,   eS:1,    pS:1,   mouth:'line' },
  skeptical: { lidL:.5,  lidR:.12, bYL:-.1, bYR:.55, bAL:14,  bAR:-6,  eS:1,    pS:1,   mouth:'flat-skew' },
  smug:      { lidL:.5,  lidR:.5,  bYL:.1,  bYR:.1,  bAL:-4,  bAR:-4,  eS:1,    pS:1,   mouth:'smirk' },
  annoyed:   { lidL:.35, lidR:.35, bYL:-.2, bYR:-.2, bAL:16,  bAR:16,  eS:1,    pS:1,   mouth:'frown' },
  worried:   { lidL:0,   lidR:0,   bYL:.5,  bYR:.5,  bAL:-18, bAR:-18, eS:1.08, pS:.85, mouth:'wavy', sweat:1 },
  shocked:   { lidL:0,   lidR:0,   bYL:.9,  bYR:.9,  bAL:0,   bAR:0,   eS:1.25, pS:.45, mouth:'o' },
  scared:    { lidL:0,   lidR:0,   bYL:.8,  bYR:.8,  bAL:-20, bAR:-20, eS:1.25, pS:.4,  mouth:'teeth', sweat:1, shake:1 },
  confused:  { lidL:.15, lidR:.15, bYL:.7,  bYR:-.1, bAL:-10, bAR:10,  eS:1,    pS:1,   mouth:'wavy-small' },
  happy:     { lidL:.1,  lidR:.1,  bYL:.4,  bYR:.4,  bAL:-6,  bAR:-6,  eS:1,    pS:1.1, mouth:'smile' },
  laugh:     { lidL:.6,  lidR:.6,  bYL:.5,  bYR:.5,  bAL:-8,  bAR:-8,  eS:1,    pS:1,   mouth:'laugh' },
  angry:     { lidL:.3,  lidR:.3,  bYL:-.3, bYR:-.3, bAL:28,  bAR:28,  eS:1,    pS:.8,  mouth:'teeth' },
  sad:       { lidL:.3,  lidR:.3,  bYL:.4,  bYR:.4,  bAL:-24, bAR:-24, eS:1,    pS:1.1, mouth:'frown', tear:1 },
  scream:    { lidL:.2,  lidR:.2,  bYL:.8,  bYR:.8,  bAL:12,  bAR:12,  eS:1.15, pS:.5,  mouth:'shout' },
  sleepy:    { lidL:.8,  lidR:.8,  bYL:-.1, bYR:-.1, bAL:0,   bAR:0,   eS:1,    pS:1,   mouth:'line' },
  proud:     { lidL:.35, lidR:.35, bYL:.5,  bYR:.5,  bAL:-5,  bAR:-5,  eS:1,    pS:1,   mouth:'smile' },
  sly:       { lidL:.5,  lidR:.5,  bYL:-.1, bYR:.3,  bAL:10,  bAR:-8,  eS:1,    pS:.9,  mouth:'smirk' },
  hopeful:   { lidL:0,   lidR:0,   bYL:.6,  bYR:.6,  bAL:-12, bAR:-12, eS:1.12, pS:1.15,mouth:'smile' },
  sick:      { lidL:.55, lidR:.55, bYL:.2,  bYR:.2,  bAL:-16, bAR:-16, eS:1,    pS:.8,  mouth:'wavy', sweat:1, tint:'#d2e6c6' },
  dizzy:     { lidL:.1,  lidR:.1,  bYL:.3,  bYR:.3,  bAL:-8,  bAR:-8,  eS:1.1,  pS:1,   mouth:'wavy-small', fx:'spiral' },
  evil:      { lidL:.35, lidR:.35, bYL:-.2, bYR:-.2, bAL:24,  bAR:24,  eS:1,    pS:.8,  mouth:'grin' },
  awe:       { lidL:0,   lidR:0,   bYL:.8,  bYR:.8,  bAL:0,   bAR:0,   eS:1.3,  pS:1.25,mouth:'o-small' },
  greedy:    { lidL:.2,  lidR:.2,  bYL:.5,  bYR:.5,  bAL:-4,  bAR:-4,  eS:1.25, pS:1,   mouth:'grin', fx:'coin' },
  pleading:  { lidL:0,   lidR:0,   bYL:.7,  bYR:.7,  bAL:-26, bAR:-26, eS:1.3,  pS:1.3, mouth:'wavy-small', tear:1 }
};

const POSE = {
  stand:    { lean:0,   tilt:0,  armF:[9,16],     armB:[-9,-16],     legF:[9,3],   legB:[-8,-3] },
  hips:     { lean:0,   tilt:0,  armF:[48,-38],   armB:[-48,38],     legF:[9,3],   legB:[-8,-3] },
  point:    { lean:2,   tilt:0,  armF:[88,88],    armB:[-9,-16],     legF:[9,3],   legB:[-8,-3] },
  armsUp:   { lean:0,   tilt:0,  armF:[150,165],  armB:[-150,-165],  legF:[11,3],  legB:[-10,-3] },
  shrug:    { lean:0,   tilt:4,  armF:[40,150],   armB:[-40,-150],   legF:[9,3],   legB:[-8,-3] },
  think:    { lean:3,   tilt:6,  armF:[55,170],   armB:[-30,-20],    legF:[9,3],   legB:[-8,-3] },
  hold:     { lean:0,   tilt:0,  armF:[70,95],    armB:[-9,-16],     legF:[9,3],   legB:[-8,-3] },
  slump:    { lean:10,  tilt:8,  armF:[14,12],    armB:[-4,-4],      legF:[10,0],  legB:[-2,0] },
  cower:    { lean:14,  tilt:6,  armF:[75,160],   armB:[-60,-150],   legF:[24,-25],legB:[-4,-30] },
  flail:    { lean:-6,  tilt:-8, armF:[140,100],  armB:[-120,-160],  legF:[40,10], legB:[-30,-20], osc:25 },
  sit:      { lean:0,   tilt:0,  armF:[30,60],    armB:[-20,-10],    legF:[90,0],  legB:[84,4] },
  lie:      { lean:0,   tilt:84, armF:[165,150],  armB:[-165,-150],  legF:[6,0],   legB:[22,-40], rot:-88, hipY:.12 },
  wave:     { lean:0,   tilt:4,  armF:[165,172],  armB:[-9,-16],     legF:[9,3],   legB:[-8,-3], osc:24 },
  facepalm: { lean:6,   tilt:8,  armF:[35,178],   armB:[-9,-16],     legF:[9,3],   legB:[-8,-3] },
  bow:      { lean:34,  tilt:10, armF:[24,12],    armB:[-24,-12],    legF:[9,3],   legB:[-8,-3] },
  reach:    { lean:9,   tilt:0,  armF:[104,104],  armB:[-36,-30],    legF:[16,5],  legB:[-14,-8] },
  sneak:    { lean:15,  tilt:-5, armF:[32,74],    armB:[-30,-80],    legF:[34,-12],legB:[-22,-32] },
  sick:     { lean:17,  tilt:13, armF:[36,70],    armB:[-6,-6],      legF:[12,0],  legB:[-4,0] },
  clap:     { lean:0,   tilt:0,  armF:[58,100],   armB:[60,102],     legF:[9,3],   legB:[-8,-3], osc:10 },
  cheer:    { lean:-4,  tilt:-4, armF:[155,170],  armB:[-155,-170],  legF:[14,0],  legB:[-12,0], osc:12 }
};

const mixN = (a, b, k) => a + (b - a) * k;
const lerpA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

function blendPose(A, B, k) {
  if (k >= 1) return B;
  if (k <= 0) return A;
  return {
    lean: mixN(A.lean, B.lean, k), tilt: mixN(A.tilt, B.tilt, k),
    armF: lerpA(A.armF, B.armF, k), armB: lerpA(A.armB, B.armB, k),
    legF: lerpA(A.legF, B.legF, k), legB: lerpA(A.legB, B.legB, k),
    rot: mixN(A.rot || 0, B.rot || 0, k), hipY: B.hipY || A.hipY,
    osc: mixN(A.osc || 0, B.osc || 0, k)
  };
}

const EXN = ['lidL', 'lidR', 'bYL', 'bYR', 'bAL', 'bAR', 'eS', 'pS'];
function blendExpr(A, B, k) {
  if (k >= 1) return B;
  if (k <= 0) return A;
  const o = Object.assign({}, k > .35 ? B : A);
  EXN.forEach(n => o[n] = mixN(A[n], B[n], k));
  return o;
}
function blinkAt(t, seed) { const p = (t + seed * 1.7) % 3.1; return p < .13 ? Math.sin(p / .13 * Math.PI) : 0; }
function walkPose(ph, run) {
  const a = run ? 55 : 34, s = Math.sin(ph), c = Math.cos(ph), e = run ? 60 : 18;
  return {
    lean: run ? 12 : 2, tilt: 0,
    armF: [-s * a * .9, -s * a * .9 + e], armB: [s * a * .9, s * a * .9 + e],
    legF: [s * a, s * a - Math.max(0, -c) * (run ? 60 : 30)],
    legB: [-s * a, -s * a - Math.max(0, c) * (run ? 60 : 30)],
    bob: Math.abs(c) * (run ? .018 : .01)
  };
}
function charState(key, pose, expr, t, o = {}) {
  const P = pose, E = expr, seed = o.seed || 0, bl = blinkAt(t, seed);
  const sw = Math.sin(t * 1.3 + seed) * 2.5, os = (P.osc || 0) * Math.sin(t * 11 + seed);
  return Object.assign({}, P, {
    armF: P.armF.map((v, i) => v + sw * .6 + (i ? os : 0)),
    armB: P.armB.map(v => v - sw * .6),
    lean: P.lean + sw * .3,
    e: Object.assign({}, E, { lidL: Math.min(1, E.lidL + bl), lidR: Math.min(1, E.lidR + bl) }),
    look: o.look || 0, lookY: o.lookY || 0,
    breath: Math.sin(t * 2.2 + seed) * .006, t, worn: o.worn, held: o.held
  });
}

const HELD = {
  paper: (c, h) => {
    c.fillStyle = '#fff'; c.lineWidth = 7;
    c.beginPath(); c.roundRect(-70, -250, 150, 190, 8); c.fill(); c.stroke();
    c.lineWidth = 5;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-45, -215 + i * 36); c.lineTo(55, -215 + i * 36); c.stroke(); }
  },
  coin: (c, h) => {
    c.fillStyle = h.color || '#f2c230'; c.lineWidth = 7;
    c.beginPath(); c.arc(0, -70, 62, 0, 7); c.fill(); c.stroke();
    c.fillStyle = INK; c.font = '900 70px Arial Black,Arial'; c.textAlign = 'center'; c.fillText(h.text || '$', 0, -45);
  },
  bag: (c, h) => {
    c.fillStyle = h.color || '#8a5a3b'; c.lineWidth = 7;
    c.beginPath(); c.ellipse(0, -90, 78, 88, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-26, -170); c.lineTo(-40, -215); c.lineTo(40, -215); c.lineTo(26, -170); c.fill(); c.stroke();
    c.fillStyle = '#f2c230'; c.font = '900 80px Arial Black,Arial'; c.textAlign = 'center'; c.fillText(h.text || '$', 0, -62);
  },
  sign: (c, h) => {
    c.lineWidth = 9; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -330); c.stroke();
    c.fillStyle = h.color || '#fff'; c.lineWidth = 7;
    c.beginPath(); c.roundRect(-150, -470, 300, 170, 12); c.fill(); c.stroke();
    c.fillStyle = INK; c.font = '900 52px Arial Black,Arial'; c.textAlign = 'center'; c.fillText(h.text || '', 0, -370, 270);
  },
  flag: (c, h) => {
    c.lineWidth = 9; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -400); c.stroke();
    c.fillStyle = h.color || '#d94f3d'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(0, -400); c.lineTo(190, -355 + Math.sin((h.t || 0) * 6) * 12); c.lineTo(0, -300); c.closePath(); c.fill(); c.stroke();
  },
  cup: (c, h) => {
    c.fillStyle = h.color || '#fff'; c.lineWidth = 7;
    c.beginPath(); c.moveTo(-50, -130); c.lineTo(50, -130); c.lineTo(36, -30); c.lineTo(-36, -30); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(54, -85, 26, -1.5, 1.5); c.stroke();
  },
  megaphone: (c, h) => {
    c.fillStyle = h.color || '#d94f3d'; c.lineWidth = 7;
    c.beginPath(); c.moveTo(-20, -70); c.lineTo(-20, -120); c.lineTo(130, -190); c.lineTo(130, 0); c.closePath(); c.fill(); c.stroke();
  },
  gavel: (c, h) => {
    c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(10, -120); c.stroke();
    c.fillStyle = '#8a5a3b'; c.lineWidth = 7;
    c.beginPath(); c.roundRect(-40, -175, 100, 64, 10); c.fill(); c.stroke();
  },
  magnifier: (c, h) => {
    c.lineWidth = 11; c.beginPath(); c.moveTo(0, 0); c.lineTo(40, -110); c.stroke();
    c.fillStyle = 'rgba(120,190,240,.45)'; c.beginPath(); c.arc(70, -190, 78, 0, 7); c.fill(); c.stroke();
  }
};

function drawChar(ctx, key, S, x, y, s, dir) {
  const C = CAST[key], H = C.H, R = C.R, LW = R * .075, AW = R * .1;
  const torso = .3 * H, leg = H - 2 * R - torso, th = leg / 2, sh = leg / 2, ua = .19 * H, fa = .19 * H;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (dir || 1), s);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.fillStyle = INK;
  const yEnd = L => th * Math.cos(L[0] * D2R) + sh * Math.cos(L[1] * D2R);
  const kk = Math.min(1, Math.abs(S.rot || 0) / 88);
  const hipY = -mixN(Math.max(yEnd(S.legF), yEnd(S.legB)), (S.hipY || .12) * H, kk) - (S.bob ? S.bob * H : 0);
  ctx.translate(0, hipY); ctx.rotate((S.rot || 0) * D2R);
  const seg = (sx, sy, a1, l1, a2, l2, w) => {
    const x1 = sx + Math.sin(a1 * D2R) * l1, y1 = sy + Math.cos(a1 * D2R) * l1;
    const x2 = x1 + Math.sin(a2 * D2R) * l2, y2 = y1 + Math.cos(a2 * D2R) * l2;
    ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    return [x2, y2];
  };
  const hand = (p, hd) => {
    if (hd && HELD[hd.type]) {
      ctx.save(); ctx.translate(p[0], p[1]); ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineJoin = 'round';
      HELD[hd.type](ctx, Object.assign({ t: S.t }, hd)); ctx.restore();
    }
    ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(p[0], p[1], .03 * H, .026 * H, 0, 0, 7); ctx.fill();
  };
  const foot = (p, a) => {
    ctx.save(); ctx.translate(p[0] + .028 * H, p[1] - .012 * H); ctx.rotate(-a * .3 * D2R);
    ctx.beginPath(); ctx.ellipse(0, 0, .05 * H, .021 * H, 0, 0, 7); ctx.fill(); ctx.restore();
  };
  const leg_ = L => foot(seg(0, 0, L[0], th, L[1], sh, AW), L[1]);
  const shY = -torso * .9, hd = S.held || {};
  leg_(S.legB); hand(seg(0, shY, S.armB[0], ua, S.armB[1], fa, AW), hd.B);
  ctx.save(); ctx.rotate(S.lean * D2R);
  ctx.lineWidth = AW; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-S.lean * .4, -torso * .5, 0, -torso); ctx.stroke();
  ctx.save(); ctx.translate(0, -torso - R * .96 + S.breath * H); ctx.rotate(S.tilt * D2R);
  drawHead(ctx, C, S, R, LW, AW); ctx.restore(); ctx.restore();
  leg_(S.legF);
  ctx.save(); ctx.rotate(S.lean * D2R); hand(seg(0, shY, S.armF[0], ua, S.armF[1], fa, AW), hd.F); ctx.restore();
  ctx.restore();
}

const WORN = {
  cap: (c, R, LW, col) => {
    const a = Math.asin(.55 / 1.05);
    c.fillStyle = col || '#d94f3d'; c.lineWidth = LW;
    c.beginPath(); c.arc(0, 0, R * 1.05, Math.PI + a, 2 * Math.PI - a); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(R * .1, -R * .55); c.quadraticCurveTo(R * 1.1, -R * .62, R * 1.5, -R * .42);
    c.lineTo(R * .1, -R * .46); c.closePath(); c.fill(); c.stroke();
  },
  helmet: (c, R, LW, col) => {
    const a = Math.asin(.5 / 1.08);
    c.fillStyle = col || '#f2c230'; c.lineWidth = LW;
    c.beginPath(); c.arc(0, 0, R * 1.08, Math.PI + a, 2 * Math.PI - a); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-R * 1.2, -R * .58, R * 2.4, R * .16, R * .05); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(0, -R * 1.08); c.lineTo(0, -R * .58); c.stroke();
  },
  goggles: (c, R, LW, col, fx, fy) => {
    c.lineWidth = LW * .8; c.beginPath(); c.moveTo(-R * 1.0, fy - R * .02); c.lineTo(R * 1.0, fy - R * .02); c.stroke();
    c.fillStyle = col || 'rgba(240,170,40,.45)';
    for (const sx of [-1, 1]) { c.beginPath(); c.arc(fx + sx * R * .36, fy, R * .3, 0, 7); c.fill(); c.lineWidth = LW; c.stroke(); }
  },
  glasses: (c, R, LW, col, fx, fy) => {
    c.lineWidth = LW * .7;
    for (const sx of [-1, 1]) { c.beginPath(); c.arc(fx + sx * R * .36, fy, R * .28, 0, 7); c.stroke(); }
    c.beginPath(); c.moveTo(fx - R * .08, fy); c.lineTo(fx + R * .08, fy); c.stroke();
  },
  crown: (c, R, LW, col) => {
    c.fillStyle = col || '#f2c230'; c.lineWidth = LW;
    c.beginPath(); c.moveTo(-R * .55, -R * .84); c.lineTo(-R * .64, -R * 1.52); c.lineTo(-R * .28, -R * 1.2);
    c.lineTo(0, -R * 1.66); c.lineTo(R * .28, -R * 1.2); c.lineTo(R * .64, -R * 1.52); c.lineTo(R * .55, -R * .84);
    c.closePath(); c.fill(); c.stroke();
  },
  tophat: (c, R, LW, col) => {
    c.fillStyle = col || '#2b2d31'; c.lineWidth = LW;
    c.beginPath(); c.roundRect(-R * .64, -R * 1.95, R * 1.28, R * 1.05, R * .06); c.fill(); c.stroke();
    c.fillStyle = '#d94f3d'; c.fillRect(-R * .64, -R * 1.2, R * 1.28, R * .2); c.strokeRect(-R * .64, -R * 1.2, R * 1.28, R * .2);
    c.fillStyle = col || '#2b2d31'; c.beginPath(); c.roundRect(-R * 1.08, -R * 1.0, R * 2.16, R * .2, R * .08); c.fill(); c.stroke();
  },
  beret: (c, R, LW, col) => {
    c.fillStyle = col || '#3b5ba5'; c.lineWidth = LW;
    c.beginPath(); c.ellipse(-R * .1, -R * .95, R * .95, R * .38, -.15, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-R * .1, -R * 1.3); c.lineTo(-R * .05, -R * 1.5); c.stroke();
  }
};

function drawHead(ctx, C, S, R, LW, AW) {
  const E = S.e, HF = E.tint || HEAD_FILL;
  if (C.hair) {
    ctx.lineWidth = AW * .8;
    for (let i = 0; i < C.hair; i++) {
      const a = (-90 + (i - (C.hair - 1) / 2) * 26) * D2R;
      const x0 = Math.cos(a) * R, y0 = Math.sin(a) * R, L = R * .34 + (i % 2) * R * .1, w = Math.sin(S.t * 3 + i) * .02;
      ctx.beginPath(); ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x0 + Math.cos(a) * L * .6 + R * .1 * (i - 1), y0 + Math.sin(a) * L * .7,
                           x0 + Math.cos(a + w) * L + R * .05 * (i - 1), y0 + Math.sin(a) * L);
      ctx.stroke();
    }
  }
  ctx.fillStyle = HF; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.clip();
  ctx.fillStyle = HEAD_SHADE; ctx.beginPath();
  ctx.arc(-R * .22, -R * .2, R * 1.08, 0, 7); ctx.arc(0, 0, R * 1.6, 0, 7, true); ctx.fill('evenodd'); ctx.restore();
  ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke();

  const fx = S.look * R * .3, fy = S.lookY * R * .12 - R * .02;
  const eR = R * C.eye * E.eS, pR = eR * C.pupil * E.pS, gap = R * C.eyeGap;
  const sk = E.shake ? Math.sin(S.t * 60) * R * .012 : 0;
  const eyes = [
    [fx - gap * (1 - .1 * Math.max(0, S.look)), fy, E.lidL, E.bYL, E.bAL, -1],
    [fx + gap * (1 - .1 * Math.max(0, -S.look)), fy, E.lidR, E.bYR, E.bAR, 1]
  ];
  for (const [ex, ey, lid, by, ba, side] of eyes) {
    ctx.save(); ctx.translate(ex + sk, ey);
    ctx.fillStyle = '#fff'; ctx.lineWidth = LW * .6;
    ctx.beginPath(); ctx.arc(0, 0, eR, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, eR, 0, 7); ctx.clip();
    const px = S.look * (eR - pR) * .85, py = S.lookY * (eR - pR) * .7;
    if (E.fx === 'coin') {
      ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.arc(px, py, eR * .72, 0, 7); ctx.fill();
      ctx.lineWidth = LW * .5; ctx.stroke();
      ctx.fillStyle = INK; ctx.font = '900 ' + (eR * .95) + 'px Arial Black,Arial'; ctx.textAlign = 'center';
      ctx.fillText('$', px, py + eR * .33);
    } else if (E.fx === 'spiral') {
      ctx.lineWidth = LW * .6; ctx.beginPath();
      for (let a = 0; a < 18; a += .3) {
        const r = eR * .05 * a / 1.1, aa = a + S.t * 8 * side;
        ctx.lineTo(px + Math.cos(aa) * r, py + Math.sin(aa) * r);
      }
      ctx.stroke();
    } else {
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(px, py, pR, 0, 7); ctx.fill();
    }
    const ly = -eR + lid * 2 * eR;
    if (lid > 0) { ctx.fillStyle = HF; ctx.fillRect(-eR * 1.1, -eR * 1.2, eR * 2.2, ly + eR * 1.2); }
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, eR, 0, 7); ctx.stroke();
    if (lid > 0) {
      const hw = Math.sqrt(Math.max(0, eR * eR - ly * ly));
      ctx.lineWidth = LW * .7; ctx.beginPath(); ctx.moveTo(-hw, ly); ctx.lineTo(hw, ly); ctx.stroke();
    }
    const bw = R * C.browW * .5;
    ctx.lineWidth = AW * .8; ctx.save(); ctx.translate(0, -eR * 1.55 - by * eR * .9); ctx.rotate(-ba * side * D2R);
    ctx.beginPath(); ctx.moveTo(-bw, 0); ctx.lineTo(bw, 0); ctx.stroke(); ctx.restore();
    ctx.restore();
  }

  ctx.save(); ctx.translate(fx * .9, fy + R * .55);
  ctx.lineWidth = LW * .75; ctx.strokeStyle = INK; ctx.fillStyle = INK;
  const m = E.mouth, w = R * .26;
  ctx.beginPath();
  if (m === 'line') { ctx.moveTo(-w, 0); ctx.lineTo(w, 0); ctx.stroke(); }
  else if (m === 'flat-skew') { ctx.moveTo(-w, R * .03); ctx.lineTo(w, -R * .04); ctx.stroke(); }
  else if (m === 'frown') { ctx.moveTo(-w, R * .06); ctx.quadraticCurveTo(0, -R * .12, w, R * .06); ctx.stroke(); }
  else if (m === 'smirk') { ctx.moveTo(-w, R * .02); ctx.quadraticCurveTo(w * .3, R * .08, w * 1.1, -R * .1); ctx.stroke(); }
  else if (m === 'smile') { ctx.moveTo(-w * 1.1, -R * .04); ctx.quadraticCurveTo(0, R * .22, w * 1.1, -R * .04); ctx.stroke(); }
  else if (m === 'grin') {
    ctx.moveTo(-w * 1.25, -R * .04); ctx.quadraticCurveTo(0, R * .3, w * 1.25, -R * .04); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke();
    ctx.lineWidth = LW * .4; ctx.beginPath(); ctx.moveTo(-w * 1.2, R * .02); ctx.lineTo(w * 1.2, R * .02); ctx.stroke();
  }
  else if (m === 'wavy' || m === 'wavy-small') {
    const k = m === 'wavy' ? 1 : .7;
    ctx.moveTo(-w * k, 0);
    for (let i = 1; i <= 4; i++) ctx.lineTo(-w * k + i * w * k / 2, (i % 2 ? -1 : 1) * R * .04);
    ctx.stroke();
  }
  else if (m === 'o') { ctx.ellipse(0, R * .04, R * .1, R * .14, 0, 0, 7); ctx.fill(); }
  else if (m === 'o-small') { ctx.ellipse(0, R * .04, R * .06, R * .08, 0, 0, 7); ctx.fill(); }
  else if (m === 'teeth') {
    const ww = w * 1.05, hh = R * .17;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-ww, -hh / 2, ww * 2, hh, R * .04); ctx.fill(); ctx.stroke();
    ctx.lineWidth = LW * .4; ctx.beginPath();
    for (let i = -2; i <= 2; i++) { ctx.moveTo(i * ww * .4, -hh / 2); ctx.lineTo(i * ww * .4, hh / 2); }
    ctx.stroke();
  } else {
    const ww = w * 1.25, hh = R * (m === 'shout' ? .4 : .3);
    ctx.ellipse(0, hh * .3, ww, hh, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(-ww * .75, -hh * .55, ww * 1.5, hh * .35);
  }
  ctx.restore();

  if (E.sweat) {
    ctx.fillStyle = '#4aa8e8'; ctx.strokeStyle = INK; ctx.lineWidth = LW * .5;
    const sx = R * .95, sy = -R * .55 + ((S.t * 1.2) % 1) * R * .5;
    ctx.beginPath(); ctx.moveTo(sx, sy - R * .2);
    ctx.quadraticCurveTo(sx + R * .16, sy + R * .02, sx, sy + R * .1);
    ctx.quadraticCurveTo(sx - R * .16, sy + R * .02, sx, sy - R * .2);
    ctx.fill(); ctx.stroke();
  }
  if (E.tear) {
    ctx.fillStyle = '#4aa8e8'; ctx.strokeStyle = INK; ctx.lineWidth = LW * .5;
    const ty = R * .1 + ((S.t * 1.4) % 1) * R * .6;
    ctx.beginPath(); ctx.ellipse(-R * .5, ty, R * .06, R * .1, 0, 0, 7); ctx.fill(); ctx.stroke();
  }
  if (S.worn && WORN[S.worn.type]) { ctx.strokeStyle = INK; WORN[S.worn.type](ctx, R, LW, S.worn.color, fx, fy); }
}

/* ===== 2. HYPERFLOW ENGINE ===== */
const W = 1080, HH = 1920, GROUND = 1330, UNIT = .56, FPS = 30;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = mixN;
const rnd = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const EZ = {
  lin: k => k,
  in: k => k * k * k,
  out: k => 1 - Math.pow(1 - k, 3),
  inout: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  expo: k => k >= 1 ? 1 : 1 - Math.pow(2, -10 * k),
  back: k => { const c = 1.4; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); },
  flow: k => { const s = k * k * (3 - 2 * k); return k + (s - k) * .55; }
};

let CAM = { x: 540, y: 1000, z: 1, r: 0 }, PAR = 1, HEADS = [];
const LOCKED_WORN = { TALL: null, SHORT: null };
const tv = (a, k) => Array.isArray(a) ? mix(a[0], a[1], k) : a;

function camAt(sh, t) {
  const kf = sh._cam, k = clamp((t - sh.t0) / (sh.t1 - sh.t0));
  let i = 0; while (i < kf.length - 2 && k > kf[i + 1].k) i++;
  const a = kf[i], b = kf[i + 1], u = clamp((k - a.k) / (b.k - a.k || 1)), e = EZ[b.ease || 'flow'](u);
  const lt = t - sh.t0; let sx = 0, sy = 0;
  for (const s of sh._shake || []) {
    const d = lt - s.at;
    if (d > 0 && d < 1) { const f = Math.exp(-d * 7) * s.amp; sx += Math.sin(d * 83) * f; sy += Math.cos(d * 71) * f; }
  }
  return {
    x: mix(a.x, b.x, e) + sx + Math.sin(t * 2.3) * 2.5,
    y: mix(a.y, b.y, e) + sy + Math.cos(t * 1.9) * 2.5,
    z: mix(a.z, b.z, e) * (1 + Math.sin(t * 1.7) * .004),
    r: mix(a.r || 0, b.r || 0, e) + Math.sin(t * 1.1) * .25
  };
}
function applyCam(ctx, c, par = 1) {
  ctx.translate(W / 2, HH / 2); ctx.rotate(c.r * Math.PI / 180);
  const z = 1 + (c.z - 1) * par; ctx.scale(z, z);
  ctx.translate(-(c.x - W / 2) * par - W / 2, -(c.y - HH / 2) * par - HH / 2);
}
function actorNow(a, lt) {
  const ks = a._ks; let i = 0;
  while (i < ks.length - 1 && lt >= ks[i + 1].at) i++;
  const K = ks[i], P = ks[i - 1] || K, u = i ? EZ.inout(clamp((lt - K.at) / .18)) : 1;
  return {
    pose: blendPose(P.P, K.P, u), expr: blendExpr(P.E, K.E, u),
    look: mix(P.look, K.look, u), lookY: mix(P.lookY, K.lookY, u),
    held: K.held, worn: K.worn, pop: i && K.pop ? Math.max(0, 1 - (lt - K.at) / .2) : 0
  };
}
function strideOf(key, s, run) {
  const C = CAST[key], L = (C.H - 2 * C.R - .3 * C.H) * UNIT * s;
  return 2 * L * Math.sin((run ? 55 : 34) * D2R);
}

function drawShot(ctx, sh, t, camO) {
  const c = camO || camAt(sh, t), sc = SCENES[sh.scene];
  const lt = Math.max(0, t - sh.t0), k = clamp((t - sh.t0) / (sh.t1 - sh.t0));
  CAM = c;
  CURLIGHT = lightOf(sh);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = sc.bg; ctx.fillRect(0, 0, W, HH); ctx.restore();
  const L = (par, fn) => { ctx.save(); applyCam(ctx, c, par); const o = PAR; PAR = par; try { fn(); } finally { PAR = o; } ctx.restore(); };
  sc.draw(ctx, t, L, sh);
  HEADS = [];
  L(1, () => {
    const v = VP(), acts = (sh.actors || []).slice().sort((p, q) => (q.dz || 0) - (p.dz || 0));
    for (const a of acts) {
      const dz = a.dz || 0, kk = kd(dz), X = tv(a.x, k), Y = tv(a.y ?? GROUND, k);
      const px = v[0] + (X - v[0]) * kk, py = v[1] + (Y - v[1]) * kk;
      const s = UNIT * (a.s || 1) * kk, C = CAST[a.c];
      const st = actorNow(a, lt); let pose = st.pose;
      const moving = Array.isArray(a.x), wk = a.walk === true || (a.walk === undefined && moving && !a.still);
      if (typeof a.walk === 'number') pose = walkPose(lt * a.walk, a.run);
      else if (wk && moving) pose = walkPose(Math.abs(X - a.x[0]) / strideOf(a.c, a.s || 1, a.run) * Math.PI, a.run);
      const dir = a.dir ?? (moving ? (Math.sign(a.x[1] - a.x[0]) || 1) : 1);
      const S = charState(a.c, pose, st.expr, t, {
        look: st.look, lookY: st.lookY,
        seed: a.seed ?? (a.c === 'TALL' ? 0 : a.c === 'SHORT' ? 1 : 2),
        worn: st.worn || LOCKED_WORN[a.c], held: st.held
      });
      HEADS.push([px, py - s * (C.H - C.R), s * C.R]);
      if (!a.noShadow) {
        ctx.save(); ctx.fillStyle = 'rgba(20,20,30,.11)';
        ctx.beginPath(); ctx.ellipse(px, py + 4, s * C.H * .17, s * C.H * .035, 0, 0, 7); ctx.fill(); ctx.restore();
      }
      ctx.save(); ctx.translate(px, py); ctx.scale(1 + st.pop * .07, 1 - st.pop * .07); ctx.translate(-px, -py);
      if (PRO.rim) { ctx.shadowColor = rgba(CURLIGHT.color, .85); ctx.shadowBlur = 7; ctx.shadowOffsetX = dir === -1 ? 2.5 : -2.5; ctx.shadowOffsetY = -2; }
      drawChar(ctx, a.c, S, px, py, s, dir);
      ctx.restore();
    }
  });
  if (sc.front) sc.front(ctx, t, L, sh);
  L(1, () => { (sh._fx || []).forEach(f => FX[f.type] && FX[f.type](ctx, t - sh.t0, f)); });
}

function frameAt(ctx, t) {
  let i = SHOTS.findIndex(s => t >= s.t0 && t < s.t1); if (i < 0) i = SHOTS.length - 1;
  const A = SHOTS[i], nextS = SHOTS[i + 1], prevS = SHOTS[i - 1];
  let tr = null, u = 0;
  if (nextS && A.out && A.out.type !== 'cut') { const d = A.out.d || .4, s = A.t1 - d / 2; if (t >= s) { tr = A; u = (t - s) / d; } }
  if (!tr && prevS && prevS.out && prevS.out.type !== 'cut') {
    const d = prevS.out.d || .4, e = prevS.t1 + d / 2;
    if (t < e) { tr = prevS; u = (t - (prevS.t1 - d / 2)) / d; }
  }
  if (!tr) { drawShot(ctx, A, t); return; }
  u = clamp(u);
  const a = tr, b = SHOTS[SHOTS.indexOf(tr) + 1], o = a.out, e = EZ.in(u), e2 = EZ.out(u);
  const ca = camAt(a, Math.min(t, a.t1)), cb = camAt(b, Math.max(t, b.t0));
  if (o.type === 'zoom') {
    const P = o.at || [W / 2, GROUND - 300], f = Math.exp(Math.log(o.zmax || 2.6) * e);
    const cA = { x: mix(ca.x, P[0], e * .9), y: mix(ca.y, P[1], e * .9), z: ca.z * f, r: ca.r + e * (o.roll || 0) };
    drawShot(ctx, a, Math.min(t, a.t1), cA);
    const sx = W / 2 + (P[0] - cA.x) * cA.z, sy = HH / 2 + (P[1] - cA.y) * cA.z;
    const rad = Math.hypot(W, HH) * 1.05 * e2 * e2 + 10;
    ctx.save(); ctx.beginPath(); ctx.arc(sx, sy, rad, 0, 7); ctx.clip();
    drawShot(ctx, b, Math.max(t, b.t0), { x: cb.x, y: cb.y, z: cb.z * (1 + 1.2 * (1 - e2)), r: cb.r });
    ctx.restore();
    ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(sx, sy, rad, 0, 7); ctx.stroke();
  } else if (o.type === 'flash') {
    drawShot(ctx, u < .5 ? a : b, u < .5 ? Math.min(t, a.t1) : Math.max(t, b.t0));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = Math.pow(1 - Math.abs(u * 2 - 1), 1.6) * .95; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, HH); ctx.restore();
  } else {
    const vert = o.type === 'fall', dir = o.dir || 1, off = (vert ? HH : W) * dir, mv = mix(0, off, EZ.flow(u));
    for (const [sh, cam, shift, tt] of [[a, ca, -mv, Math.min(t, a.t1)], [b, cb, off - mv, Math.max(t, b.t0)]]) {
      ctx.save(); ctx.beginPath(); ctx.rect(vert ? 0 : shift, vert ? shift : 0, W, HH); ctx.clip();
      ctx.translate(vert ? 0 : shift, vert ? shift : 0);
      drawShot(ctx, sh, tt, Object.assign({}, cam, { r: cam.r + (o.roll || 4) * Math.sin(u * Math.PI) }));
      ctx.restore();
    }
    const sp = Math.sin(u * Math.PI);
    ctx.save(); ctx.globalAlpha = .3 * sp; ctx.strokeStyle = INK; ctx.lineWidth = 4;
    for (let n = 0; n < 14; n++) {
      const y = (n * 137 + t * 900) % HH, l = 300 + sp * 600, x0 = (W - l) * ((n * 53) % 10) / 10;
      ctx.beginPath(); ctx.moveTo(vert ? y % W : x0, vert ? 0 : y); ctx.lineTo(vert ? y % W : x0 + l, vert ? l : y); ctx.stroke();
    }
    ctx.restore();
  }
}

let ACC = null;
function renderFrame0(t, cv, ctx, fast) {
  if (!fast) { frameAt(ctx, t); return; }
  if (!ACC || ACC.width !== cv.width || ACC.height !== cv.height) {
    ACC = document.createElement('canvas'); ACC.width = cv.width; ACC.height = cv.height;
  }
  const a = ACC.getContext('2d'), N = 8;
  a.setTransform(1, 0, 0, 1, 0, 0); a.clearRect(0, 0, ACC.width, ACC.height);
  for (let k = 0; k < N; k++) {
    frameAt(ctx, t + (k / (N - 1) - .5) * (1 / FPS) * .55);
    a.globalAlpha = 1 / (k + 1); a.drawImage(cv, 0, 0);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(ACC, 0, 0);
}
function isFast(t) {
  for (const s of SHOTS) {
    if (s.out && s.out.type !== 'cut') { const d = s.out.d || .4; if (Math.abs(t - s.t1) < d / 2 + .02) return true; }
  }
  const i = SHOTS.findIndex(s => t >= s.t0 && t < s.t1); if (i < 0) return false;
  const a = camAt(SHOTS[i], t), b = camAt(SHOTS[i], t + 1 / FPS);
  return Math.hypot(a.x - b.x, a.y - b.y) > 26 || Math.abs(Math.log(b.z / a.z)) > .035;
}

const K = (k, x, y, z, r, ease) => ({ k, x, y, z, r, ease });
const A = (c, x, o) => Object.assign({ c, x }, o || {});
const headPos = (k, x, s = 1) => [x, GROUND - UNIT * s * (CAST[k].H - CAST[k].R)];

const CAMS = {
  push:   (x, y, z0, z1, r0 = 0, r1 = 0) => [K(0, x, y, z0, r0), K(1, x, y, z1, r1)],
  pull:   (x, y, z0, z1, r0 = 0) => [K(0, x, y, z0, r0), K(1, x, y, z1, 0, 'out')],
  slide:  (x0, x1, y, z, r0 = 0, r1 = 0) => [K(0, x0, y, z, r0), K(1, x1, y, z, r1)],
  crane:  (x, y0, y1, z0, z1) => [K(0, x, y0, z0), K(1, x, y1, z1, 0, 'out')],
  orbit:  (x, y, z0, z1, r0 = -5, r1 = 5) => [K(0, x, y, z0, r0), K(1, x, y, z1, r1)],
  reveal: (hx, hy, x, y, z1 = 1) => [K(0, hx, hy, 3.1), K(1, x, y, z1, 0, 'out')],
  punch:  (x, y, z0, hx, hy, z1, at = 'mid') => [K(0, x, y, z0), K(at, x, y, z0), Object.assign(K(at, hx, hy, z1, 0, 'expo'), { dt: .2 }), K(1, hx, hy, z1 * 1.04)],
  ramp:   (x0, x1, y, z0, z1) => [K(0, x0, y, z0), Object.assign(K(.35, mix(x0, x1, .8), y, mix(z0, z1, .8), 0, 'out')), K(1, x1, y, z1, 0, 'lin')]
};

/* ===== 3. PRO GRADE CORE + 3D WORLD KIT ===== */
const PRO = window.PRO = {
  shadows: true, ao: true, dof: true, grade: true, grain: true, physics: true, rim: false,
  shadowAmt: .22, shadowLen: .55, dofBlur: 3, dofFar: 1100, dofNear: -120,
  gradeAmt: .55, grainAmt: .045, bloomAmt: 0, particleMul: 1, maxParticles: 150,
  master: {}, seed: 7
};
const DEF_LIGHT = { x: 220, y: 260, color: '#fff4dc', ambient: '#2b2d31', intensity: .85 };
const PRO_DEFAULTS = JSON.parse(JSON.stringify({
  shadows: true, ao: true, dof: true, grade: true, grain: true, physics: true, rim: false,
  shadowAmt: .22, shadowLen: .55, dofBlur: 3, dofFar: 1100, gradeAmt: .55, grainAmt: .045, bloomAmt: 0, particleMul: 1
}));
let CURSHOT = null, CURLIGHT = DEF_LIGHT;

function hexRGB(h) {
  h = String(h == null ? '#000000' : h).replace('#', '');
  if (h.length === 3) h = h.replace(/./g, '$&$&');
  const n = parseInt(h, 16);
  if (!isFinite(n)) return [0, 0, 0];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgba(h, a) { const c = hexRGB(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
function mixHex(a, b, k) {
  const A = hexRGB(a), B = hexRGB(b);
  return 'rgb(' + Math.round(A[0] + (B[0] - A[0]) * k) + ',' + Math.round(A[1] + (B[1] - A[1]) * k) + ',' + Math.round(A[2] + (B[2] - A[2]) * k) + ')';
}
function num(v, d) { return typeof v === 'number' && isFinite(v) ? v : d; }
function lightOf(sh) {
  let sc = null;
  try { if (sh && typeof SCENES !== 'undefined') sc = SCENES[sh.scene]; } catch (e) {}
  return Object.assign({}, DEF_LIGHT, (sc && sc.light) || {}, PRO.master);
}
function shotAt(t) {
  try {
    if (typeof SHOTS === 'undefined' || !SHOTS.length) return null;
    for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i].t0 && t < SHOTS[i].t1) return SHOTS[i];
    return SHOTS[SHOTS.length - 1];
  } catch (e) { return null; }
}
const hasFilter = (() => { try { return 'filter' in document.createElement('canvas').getContext('2d'); } catch (e) { return false; } })();

const FOC = () => 900 / Math.pow(Math.max(.6, CAM.z), .7);
const kd = d => 1 / (1 + Math.max(d, -FOC() * .8) / FOC());
const VP = () => [(CAM.x - W / 2) * PAR + W / 2, (CAM.y - HH / 2) * PAR + HH / 2];
function pj(p, d) { const v = VP(), k = kd(d); return [v[0] + (p[0] - v[0]) * k, v[1] + (p[1] - v[1]) * k]; }

function floorShadow(c, x, w, mode, z0) {
  if (!PRO.shadows || mode === 'ghost' || !(w > 0) || z0 < 0) return;
  const L = CURLIGHT, q = pj([x, GROUND], z0), k = kd(z0);
  const rx = Math.max(9, w * .60 * k), ry = Math.max(3.5, rx * .23);
  const dir = clamp((q[0] - L.x) / 900, -1, 1);
  const off = dir * rx * (.25 + PRO.shadowLen * .9);
  const stretch = 1 + Math.abs(dir) * PRO.shadowLen * .55;
  const a = PRO.shadowAmt * num(L.intensity, .85) * (mode === 'hero' ? 1 : .72);
  if (a <= .002) return;
  c.save(); c.translate(q[0] + off, q[1] + 3); c.scale(stretch, ry / rx);
  let g = c.createRadialGradient(0, 0, rx * .12, 0, 0, rx);
  g.addColorStop(0, rgba(L.ambient, a));
  g.addColorStop(.55, rgba(L.ambient, a * .42));
  g.addColorStop(1, rgba(L.ambient, 0));
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, rx, 0, 7); c.fill(); c.restore();
  if (PRO.ao) {
    const r2 = rx * .44;
    c.save(); c.translate(q[0], q[1] + 2); c.scale(1, .22);
    g = c.createRadialGradient(0, 0, 0, 0, 0, r2);
    g.addColorStop(0, rgba(L.ambient, Math.min(.5, a * 1.5)));
    g.addColorStop(1, rgba(L.ambient, 0));
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, r2, 0, 7); c.fill(); c.restore();
  }
}
function dofAmount(z0, mode) {
  if (!PRO.dof || !hasFilter || mode === 'ghost' || PRO.dofBlur <= .05) return 0;
  const d = num(z0, 0);
  if (d > PRO.dofFar) return Math.min(PRO.dofBlur, (d - PRO.dofFar) / 620 * PRO.dofBlur);
  if (d < PRO.dofNear) return Math.min(PRO.dofBlur, (PRO.dofNear - d) / 220 * PRO.dofBlur);
  return 0;
}
function propPass(c, mode, z0, fn) {
  const blur = dofAmount(z0, mode), bloom = PRO.bloomAmt > .5 && mode === 'hero';
  if (blur < .35 && !bloom) return fn();
  c.save();
  if (blur >= .35) c.filter = 'blur(' + blur.toFixed(2) + 'px)';
  if (bloom) { c.shadowColor = rgba(CURLIGHT.color, .55); c.shadowBlur = PRO.bloomAmt; }
  try { return fn(); } finally { c.restore(); }
}

function shade(hex, k) {
  let h = String(hex).replace('#', '');
  if (h.length === 3) h = h.replace(/./g, '$&$&');
  const n = parseInt(h, 16), f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k);
  return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`;
}
function paint(mode, fill) {
  fill = fill || '#cfd6dd';
  if (mode === 'hero') return { f: fill, s: shade(fill, -.25), t: shade(fill, .2), line: INK, lw: 6 };
  const b = shade(fill, mode === 'ghost' ? .82 : .7);
  return { f: b, s: shade(fill, mode === 'ghost' ? .7 : .55), t: shade(fill, .84), line: mode === 'ghost' ? '#c3c8cf' : '#8d949c', lw: mode === 'ghost' ? 2.5 : 3.4 };
}
function poly(c, pts, fill, stroke = true) {
  c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath();
  c.fillStyle = fill; c.fill(); if (stroke) c.stroke();
}
function txt(c, s, x, y, size, col, max) {
  c.save(); c.fillStyle = col || INK; c.font = '900 ' + size + 'px Arial Black,Arial,sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y, max); c.restore();
}

function box3(c, x, y, w, h, d, fill, mode = 'set', z0 = 0) {
  if (Math.abs(num(y, GROUND) - GROUND) < 2.5) floorShadow(c, x, w, mode, z0);
  return propPass(c, mode, z0, () => {
    const P = paint(mode, fill), v = VP(), x0 = x - w / 2, x1 = x + w / 2, y0 = y - h, y1 = y;
    const fl = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(p => pj(p, z0));
    const bk = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(p => pj(p, z0 + d));
    c.save(); c.lineJoin = 'round'; c.strokeStyle = P.line; c.lineWidth = P.lw;
    if (v[1] < fl[0][1]) poly(c, [fl[0], fl[1], bk[1], bk[0]], P.t);
    if (v[1] > fl[3][1] && d > 0) poly(c, [fl[3], fl[2], bk[2], bk[3]], P.s);
    if (v[0] > fl[1][0]) poly(c, [fl[1], fl[2], bk[2], bk[1]], P.s);
    if (v[0] < fl[0][0]) poly(c, [fl[0], fl[3], bk[3], bk[0]], P.s);
    poly(c, fl, P.f); c.restore();
    return { x: fl[0][0], y: fl[0][1], w: fl[1][0] - fl[0][0], h: fl[3][1] - fl[0][1], k: (fl[1][0] - fl[0][0]) / w };
  });
}
function prism3(c, pts, d, fill, mode = 'set', z0 = 0) {
  if (Array.isArray(pts) && pts.length > 2) {
    let lo = Infinity, hi = -Infinity, by = -Infinity;
    for (const p of pts) { if (!p) continue; if (p[0] < lo) lo = p[0]; if (p[0] > hi) hi = p[0]; if (p[1] > by) by = p[1]; }
    if (isFinite(lo) && Math.abs(by - GROUND) < 2.5) floorShadow(c, (lo + hi) / 2, hi - lo, mode, z0);
  }
  return propPass(c, mode, z0, () => {
    const P = paint(mode, fill), v = VP(), F = pts.map(p => pj(p, z0)), B = pts.map(p => pj(p, z0 + d)), n = F.length;
    let ar = 0;
    for (let i = 0; i < n; i++) { const a = F[i], b = F[(i + 1) % n]; ar += a[0] * b[1] - b[0] * a[1]; }
    const sg = ar > 0 ? 1 : -1;
    c.save(); c.lineJoin = 'round'; c.strokeStyle = P.line; c.lineWidth = P.lw;
    for (let i = 0; i < n; i++) {
      const a = F[i], b = F[(i + 1) % n], ex = b[0] - a[0], ey = b[1] - a[1];
      if (ey * sg * (v[0] - a[0]) - ex * sg * (v[1] - a[1]) > 0) poly(c, [a, b, B[(i + 1) % n], B[i]], i % 2 ? P.s : P.t);
    }
    poly(c, F, P.f); c.restore(); return F;
  });
}
function cyl3(c, x, y, r, h, fill, mode = 'set', z0 = 0) {
  if (Math.abs(num(y, GROUND) - GROUND) < 2.5) floorShadow(c, x, r * 2, mode, z0);
  return propPass(c, mode, z0, () => {
    const P = paint(mode, fill), q = pj([x, y], z0), k = kd(z0), R = r * k, H = h * k, ry = R * .3;
    c.save(); c.lineJoin = 'round'; c.strokeStyle = P.line; c.lineWidth = P.lw;
    c.beginPath(); c.moveTo(q[0] - R, q[1] - H); c.lineTo(q[0] - R, q[1]);
    c.ellipse(q[0], q[1], R, ry, 0, Math.PI, 0, true); c.lineTo(q[0] + R, q[1] - H); c.closePath();
    c.fillStyle = P.f; c.fill(); c.stroke();
    c.beginPath(); c.ellipse(q[0], q[1] - H, R, ry, 0, 0, 7); c.fillStyle = P.t; c.fill(); c.stroke();
    c.restore(); return { x: q[0], y: q[1], r: R, h: H };
  });
}
function cone3(c, x, y, r, h, fill, mode = 'set', z0 = 0) {
  if (Math.abs(num(y, GROUND) - GROUND) < 2.5) floorShadow(c, x, r * 2, mode, z0);
  return propPass(c, mode, z0, () => {
    const P = paint(mode, fill), q = pj([x, y], z0), k = kd(z0), R = r * k, H = h * k;
    c.save(); c.lineJoin = 'round'; c.strokeStyle = P.line; c.lineWidth = P.lw;
    poly(c, [[q[0] - R, q[1]], [q[0], q[1] - H], [q[0] + R, q[1]]], P.f);
    poly(c, [[q[0], q[1] - H], [q[0] + R, q[1]], [q[0] + R * .1, q[1] + R * .22]], P.s);
    c.restore();
  });
}

let ROOM = null;
function room3(c, o = {}) {
  const D = o.depth || 1000, xL = o.xL ?? -700, xR = o.xR ?? 1780, yT = o.top ?? GROUND - 1500, yB = GROUND;
  const v = VP(), k = kd(D), B = p => [v[0] + (p[0] - v[0]) * k, v[1] + (p[1] - v[1]) * k];
  const wall = o.wall || '#F3F0EA', fl = o.floor || '#E4DED2', ln = o.line || 'rgba(110,100,90,.28)';
  const tl = B([xL, yT]), tr = B([xR, yT]), bl = B([xL, yB]), br = B([xR, yB]);
  ROOM = { B, k, D, xL, xR, yT, yB };
  c.save(); c.lineJoin = 'round';
  c.fillStyle = fl; c.fillRect(xL, yB, xR - xL, 3200);
  poly(c, [[xL, yB], [xR, yB], br, bl], fl, false);
  poly(c, [tl, tr, br, bl], wall, false);
  if (v[1] > yT) poly(c, [[xL, yT], [xR, yT], tr, tl], shade(wall, -.05), false);
  if (v[0] > xL) poly(c, [[xL, yT], [xL, yB], bl, tl], shade(wall, -.08), false);
  if (v[0] < xR) poly(c, [[xR, yT], [xR, yB], br, tr], shade(wall, -.08), false);
  poly(c, [bl, br, [br[0], br[1] - 70 * k], [bl[0], bl[1] - 70 * k]], shade(wall, -.12), false);
  c.strokeStyle = ln; c.lineWidth = 3;
  const near = -FOC() * .75;
  if (o.floorStyle !== 'none') {
    for (let x = xL; x <= xR; x += o.step || 200) {
      const a = pj([x, yB], D), b = pj([x, yB], near);
      c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
    }
    if (o.floorStyle !== 'planks') for (const d of [near * .8, near * .5, near * .25, 0, 150, 330, 560, 820]) {
      if (d > D) continue;
      const a = pj([xL, yB], d), b = pj([xR, yB], d);
      c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
    }
  }
  c.strokeStyle = 'rgba(90,85,80,.45)'; c.lineWidth = 3.5;
  c.beginPath(); c.moveTo(bl[0], bl[1]); c.lineTo(br[0], br[1]); c.moveTo(tl[0], tl[1]); c.lineTo(tr[0], tr[1]); c.stroke();
  c.restore(); return ROOM;
}
function wallRect(c, x, y, w, h, fill, mode = 'set', draw) {
  const R = ROOM, P = paint(mode, fill), a = R.B([x, y]), b = R.B([x + w, y + h]);
  c.save(); c.lineJoin = 'round'; c.strokeStyle = P.line; c.lineWidth = P.lw;
  c.fillStyle = mode === 'hero' ? fill : P.f;
  c.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); c.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  if (draw) draw(c, a[0], a[1], b[0] - a[0], b[1] - a[1]);
  c.restore(); return { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] };
}
function ground3(c, col, o = {}) {
  const D = o.depth || 4200, hy = pj([0, GROUND], D)[1], lc = o.line || 'rgba(60,90,60,.22)';
  c.save(); c.fillStyle = col; c.fillRect(-2500, hy, 6000, 4000);
  c.strokeStyle = lc; c.lineWidth = 3;
  for (const d of [-FOC() * .6, -FOC() * .3, 0, 200, 500, 900, 1500, 2400, 3400]) {
    const y = pj([0, GROUND], d)[1];
    c.beginPath(); c.moveTo(-2500, y); c.lineTo(3600, y); c.stroke();
  }
  if (o.road) {
    const a = o.road, L = pj([a[0], GROUND], D), R2 = pj([a[1], GROUND], D);
    const L2 = pj([a[0], GROUND], -FOC() * .3), R3 = pj([a[1], GROUND], -FOC() * .3);
    poly(c, [L, R2, R3, L2], o.roadCol || '#9aa0a8', false);
  }
  c.restore(); return hy;
}
function hills(c, col, depth, amp, seed = 1, base) {
  const blur = PRO.dof && hasFilter ? Math.min(PRO.dofBlur, Math.max(0, (num(depth, 2000) - 700) / 2200 * PRO.dofBlur)) : 0;
  c.save();
  if (blur >= .35) c.filter = 'blur(' + blur.toFixed(2) + 'px)';
  const y0 = pj([0, base ?? GROUND], depth)[1], k = kd(depth);
  c.fillStyle = col; c.beginPath(); c.moveTo(-2500, y0 + 600);
  for (let x = -2500; x <= 3600; x += 80)
    c.lineTo(x, y0 - (Math.sin(x * .0021 * seed + seed) * .5 + Math.sin(x * .0053 + seed * 2) * .3 + .8) * amp * k);
  c.lineTo(3600, y0 + 600); c.closePath(); c.fill(); c.restore();
}
function cloud(c, x, y, s, t, spd = 12) {
  const X = ((x + t * spd) % 3200) - 800;
  c.save(); c.fillStyle = '#fff'; c.strokeStyle = '#cfd6dd'; c.lineWidth = 3;
  c.beginPath(); c.arc(X, y, 50 * s, 0, 7); c.arc(X + 60 * s, y - 24 * s, 60 * s, 0, 7);
  c.arc(X + 130 * s, y, 48 * s, 0, 7); c.arc(X + 60 * s, y + 16 * s, 52 * s, 0, 7); c.fill(); c.restore();
}
function sun(c, x, y, r, col) { c.save(); c.fillStyle = col || '#f6d36a'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore(); }
function sea3(c, t, col, o = {}) {
  const D = o.depth || 4200, hy = pj([0, GROUND], D)[1];
  c.save(); c.fillStyle = col; c.fillRect(-2500, hy, 6000, 4000);
  c.strokeStyle = o.line || 'rgba(255,255,255,.55)'; c.lineWidth = 5; c.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const d = -FOC() * .7 + i * i * 22, y = pj([0, GROUND], d)[1] + Math.sin(t * 1.4 + i) * 5, k = kd(d);
    c.beginPath();
    for (let x = -2500; x < 3600; x += 60) {
      const yy = y + Math.sin(x * .012 / k * .3 + t * 2 + i) * 7 * k;
      x === -2500 ? c.moveTo(x, yy) : c.lineTo(x, yy);
    }
    c.stroke();
  }
  c.restore(); return hy;
}

/* ---- classic props ---- */
function crate(c, x, y, s, mode, fill = '#c58b55', z0 = 0) {
  const f = box3(c, x, y, s, s * .9, s * .8, fill, mode, z0);
  c.save(); c.strokeStyle = mode === 'hero' ? INK : '#8d949c'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(f.x, f.y); c.lineTo(f.x + f.w, f.y + f.h); c.moveTo(f.x + f.w, f.y); c.lineTo(f.x, f.y + f.h); c.stroke(); c.restore();
  return f;
}
function barrel(c, x, y, r, h, mode, fill = '#a8744a', z0 = 0) {
  const q = cyl3(c, x, y, r, h, fill, mode, z0);
  c.save(); c.strokeStyle = mode === 'hero' ? INK : '#8d949c'; c.lineWidth = 4;
  for (const f of [.3, .7]) { c.beginPath(); c.ellipse(q.x, q.y - q.h * f, q.r, q.r * .3, 0, 0, Math.PI); c.stroke(); }
  c.restore();
}
function table(c, x, y, w, mode, fill = '#8a5a3b', z0 = 0) {
  const h = w * .38, d = w * .55, lw = w * .06;
  for (const [dx, dz] of [[-1, 1], [1, 1]]) box3(c, x + dx * (w / 2 - lw), y, lw, h, lw, fill, mode, z0 + d);
  for (const dx of [-1, 1]) box3(c, x + dx * (w / 2 - lw), y, lw, h, lw, fill, mode, z0);
  return box3(c, x, y - h, w, w * .07, d, fill, mode, z0);
}
function chair(c, x, y, s, mode, fill = '#a8744a', z0 = 0) {
  const lw = s * .09;
  box3(c, x - s * .4, y, lw, s * .5, lw, fill, mode, z0 + s * .5);
  box3(c, x + s * .4, y, lw, s * .5, lw, fill, mode, z0 + s * .5);
  box3(c, x - s * .4, y, lw, s * .5, lw, fill, mode, z0);
  box3(c, x + s * .4, y, lw, s * .5, lw, fill, mode, z0);
  box3(c, x, y - s * .5, s, s * .1, s * .55, fill, mode, z0);
  box3(c, x, y - s * .6, s, s * .7, s * .08, fill, mode, z0 + s * .5);
}
function sofa(c, x, y, w, mode, fill = '#9fb4d4', z0 = 0) {
  const h = w * .4;
  box3(c, x, y - h * .15, w, h * .55, w * .42, fill, mode, z0 + w * .05);
  box3(c, x, y - h * .1, w, h * .9, w * .14, fill, mode, z0 + w * .34);
  box3(c, x - w * .46, y - h * .15, w * .12, h * .7, w * .4, fill, mode, z0);
  box3(c, x + w * .46, y - h * .15, w * .12, h * .7, w * .4, fill, mode, z0);
}
function counter3(c, x, y, w, mode, fill = '#8a5a3b', z0 = 0) {
  const f = box3(c, x, y, w, w * .3, w * .22, fill, mode, z0);
  box3(c, x, y - w * .3, w * 1.04, w * .04, w * .26, shade(fill, .1), mode, z0 - w * .02);
  return f;
}
function shelf(c, x, y, w, h, mode, fill = '#a8744a', z0 = 0) {
  box3(c, x, y, w, h, w * .25, fill, mode, z0);
  const cols = ['#d94f3d', '#4aa8e8', '#f2c230', '#5bb36a', '#8a5a3b'];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) {
    const q = pj([x - w * .42 + i * w * .12, y - h * .1 - r * h * .31], z0), k = kd(z0);
    c.save(); c.fillStyle = mode === 'hero' ? cols[(i + r) % 5] : shade(cols[(i + r) % 5], .7);
    c.strokeStyle = mode === 'hero' ? INK : '#8d949c'; c.lineWidth = 3;
    c.fillRect(q[0], q[1] - h * .22 * k, w * .09 * k, h * .22 * k);
    c.strokeRect(q[0], q[1] - h * .22 * k, w * .09 * k, h * .22 * k); c.restore();
  }
}
function lamp3(c, x, y, h, mode, z0 = 0) {
  cyl3(c, x, y, h * .12, h * .03, '#cfd6dd', mode, z0);
  const q = pj([x, y], z0), k = kd(z0);
  c.save(); c.strokeStyle = mode === 'hero' ? INK : '#8d949c'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(q[0], q[1] - h * .75 * k); c.stroke(); c.restore();
  const a = pj([x - h * .17, y - h * .95], z0), b = pj([x + h * .17, y - h * .95], z0);
  const cc = pj([x + h * .27, y - h * .7], z0), d = pj([x - h * .27, y - h * .7], z0);
  c.save(); c.strokeStyle = mode === 'hero' ? INK : '#8d949c'; c.lineWidth = 4;
  poly(c, [a, b, cc, d], mode === 'hero' ? '#f2c230' : '#f7ecc4'); c.restore();
}
function tv3(c, x, y, w, mode, screen, z0 = 0) {
  const h = w * .58, leg = w * .45, m = mode === 'ghost' ? 'ghost' : mode;
  box3(c, x, GROUND, w * .5, leg * .1, w * .18, '#9aa0a8', m, z0);
  box3(c, x, GROUND - leg * .1, w * .06, leg * .9, w * .06, '#6b6f76', m, z0 + w * .05);
  const f = box3(c, x, GROUND - leg, w, h, w * .1, '#2b2d31', m, z0);
  _scr(c, { x: f.x + f.w * .05, y: f.y + f.h * .07, w: f.w * .9, h: f.h * .84 }, screen || '#16181b');
  return f;
}
function laptop(c, x, y, w, mode, screen, z0 = 0) {
  box3(c, x, y, w, w * .05, w * .7, '#cfd6dd', mode, z0);
  const f = box3(c, x, y - w * .05, w * .94, w * .6, w * .04, '#2b2d31', mode, z0 + w * .66);
  c.save(); c.fillStyle = screen || '#4aa8e8'; c.fillRect(f.x + f.w * .06, f.y + f.h * .08, f.w * .88, f.h * .8); c.restore();
}
function podium(c, x, y, w, mode, fill = '#8a5a3b', z0 = 0) {
  box3(c, x, y, w, w * 1.1, w * .7, fill, mode, z0);
  box3(c, x, y - w * 1.1, w * 1.15, w * .08, w * .8, shade(fill, .1), mode, z0 - w * .04);
}
function pillar(c, x, y, r, h, mode, fill = '#e8e4dc', z0 = 0) {
  cyl3(c, x, y, r * 1.25, h * .05, fill, mode, z0);
  cyl3(c, x, y - h * .05, r, h * .88, fill, mode, z0);
  cyl3(c, x, y - h * .93, r * 1.25, h * .07, fill, mode, z0);
}
function signpost(c, x, y, text, mode, fill = '#f2c230', z0 = 0) {
  box3(c, x, y, 28, 300, 28, '#8a5a3b', mode === 'hero' ? 'hero' : 'set', z0);
  const f = box3(c, x, y - 300, 360, 150, 26, fill, mode, z0);
  txt(c, text, f.x + f.w / 2, f.y + f.h / 2, Math.min(56, f.w / (text.length * .62)), INK, f.w * .9);
  return f;
}
function tree3(c, x, y, h, mode, t = 0, fill = '#6fbf73', z0 = 0) {
  box3(c, x, y, h * .08, h * .4, h * .08, '#8a5a3b', mode, z0);
  const q = pj([x, y - h * .62], z0), k = kd(z0), sw = Math.sin(t * 1.6 + x) * 6 * k, P = paint(mode, fill);
  c.save(); c.lineJoin = 'round'; c.strokeStyle = P.line; c.lineWidth = P.lw;
  for (const [dx, dy, r] of [[0, 0, .3], [-.2, .08, .22], [.2, .08, .22], [0, -.18, .2]]) {
    c.beginPath(); c.arc(q[0] + dx * h * k + sw, q[1] + dy * h * k, r * h * k, 0, 7);
    c.fillStyle = dy < -.1 ? P.t : P.f; c.fill(); c.stroke();
  }
  c.restore();
}
function palm3(c, x, y, h, mode, t = 0, fill = '#5bb36a', z0 = 0) {
  const q = pj([x, y], z0), k = kd(z0), P = paint(mode, fill), sw = Math.sin(t * 1.5 + x) * 8 * k;
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
  c.strokeStyle = mode === 'hero' ? INK : '#8d949c'; c.lineWidth = (mode === 'hero' ? 16 : 12) * k;
  c.beginPath(); c.moveTo(q[0], q[1]);
  c.quadraticCurveTo(q[0] + h * .12 * k, q[1] - h * .5 * k, q[0] + h * .04 * k + sw, q[1] - h * k); c.stroke();
  c.strokeStyle = mode === 'hero' ? '#8a5a3b' : '#c9b8a4'; c.lineWidth = (mode === 'hero' ? 10 : 7) * k; c.stroke();
  const tx = q[0] + h * .04 * k + sw, ty = q[1] - h * k;
  c.strokeStyle = P.line; c.lineWidth = P.lw;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2 + Math.sin(t * 2 + i) * .05, L = h * .4 * k;
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * L * .6, ty + Math.sin(a) * L * .6 - L * .25, tx + Math.cos(a) * L, ty + Math.sin(a) * L * .8 + L * .15);
    c.quadraticCurveTo(tx + Math.cos(a) * L * .6, ty + Math.sin(a) * L * .6 + L * .05, tx, ty);
    c.fillStyle = P.f; c.fill(); c.stroke();
  }
  c.restore();
}
function building3(c, x, y, w, h, d, mode, fill = '#e8d9c4', z0 = 0, rows = 4, cols = 3, roof) {
  const f = box3(c, x, y, w, h, d, fill, mode, z0);
  c.save(); c.fillStyle = mode === 'hero' ? '#9ec7e8' : shade('#9ec7e8', .5);
  c.strokeStyle = mode === 'hero' ? INK : '#8d949c'; c.lineWidth = 3;
  for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
    const wx = f.x + f.w * (.12 + i * (.76 / cols) + .02), wy = f.y + f.h * (.08 + r * (.78 / rows));
    const ww = f.w * (.76 / cols) * .62, wh = f.h * (.78 / rows) * .62;
    c.fillRect(wx, wy, ww, wh); c.strokeRect(wx, wy, ww, wh);
  }
  c.restore();
  if (roof) {
    const a = pj([x - w / 2 - 20, y - h], z0), b = pj([x + w / 2 + 20, y - h], z0), m = pj([x, y - h - w * .28], z0);
    c.save(); c.strokeStyle = mode === 'hero' ? INK : '#8d949c'; c.lineWidth = 4;
    poly(c, [a, b, m], mode === 'hero' ? '#b5543f' : shade('#b5543f', .6)); c.restore();
  }
  return f;
}
function house3(c, x, y, w, mode, fill = '#efe0c8', z0 = 0) { return building3(c, x, y, w, w * .7, w * .7, mode, fill, z0, 1, 2, true); }
function press3(c, x, y, w, t, mode, z0 = 0) {
  box3(c, x, y, w, w * .3, w * .55, '#6b6f76', mode, z0);
  const f = box3(c, x, y - w * .3, w * .8, w * .12, w * .5, '#2b2d31', mode, z0 + w * .03);
  cyl3(c, x - w * .36, y - w * .42, w * .05, w * .5, '#6b6f76', mode, z0 + w * .1);
  cyl3(c, x + w * .36, y - w * .42, w * .05, w * .5, '#6b6f76', mode, z0 + w * .1);
  const pr = (Math.sin(t * 5) + 1) / 2;
  box3(c, x, y - w * .42 - pr * w * .1, w * .76, w * .1, w * .46, '#d94f3d', mode, z0 + w * .05);
  return f;
}
function paper3(c, x, y, w, h, text, mode, z0 = 0, tilt = 0) {
  const q = pj([x, y], z0), k = kd(z0);
  c.save(); c.translate(q[0], q[1]); c.rotate(tilt); c.scale(k, k);
  c.fillStyle = '#fff'; c.strokeStyle = mode === 'hero' ? INK : '#8d949c'; c.lineWidth = mode === 'hero' ? 6 : 3.5;
  c.beginPath(); c.roundRect(-w / 2, -h, w, h, 6); c.fill(); c.stroke();
  if (text) txt(c, text, 0, -h / 2, Math.min(h * .35, w / (text.length * .6)), INK, w * .88);
  c.restore();
}
function ship3(c, x, y, s, t, mode, z0 = 0, flag = '#d94f3d') {
  const bob = Math.sin(t * 1.6) * 8 * s, rot = Math.sin(t * 1.2) * .03;
  c.save(); const q = pj([x, y], z0);
  c.translate(q[0], q[1] + bob); c.rotate(rot); c.translate(-q[0], -(q[1] + bob));
  prism3(c, [[x - 210 * s, y - 130 * s], [x + 240 * s, y - 130 * s], [x + 160 * s, y - 10 * s], [x - 150 * s, y - 10 * s]], 150 * s, '#8a5a3b', mode, z0);
  cyl3(c, x, y - 110 * s, 9 * s, 420 * s, '#6b4a33', mode, z0 + 60 * s);
  prism3(c, [[x - 110 * s, y - 500 * s], [x + 130 * s, y - 480 * s], [x + 120 * s, y - 230 * s], [x - 120 * s, y - 210 * s]], 18 * s, '#f6efe0', mode, z0 + 60 * s);
  prism3(c, [[x, y - 535 * s], [x + 80 * s, y - 510 * s], [x, y - 488 * s]], 10 * s, flag, mode, z0 + 60 * s);
  c.restore();
}
function boat3(c, x, y, s, t, mode, z0 = 0) {
  const bob = Math.sin(t * 1.8 + x) * 6 * s;
  prism3(c, [[x - 130 * s, y - 80 * s + bob], [x + 130 * s, y - 80 * s + bob], [x + 90 * s, y + bob], [x - 90 * s, y + bob]], 110 * s, '#a8744a', mode, z0);
}
function gate3(c, x, y, w, h, mode, fill = '#8a5a3b', z0 = 0) {
  box3(c, x - w / 2, y, w * .12, h, w * .12, fill, mode, z0);
  box3(c, x + w / 2, y, w * .12, h, w * .12, fill, mode, z0);
  box3(c, x, y - h, w * 1.1, w * .12, w * .12, fill, mode, z0);
}
function fence3(c, x, y, w, mode, z0 = 0) {
  const n = Math.round(w / 70);
  for (let i = 0; i <= n; i++) box3(c, x - w / 2 + i * w / n, y, 28, 150, 18, '#c9b8a4', mode, z0);
  box3(c, x, y - 100, w, 22, 14, '#c9b8a4', mode, z0);
}
function bench3(c, x, y, w, mode, fill = '#8a5a3b', z0 = 0) {
  box3(c, x, y - w * .2, w, w * .07, w * .25, fill, mode, z0);
  box3(c, x, y - w * .27, w, w * .18, w * .05, fill, mode, z0 + w * .2);
  box3(c, x - w * .4, y, w * .06, w * .2, w * .2, fill, mode, z0);
  box3(c, x + w * .4, y, w * .06, w * .2, w * .2, fill, mode, z0);
}
function rock3(c, x, y, w, mode, fill = '#b8bcc2', z0 = 0) {
  prism3(c, [[x - w / 2, y], [x - w * .38, y - w * .4], [x, y - w * .55], [x + w * .4, y - w * .3], [x + w / 2, y]], w * .5, fill, mode, z0);
}
function map3(c, x, y, w, h, mode, t = 0, z0 = 0, draw) {
  const f = box3(c, x, y, w, h, 12, '#f3e4bf', mode, z0);
  if (draw) draw(c, f);
  return f;
}

/* ===== 4. EFFECTS ===== */
const FX = {};
const pop = (lt, at, d = .22) => EZ.back(clamp((lt - at) / d));

FX.mark = (c, lt, f) => {
  if (lt < f.at) return;
  const s = pop(lt, f.at, .2);
  c.save(); c.translate(f.x, f.y); c.scale(s, s); c.rotate((f.rot || 0) * D2R);
  c.fillStyle = f.col || INK; c.font = '900 150px Arial Black,Impact,sans-serif'; c.textAlign = 'center';
  c.fillText(f.text, 0, 0); c.restore();
};
FX.label = (c, lt, f) => {
  if (lt < f.at || (f.dur && lt > f.at + f.dur)) return;
  const s = pop(lt, f.at);
  c.save(); c.font = '900 64px Arial Black,Impact,sans-serif'; c.textAlign = 'center';
  let tx = String(f.text);
  if (f.counter) tx = (f.counter.pre || '') + Math.round(mix(f.counter.from, f.counter.to, EZ.out(clamp((lt - f.at) / (f.counter.dur || 1))))).toLocaleString('en-US') + (f.counter.post || '');
  const w0 = c.measureText(tx).width + 56, fit = Math.min(1, (W * .8 / CAM.z) / w0), hw = w0 * fit / 2;
  let x = f.x, y = f.y;
  for (let n = 0; n < 14; n++) {
    let hit = null;
    for (const h of HEADS) if (Math.abs(x - h[0]) < hw + h[2] * 1.05 && y + 28 > h[1] - h[2] * 1.1 && y - 62 < h[1] + h[2] * 1.1) hit = h;
    if (!hit) break;
    y = hit[1] - hit[2] * 1.15 - 34;
  }
  const z = CAM.z;
  const sx = clamp(W / 2 + (x - CAM.x) * z, W * .05 + hw * z, W * .95 - hw * z);
  const sy = clamp(HH / 2 + (y - CAM.y) * z, HH * .075, HH * .76);
  x = CAM.x + (sx - W / 2) / z; y = CAM.y + (sy - HH / 2) / z;
  c.translate(x, y); c.scale(s * fit, s * fit); c.rotate((f.rot || 0) * D2R);
  const w = w0;
  c.fillStyle = f.bg || '#fff'; c.strokeStyle = INK; c.lineWidth = 6;
  c.beginPath(); c.roundRect(-w / 2, -62, w, 90, 18); c.fill(); c.stroke();
  c.fillStyle = f.col || INK; c.fillText(tx, 0, 10); c.restore();
};
FX.burst = (c, lt, f) => {
  const p = (lt - f.at) / .35; if (p < 0 || p > 1) return;
  c.save(); c.translate(f.x, f.y); c.strokeStyle = INK; c.lineWidth = 8; c.lineCap = 'round';
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * 6.283, r0 = 60 + p * 120, r1 = r0 + 50 * (1 - p);
    c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke();
  }
  c.restore();
};
FX.lines = (c, lt, f) => {
  if (lt < f.at || lt > f.at + (f.dur || .6)) return;
  c.save(); c.strokeStyle = INK; c.lineWidth = 6; c.lineCap = 'round'; c.globalAlpha = .7;
  for (let i = 0; i < 8; i++) {
    const y = f.y + (i - 4) * 46, o = ((lt * 1400) + i * 97) % 260;
    c.beginPath(); c.moveTo(f.x - o - 150 * (f.dir || 1), y); c.lineTo(f.x - o - 380 * (f.dir || 1), y); c.stroke();
  }
  c.restore();
};
FX.ring = (c, lt, f) => {
  const p = (lt - f.at) / (f.dur || .5); if (p < 0 || p > 1) return;
  c.save(); c.strokeStyle = f.col || INK; c.lineWidth = 14 * (1 - p) + 2; c.globalAlpha = 1 - p * .6;
  c.beginPath(); c.arc(f.x, f.y, 40 + EZ.out(p) * (f.r || 260), 0, 7); c.stroke(); c.restore();
};
FX.coins = (c, lt, f) => {
  const n = f.n || 10;
  c.save(); c.lineWidth = 5; c.strokeStyle = INK;
  for (let i = 0; i < n; i++) {
    const t = lt - f.at - i * .035; if (t < 0 || t > (f.dur || 1.6)) continue;
    const x = f.x + (rnd(i) - .5) * 2 * (f.spread || 320) * t * .8;
    const y = f.y - (260 + rnd(i + 9) * 420) * t + .5 * 1500 * t * t;
    const sq = Math.abs(Math.cos(t * 9 + i));
    c.fillStyle = '#f2c230'; c.beginPath(); c.ellipse(x, y, 30 * Math.max(.25, sq), 30, 0, 0, 7); c.fill(); c.stroke();
  }
  c.restore();
};
FX.confetti = (c, lt, f) => {
  const cols = ['#d94f3d', '#f2c230', '#4aa8e8', '#5bb36a'];
  c.save();
  for (let i = 0; i < (f.n || 40); i++) {
    const t = lt - f.at; if (t < 0 || t > (f.dur || 2.2)) continue;
    const x = f.x + (rnd(i) - .5) * (f.spread || 800) + Math.sin(t * 3 + i) * 30;
    const y = f.y - 100 + (t * (260 + rnd(i + 3) * 300)) - (rnd(i + 7) * 200);
    c.save(); c.translate(x, y); c.rotate(t * 5 + i); c.fillStyle = cols[i % 4]; c.fillRect(-9, -5, 18, 10); c.restore();
  }
  c.restore();
};
FX.stars = (c, lt, f) => {
  if (lt < f.at || lt > f.at + (f.dur || 1.2)) return;
  c.save(); c.fillStyle = '#f2c230'; c.strokeStyle = INK; c.lineWidth = 4;
  for (let i = 0; i < (f.n || 6); i++) {
    const a = rnd(i) * 6.283, r = (f.r || 140) * (.6 + rnd(i + 4) * .6);
    const s = (.5 + .5 * Math.sin((lt - f.at) * 9 + i * 2)) * 30 + 8;
    const x = f.x + Math.cos(a) * r, y = f.y + Math.sin(a) * r;
    c.beginPath();
    for (let j = 0; j < 8; j++) { const rr = j % 2 ? s * .35 : s, aa = j * Math.PI / 4; c.lineTo(x + Math.cos(aa) * rr, y + Math.sin(aa) * rr); }
    c.closePath(); c.fill(); c.stroke();
  }
  c.restore();
};
FX.puff = (c, lt, f) => {
  c.save(); c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = '#fff';
  for (let i = 0; i < (f.n || 5); i++) {
    const t = (lt - f.at - i * .07) / (f.dur || .9); if (t < 0 || t > 1) continue;
    const x = f.x + (rnd(i) - .5) * 160 * t, y = f.y - t * (f.rise || 160) - rnd(i + 2) * 30;
    const r = (30 + rnd(i + 5) * 30) * (.5 + t);
    c.globalAlpha = 1 - t * .8; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
  }
  c.restore();
};
FX.swarm = (c, lt, f) => {
  if (lt < f.at) return;
  c.save();
  for (let i = 0; i < (f.n || 8); i++) {
    const a = lt * (2 + rnd(i) * 3) + i * 1.7, r = (f.r || 150) * (.5 + rnd(i + 3));
    const x = f.x + Math.cos(a) * r, y = f.y + Math.sin(a * 1.3) * r * .6, fl = Math.sin(lt * 60 + i) * .5;
    c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3;
    for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(x + sd * 10, y - 10, 14, 7 + fl * 6, sd * .6, 0, 7); c.fill(); c.stroke(); }
    c.fillStyle = INK; c.beginPath(); c.ellipse(x, y, 15, 8, 0, 0, 7); c.fill();
    c.lineWidth = 3; c.beginPath(); c.moveTo(x + 14, y); c.lineTo(x + 30, y + 7); c.stroke();
  }
  c.restore();
};
FX.stamp = (c, lt, f) => {
  if (lt < f.at) return;
  const p = clamp((lt - f.at) / .16), s = 3 - 2 * EZ.out(p);
  c.save(); c.translate(f.x, f.y); c.rotate((f.rot ?? -8) * D2R); c.scale(s, s);
  c.globalAlpha = Math.min(1, p * 1.5);
  c.font = '900 110px Arial Black,Impact,sans-serif'; c.textAlign = 'center';
  const w = c.measureText(f.text).width + 60;
  c.strokeStyle = f.col || '#d94f3d'; c.lineWidth = 12; c.strokeRect(-w / 2, -100, w, 140);
  c.fillStyle = f.col || '#d94f3d'; c.fillText(f.text, 0, 0); c.restore();
};
FX.arrow = (c, lt, f) => {
  if (lt < f.at) return;
  const b = Math.sin(lt * 9) * 14, L = f.len || 150;
  c.save(); c.translate(f.x, f.y); c.rotate((f.ang || 0) * D2R); c.translate(b, 0);
  c.fillStyle = f.col || '#d94f3d'; c.strokeStyle = INK; c.lineWidth = 7; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(0, 0); c.lineTo(-40, -38); c.lineTo(-40, -16); c.lineTo(-L, -16);
  c.lineTo(-L, 16); c.lineTo(-40, 16); c.lineTo(-40, 38); c.closePath(); c.fill(); c.stroke(); c.restore();
};
FX.zzz = (c, lt, f) => {
  if (lt < f.at) return;
  c.save(); c.fillStyle = INK;
  for (let i = 0; i < 3; i++) {
    const t = ((lt - f.at) * .7 + i / 3) % 1;
    c.globalAlpha = 1 - t; c.font = '900 ' + (40 + i * 22) + 'px Arial Black,sans-serif';
    c.fillText('Z', f.x + i * 40 + Math.sin(t * 6) * 10, f.y - t * 160);
  }
  c.restore();
};
FX.flash = (c, lt, f) => {
  const p = (lt - f.at) / (f.dur || .18); if (p < 0 || p > 1) return;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = (1 - p) * .9; c.fillStyle = '#fff'; c.fillRect(0, 0, W, HH); c.restore();
};

/* ---- physics particles (PRO GRADE) ---- */
const PDT = 1 / 60;
const PK = {
  water:    { g: 2000, bounce: .34, drag: .995, wind: 0,  life: 1.6,  size: 9,  col: '#4aa8e8', speed: 620, arc: 2.0, shape: 'drop' },
  spark:    { g: 2400, bounce: .22, drag: .990, wind: 0,  life: .95,  size: 5,  col: '#f2c230', speed: 760, arc: 2.4, shape: 'glow' },
  dust:     { g: -40,  bounce: 0,   drag: .965, wind: 26, life: 2.4,  size: 15, col: '#d9cdb8', speed: 150, arc: 2.8, shape: 'soft' },
  confetti: { g: 520,  bounce: 0,   drag: .985, wind: 44, life: 2.6,  size: 12, col: null,      speed: 380, arc: 2.2, shape: 'rect' },
  debris:   { g: 1900, bounce: .42, drag: .995, wind: 0,  life: 1.8,  size: 12, col: '#8a5a3b', speed: 560, arc: 2.1, shape: 'rect' },
  smoke:    { g: -120, bounce: 0,   drag: .960, wind: 20, life: 2.6,  size: 26, col: '#cfd6dd', speed: 120, arc: 2.6, shape: 'soft' }
};
const CONF = ['#d94f3d', '#f2c230', '#4aa8e8', '#5bb36a'];

function buildTraj(f, P, n, life, seed) {
  const steps = Math.min(200, Math.ceil((life + .45) / PDT));
  const g = num(f.gravity, P.g), bounce = num(f.bounce, P.bounce);
  const drag = num(f.drag, P.drag), wind = num(f.wind, P.wind);
  const spread = num(f.spread, 260), speed = num(f.speed, P.speed), arc = num(f.arc, P.arc);
  const x0 = num(f.x, 540), y0 = num(f.y, GROUND - 200), out = [];
  for (let i = 0; i < n; i++) {
    const r1 = rnd(i * 3.1 + seed), r2 = rnd(i * 7.7 + seed + 11), r3 = rnd(i * 5.3 + seed + 29);
    const a = -Math.PI / 2 + (r1 - .5) * arc, sp = speed * (.42 + r2 * .85);
    let x = x0 + (r3 - .5) * spread * .35, y = y0 + (r1 - .5) * 24;
    let vx = Math.cos(a) * sp + (r2 - .5) * spread * .7, vy = Math.sin(a) * sp;
    const xs = new Float32Array(steps), ys = new Float32Array(steps), as = new Float32Array(steps);
    const spin = (r3 - .5) * 12;
    let rot = r1 * 6.283, rest = false;
    for (let s = 0; s < steps; s++) {
      xs[s] = x; ys[s] = y; as[s] = rot;
      if (!rest) {
        vy += g * PDT; vx += wind * PDT * (.5 + r2);
        const d = Math.pow(drag, PDT * 60); vx *= d; vy *= d;
        x += vx * PDT; y += vy * PDT; rot += spin * PDT;
        if (y >= GROUND && g > 0) {
          y = GROUND; vy = -vy * bounce; vx *= .7;
          if (Math.abs(vy) < 45 || bounce <= .01) { vy = 0; rest = true; }
        }
      }
    }
    out.push({ xs, ys, as, life: life * (.68 + r2 * .5), size: .6 + r3 * .8, ci: i % 4 });
  }
  return { steps, p: out };
}
FX.physics = (c, lt, f) => {
  if (!PRO.physics) return;
  const t = lt - num(f.at, 0); if (t < 0) return;
  const kind = PK[f.kind] ? f.kind : 'water', P = PK[kind], life = num(f.life, P.life);
  if (t > life + .45) return;
  const n = Math.max(1, Math.min(PRO.maxParticles, Math.round(num(f.n, 40) * PRO.particleMul)));
  const seed = num(f.seed, 3);
  const key = kind + '|' + n + '|' + life + '|' + num(f.gravity, P.g) + '|' + num(f.spread, 260) + '|' + num(f.speed, P.speed);
  if (!f._tr || f._key !== key) { f._tr = buildTraj(f, P, n, life, seed); f._key = key; }
  const T = f._tr, idx = Math.min(T.steps - 1, Math.max(0, Math.round(t / PDT)));
  const size = num(f.size, P.size), shape = f.shape || P.shape;
  c.save(); c.lineJoin = 'round';
  if (shape === 'glow') c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < T.p.length; i++) {
    const p = T.p[i], u = t / p.life; if (u >= 1) continue;
    const alpha = u < .62 ? 1 : 1 - (u - .62) / .38;
    const x = p.xs[idx], y = p.ys[idx], rot = p.as[idx];
    const col = f.col || P.col || CONF[p.ci];
    const r = size * p.size * (shape === 'soft' ? (.6 + u * 1.5) : 1);
    c.globalAlpha = clamp(alpha) * (shape === 'soft' ? .5 : 1);
    if (shape === 'rect') {
      c.save(); c.translate(x, y); c.rotate(rot);
      c.fillStyle = col; c.fillRect(-r * .75, -r * .42, r * 1.5, r * .84);
      c.strokeStyle = 'rgba(11,11,11,.75)'; c.lineWidth = 2; c.strokeRect(-r * .75, -r * .42, r * 1.5, r * .84);
      c.restore();
    } else if (shape === 'soft') {
      const g = c.createRadialGradient(x, y, 0, x, y, Math.max(1, r));
      g.addColorStop(0, rgba(col, .85)); g.addColorStop(1, rgba(col, 0));
      c.fillStyle = g; c.beginPath(); c.arc(x, y, Math.max(1, r), 0, 7); c.fill();
    } else if (shape === 'glow') {
      const g = c.createRadialGradient(x, y, 0, x, y, Math.max(1, r * 2.2));
      g.addColorStop(0, '#fff'); g.addColorStop(.35, rgba(col, .9)); g.addColorStop(1, rgba(col, 0));
      c.fillStyle = g; c.beginPath(); c.arc(x, y, Math.max(1, r * 2.2), 0, 7); c.fill();
    } else {
      const nx = p.xs[Math.min(T.steps - 1, idx + 1)], ny = p.ys[Math.min(T.steps - 1, idx + 1)];
      c.save(); c.translate(x, y); c.rotate(Math.atan2(ny - y, nx - x));
      c.fillStyle = col; c.strokeStyle = 'rgba(11,11,11,.7)'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(0, 0, r * 1.25, r * .72, 0, 0, 7); c.fill(); c.stroke(); c.restore();
    }
  }
  c.restore();
};

/* ===== 3B. METRIC LIBRARY ===== */
const PXM = 311, M = m => m * PXM;
const DIM = {
  desk: [1.4, .75, .7], laptop: [.34, .23], tv: [1.1, .65], door: [.9, 2.05], window: [1.2, 1.2],
  fridge: [.7, 1.8, .7], bed: [2, .5, 1.4], bookcase: [.9, 1.9, .3], plant: [.4, 1],
  car: [4.2, 1.5, 1.8], shopfront: [5, 3.2, 2], whiteboard: [1.8, 1.2], tripod: [.9, 1.5],
  trophy: [.3, .5], safe: [.6, .7, .6], mailbox: [.4, 1.1], streetlight: [.3, 4.5],
  stage: [4, .4, 2.5], ladder: [.5, 2.5], register: [.4, .3]
};
const _P = o => Object.assign({ z0: 300, mode: 'set', k: 1, fill: null }, o || {});
const _line = (c, m) => { c.strokeStyle = m === 'hero' ? INK : '#8d949c'; c.lineWidth = m === 'hero' ? 6 : 3; };
const _scr = (c, f, s) => {
  if (!s) return;
  c.save(); c.beginPath(); c.rect(f.x, f.y, f.w, f.h); c.clip();
  if (typeof s === 'function') s(c, f); else { c.fillStyle = s; c.fillRect(f.x, f.y, f.w, f.h); }
  c.restore();
};

function desk(c, x, o) {
  o = _P(o);
  const k = o.k, w = M(1.4) * k, h = M(.75) * k, d = M(.7) * k, t = h * .07, lw = w * .06, f = o.fill || '#a98a6a';
  for (const sx of [-1, 1]) for (const z of [0, d * .85]) box3(c, x + sx * (w / 2 - lw / 2), GROUND, lw, h - t, lw, f, o.mode, o.z0 + z);
  box3(c, x, GROUND - (h - t), w, t, d, shade(f, .1), o.mode, o.z0);
  return { x, top: GROUND - h, w, d, z0: o.z0 };
}
function laptopOn(c, D, o) {
  o = Object.assign({ mode: 'hero', k: 1.8, screen: '#4aa8e8', dx: 0 }, o || {});
  const w = M(.34) * o.k, z = D.z0 + D.d * .25, x = D.x + o.dx;
  box3(c, x, D.top, w, w * .05, w * .68, '#cfd6dd', o.mode, z);
  const f = box3(c, x, D.top - w * .05, w * .94, w * .62, w * .04, '#2b2d31', o.mode, z + w * .6);
  _scr(c, { x: f.x + f.w * .06, y: f.y + f.h * .08, w: f.w * .88, h: f.h * .8 }, o.screen);
  return f;
}
function workstation(c, x, o) {
  o = _P(o);
  const D = desk(c, x, o);
  cyl3(c, x + D.w * .38, D.top, M(.04), M(.1), '#d94f3d', o.mode, o.z0 + D.d * .3);
  lamp3(c, x - D.w * .4, D.top, M(.5), o.mode, o.z0 + D.d * .6);
  laptopOn(c, D, { mode: o.mode === 'hero' ? 'hero' : 'set', screen: o.screen, k: o.kLaptop || 1.8 });
  return D;
}
function tvStand(c, x, o) {
  o = _P(o);
  const k = o.k, w = M(1.1) * k, h = M(.65) * k, cab = M(.45) * k;
  box3(c, x, GROUND, w * .8, cab, M(.4) * k, '#8a6a4a', o.mode, o.z0);
  const f = box3(c, x, GROUND - cab, w, h, M(.08) * k, '#2b2d31', o.mode, o.z0 + M(.1) * k);
  _scr(c, { x: f.x + f.w * .04, y: f.y + f.h * .06, w: f.w * .92, h: f.h * .86 }, o.screen || '#16181b');
  return f;
}
function door3(c, x, o) {
  o = _P(o);
  const k = o.k, w = M(.9) * k, h = M(2.05) * k, fl = o.fill || '#b08a62';
  box3(c, x, GROUND, w + M(.12) * k, h + M(.06) * k, M(.06) * k, shade(fl, .1), o.mode, o.z0 + M(.05));
  const g = box3(c, x, GROUND, w, h, M(.05) * k, fl, o.mode, o.z0);
  c.save(); _line(c, o.mode);
  c.strokeRect(g.x + g.w * .15, g.y + g.h * .08, g.w * .7, g.h * .35);
  c.strokeRect(g.x + g.w * .15, g.y + g.h * .52, g.w * .7, g.h * .4);
  c.fillStyle = o.mode === 'hero' ? '#f2c230' : '#cfd6dd';
  c.beginPath(); c.arc(g.x + g.w * .86, g.y + g.h * .52, g.w * .045, 0, 7); c.fill(); c.restore();
  return g;
}
function fridge(c, x, o) {
  o = _P(o);
  const k = o.k, w = M(.7) * k, h = M(1.8) * k;
  const f = box3(c, x, GROUND, w, h, M(.7) * k, o.fill || '#e6ecf2', o.mode, o.z0);
  c.save(); _line(c, o.mode); c.beginPath(); c.moveTo(f.x, f.y + f.h * .35); c.lineTo(f.x + f.w, f.y + f.h * .35); c.stroke(); c.restore();
  box3(c, x + w * .38, GROUND - h * .58, w * .05, h * .14, M(.04) * k, '#8d949c', o.mode, o.z0 - M(.03) * k);
  box3(c, x + w * .38, GROUND - h * .8, w * .05, h * .08, M(.04) * k, '#8d949c', o.mode, o.z0 - M(.03) * k);
  return f;
}
function bed(c, x, o) {
  o = _P(o);
  const k = o.k, w = M(2) * k, d = M(1.4) * k;
  box3(c, x, GROUND, w, M(.25) * k, d, '#8a5a3b', o.mode, o.z0);
  box3(c, x, GROUND - M(.25) * k, w * .97, M(.2) * k, d * .95, o.fill || '#9fb4d4', o.mode, o.z0);
  box3(c, x - w * .4, GROUND - M(.45) * k, w * .18, M(.1) * k, d * .5, '#fff', o.mode, o.z0 + d * .2);
  box3(c, x - w / 2, GROUND, w * .04, M(.8) * k, d, '#8a5a3b', o.mode, o.z0 + d * .02);
}
function bookcase(c, x, o) { o = _P(o); return shelf(c, x, GROUND, M(.9) * o.k, M(1.9) * o.k, o.mode, o.fill || '#b9895b', o.z0); }
function plant(c, x, o) {
  o = _P(o);
  const k = o.k, r = M(.14) * k;
  cyl3(c, x, GROUND, r, M(.3) * k, '#c9804f', o.mode, o.z0);
  for (const [dx, h] of [[-r, .7], [0, .95], [r, .6]]) cone3(c, x + dx, GROUND - M(.3) * k, r * .7, M(h) * k, '#5bb36a', o.mode, o.z0);
}
function car(c, x, o) {
  o = _P(o);
  const k = o.k, L = M(4.2) * k, H = M(.75) * k, fl = o.fill || '#d94f3d';
  box3(c, x, GROUND - M(.3) * k, L, H, M(1.8) * k, fl, o.mode, o.z0);
  const cab = box3(c, x - L * .05, GROUND - M(.3) * k - H, L * .5, M(.6) * k, M(1.6) * k, shade(fl, .1), o.mode, o.z0 + M(.1) * k);
  c.save(); c.fillStyle = '#cfe9f7'; _line(c, o.mode);
  c.fillRect(cab.x + cab.w * .1, cab.y + cab.h * .12, cab.w * .8, cab.h * .7);
  c.strokeRect(cab.x + cab.w * .1, cab.y + cab.h * .12, cab.w * .8, cab.h * .7);
  for (const sx of [-.3, .3]) {
    const q = pj([x + sx * L, GROUND - M(.3) * k], o.z0), r = M(.32) * k * kd(o.z0);
    c.fillStyle = '#2b2d31'; c.beginPath(); c.arc(q[0], q[1], r, 0, 7); c.fill();
    c.fillStyle = '#cfd6dd'; c.beginPath(); c.arc(q[0], q[1], r * .45, 0, 7); c.fill();
  }
  c.restore();
}
function shopfront(c, x, o) {
  o = _P(Object.assign({ k: .6 }, o));
  const k = o.k, w = M(5) * k, h = M(3.2) * k;
  const f = box3(c, x, GROUND, w, h, M(2) * k, o.fill || '#F0DCC8', o.mode, o.z0);
  const win = { x: f.x + f.w * .08, y: f.y + f.h * .45, w: f.w * .5, h: f.h * .4 };
  const dr = { x: f.x + f.w * .68, y: f.y + f.h * .4, w: f.w * .24, h: f.h * .6 };
  c.save(); _line(c, o.mode);
  c.fillStyle = '#cfe9f7'; c.fillRect(win.x, win.y, win.w, win.h);
  c.fillStyle = '#b08a62'; c.fillRect(dr.x, dr.y, dr.w, dr.h);
  const n = 8, ay = f.y + f.h * .3, ah = f.h * .1;
  for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#fff' : (o.awning || '#d94f3d'); c.fillRect(f.x + f.w * i / n, ay, f.w / n + 1, ah); }
  c.strokeRect(win.x, win.y, win.w, win.h); c.strokeRect(dr.x, dr.y, dr.w, dr.h); c.strokeRect(f.x, ay, f.w, ah);
  c.restore();
  if (o.sign) txt(c, o.sign, f.x + f.w / 2, f.y + f.h * .14, Math.min(f.h * .14, f.w / (o.sign.length * .7)), '#2b2d31', f.w * .85);
  if (o.window) _scr(c, win, o.window);
  return { f, win, door: dr };
}
function whiteboard(c, x, o) {
  o = _P(o);
  const k = o.k, w = M(1.8) * k, h = M(1.2) * k, leg = M(.8) * k;
  for (const sx of [-.4, .4]) box3(c, x + sx * w, GROUND, M(.05) * k, leg, M(.05) * k, '#6b6f76', o.mode, o.z0 + M(.1) * k);
  const f = box3(c, x, GROUND - leg, w, h, M(.05) * k, '#fff', o.mode, o.z0);
  _scr(c, { x: f.x + f.w * .04, y: f.y + f.h * .05, w: f.w * .92, h: f.h * .9 }, o.screen || null);
  return f;
}
function camTripod(c, x, o) {
  o = _P(o);
  const k = o.k, h = M(1.2) * k;
  for (const dx of [-.18, 0, .18]) box3(c, x + dx * M(1) * k, GROUND, M(.03) * k, h, M(.03) * k, '#2b2d31', o.mode, o.z0 + Math.abs(dx) * M(1));
  box3(c, x, GROUND - h, M(.3) * k, M(.2) * k, M(.15) * k, '#2b2d31', o.mode, o.z0);
  box3(c, x + M(.2) * k, GROUND - h - M(.02) * k, M(.14) * k, M(.12) * k, M(.12) * k, '#6b6f76', o.mode, o.z0);
}
function trophy(c, x, o) {
  o = _P(o);
  const k = o.k;
  box3(c, x, GROUND, M(.3) * k, M(.2) * k, M(.2) * k, '#6b6f76', o.mode, o.z0);
  cyl3(c, x, GROUND - M(.2) * k, M(.03) * k, M(.12) * k, '#f2c230', o.mode, o.z0);
  cone3(c, x, GROUND - M(.32) * k, M(.12) * k, M(.2) * k, '#f2c230', o.mode, o.z0);
}
function safe(c, x, o) {
  o = _P(o);
  const k = o.k, f = box3(c, x, GROUND, M(.6) * k, M(.7) * k, M(.6) * k, o.fill || '#6b6f76', o.mode, o.z0);
  c.save(); _line(c, o.mode); c.fillStyle = '#cfd6dd';
  c.beginPath(); c.arc(f.x + f.w * .5, f.y + f.h * .45, f.w * .16, 0, 7); c.fill(); c.stroke();
  c.strokeRect(f.x + f.w * .1, f.y + f.h * .1, f.w * .8, f.h * .8); c.restore();
  return f;
}
function mailbox(c, x, o) {
  o = _P(o);
  const k = o.k;
  box3(c, x, GROUND, M(.06) * k, M(.9) * k, M(.06) * k, '#8a5a3b', o.mode, o.z0);
  box3(c, x, GROUND - M(.9) * k, M(.4) * k, M(.22) * k, M(.25) * k, o.fill || '#4aa8e8', o.mode, o.z0);
  box3(c, x + M(.22) * k, GROUND - M(1.02) * k, M(.03) * k, M(.15) * k, M(.03) * k, '#d94f3d', o.mode, o.z0);
}
function streetlight(c, x, o) {
  o = _P(o);
  const k = o.k, h = M(4.5) * k;
  cyl3(c, x, GROUND, M(.07) * k, h, '#6b6f76', o.mode, o.z0);
  box3(c, x + M(.4) * k, GROUND - h, M(.9) * k, M(.06) * k, M(.06) * k, '#6b6f76', o.mode, o.z0);
  box3(c, x + M(.8) * k, GROUND - h + M(.06) * k, M(.3) * k, M(.12) * k, M(.2) * k, '#f2c230', o.mode, o.z0);
}
function stage3(c, x, o) {
  o = _P(o);
  const k = o.k, w = M(4) * k;
  box3(c, x, GROUND, w, M(.4) * k, M(2.5) * k, o.fill || '#8a5a3b', o.mode, o.z0);
  box3(c, x, GROUND - M(.4) * k, w * 1.02, M(.04) * k, M(2.55) * k, '#d94f3d', o.mode, o.z0 - M(.02) * k);
}
function ladder3(c, x, o) {
  o = _P(o);
  const k = o.k, h = M(2.5) * k, w = M(.5) * k;
  for (const sx of [-.5, .5]) box3(c, x + sx * w, GROUND, M(.04) * k, h, M(.04) * k, '#c58b55', o.mode, o.z0);
  for (let i = 1; i < 8; i++) box3(c, x, GROUND - h * i / 8, w, M(.03) * k, M(.03) * k, '#c58b55', o.mode, o.z0);
}
function register(c, x, o) {
  o = _P(o);
  const k = o.k;
  box3(c, x, GROUND, M(.4) * k, M(.15) * k, M(.3) * k, '#6b6f76', o.mode, o.z0);
  const f = box3(c, x, GROUND - M(.15) * k, M(.3) * k, M(.18) * k, M(.04) * k, '#2b2d31', o.mode, o.z0 + M(.05) * k);
  _scr(c, f, '#5bb36a');
}
function crowd(c, x, o) {
  o = Object.assign({ n: 14, w: 700, rows: 3, z0: 350, s: .34, seed: 1, t: 0, pose: 'stand', expr: 'neutral', cheer: false }, o || {});
  const per = Math.ceil(o.n / o.rows);
  for (let r = o.rows - 1; r >= 0; r--) {
    const z = o.z0 + r * 140;
    for (let i = 0; i < per; i++) {
      const j = r * per + i; if (j >= o.n) break;
      const key = rnd(j + o.seed) > .5 ? 'TALL' : 'SHORT';
      const px = x + (i / (per - 1 || 1) - .5) * o.w + (rnd(j * 3 + o.seed) - .5) * 40;
      const q = pj([px, GROUND], z), s = UNIT * kd(z) * o.s * (.9 + rnd(j + 9) * .25);
      const pp = o.cheer && rnd(j + 5) > .4 ? 'cheer' : o.pose;
      drawChar(c, key, charState(key, POSE[pp], EXPR[o.expr], o.t + j, { seed: j, look: 0 }), q[0], q[1], s, rnd(j + 2) > .5 ? 1 : -1);
    }
  }
}
const PAL = {
  day:    { bg: '#FFE3B8', wall: '#FFF1D6', floor: '#D9A66B' },
  cool:   { bg: '#BFDDF7', wall: '#E3F1FF', floor: '#7FA9D6' },
  mint:   { bg: '#BFE8D0', wall: '#E4F7EC', floor: '#7DBE98' },
  sunset: { bg: '#FFB98F', wall: '#FFD3B3', floor: '#C97B5A' },
  lav:    { bg: '#D4C8F0', wall: '#EEE8FB', floor: '#9C8CCB' },
  punch:  { bg: '#FFE14A', wall: '#FFF2A3', floor: '#E0B400' },
  night:  { bg: '#222A52', wall: '#2F3868', floor: '#171C3A' },
  studio: { bg: '#E8E8EE', wall: '#F6F6FA', floor: '#B9B9C7' }
};
function roomP(c, mood, o) { const p = PAL[mood] || PAL.day; return room3(c, Object.assign({ wall: p.wall, floor: p.floor }, o)); }
CAMS.face = (k, x, z0 = 2.6, z1 = 3.1, r0 = -2, r1 = 2) => { const h = headPos(k, x); return CAMS.push(h[0], h[1] + 30, z0, z1, r0, r1); };

FX.bigtext = (c, lt, f) => {
  const d = f.dur || 1.4; if (lt < f.at || lt > f.at + d) return;
  const s = pop(lt, f.at, .18), o = clamp((f.at + d - lt) / .15);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = o;
  c.translate(W / 2, f.y || HH * .2); c.scale(s, s); c.rotate(f.rot || -.04);
  c.font = '900 ' + (f.size || 150) + 'px Arial Black,Impact,sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 22;
  c.strokeStyle = INK; c.strokeText(f.text, 0, 0, W * .92);
  c.fillStyle = f.col || '#ffe14a'; c.fillText(f.text, 0, 0, W * .92); c.restore();
};
FX.counter = (c, lt, f) => {
  if (lt < f.at) return;
  const p = EZ.out(clamp((lt - f.at) / (f.dur || 1.2))), v = Math.round(mix(f.from || 0, f.to || 0, p)), s = pop(lt, f.at, .2);
  c.save(); c.translate(f.x, f.y); c.scale(s, s);
  c.font = '900 ' + (f.size || 200) + 'px Arial Black,Impact,sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = INK;
  const t = (f.pre || '') + v.toLocaleString('en-US') + (f.post || '');
  c.strokeText(t, 0, 0, W * .9); c.fillStyle = f.col || '#fff'; c.fillText(t, 0, 0, W * .9); c.restore();
};
FX.graph = (c, lt, f) => {
  if (lt < f.at) return;
  const w = f.w || 600, h = f.h || 360, p = clamp((lt - f.at) / (f.dur || 1.6));
  const pts = f.pts || [1, .9, .5, .2, 0], s = pop(lt, f.at, .25);
  c.save(); c.translate(f.x, f.y); c.scale(s, s);
  c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 7;
  c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 22); c.fill(); c.stroke();
  c.lineWidth = 5; c.beginPath(); c.moveTo(-w / 2 + 50, -h / 2 + 40); c.lineTo(-w / 2 + 50, h / 2 - 50); c.lineTo(w / 2 - 40, h / 2 - 50); c.stroke();
  const X = i => -w / 2 + 50 + (w - 110) * i / (pts.length - 1), Y = v => h / 2 - 50 - (h - 110) * v;
  const n = (pts.length - 1) * p;
  c.strokeStyle = f.col || '#d94f3d'; c.lineWidth = 11; c.lineJoin = 'round'; c.lineCap = 'round';
  c.beginPath(); c.moveTo(X(0), Y(pts[0]));
  let ex = X(0), ey = Y(pts[0]);
  for (let i = 1; i < pts.length; i++) {
    const u = clamp(n - (i - 1)); if (u <= 0) break;
    ex = mix(X(i - 1), X(i), u); ey = mix(Y(pts[i - 1]), Y(pts[i]), u); c.lineTo(ex, ey);
  }
  c.stroke(); c.fillStyle = f.col || '#d94f3d'; c.beginPath(); c.arc(ex, ey, 14, 0, 7); c.fill();
  if (f.title) txt(c, f.title, 0, -h / 2 + 28, 34, '#2b2d31', w * .85);
  c.restore();
};
FX.sticker = (c, lt, f) => {
  if (lt < f.at || (f.dur && lt > f.at + f.dur)) return;
  const s = pop(lt, f.at, .22);
  c.save(); c.translate(f.x, f.y); c.rotate(f.rot || .1); c.scale(s, s);
  c.fillStyle = f.bg || '#ffe14a'; c.strokeStyle = INK; c.lineWidth = 7;
  c.beginPath(); c.arc(0, 0, f.r || 80, 0, 7); c.fill(); c.stroke();
  txt(c, f.text || '!', 0, 0, (f.r || 80) * .9, f.col || INK, (f.r || 80) * 1.6); c.restore();
};

/* ---- final pass: grade, captions, vignette, grain ---- */
let CAPC = null;
function capChunks() {
  if (CAPC && CAPC.src === WORDS) return CAPC;
  const ch = []; let cur = [];
  WORDS.forEach((w, i) => {
    cur.push(i);
    const last = cur.length >= 3 || cur.reduce((a, j) => a + WORDS[j].w.length, 0) > 16;
    if (w.end === 'c' || w.end === 'l' || last) { ch.push(cur); cur = []; }
  });
  if (cur.length) ch.push(cur);
  CAPC = { src: WORDS, ch }; return CAPC;
}
function drawCaps(c, t) {
  if (!WORDS.length || (!WORDS[0].t0 && WORDS[0].t0 !== 0)) return;
  const { ch } = capChunks();
  let k = -1;
  for (let i = 0; i < ch.length; i++) { if (t >= WORDS[ch[i][0]].t0 - .02) k = i; else break; }
  if (k < 0) return;
  const idx = ch[k], last = WORDS[idx[idx.length - 1]];
  if (t > last.t1 + .35) return;
  let F = 88;
  c.save(); c.font = '900 ' + F + 'px Arial Black,Impact,sans-serif';
  const txts = idx.map(j => WORDS[j].w.toUpperCase());
  let tw = txts.reduce((a, s) => a + c.measureText(s + ' ').width, 0);
  if (tw > W * .9) {
    F = Math.floor(F * W * .9 / tw); c.font = '900 ' + F + 'px Arial Black,Impact,sans-serif';
    tw = txts.reduce((a, s) => a + c.measureText(s + ' ').width, 0);
  }
  c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round'; c.lineWidth = F * .2;
  let x = (W - tw) / 2; const y = HH * .745;
  let act = idx[0]; for (const j of idx) if (t >= WORDS[j].t0) act = j;
  idx.forEach((j, n) => {
    const s = txts[n], w = c.measureText(s + ' ').width, on = j === act;
    const pp = on ? 1 + .16 * Math.max(0, 1 - (t - WORDS[j].t0) / .14) : 1;
    c.save(); c.translate(x + w / 2, y); c.scale(pp, pp);
    c.strokeStyle = '#000'; c.strokeText(s, -w / 2, 0);
    c.fillStyle = on ? '#ffe14a' : '#fff'; c.fillText(s, -w / 2, 0);
    c.restore(); x += w;
  });
  c.restore();
}
function gradePass(c, cv, t) {
  const s = PRO.gradeAmt; if (!PRO.grade || s <= .002) return;
  const L = lightOf(shotAt(t)), inten = clamp(num(L.intensity, .85), .2, 1.2), R = Math.max(W, HH);
  c.save(); c.setTransform(cv.width / W, 0, 0, cv.height / HH, 0, 0);
  c.globalCompositeOperation = 'multiply';
  let g = c.createRadialGradient(L.x, L.y, R * .06, L.x, L.y, R * 1.12);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(.42, mixHex('#ffffff', L.ambient, .10 * s));
  g.addColorStop(1, mixHex('#ffffff', L.ambient, .58 * s));
  c.fillStyle = g; c.fillRect(0, 0, W, HH);
  c.globalCompositeOperation = 'screen';
  g = c.createRadialGradient(L.x, L.y, 0, L.x, L.y, R * .62);
  g.addColorStop(0, rgba(L.color, .17 * s * inten)); g.addColorStop(1, rgba(L.color, 0));
  c.fillStyle = g; c.fillRect(0, 0, W, HH);
  c.restore();
}
let GTILE = null, GPAT = null, GPATCTX = null;
function grainPattern(c) {
  if (GPAT && GPATCTX === c) return GPAT;
  if (!GTILE) {
    GTILE = document.createElement('canvas'); GTILE.width = GTILE.height = 128;
    const g = GTILE.getContext('2d'), id = g.createImageData(128, 128), d = id.data;
    for (let i = 0; i < 128 * 128; i++) {
      const v = 128 + (rnd(i * 1.37) - .5) * 96;
      d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
    }
    g.putImageData(id, 0, 0);
  }
  try { GPAT = c.createPattern(GTILE, 'repeat'); GPATCTX = c; } catch (e) { GPAT = null; }
  return GPAT;
}
function grainPass(c, cv, t) {
  if (!PRO.grain || PRO.grainAmt <= .002) return;
  const pat = grainPattern(c); if (!pat) return;
  const fr = Math.floor(t * FPS), ox = (fr * 37) % 128, oy = (fr * 61) % 128;
  c.save(); c.setTransform(cv.width / W, 0, 0, cv.height / HH, 0, 0);
  c.globalAlpha = PRO.grainAmt; c.globalCompositeOperation = 'overlay';
  c.translate(-ox, -oy); c.fillStyle = pat; c.fillRect(0, 0, W + 256, HH + 256); c.restore();
}
function postFX(ctx, cv, t) {
  gradePass(ctx, cv, t);
  ctx.save(); ctx.setTransform(cv.width / W, 0, 0, cv.height / HH, 0, 0);
  if (typeof VIGNETTE === 'undefined' || VIGNETTE !== false) {
    const g = ctx.createRadialGradient(W / 2, HH / 2, HH * .35, W / 2, HH / 2, HH * .75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.16)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
  }
  if (typeof CAPTIONS === 'undefined' || CAPTIONS !== false) drawCaps(ctx, t);
  ctx.restore();
  grainPass(ctx, cv, t);
}
function renderFrame(t, cv, ctx, fast) { renderFrame0(t, cv, ctx, fast); postFX(ctx, cv, t); }

/* ===== 5. TIMING ===== */
let WORDS = [], LINES = [], SYNC = { ok: false, msg: 'No voiceover loaded: using an ESTIMATED timeline. Load the MP3 to lock the timing.' }, TOTAL = 0, QA = [];

function syl(o) {
  let w = o.toLowerCase().replace(/[^a-z0-9']/g, '');
  if (!w) return /\S/.test(o) ? Math.max(1, Math.ceil(o.length / 2)) : .3;
  if (/^\d+$/.test(w)) return Math.ceil(w.length * 1.1) + 1;
  let n = (w.replace(/'/g, '').match(/[aeiouy]+/g) || []).length;
  if (n > 1 && (/[^aeiouyl]e$/.test(w) || /[^aeiouytdl]ed$/.test(w))) n--;
  return Math.max(1, n);
}
function buildWords() {
  WORDS = []; LINES = [];
  NARRATION.forEach((ln, li) => {
    const raw = ln.trim().split(/\s+/).filter(Boolean), ws = [], soft = new Set(), w0 = WORDS.length;
    raw.forEach(t => { if (t === '|') soft.add(ws.length - 1); else ws.push(t); });
    let cl = 0;
    ws.forEach((w, i) => {
      const brk = (/[,;:\u2014\u2013]$/.test(w) || soft.has(i)) && i < ws.length - 1;
      WORDS.push({ w, line: li, clause: cl, wt: syl(w) + .45, end: brk ? 'c' : i === ws.length - 1 ? 'l' : '' });
      if (brk) cl++;
    });
    LINES.push({ w0, w1: WORDS.length, wt: WORDS.slice(w0).reduce((a, b) => a + b.wt, 0) });
  });
}
function estimateTimeline(K = .18) {
  let t = .15;
  WORDS.forEach(w => { w.t0 = t; t += w.wt * K; w.t1 = t; if (w.end === 'c') t += .18; if (w.end === 'l') t += .42; });
  TOTAL = t + .1;
}
function vad(buf) {
  const sr = buf.sampleRate, n = buf.length, w = Math.round(sr * .01), m = Math.floor(n / w);
  const db = new Float32Array(m), a = buf.getChannelData(0), b = buf.numberOfChannels > 1 ? buf.getChannelData(1) : a;
  for (let i = 0; i < m; i++) {
    let s = 0;
    for (let j = 0; j < w; j++) { const v = (a[i * w + j] + b[i * w + j]) * .5; s += v * v; }
    db[i] = 10 * Math.log10(s / w + 1e-10);
  }
  const so = Array.from(db).sort((x, y) => x - y), p10 = so[Math.floor(m * .1)], p90 = so[Math.floor(m * .9)];
  const thr = Math.max(p10 + 9, p90 - 32);
  const on = Array.from(db, v => v > thr);
  for (let i = 0; i < m;) {
    if (!on[i]) { let j = i; while (j < m && !on[j]) j++; if (j - i < 7 && i > 0 && j < m) for (let k = i; k < j; k++) on[k] = true; i = j; }
    else i++;
  }
  const parts = [];
  for (let i = 0; i < m;) {
    if (on[i]) { let j = i; while (j < m && on[j]) j++; if (j - i >= 5) parts.push([i * .01, j * .01]); i = j; }
    else i++;
  }
  return { parts: parts.length ? parts : [[0, buf.duration]], thr, p10, p90 };
}
function pickBoundaries(gaps, Wt, t0, t1, pw) {
  const n = Wt.length, m = n - 1, G = gaps.length;
  if (m <= 0) return [];
  if (G < m) return null;
  const rate = (t1 - t0) / (Wt.reduce((a, b) => a + b, 0) + pw * m);
  const cost = (d, e) => Math.pow((d - e) / (.25 * e + .4), 2), bon = g => 2 * Math.min(g.dur, .6) / .6, INF = 1e12;
  const D = [], B = [];
  for (let i = 0; i < m; i++) { D.push(new Float64Array(G).fill(INF)); B.push(new Int16Array(G).fill(-1)); }
  for (let j = 0; j < G; j++) D[0][j] = cost(gaps[j].mid - t0, rate * (Wt[0] + pw / 2)) - bon(gaps[j]);
  for (let i = 1; i < m; i++) for (let j = i; j < G; j++) {
    const e = rate * (Wt[i] + pw); let best = INF, bj = -1;
    for (let q = i - 1; q < j; q++) {
      if (D[i - 1][q] >= INF || gaps[j].mid < gaps[q].mid + .3) continue;
      const c = D[i - 1][q] + cost(gaps[j].mid - gaps[q].mid, e);
      if (c < best) { best = c; bj = q; }
    }
    if (bj >= 0) { D[i][j] = best - bon(gaps[j]); B[i][j] = bj; }
  }
  let bj = -1, bc = INF;
  for (let j = 0; j < G; j++) {
    if (D[m - 1][j] >= INF) continue;
    const c = D[m - 1][j] + cost(t1 - gaps[j].mid, rate * (Wt[m] + pw / 2));
    if (c < bc) { bc = c; bj = j; }
  }
  if (bj < 0) return null;
  const out = new Array(m);
  for (let i = m - 1; i >= 0; i--) { out[i] = bj; bj = B[i][bj]; }
  return out;
}
function alignAll(buf) {
  const V = vad(buf), parts = V.parts, gaps = [];
  for (let k = 0; k < parts.length - 1; k++) {
    const a = parts[k][1], b = parts[k + 1][0];
    if (b - a >= .08) gaps.push({ a, b, mid: (a + b) / 2, dur: b - a });
  }
  const s0 = parts[0][0], s1 = parts[parts.length - 1][1], L = LINES.length;
  const cand = gaps.filter(g => g.dur >= .12);
  const idx = pickBoundaries(cand, LINES.map(l => l.wt), s0, s1, 2.2);
  let bounds, matched = 0;
  if (idx) { bounds = idx.map(j => cand[j]); matched = bounds.filter(g => g.dur >= .2).length; }
  else {
    const tot = LINES.reduce((a, l) => a + l.wt, 0); let cw = 0; bounds = [];
    for (let i = 0; i < L - 1; i++) { cw += LINES[i].wt; const t = s0 + cw / tot * (s1 - s0); bounds.push({ a: t - .05, b: t + .05, mid: t, dur: .1 }); }
  }
  const devs = [];
  for (let i = 0; i < L; i++) {
    const ls = i === 0 ? s0 : bounds[i - 1].b, le = i === L - 1 ? s1 : bounds[i].a;
    const ln = LINES[i], ws = WORDS.slice(ln.w0, ln.w1);
    ln.t0 = ls; ln.t1 = le;
    const nc = ws[ws.length - 1].clause + 1, cw = [];
    for (let c = 0; c < nc; c++) cw.push(ws.filter(w => w.clause === c).reduce((a, w) => a + w.wt, 0));
    const inner = gaps.filter(g => g.a > ls + .08 && g.b < le - .08), win = [];
    let from = ls;
    for (let c = 0; c < nc - 1; c++) {
      const tot = cw.reduce((a, b) => a + b, 0), pre = cw.slice(0, c + 1).reduce((a, b) => a + b, 0);
      const e = ls + pre / tot * (le - ls);
      let best = null;
      for (const g of inner) if (g.mid > from + .2 && Math.abs(g.mid - e) < Math.max(.3, .22 * (le - ls)) && (!best || Math.abs(g.mid - e) < Math.abs(best.mid - e))) best = g;
      if (best) { win.push([from, best.a]); from = best.b; } else { win.push([from, e - .03]); from = e + .03; }
    }
    win.push([from, le]);
    for (let c = 0; c < nc; c++) {
      const cs = ws.filter(w => w.clause === c), tw = cs.reduce((a, w) => a + w.wt, 0);
      let t = win[c][0];
      for (const w of cs) { w.t0 = t; t += w.wt / tw * (win[c][1] - win[c][0]); w.t1 = t; }
    }
  }
  for (let i = 0; i < L - 1; i++) {
    const e = LINES[i].t1 - LINES[i].t0;
    const exp = (LINES[i].wt / LINES.reduce((a, l) => a + l.wt, 0)) * (s1 - s0);
    devs.push(Math.abs(e / exp - 1));
  }
  const dv = devs.length ? devs.reduce((a, b) => a + b, 0) / devs.length : 0;
  const conf = idx ? Math.round(clamp(matched / Math.max(1, L - 1) * 100 - dv * 40, 0, 100)) : 0;
  TOTAL = Math.max(buf.duration, s1) + .3;
  SYNC = {
    ok: !!idx && conf >= 70, conf,
    msg: (idx ? `Voiceover locked: ${L} sentences matched to ${L - 1} real pauses (confidence ${conf}%).`
              : `WARNING: found ${cand.length} pauses for ${L} sentences. Timing is approximate: use the +/- nudges or re-record with clear pauses at sentence ends.`)
         + (conf < 70 && idx ? ' Low confidence: check the shot list.' : ''),
    pauses: gaps.length, speech: [s0, s1]
  };
}
function mapShots() {
  QA = []; let cw = 0;
  SHOTS.forEach(sh => { sh.w0 = cw; sh.n = Math.max(1, (sh.text || '').trim().split(/\s+/).filter(Boolean).length); cw += sh.n; });
  if (cw !== WORDS.length) QA.push(`Shot texts hold ${cw} words but the narration has ${WORDS.length}: shot timing is shifted. Every narration word must belong to exactly one shot, in order.`);
  SHOTS.forEach((sh, i) => {
    const a = WORDS[Math.min(sh.w0, WORDS.length - 1)], b = WORDS[Math.min(sh.w0 + sh.n - 1, WORDS.length - 1)];
    if (a && b && a.line !== b.line) QA.push(`Shot ${i + 1} spans two sentences: split it so every cut falls on a sentence start.`);
  });
}
function layoutShots() {
  const n = SHOTS.length;
  for (let i = 0; i < n; i++) {
    const sh = SHOTS[i];
    if (i === 0) { sh.t0 = 0; continue; }
    const p = SHOTS[i - 1], d = p.out && p.out.type !== 'cut' ? (p.out.d || .4) : 0;
    const ws = WORDS[Math.min(sh.w0, WORDS.length - 1)];
    let B = ws.t0 - (d ? d / 2 + .03 : .05);
    if (B < p.t0 + .7) { B = p.t0 + .7; QA.push(`Shot ${i} is shorter than 0.7 s: merge it with a neighbour.`); }
    sh.t0 = B; p.t1 = B;
  }
  SHOTS[n - 1].t1 = Math.max(TOTAL, SHOTS[n - 1].t0 + .6);
}
function atT(sh, v) {
  if (typeof v === 'number') return v;
  if (v === 'end') return Math.max(0, sh.t1 - sh.t0 - .3);
  if (v === 'mid') return (sh.t1 - sh.t0) / 2;
  const m = /^w(\d+)$/.exec(v || '');
  if (m && WORDS.length) {
    const wi = Math.min(sh.w0 + (+m[1]), sh.w0 + sh.n - 1, WORDS.length - 1);
    return Math.max(0, WORDS[wi].t0 - sh.t0 - .05);
  }
  return 0;
}
function resolveShot(sh) {
  const dur = Math.max(.2, sh.t1 - sh.t0);
  let kf = (sh.cam && sh.cam.length ? sh.cam : [{ k: 0, x: 540, y: 1000, z: 1.2 }, { k: 1, x: 540, y: 1000, z: 1.5 }])
    .map(k => Object.assign({}, k, { k: typeof k.k === 'number' ? k.k : clamp((atT(sh, k.k) + (k.dt || 0)) / dur), z: k.z * (sh._zs || 1) }));
  kf.sort((a, b) => a.k - b.k);
  if (kf[0].k > 0) kf.unshift(Object.assign({}, kf[0], { k: 0, ease: undefined }));
  if (kf[kf.length - 1].k < 1) kf.push(Object.assign({}, kf[kf.length - 1], { k: 1, ease: undefined }));
  if (kf.length < 2) kf.push(Object.assign({}, kf[0], { k: 1 }));
  sh._cam = kf;
  sh._fx = (sh.fx || []).map(f => Object.assign({}, f, { at: atT(sh, f.at) }));
  sh._sfx = (sh.sfx || []).map(f => ({ type: f.type, at: atT(sh, f.at) }));
  sh._shake = (sh.shake || []).map(s => ({ at: atT(sh, s.at), amp: s.amp || 18 }));
  for (const a of sh.actors || []) {
    const base = { at: 0, pose: a.pose || 'stand', expr: a.expr || 'neutral', look: a.look ?? .25, lookY: a.lookY || 0, held: a.held || null, worn: a.worn || null };
    const list = [base].concat((a.seq || []).map(e => Object.assign({}, e, { at: atT(sh, e.at) }))).sort((p, q) => p.at - q.at);
    let prev = null;
    a._ks = list.map(e => {
      const K = {
        at: e.at, pose: e.pose ?? prev?.pose ?? 'stand', expr: e.expr ?? prev?.expr ?? 'neutral',
        look: e.look ?? prev?.look ?? .25, lookY: e.lookY ?? prev?.lookY ?? 0,
        held: e.held !== undefined ? e.held : (prev ? prev.held : null),
        worn: e.worn !== undefined ? e.worn : (prev ? prev.worn : null)
      };
      if (!POSE[K.pose]) { QA.push(`Unknown pose "${K.pose}" (shot "${(sh.text || '').slice(0, 20)}")`); K.pose = 'stand'; }
      if (!EXPR[K.expr]) { QA.push(`Unknown expression "${K.expr}"`); K.expr = 'neutral'; }
      K.P = POSE[K.pose]; K.E = EXPR[K.expr]; K.pop = !!prev && prev.expr !== K.expr; prev = K; return K;
    });
  }
}
function autoFrame() {
  const log = [];
  SHOTS.forEach((sh, n) => {
    const f = sh.focus || 'body'; let steps = 0;
    const bad = () => {
      for (const k of [0, .5, 1]) {
        const c = camAt(sh, sh.t0 + k * (sh.t1 - sh.t0));
        const sx = v => W / 2 + (v - c.x) * c.z, sy = v => HH / 2 + (v - c.y) * c.z;
        for (const a of sh.actors || []) {
          if (a.main === false || a.dz) continue;
          const C = CAST[a.c], s = UNIT * (a.s || 1), x = tv(a.x, k), y = tv(a.y ?? GROUND, k);
          let l, t, r, b;
          if (f === 'face') {
            const h = [x, y - s * (C.H - C.R)];
            l = h[0] - s * C.R * 1.4; r = h[0] + s * C.R * 1.4; t = h[1] - s * C.R * 1.5; b = h[1] + s * C.R * 1.3;
          } else {
            l = x - .3 * C.H * s; r = x + .3 * C.H * s; t = y - C.H * s * 1.12;
            b = f === 'mid' ? y - C.H * s * .35 : y + .02 * C.H * s;
          }
          if (sx(l) < W * .05 || sx(r) > W * .95 || sy(t) < HH * .06 || sy(b) > HH * .82) return true;
        }
      }
      return false;
    };
    while (bad() && steps < 4) { sh._zs = (sh._zs || 1) * .93; resolveShot(sh); steps++; }
    if (bad()) log.push(`shot ${n + 1}: STILL too wide for the safe area. Put the actors about 300 px apart or use focus:'face'`);
    if (steps) log.push(`shot ${n + 1}: zoom reduced ${steps} step(s) to keep the actors in the safe area`);
  });
  return log;
}
function relayout() { mapShots(); layoutShots(); SHOTS.forEach(resolveShot); return autoFrame(); }

/* ===== 6. AUDIO ===== */
function noiseBuf(c, sec) {
  const b = c.createBuffer(1, Math.ceil(c.sampleRate * sec), c.sampleRate), d = b.getChannelData(0);
  let s = 12345;
  for (let i = 0; i < d.length; i++) { s = (s * 1664525 + 1013904223) >>> 0; d[i] = s / 2147483648 - 1; }
  return b;
}
function env(g, t, a, d, v) {
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d);
}
function tone(c, o, t, f0, f1, dur, v, type = 'sine') {
  const os = c.createOscillator(), g = c.createGain();
  os.type = type; os.frequency.setValueAtTime(f0, t); os.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  env(g, t, .005, dur, v); os.connect(g).connect(o); os.start(t); os.stop(t + dur + .05);
}
function burst(c, o, t, dur, f0, f1, v, type = 'bandpass', q = 1) {
  const s = c.createBufferSource(); s.buffer = noiseBuf(c, dur + .1);
  const f = c.createBiquadFilter(); f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = c.createGain(); env(g, t, dur * .3, dur * .7, v);
  s.connect(f).connect(g).connect(o); s.start(t);
}
const SFX = {
  whoosh: (c, o, t) => burst(c, o, Math.max(0, t - .12), .3, 300, 3500, .9, 'bandpass', .8),
  pop:    (c, o, t) => tone(c, o, t, 520, 900, .09, .6),
  boing:  (c, o, t) => tone(c, o, t, 200, 520, .28, .6, 'triangle'),
  thud:   (c, o, t) => { tone(c, o, t, 140, 40, .25, 1); burst(c, o, t, .12, 900, 200, .3, 'lowpass'); },
  ding:   (c, o, t) => { tone(c, o, t, 1320, 1320, .7, .5); tone(c, o, t, 1980, 1980, .5, .2); },
  crash:  (c, o, t) => { burst(c, o, t, .5, 3000, 200, 1, 'lowpass'); tone(c, o, t, 110, 35, .4, .8); },
  sting:  (c, o, t) => { tone(c, o, t, 880, 880, .5, .4, 'square'); tone(c, o, t, 660, 660, .5, .4, 'square'); },
  scratch:(c, o, t) => burst(c, o, t, .35, 2500, 900, .7, 'bandpass', 4),
  squeak: (c, o, t) => tone(c, o, t, 900, 1500, .12, .4, 'triangle'),
  sizzle: (c, o, t) => burst(c, o, t, .6, 6000, 5000, .4, 'highpass'),
  coins:  (c, o, t) => { for (let i = 0; i < 5; i++) tone(c, o, t + i * .06, 2200 + i * 180, 2200 + i * 180, .18, .25); },
  buzz:   (c, o, t) => tone(c, o, t, 180, 170, .6, .25, 'sawtooth')
};
const FXSFX = { mark: 'pop', label: 'pop', burst: 'thud', stamp: 'thud', coins: 'coins', confetti: 'ding', flash: 'whoosh', ring: 'pop', physics: 'thud' };

function musicBed(c, o, dur, stopAt) {
  const bpm = 100, beat = 60 / bpm, roots = [130.8, 98, 110, 87.3], pent = [523, 587, 659, 784, 880];
  let n = 0;
  for (let t = 0; t < Math.min(dur, stopAt); t += beat / 2, n++) {
    const bar = Math.floor(n / 8) % 4, step = n % 8;
    if (step % 4 === 0) tone(c, o, t, 120, 45, .22, .9);
    if (step % 2 === 1) burst(c, o, t, .05, 9000, 9000, .25, 'highpass');
    if (step % 2 === 0) tone(c, o, t, roots[bar], roots[bar], beat * .9, .5, 'triangle');
    if (step % 2 === 1 || step === 4) tone(c, o, t, pent[(n * 3 + bar) % 5], pent[(n * 3 + bar) % 5], .35, .22);
  }
}
async function renderStem(dur, fn) {
  const c = new OfflineAudioContext(2, Math.ceil(dur * 48000), 48000), m = c.createGain();
  m.connect(c.destination); fn(c, m); return c.startRendering();
}
function gatedRms(b, floor = .02) {
  let s = 0, n = 0, pk = 0;
  for (let ch = 0; ch < b.numberOfChannels; ch++) {
    const d = b.getChannelData(ch);
    for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); pk = Math.max(pk, v); if (v > floor) { s += v * v; n++; } }
  }
  return { rms: n ? Math.sqrt(s / n) : 1e-6, peak: pk || 1e-6 };
}
function buildCues() {
  const q = [];
  SHOTS.forEach(s => {
    if (s.out && s.out.type !== 'cut' && s !== SHOTS[SHOTS.length - 1]) q.push({ t: s.t1, type: s.out.type === 'flash' ? 'crash' : 'whoosh' });
    (s._fx || []).forEach(f => { if (FXSFX[f.type]) q.push({ t: s.t0 + f.at, type: FXSFX[f.type] }); });
    (s._sfx || []).forEach(x => q.push({ t: s.t0 + x.at, type: x.type }));
  });
  return q;
}
async function mixAudio(voice, dur, cues, musicStop) {
  const v = gatedRms(voice);
  const music = await renderStem(dur, (c, o) => { if (typeof MUSIC === 'undefined' || MUSIC) musicBed(c, o, dur, musicStop); });
  const sfx = await renderStem(dur, (c, o) => cues.forEach(q => SFX[q.type] && SFX[q.type](c, o, Math.max(0, q.t))));
  const mOn = typeof MUSIC === 'undefined' || MUSIC;
  const gm = mOn ? .5 * v.rms / gatedRms(music).rms : 0;
  const gs = Math.min(.5 * v.peak / gatedRms(sfx).peak, gm * 2);
  const c = new OfflineAudioContext(2, Math.ceil(dur * 48000), 48000);
  for (const [b, g] of [[voice, 1], [music, gm], [sfx, gs]]) {
    const s = c.createBufferSource(), gn = c.createGain();
    s.buffer = b; gn.gain.value = g; s.connect(gn).connect(c.destination); s.start(0);
  }
  const out = await c.startRendering(), pk = gatedRms(out).peak;
  if (pk > .95) { const k = .95 / pk; for (let ch = 0; ch < 2; ch++) { const d = out.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] *= k; } }
  return out;
}

/* ===== 7. TOOL ===== */
const $ = id => document.getElementById(id);
let cv, ctx;
let VOICE = null, MIX = null, dirty = false, playing = false, tpos = 0, ac = null, src = null;
let t0ac = 0, base = 0, wall0 = 0, cancelled = false, pendingExport = null, busyNow = false;
const AC = () => ac || (ac = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 48000 }));
const slug = () => String(TITLE).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 60) || 'video';

function say(m, cls = '') { const e = $('msg'); e.textContent = m; e.className = cls; }
function chip(id, txt, cls) { const e = $(id); e.textContent = txt; e.className = 'chip ' + cls; }
window.addEventListener('error', e => say('Error: ' + e.message, 'bad'));
window.addEventListener('unhandledrejection', e => say('Error: ' + ((e.reason && e.reason.message) || e.reason), 'bad'));

function draw(t) {
  renderFrame(t, cv, ctx, isFast(t));
  const i = Math.max(0, SHOTS.findIndex(s => t >= s.t0 && t < s.t1)), cp = $('cap');
  cp.style.display = $('capT').checked ? 'block' : 'none';
  if ($('capT').checked) cp.textContent = '#' + (i + 1) + '  ' + (SHOTS[i]?.text || '');
  $('scrub').value = TOTAL ? t / TOTAL * 1000 : 0;
  $('tl').textContent = t.toFixed(1) + ' / ' + TOTAL.toFixed(1);
  document.querySelectorAll('.shot').forEach((e, k) => e.classList.toggle('on', k === i));
}
async function remix() { if (!VOICE) return; MIX = await mixAudio(VOICE, TOTAL, buildCues(), SHOTS[SHOTS.length - 1].t0); dirty = false; }
async function play() {
  if (playing) return;
  const a = AC(); await a.resume();
  if (VOICE && (dirty || !MIX)) await remix();
  if (tpos >= TOTAL - .05) tpos = 0;
  playing = true; $('bPlay').innerHTML = '&#10074;&#10074; Pause';
  if (MIX) { src = a.createBufferSource(); src.buffer = MIX; src.connect(a.destination); t0ac = a.currentTime + .02; base = tpos; src.start(t0ac, tpos); }
  else wall0 = performance.now() / 1000 - tpos;
  requestAnimationFrame(loop);
}
function pause() { playing = false; $('bPlay').innerHTML = '&#9654; Play'; try { src && src.stop(); } catch (e) {} src = null; }
function loop() {
  if (!playing) return;
  tpos = MIX && src ? Math.max(0, base + (ac.currentTime - t0ac)) : performance.now() / 1000 - wall0;
  if (tpos >= TOTAL) { pause(); tpos = TOTAL; draw(TOTAL - .001); return; }
  draw(tpos); requestAnimationFrame(loop);
}
function list() {
  const L = $('list'); L.innerHTML = '';
  SHOTS.forEach((s, i) => {
    const d = document.createElement('div'); d.className = 'shot';
    d.innerHTML = `<b>${i + 1}</b><span>${s.t0.toFixed(1)}s &nbsp;${(s.text || '').slice(0, 44)}</span>`;
    if (i > 0) for (const dt of [-.1, .1]) {
      const b = document.createElement('button'); b.textContent = (dt > 0 ? '+' : '\u2212') + '0.1';
      b.onclick = e => {
        e.stopPropagation();
        const n = Math.min(SHOTS[i].t1 - .5, Math.max(SHOTS[i - 1].t0 + .5, SHOTS[i].t0 + dt));
        SHOTS[i].t0 = SHOTS[i - 1].t1 = n; SHOTS.forEach(resolveShot); dirty = true; list(); draw(tpos);
      };
      d.appendChild(b);
    }
    d.onclick = () => { pause(); tpos = s.t0 + .05; draw(tpos); };
    L.appendChild(d);
  });
}
function proQA() {
  const out = [];
  try {
    const missing = Object.keys(SCENES).filter(k => !SCENES[k].light);
    if (missing.length) out.push('PRO: no light object in scene(s) ' + missing.join(', ') + ' \u2014 add one so each location is lit.');
    const hot = Object.keys(SCENES).filter(k => { const L = SCENES[k].light; return L && num(L.intensity, .85) > 1.0; });
    if (hot.length) out.push('PRO: intensity above 1.0 in ' + hot.join(', ') + ' \u2014 characters will wash out.');
    let np = 0, bad = 0;
    SHOTS.forEach(s => (s.fx || []).forEach(f => {
      if (f.type !== 'physics') return;
      np++;
      if (f.kind && !PK[f.kind]) bad++;
      if (num(f.n, 40) > PRO.maxParticles) bad++;
    }));
    out.push('PRO: ' + np + ' physics effect(s)' + (bad ? ' \u2014 ' + bad + ' with an unknown kind or n above ' + PRO.maxParticles : '') + '.');
  } catch (e) {}
  const on = ['shadows', 'ao', 'dof', 'grade', 'grain', 'physics', 'rim'].filter(k => PRO[k]);
  out.push('PRO active: ' + (on.join(', ') || 'none') + (PRO.bloomAmt > .5 ? ', bloom ' + PRO.bloomAmt : '') + '.');
  return out;
}
function report(log) {
  $('qa').textContent = [SYNC.msg, ...QA, ...(log || []), ...proQA(),
    `${SHOTS.length} shots, ${WORDS.length} words, ${LINES.length} sentences, ${TOTAL.toFixed(1)} s`].join('\n');
  chip('cSync', SYNC.ok ? `Sync: locked ${SYNC.conf}%` : (VOICE ? 'Sync: CHECK' : 'Sync: estimated'), SYNC.ok ? 'ok' : (VOICE ? 'warn' : ''));
  proChip();
}
function proChip() {
  const el = $('cPro'); if (!el) return;
  const n = ['shadows', 'dof', 'grade', 'grain', 'physics'].filter(k => PRO[k]).length;
  el.textContent = 'PRO: ' + n + '/5 passes'; el.className = 'chip ' + (n ? 'ok' : 'warn');
}
async function loadVoice(file) {
  try {
    pause(); say('Decoding the voiceover...');
    const buf = await AC().decodeAudioData(await file.arrayBuffer());
    VOICE = buf; alignAll(buf);
    const log = relayout();
    chip('cAudio', `Voiceover: ${file.name.slice(0, 26)} (${buf.duration.toFixed(1)} s)`, 'ok');
    report(log); say(SYNC.msg + ' Mixing music and sound effects...', SYNC.ok ? 'ok' : 'warn');
    await remix(); list(); tpos = 0; draw(0); syncPanel();
    say(SYNC.msg + ' Ready: press Play to check, then Export MP4.', SYNC.ok ? 'ok' : 'warn');
    if (pendingExport !== null) { const l = pendingExport; pendingExport = null; exportMp4(l); }
  } catch (e) { say('Could not read the voiceover: ' + (e.message || e), 'bad'); }
}
function dl(b, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 8000);
}
function busy(on) { busyNow = on; $('prog').hidden = !on; $('bCancel').hidden = !on; $('bExp').disabled = $('bTest').disabled = on; }
function prog(p, t) { $('bar').style.width = (p * 100) + '%'; $('ptxt').textContent = t; }
function wavBlob(b) {
  const n = b.length, v = new DataView(new ArrayBuffer(44 + n * 4));
  const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); v.setUint16(22, 2, true); v.setUint32(24, b.sampleRate, true);
  v.setUint32(28, b.sampleRate * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true);
  w(36, 'data'); v.setUint32(40, n * 4, true);
  const L = b.getChannelData(0), R = b.numberOfChannels > 1 ? b.getChannelData(1) : L;
  let o = 44;
  for (let i = 0; i < n; i++) for (const d of [L, R]) { const s = Math.max(-1, Math.min(1, d[i])); v.setInt16(o, s < 0 ? s * 32768 : s * 32767, true); o += 2; }
  return new Blob([v.buffer], { type: 'audio/wav' });
}
async function exportMp4(limit) {
  if (!VOICE) { pendingExport = limit || 0; say('Choose your voiceover MP3: the export starts by itself as soon as it is loaded.', 'warn'); $('fv').click(); return; }
  if (typeof VideoEncoder === 'undefined' || typeof AudioEncoder === 'undefined' || typeof Mp4Muxer === 'undefined') return recordRealtime(limit);
  pause(); busy(true); cancelled = false;
  let ve, ae;
  try {
    if (dirty || !MIX) await remix();
    const dur = limit ? Math.min(limit, TOTAL) : TOTAL, N = Math.round(dur * FPS);
    let vc = null;
    for (const [codec, name] of [['avc1.640033', 'avc'], ['avc1.64002A', 'avc'], ['avc1.4d002A', 'avc'], ['vp09.00.40.08', 'vp9']]) {
      try { const r = await VideoEncoder.isConfigSupported({ codec, width: W, height: HH, bitrate: 8e6, framerate: FPS }); if (r && r.supported) { vc = [codec, name]; break; } } catch (e) {}
    }
    let aud = null;
    for (const [codec, name] of [['mp4a.40.2', 'aac'], ['opus', 'opus']]) {
      try { const r = await AudioEncoder.isConfigSupported({ codec, numberOfChannels: 2, sampleRate: 48000, bitrate: 192000 }); if (r && r.supported) { aud = [codec, name]; break; } } catch (e) {}
    }
    if (!vc || !aud) { busy(false); return recordRealtime(limit); }
    chip('cCodec', `Export: ${vc[1].toUpperCase()} + ${aud[1].toUpperCase()}`, 'ok');
    const muxer = new Mp4Muxer.Muxer({
      target: new Mp4Muxer.ArrayBufferTarget(),
      video: { codec: vc[1], width: W, height: HH, frameRate: FPS },
      audio: { codec: aud[1], numberOfChannels: 2, sampleRate: 48000 },
      fastStart: 'in-memory', firstTimestampBehavior: 'offset'
    });
    let err = null, nV = 0, nA = 0;
    ve = new VideoEncoder({ output: (c, m) => { nV++; muxer.addVideoChunk(c, m); }, error: e => err = e });
    ae = new AudioEncoder({ output: (c, m) => { nA++; muxer.addAudioChunk(c, m); }, error: e => err = e });
    ve.configure({ codec: vc[0], width: W, height: HH, bitrate: 8e6, framerate: FPS });
    ae.configure({ codec: aud[0], numberOfChannels: 2, sampleRate: 48000, bitrate: 192000 });
    const Lc = MIX.getChannelData(0), Rc = MIX.getChannelData(1);
    const total = Math.min(MIX.length, Math.round(dur * 48000));
    let ap = 0;
    const pushAudio = upTo => {
      const end = Math.min(total, Math.round(upTo * 48000));
      while (ap < end) {
        const n = Math.min(2048, end - ap), d = new Float32Array(n * 2);
        d.set(Lc.subarray(ap, ap + n), 0); d.set(Rc.subarray(ap, ap + n), n);
        const ad = new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(ap / 48000 * 1e6), data: d });
        ae.encode(ad); ad.close(); ap += n;
      }
    };
    for (let i = 0; i < N && !cancelled && !err; i++) {
      const t = i / FPS;
      renderFrame(t, cv, ctx, isFast(t));
      const vf = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
      ve.encode(vf, { keyFrame: i % 60 === 0 }); vf.close(); pushAudio((i + 3) / FPS);
      while (ve.encodeQueueSize > 6 || ae.encodeQueueSize > 40) await new Promise(r => setTimeout(r, 3));
      if (i % 5 === 0) { prog(i / N, `Rendering frame ${i + 1} / ${N} (video + audio together)`); await new Promise(r => setTimeout(r)); }
    }
    if (cancelled) { try { ve.close(); ae.close(); } catch (e) {} say('Export cancelled.', 'warn'); return; }
    if (err) throw err;
    pushAudio(dur); await ve.flush(); await ae.flush(); muxer.finalize();
    if (err) throw err;
    if (!nA || !nV) throw new Error(`The file has no ${nA ? 'video' : 'audio'} track. It was NOT saved. Use "Audio only (WAV)" and add it in your editor, or try desktop Chrome or Edge.`);
    const buf = muxer.target.buffer;
    dl(new Blob([buf], { type: 'video/mp4' }), limit ? 'test_5s.mp4' : slug() + '.mp4');
    prog(1, 'Done');
    say(`Done: ${limit ? 'test_5s' : slug()}.mp4 (${(buf.byteLength / 1048576).toFixed(1)} MB, ${dur.toFixed(1)} s). Audio track verified: ${nA} ${aud[1].toUpperCase()} packets muxed with ${nV} video frames. The voiceover is already inside the video.`, 'ok');
  } catch (e) { say('Export failed: ' + (e.message || e), 'bad'); }
  finally { busy(false); draw(tpos); }
}
async function recordRealtime(limit) {
  busy(true); cancelled = false;
  try {
    pause(); const a = AC(); await a.resume();
    if (dirty || !MIX) await remix();
    const dur = limit ? Math.min(limit, TOTAL) : TOTAL;
    const dest = a.createMediaStreamDestination(), s = a.createBufferSource();
    s.buffer = MIX; s.connect(dest);
    const st = cv.captureStream(FPS);
    dest.stream.getAudioTracks().forEach(t => st.addTrack(t));
    const mt = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m));
    const rec = new MediaRecorder(st, { mimeType: mt, videoBitsPerSecond: 12e6 }), ch = [];
    rec.ondataavailable = e => e.data.size && ch.push(e.data);
    const done = new Promise(r => rec.onstop = r);
    say('This browser cannot write MP4 directly, so the tool is recording in real time (WebM with audio). Keep this tab open and visible.', 'warn');
    rec.start(250);
    const T = a.currentTime + .05; s.start(T);
    await new Promise(res => {
      const tick = () => {
        const t = Math.max(0, a.currentTime - T);
        if (t >= dur || cancelled) { res(); return; }
        renderFrame(t, cv, ctx, isFast(t)); prog(t / dur, 'Recording ' + t.toFixed(1) + ' / ' + dur.toFixed(1) + ' s');
        requestAnimationFrame(tick);
      };
      tick();
    });
    try { s.stop(); } catch (e) {}
    rec.stop(); await done;
    if (!cancelled) { dl(new Blob(ch, { type: 'video/webm' }), slug() + '.webm'); say('Saved ' + slug() + '.webm with audio. Convert to MP4 in any editor if needed.', 'ok'); }
  } catch (e) { say('Recording failed: ' + (e.message || e), 'bad'); }
  finally { busy(false); draw(tpos); }
}
function sheet(kind) {
  pause(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#f3f0ea'; ctx.fillRect(0, 0, W, HH); ctx.font = '22px system-ui';
  if (kind === 'expr') {
    Object.keys(EXPR).forEach((n, i) => {
      const row = Math.floor(i / 2), col = (i % 2) * 2;
      for (const [k, c] of [['TALL', col], ['SHORT', col + 1]]) {
        const x = c * 270, y = row * 160, C = CAST[k], s = .5;
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, 270, 160); ctx.clip();
        drawChar(ctx, k, charState(k, POSE.stand, EXPR[n], .5, { look: .5, worn: LOCKED_WORN[k] }), x + 135, y + 82 + s * (C.H - C.R), s, 1);
        ctx.restore();
      }
      ctx.fillStyle = '#444'; ctx.fillText(n, col * 270 + 8, row * 160 + 24);
    });
    $('qa').textContent = 'Expression sheet: TALL and SHORT, every expression.';
  } else {
    Object.keys(POSE).forEach((n, i) => {
      const x = (i % 4) * 270, y = Math.floor(i / 4) * 320;
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, 270, 320); ctx.clip();
      let px = x + 80;
      for (const k of ['TALL', 'SHORT']) { drawChar(ctx, k, charState(k, POSE[n], EXPR.neutral, .5, { look: .5 }), px, y + 290, .25, 1); px += 110; }
      ctx.restore(); ctx.fillStyle = '#444'; ctx.fillText(n, x + 8, y + 26);
    });
    $('qa').textContent = 'Pose sheet: both characters in every pose.';
  }
}
function loadMuxer() {
  if (typeof Mp4Muxer !== 'undefined') return;
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.min.js';
  document.head.appendChild(s);
}

/* ---- live PRO GRADE panel ---- */
const SLIDERS = [
  ['x',          'Light X',    0,    1080, 1,     () => num(CURLIGHT.x, 220),          v => PRO.master.x = v],
  ['y',          'Light Y',    -200, 1600, 1,     () => num(CURLIGHT.y, 260),          v => PRO.master.y = v],
  ['inten',      'Intensity',  .2,   1.2,  .01,   () => num(CURLIGHT.intensity, .85),  v => PRO.master.intensity = v],
  ['shadowAmt',  'Shadow',     0,    .5,   .01,   () => PRO.shadowAmt,                 v => PRO.shadowAmt = v],
  ['shadowLen',  'Shadow len', 0,    1.5,  .01,   () => PRO.shadowLen,                 v => PRO.shadowLen = v],
  ['dofBlur',    'DOF blur',   0,    6,    .1,    () => PRO.dofBlur,                   v => PRO.dofBlur = v],
  ['dofFar',     'DOF far',    300,  2600, 10,    () => PRO.dofFar,                    v => PRO.dofFar = v],
  ['gradeAmt',   'Grade',      0,    1,    .01,   () => PRO.gradeAmt,                  v => PRO.gradeAmt = v],
  ['grainAmt',   'Grain',      0,    .12,  .005,  () => PRO.grainAmt,                  v => PRO.grainAmt = v],
  ['bloomAmt',   'Bloom',      0,    30,   1,     () => PRO.bloomAmt,                  v => PRO.bloomAmt = v],
  ['particleMul','Particles',  .25,  2,    .05,   () => PRO.particleMul,               v => PRO.particleMul = v]
];
const TOGGLES = [['shadows', 'Shadows'], ['ao', 'Contact AO'], ['dof', 'Depth of field'], ['grade', 'Grade'], ['grain', 'Grain'], ['physics', 'Physics'], ['rim', 'Rim light']];
const LOOKS = [
  { name: 'Warm day',   master: { x: 200, y: 240, color: '#fff4dc', ambient: '#2b2d31', intensity: .88 }, shadowAmt: .22, shadowLen: .55, gradeAmt: .55, grainAmt: .045, dofBlur: 3,   bloomAmt: 0 },
  { name: 'Sunset',     master: { x: 880, y: 700, color: '#ffb27a', ambient: '#3a2418', intensity: .82 }, shadowAmt: .30, shadowLen: 1.15, gradeAmt: .70, grainAmt: .055, dofBlur: 3.4, bloomAmt: 10 },
  { name: 'Cold night', master: { x: 300, y: 180, color: '#8fb6ff', ambient: '#101833', intensity: .68 }, shadowAmt: .26, shadowLen: .70, gradeAmt: .78, grainAmt: .070, dofBlur: 2.6, bloomAmt: 16 },
  { name: 'Studio',     master: { x: 540, y: 200, color: '#ffffff', ambient: '#2b2d31', intensity: .95 }, shadowAmt: .16, shadowLen: .30, gradeAmt: .32, grainAmt: .025, dofBlur: 1.8, bloomAmt: 0 },
  { name: 'Storm',      master: { x: 760, y: 320, color: '#cfe0ff', ambient: '#1b2340', intensity: .74 }, shadowAmt: .34, shadowLen: .95, gradeAmt: .82, grainAmt: .085, dofBlur: 4.2, bloomAmt: 6 }
];
function fmtNum(v) { return (Math.abs(v) < 1 && v !== 0) ? v.toFixed(3).replace(/0+$/, '').replace(/\.$/, '') : (v % 1 ? v.toFixed(2) : String(Math.round(v))); }
function toHex(c) {
  if (typeof c === 'string' && c.charAt(0) === '#') return c.length === 4 ? '#' + c.slice(1).replace(/./g, '$&$&') : c.slice(0, 7);
  const m = /rgba?\(([^)]+)\)/.exec(String(c)); if (!m) return '#ffffff';
  const p = m[1].split(',').map(Number);
  return '#' + [0, 1, 2].map(i => ('0' + (Math.round(p[i]) || 0).toString(16)).slice(-2)).join('');
}
function proSay(m) { const e = $('proMsg'); if (e) { e.textContent = m; clearTimeout(proSay._t); proSay._t = setTimeout(() => e.textContent = '', 2200); } }
function syncPanel() {
  SLIDERS.forEach(s => {
    const el = $('p_' + s[0]), out = $('o_' + s[0]); if (!el) return;
    const v = s[5](); el.value = v; if (out) out.textContent = fmtNum(v);
  });
  const kc = $('p_key'), acs = $('p_amb');
  if (kc) kc.value = toHex(CURLIGHT.color || '#fff4dc');
  if (acs) acs.value = toHex(CURLIGHT.ambient || '#2b2d31');
  TOGGLES.forEach(t => {
    const b = $('t_' + t[0]);
    if (b) { b.className = PRO[t[0]] ? 'on' : 'off'; b.textContent = (PRO[t[0]] ? '\u2713 ' : '\u2715 ') + t[1]; }
  });
  proChip();
}
function buildPanel() {
  if ($('proCard')) return;
  const panel = $('panel'); if (!panel) return;
  const card = document.createElement('div'); card.className = 'card'; card.id = 'proCard';
  let h = '<h3>Pro grade &middot; live</h3>';
  SLIDERS.forEach(s => {
    h += '<div class="prow"><label for="p_' + s[0] + '">' + s[1] + '</label>' +
         '<input type="range" id="p_' + s[0] + '" min="' + s[2] + '" max="' + s[3] + '" step="' + s[4] + '">' +
         '<output id="o_' + s[0] + '"></output></div>';
  });
  h += '<div class="prow"><label>Key light</label><input type="color" id="p_key">' +
       '<label style="width:auto;margin-left:8px">Ambient</label><input type="color" id="p_amb"></div>';
  h += '<div id="proToggles"></div>';
  h += '<div class="row"><button id="p_reset">Reset</button><button id="p_rand">Randomize look</button>' +
       '<button id="p_copy">Copy look JSON</button></div><div id="proMsg"></div>';
  card.innerHTML = h;
  const listCard = $('list') ? $('list').closest('.card') : null;
  if (listCard && listCard.parentNode === panel) panel.insertBefore(card, listCard); else panel.appendChild(card);
  const tg = $('proToggles');
  TOGGLES.forEach(t => {
    const b = document.createElement('button'); b.id = 't_' + t[0];
    b.onclick = () => { PRO[t[0]] = !PRO[t[0]]; syncPanel(); draw(tpos); proSay(t[1] + (PRO[t[0]] ? ' on' : ' off')); };
    tg.appendChild(b);
  });
  SLIDERS.forEach(s => {
    const el = $('p_' + s[0]);
    el.addEventListener('input', () => {
      const v = parseFloat(el.value); s[6](v);
      const out = $('o_' + s[0]); if (out) out.textContent = fmtNum(v);
      CURLIGHT = lightOf(shotAt(tpos)); proChip(); draw(tpos);
    });
  });
  $('p_key').addEventListener('input', e => { PRO.master.color = e.target.value; CURLIGHT = lightOf(shotAt(tpos)); draw(tpos); });
  $('p_amb').addEventListener('input', e => { PRO.master.ambient = e.target.value; CURLIGHT = lightOf(shotAt(tpos)); draw(tpos); });
  $('p_reset').onclick = () => {
    Object.keys(PRO_DEFAULTS).forEach(k => PRO[k] = PRO_DEFAULTS[k]);
    PRO.master = {}; CURLIGHT = lightOf(shotAt(tpos)); syncPanel(); draw(tpos); proSay('Reset to the story lights.');
  };
  $('p_rand').onclick = () => {
    PRO.seed++;
    const L = LOOKS[Math.floor(rnd(PRO.seed * 4.7) * LOOKS.length) % LOOKS.length];
    PRO.master = Object.assign({}, L.master);
    ['shadowAmt', 'shadowLen', 'gradeAmt', 'grainAmt', 'dofBlur', 'bloomAmt'].forEach(k => PRO[k] = L[k]);
    CURLIGHT = lightOf(shotAt(tpos)); syncPanel(); draw(tpos); proSay('Look: ' + L.name);
  };
  $('p_copy').onclick = () => {
    const look = { light: PRO.master };
    ['shadows', 'ao', 'dof', 'grade', 'grain', 'physics', 'rim', 'shadowAmt', 'shadowLen', 'dofBlur', 'dofFar', 'gradeAmt', 'grainAmt', 'bloomAmt', 'particleMul'].forEach(k => look[k] = PRO[k]);
    const t = JSON.stringify(look, null, 2);
    const done = () => proSay('Look JSON copied.');
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { proSay('Copy blocked \u2014 select the JSON manually.'); }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fallback); else fallback();
  };
  syncPanel();
}

function boot() {
  try {
    if (typeof PRO_OFF !== 'undefined' && PRO_OFF) {
      PRO.shadows = PRO.ao = PRO.dof = PRO.grade = PRO.grain = PRO.physics = PRO.rim = false; PRO.bloomAmt = 0;
    }
  } catch (e) {}
  document.head.insertAdjacentHTML('beforeend', '<style>' + SHELL_CSS + '</style>');
  document.body.insertAdjacentHTML('afterbegin', SHELL_HTML);
  cv = $('cv'); ctx = cv.getContext('2d');
  loadMuxer();
  $('ttl').textContent = TITLE; document.title = TITLE;
  buildWords(); estimateTimeline();
  const log = relayout();
  CURLIGHT = lightOf(shotAt(0));
  report(log); list(); draw(0); buildPanel();
  $('bPlay').onclick = () => playing ? pause() : play();
  $('scrub').oninput = () => { pause(); tpos = $('scrub').value / 1000 * TOTAL; draw(tpos); };
  $('capT').onchange = () => draw(tpos);
  $('fv').onchange = e => { const f = e.target.files[0]; if (f) loadVoice(f); e.target.value = ''; };
  const dz = $('drop');
  ['dragenter', 'dragover'].forEach(n => document.addEventListener(n, e => { e.preventDefault(); dz.classList.add('hot'); }));
  ['dragleave', 'drop'].forEach(n => document.addEventListener(n, e => { e.preventDefault(); dz.classList.remove('hot'); }));
  document.addEventListener('drop', e => { const f = e.dataTransfer && e.dataTransfer.files[0]; if (f) loadVoice(f); });
  $('bSheet').onclick = () => sheet('expr');
  $('bPose').onclick = () => sheet('pose');
  $('bThumb').onclick = () => { pause(); draw(SHOTS[0].t0 + .9); cv.toBlob(b => dl(b, slug() + '_thumbnail.png')); };
  $('bExp').onclick = () => exportMp4(0);
  $('bTest').onclick = () => exportMp4(5);
  $('bCancel').onclick = () => cancelled = true;
  $('bWav').onclick = async () => {
    if (!VOICE) { say('Load the voiceover first.', 'warn'); return; }
    if (dirty || !MIX) await remix();
    dl(wavBlob(MIX), slug() + '_audio_mix.wav');
  };
  document.addEventListener('keydown', e => { if (e.code === 'Space' && e.target === document.body) { e.preventDefault(); playing ? pause() : play(); } });
  if (typeof VideoEncoder === 'undefined') chip('cCodec', 'Export: real-time fallback', 'warn');
  if (typeof VOICE_B64 !== 'undefined') {
    const bin = atob(VOICE_B64), u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    loadVoice(new File([u], 'voiceover.mp3', { type: 'audio/mpeg' }));
  }
}