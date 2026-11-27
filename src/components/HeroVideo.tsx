import { useEffect, useRef } from 'react';

/*  RAPHA – continuous looping canvas animation
    5 acts, each 7 seconds, total 35 s loop
    Act 1 · Person booking on phone       0–7 s
    Act 2 · Car driving on road           7–14 s
    Act 3 · Patient arrives at hospital   14–21 s
    Act 4 · Doctor consulting patient     21–28 s
    Act 5 · Appointment complete / happy  28–35 s
*/

const ACT   = 7000;   // ms per act
const TOTAL = 35000;  // ms full loop

/* ── easing ── */
const easeOut  = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
const easeInOut= (t: number) => { t = Math.min(Math.max(t, 0), 1); return t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2; }
const lerp     = (a: number, b: number, t: number) => a + (b-a)*t;
const clamp    = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/* ── rounded rect path helper ── */
function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  r = Math.min(r, w/2, h/2);
  ctx.beginPath();
  ctx.moveTo(x+r, y);
  ctx.arcTo(x+w, y, x+w, y+h, r);
  ctx.arcTo(x+w, y+h, x, y+h, r);
  ctx.arcTo(x, y+h, x, y, r);
  ctx.arcTo(x, y, x+w, y, r);
  ctx.closePath();
}

/* ── shadow helper ── */
function shadow(ctx: CanvasRenderingContext2D, blur: number, color: string) {
  ctx.shadowBlur = blur; ctx.shadowColor = color;
}
function noShadow(ctx: CanvasRenderingContext2D) {
  ctx.shadowBlur = 0; ctx.shadowColor = 'transparent';
}

/* ════════════════════════════════════════════════════════
   ACT 1 — BOOKING: person sitting, using phone
════════════════════════════════════════════════════════ */
function drawAct1(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  // ── background gradient ──
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#e0f7f4'); bg.addColorStop(0.5, '#f0f9ff'); bg.addColorStop(1, '#eef2ff');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // soft blobs
  const b1 = ctx.createRadialGradient(W*.15, H*.2, 0, W*.15, H*.2, W*.3);
  b1.addColorStop(0, 'rgba(20,184,166,0.18)'); b1.addColorStop(1, 'transparent');
  ctx.fillStyle = b1; ctx.fillRect(0, 0, W, H);
  const b2 = ctx.createRadialGradient(W*.85, H*.7, 0, W*.85, H*.7, W*.25);
  b2.addColorStop(0, 'rgba(99,102,241,0.12)'); b2.addColorStop(1, 'transparent');
  ctx.fillStyle = b2; ctx.fillRect(0, 0, W, H);

  // ── floor line ──
  ctx.fillStyle = '#c7d9e8'; ctx.fillRect(0, H*.82, W, 3);
  const floor = ctx.createLinearGradient(0, H*.82, 0, H);
  floor.addColorStop(0, '#dde9f3'); floor.addColorStop(1, '#cdd8e8');
  ctx.fillStyle = floor; ctx.fillRect(0, H*.82, W, H*.18);

  // ── sofa ──
  const sx = W*.38, sy = H*.68, sw = W*.3, sh = H*.14;
  shadow(ctx, 20, 'rgba(0,0,0,0.15)');
  rr(ctx, sx-sw*.05, sy+sh*.5, sw*1.1, sh*.55, 10);
  ctx.fillStyle = '#475569'; ctx.fill();
  rr(ctx, sx, sy, sw, sh, 14);
  ctx.fillStyle = '#64748b'; ctx.fill();
  rr(ctx, sx-sw*.06, sy+sh*.1, sw*.12, sh*.7, 8);
  ctx.fillStyle = '#475569'; ctx.fill();
  rr(ctx, sx+sw*.94, sy+sh*.1, sw*.12, sh*.7, 8);
  ctx.fillStyle = '#475569'; ctx.fill();
  noShadow(ctx);

  // ── person body ──
  const px = W*.5, py = H*.58;
  // legs
  ctx.fillStyle = '#1e40af';
  rr(ctx, px-28, py+40, 24, 55, 8); ctx.fill();
  rr(ctx, px+4,  py+40, 24, 55, 8); ctx.fill();
  // shoes
  ctx.fillStyle = '#0f172a';
  rr(ctx, px-32, py+88, 32, 12, 6); ctx.fill();
  rr(ctx, px,    py+88, 32, 12, 6); ctx.fill();
  // body/shirt
  shadow(ctx, 8, 'rgba(0,0,0,0.1)');
  rr(ctx, px-32, py, 64, 48, 12);
  ctx.fillStyle = '#0ea5e9'; ctx.fill();
  noShadow(ctx);
  // collar
  rr(ctx, px-10, py, 20, 10, 4);
  ctx.fillStyle = '#38bdf8'; ctx.fill();
  // neck
  ctx.fillStyle = '#fcd9b6';
  rr(ctx, px-10, py-18, 20, 20, 6); ctx.fill();
  // head
  shadow(ctx, 6, 'rgba(0,0,0,0.1)');
  ctx.beginPath(); ctx.arc(px, py-38, 30, 0, Math.PI*2);
  ctx.fillStyle = '#fcd9b6'; ctx.fill();
  noShadow(ctx);
  // hair
  ctx.beginPath(); ctx.arc(px, py-44, 30, Math.PI, 0);
  ctx.fillStyle = '#292524'; ctx.fill();
  rr(ctx, px-30, py-50, 60, 20, 10); ctx.fillStyle = '#292524'; ctx.fill();
  // eyes
  ctx.fillStyle = '#1e293b';
  ctx.beginPath(); ctx.arc(px-11, py-40, 4, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(px+11, py-40, 4, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(px-10, py-41, 1.5, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(px+12, py-41, 1.5, 0, Math.PI*2); ctx.fill();
  // smile
  ctx.beginPath(); ctx.arc(px, py-30, 10, 0.1, Math.PI-.1);
  ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2.5; ctx.stroke();
  // arms holding phone
  ctx.strokeStyle = '#fcd9b6'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(px-32, py+8); ctx.lineTo(px-20, py+42); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(px+32, py+8); ctx.lineTo(px+20, py+42); ctx.stroke();

  // ── phone in hands ──
  const phoneT = easeOut(clamp((t-.05)*.8/.75, 0, 1));
  if (phoneT > 0) {
    ctx.globalAlpha = phoneT;
    const phx = px-26, phy = py-10, phw = 52, phh = 92;
    // shadow
    shadow(ctx, 24, 'rgba(0,0,0,0.3)');
    rr(ctx, phx, phy, phw, phh, 10); ctx.fillStyle = '#0f172a'; ctx.fill();
    noShadow(ctx);
    // screen bg
    rr(ctx, phx+3, phy+6, phw-6, phh-10, 7); ctx.fillStyle = '#fff'; ctx.fill();
    // app header
    rr(ctx, phx+3, phy+6, phw-6, 22, 7);
    const hg = ctx.createLinearGradient(phx+3, 0, phx+phw-3, 0);
    hg.addColorStop(0,'#0d9488'); hg.addColorStop(1,'#2563eb');
    ctx.fillStyle = hg; ctx.fill();
    ctx.fillStyle='#fff'; ctx.font='bold 7px sans-serif'; ctx.textAlign='center';
    ctx.fillText('RAPHA', phx+phw/2, phy+21);
    // notch
    rr(ctx, phx+phw/2-8, phy+7, 16, 4, 2); ctx.fillStyle='#0f172a'; ctx.fill();
    // list items
    const steps = [
      { label:'🏥 Apollo Hospital', done: t>.25 },
      { label:'🩺 Cardiologist',    done: t>.4  },
      { label:'🗓️ Today 3:00 PM',   done: t>.55 },
    ];
    steps.forEach((s, i) => {
      const iy = phy+34+i*18;
      rr(ctx, phx+4, iy, phw-8, 14, 4);
      ctx.fillStyle = s.done ? '#f0fdf4':'#f8fafc'; ctx.fill();
      ctx.strokeStyle = s.done ? '#86efac':'#e2e8f0';
      ctx.lineWidth=1; ctx.stroke();
      ctx.fillStyle='#334155'; ctx.font='6px sans-serif'; ctx.textAlign='left';
      ctx.fillText(s.label, phx+7, iy+10);
      if (s.done) { ctx.fillStyle='#16a34a'; ctx.font='bold 7px sans-serif'; ctx.textAlign='right'; ctx.fillText('✓', phx+phw-5, iy+10); }
    });
    // confirm button
    if (t>.6) {
      const bt = easeOut(clamp((t-.6)/.1, 0, 1));
      ctx.globalAlpha = phoneT * bt;
      rr(ctx, phx+4, phy+90, phw-8, 14, 5);
      const cg = ctx.createLinearGradient(phx+4,0,phx+phw-4,0);
      cg.addColorStop(0,'#0d9488'); cg.addColorStop(1,'#2563eb');
      ctx.fillStyle=cg; ctx.fill();
      ctx.fillStyle='#fff'; ctx.font='bold 6px sans-serif'; ctx.textAlign='center';
      ctx.fillText('CONFIRM', phx+phw/2, phy+100);
    }
    // success tick
    if (t>.78) {
      const st = easeOut(clamp((t-.78)/.12, 0, 1));
      ctx.globalAlpha = phoneT * st;
      ctx.font='22px sans-serif'; ctx.textAlign='center';
      ctx.fillText('✅', px, py-55);
    }
    ctx.globalAlpha = 1;
  }

  // ── floating label ──
  if (t>.3) {
    const lt = easeOut(clamp((t-.3)/.2, 0, 1));
    ctx.globalAlpha = lt;
    shadow(ctx, 16, 'rgba(13,148,136,0.2)');
    rr(ctx, W*.5-170, H*.06, 340, 42, 21);
    ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill();
    noShadow(ctx);
    ctx.strokeStyle='#99f6e4'; ctx.lineWidth=1.5;
    rr(ctx, W*.5-170, H*.06, 340, 42, 21); ctx.stroke();
    ctx.fillStyle='#0f766e'; ctx.font='bold 14px sans-serif'; ctx.textAlign='center';
    ctx.fillText('📱  Booking appointment on RAPHA app…', W*.5, H*.06+27);
    ctx.globalAlpha = 1;
  }
}

/* ════════════════════════════════════════════════════════
   ACT 2 — TRAVEL: car driving on city road
════════════════════════════════════════════════════════ */
function drawAct2(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  // sky
  const sky = ctx.createLinearGradient(0,0,0,H*.58);
  sky.addColorStop(0,'#0ea5e9'); sky.addColorStop(0.6,'#38bdf8'); sky.addColorStop(1,'#bae6fd');
  ctx.fillStyle=sky; ctx.fillRect(0,0,W,H*.58);

  // sun
  shadow(ctx,30,'rgba(253,224,71,0.5)');
  ctx.beginPath(); ctx.arc(W*.82, H*.14, 46, 0, Math.PI*2);
  ctx.fillStyle='#fde047'; ctx.fill();
  noShadow(ctx);

  // clouds
  [[W*.08-t*60, H*.12], [W*.35-t*40, H*.08], [W*.62-t*50, H*.15], [W*.88-t*35, H*.1]].forEach(([cx2,cy2]) => {
    const cx3 = ((cx2 % (W+120)) + W+120) % (W+120) - 60;
    ctx.globalAlpha=0.92;
    [0,28,52].forEach((dx,i) => {
      ctx.beginPath(); ctx.arc(cx3+dx, cy2, [22,28,20][i], 0, Math.PI*2);
      ctx.fillStyle='#fff'; ctx.fill();
    });
    ctx.globalAlpha=1;
  });

  // hills / greenery
  ctx.fillStyle='#86efac';
  ctx.beginPath(); ctx.moveTo(0,H*.58);
  ctx.bezierCurveTo(W*.15,H*.38, W*.35,H*.48, W*.5,H*.42);
  ctx.bezierCurveTo(W*.65,H*.36, W*.8,H*.46, W,H*.4);
  ctx.lineTo(W,H*.58); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#4ade80';
  ctx.beginPath(); ctx.moveTo(0,H*.58);
  ctx.bezierCurveTo(W*.1,H*.5, W*.25,H*.55, W*.4,H*.5);
  ctx.bezierCurveTo(W*.55,H*.44, W*.7,H*.52, W,H*.46);
  ctx.lineTo(W,H*.58); ctx.closePath(); ctx.fill();

  // scrolling trees
  for (let i=-1; i<5; i++) {
    const tx2 = ((i*280 - t*220) % (W+280) + W+280) % (W+280) - 140;
    // trunk
    ctx.fillStyle='#92400e';
    ctx.fillRect(tx2+8, H*.46, 10, H*.12);
    ctx.fillRect(tx2+150, H*.48, 9, H*.1);
    // canopy
    shadow(ctx,8,'rgba(0,0,0,0.1)');
    ctx.beginPath(); ctx.arc(tx2+13, H*.4, 32, 0, Math.PI*2);
    ctx.fillStyle='#16a34a'; ctx.fill();
    ctx.beginPath(); ctx.arc(tx2+155, H*.43, 26, 0, Math.PI*2);
    ctx.fillStyle='#15803d'; ctx.fill();
    noShadow(ctx);
  }

  // distant buildings
  ctx.fillStyle='#94a3b8';
  [[W*.05,H*.28,55,H*.3],[W*.18,H*.18,70,H*.4],[W*.32,H*.24,50,H*.34],
   [W*.55,H*.2,65,H*.38],[W*.72,H*.26,55,H*.32],[W*.88,H*.16,75,H*.42]].forEach(([bx,by,bw,bh])=>{
    ctx.fillRect(bx,by,bw,bh);
    ctx.fillStyle='rgba(253,224,71,0.5)';
    for (let r=0;r<4;r++) for(let c=0;c<3;c++) ctx.fillRect(bx+6+c*16, by+8+r*16, 10, 10);
    ctx.fillStyle='#94a3b8';
  });

  // road
  ctx.fillStyle='#334155'; ctx.fillRect(0,H*.58,W,H*.42);
  ctx.fillStyle='#1e293b'; ctx.fillRect(0,H*.58,W,6);
  ctx.fillStyle='#1e293b'; ctx.fillRect(0,H-.8,W,8);
  // lane markings (scrolling)
  for (let i=-1; i<12; i++) {
    const lx = ((i*120 - t*300) % (W+120) + W+120) % (W+120) - 60;
    rr(ctx,lx,H*.78,80,8,4); ctx.fillStyle='#fbbf24'; ctx.fill();
  }
  // sidewalk
  ctx.fillStyle='#64748b'; ctx.fillRect(0,H*.58,W,16);

  // ── CAR ──
  const carX = W*.45;
  const carY = H*.68;
  const bob  = Math.sin(t*18)*2.5;

  shadow(ctx,20,'rgba(0,0,0,0.3)');
  // wheels
  [[carX-62,carY+22],[carX+42,carY+22]].forEach(([wx,wy])=>{
    ctx.beginPath(); ctx.arc(wx,wy,20,0,Math.PI*2);
    ctx.fillStyle='#0f172a'; ctx.fill();
    // wheel spin
    ctx.save(); ctx.translate(wx,wy); ctx.rotate(t*20);
    [[0,-12],[0,12],[12,0],[-12,0]].forEach(([dx2,dy2])=>{
      ctx.fillStyle='#334155'; ctx.fillRect(dx2-3,dy2-3,6,6);
    });
    ctx.restore();
    ctx.beginPath(); ctx.arc(wx,wy,10,0,Math.PI*2);
    ctx.fillStyle='#475569'; ctx.fill();
    noShadow(ctx);
  });
  // car body
  shadow(ctx,16,'rgba(0,0,0,0.25)');
  rr(ctx,carX-80,carY+bob-18,160,38,12);
  ctx.fillStyle='#2563eb'; ctx.fill();
  // cabin
  ctx.beginPath();
  ctx.moveTo(carX-50,carY+bob-18);
  ctx.quadraticCurveTo(carX-38,carY+bob-54,carX-15,carY+bob-56);
  ctx.lineTo(carX+30,carY+bob-56);
  ctx.quadraticCurveTo(carX+52,carY+bob-54,carX+58,carY+bob-18);
  ctx.closePath();
  ctx.fillStyle='#3b82f6'; ctx.fill();
  noShadow(ctx);
  // windshield
  ctx.beginPath();
  ctx.moveTo(carX-40,carY+bob-20);
  ctx.quadraticCurveTo(carX-30,carY+bob-50,carX-12,carY+bob-52);
  ctx.lineTo(carX+28,carY+bob-52);
  ctx.quadraticCurveTo(carX+48,carY+bob-50,carX+54,carY+bob-20);
  ctx.closePath();
  ctx.fillStyle='rgba(186,230,253,0.85)'; ctx.fill();
  // headlights
  ctx.fillStyle='#fef08a';
  rr(ctx,carX+70,carY+bob-10,16,10,4); ctx.fill();
  ctx.fillStyle='#f97316';
  rr(ctx,carX-86,carY+bob-10,16,10,4); ctx.fill();
  // RAPHA badge
  rr(ctx,carX-20,carY+bob-5,40,14,4);
  ctx.fillStyle='#0d9488'; ctx.fill();
  ctx.fillStyle='#fff'; ctx.font='bold 8px sans-serif'; ctx.textAlign='center';
  ctx.fillText('RAPHA', carX, carY+bob+6);

  // ── MAP overlay ──
  if (t>.1) {
    const mt = easeOut(clamp((t-.1)/.15,0,1));
    ctx.globalAlpha=mt;
    const mx=W*.04,my=H*.04,mw=240,mh=160;
    shadow(ctx,24,'rgba(0,0,0,0.15)');
    rr(ctx,mx,my,mw,mh,16); ctx.fillStyle='rgba(255,255,255,0.97)'; ctx.fill();
    noShadow(ctx);
    // map area
    rr(ctx,mx+8,my+30,mw-16,88,8); ctx.fillStyle='#e8f5e9'; ctx.fill();
    // road grid
    ctx.strokeStyle='#b0bec5'; ctx.lineWidth=5;
    [[mx+8,my+74,mx+mw-8,my+74],[mx+mw/2,my+30,mx+mw/2,my+118]].forEach(([x1,y1,x2,y2])=>{
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
    });
    // route
    ctx.strokeStyle='#0ea5e9'; ctx.lineWidth=3; ctx.setLineDash([6,3]);
    ctx.beginPath(); ctx.moveTo(mx+15,my+108); ctx.lineTo(mx+15,my+74);
    ctx.lineTo(mx+mw/2,my+74); ctx.lineTo(mx+mw/2,my+40); ctx.lineTo(mx+mw-18,my+40);
    ctx.stroke(); ctx.setLineDash([]);
    // hospital pin
    ctx.beginPath(); ctx.arc(mx+mw-18,my+40,10,0,Math.PI*2);
    ctx.fillStyle='#0d9488'; ctx.fill();
    ctx.fillStyle='#fff'; ctx.font='bold 8px sans-serif'; ctx.textAlign='center';
    ctx.fillText('H',mx+mw-18,my+44);
    // moving car dot
    const rt = clamp(t/0.8,0,1);
    const dotX = mx+15 + (mw/2-15)*Math.min(rt*2,1);
    ctx.beginPath(); ctx.arc(clamp(dotX,mx+10,mx+mw-25), my+40 + (rt>.5?(1-(rt-.5)*2)*34:34), 7,0,Math.PI*2);
    ctx.fillStyle='#2563eb'; ctx.fill();
    // header text
    ctx.fillStyle='#0f172a'; ctx.font='bold 11px sans-serif'; ctx.textAlign='left';
    ctx.fillText('🧭  Navigating to Apollo Hospital', mx+10, my+22);
    ctx.fillStyle='#64748b'; ctx.font='9px sans-serif';
    ctx.fillText(`ETA ${Math.max(1,Math.round(8-t*7))} min  ·  Token #7  ·  3 ahead`, mx+10, my+130);
    // live dot
    ctx.beginPath(); ctx.arc(mx+mw-14,my+16,5,0,Math.PI*2);
    ctx.fillStyle='#22c55e'; ctx.fill();
    ctx.fillStyle='#15803d'; ctx.font='bold 8px sans-serif'; ctx.textAlign='right';
    ctx.fillText('LIVE',mx+mw-6,my+19);
    ctx.globalAlpha=1;
  }
}

/* ════════════════════════════════════════════════════════
   ACT 3 — ARRIVED: hospital interior, waiting area
════════════════════════════════════════════════════════ */
function drawHospitalInterior(ctx: CanvasRenderingContext2D, W: number, H: number) {
  // wall
  const wall = ctx.createLinearGradient(0,0,0,H*.65);
  wall.addColorStop(0,'#f1f9ff'); wall.addColorStop(1,'#e8f4ff');
  ctx.fillStyle=wall; ctx.fillRect(0,0,W,H*.65);
  // floor
  const floor = ctx.createLinearGradient(0,H*.65,0,H);
  floor.addColorStop(0,'#e2eef7'); floor.addColorStop(1,'#cddde8');
  ctx.fillStyle=floor; ctx.fillRect(0,H*.65,W,H*.35);
  ctx.fillStyle='#b0c4d4'; ctx.fillRect(0,H*.65,W,4);
  // floor tiles
  ctx.strokeStyle='rgba(176,196,212,0.4)'; ctx.lineWidth=1;
  for(let tx2=0;tx2<W;tx2+=80){ ctx.beginPath(); ctx.moveTo(tx2,H*.65); ctx.lineTo(tx2,H); ctx.stroke(); }
  for(let ty2=H*.65;ty2<H;ty2+=60){ ctx.beginPath(); ctx.moveTo(0,ty2); ctx.lineTo(W,ty2); ctx.stroke(); }
  // ceiling light strip
  const ls = ctx.createLinearGradient(0,0,0,30);
  ls.addColorStop(0,'rgba(255,255,255,0.9)'); ls.addColorStop(1,'transparent');
  ctx.fillStyle=ls; ctx.fillRect(0,0,W,30);
  // reception desk
  const dx=W*.3,dy=H*.54,dw=W*.4,dh=H*.11;
  shadow(ctx,20,'rgba(0,0,0,0.12)');
  rr(ctx,dx,dy,dw,dh,8); ctx.fillStyle='#c8a26a'; ctx.fill();
  rr(ctx,dx,dy,dw,10,4); ctx.fillStyle='#d4aa72'; ctx.fill();
  noShadow(ctx);
  // monitor on desk
  rr(ctx,dx+dw*.3,dy-55,100,46,5); ctx.fillStyle='#1e293b'; ctx.fill();
  rr(ctx,dx+dw*.3+4,dy-52,92,38,3);
  const sc=ctx.createLinearGradient(0,dy-52,0,dy-14);
  sc.addColorStop(0,'#0c2a4a'); sc.addColorStop(1,'#0f4c81');
  ctx.fillStyle=sc; ctx.fill();
  // ECG on monitor
  ctx.strokeStyle='#34d399'; ctx.lineWidth=1.5;
  ctx.beginPath();
  const ep=dx+dw*.3+8,ey=dy-34;
  [0,0,8,0,10,-8,13,8,15,0,25,0,27,-8,30,8,32,0,42,0,44,-8,47,8,49,0,59,0,61,-8,64,8,66,0,80,0].reduce((_acc,v,i)=>{
    if(i%2===0){if(i===0)ctx.moveTo(ep+v,ey);else ctx.lineTo(ep+v,ey);}
    return v;
  },0); ctx.stroke();
  ctx.fillStyle='#38bdf8'; ctx.font='8px sans-serif'; ctx.textAlign='left';
  ctx.fillText('Patient: Arjun Kumar  ·  Token #7', dx+dw*.3+5, dy-20);
  // window
  const wx=W*.74,wy=H*.07,ww=180,wh=200;
  rr(ctx,wx,wy,ww,wh,6);
  const wsky=ctx.createLinearGradient(0,wy,0,wy+wh);
  wsky.addColorStop(0,'#38bdf8'); wsky.addColorStop(1,'#bae6fd');
  ctx.fillStyle=wsky; ctx.fill();
  // sun through window
  ctx.beginPath(); ctx.arc(wx+ww*.7,wy+wh*.3,24,0,Math.PI*2);
  ctx.fillStyle='rgba(253,224,71,0.9)'; ctx.fill();
  ctx.strokeStyle='#cbd5e1'; ctx.lineWidth=2.5;
  rr(ctx,wx,wy,ww,wh,6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(wx+ww/2,wy); ctx.lineTo(wx+ww/2,wy+wh); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(wx,wy+wh/2); ctx.lineTo(wx+ww,wy+wh/2); ctx.stroke();
  // medical cross
  ctx.fillStyle='rgba(239,68,68,0.3)';
  ctx.fillRect(W*.1-6,H*.12,12,42); ctx.fillRect(W*.1-20,H*.28,40,12);
  // waiting chairs
  [[W*.06,H*.7],[W*.18,H*.7],[W*.3,H*.7]].forEach(([cx2,cy2])=>{
    // legs
    ctx.fillStyle='#64748b';
    [[0,36],[42,36],[0,0],[42,0]].forEach(([lx,ly])=>{ ctx.fillRect(cx2+lx,cy2+ly,5,42); });
    // seat
    rr(ctx,cx2-2,cy2+30,54,12,4); ctx.fillStyle='#475569'; ctx.fill();
    // back
    rr(ctx,cx2-2,cy2-2,54,36,4); ctx.fillStyle='#64748b'; ctx.fill();
    // cushion
    rr(ctx,cx2+2,cy2+2,46,28,3); ctx.fillStyle='#38bdf8'; ctx.fill();
    rr(ctx,cx2+2,cy2+32,46,8,3); ctx.fillStyle='#38bdf8'; ctx.fill();
  });
  // RAPHA sign on wall
  rr(ctx,W*.42,H*.04,W*.16,36,8); ctx.fillStyle='#0d9488'; ctx.fill();
  ctx.fillStyle='#fff'; ctx.font='bold 16px sans-serif'; ctx.textAlign='center';
  ctx.fillText('🏥  RAPHA  Hospital', W*.5, H*.04+24);
}

function drawAct3(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  drawHospitalInterior(ctx,W,H);
  // ── patient walking in ──
  const walkT = easeInOut(clamp(t/.5,0,1));
  const px = lerp(W*.95, W*.12, walkT);
  const py = H*.62;
  // shadow
  ctx.fillStyle='rgba(0,0,0,0.08)';
  ctx.beginPath(); ctx.ellipse(px, py+72, 20, 7, 0, 0, Math.PI*2); ctx.fill();
  // legs walk
  const legSwing = Math.sin(t*25) * (walkT<.9?18:0);
  ctx.fillStyle='#1e40af';
  rr(ctx,px-18+legSwing,py+36,18,48,7); ctx.fill();
  rr(ctx,px-legSwing,py+36,18,48,7); ctx.fill();
  ctx.fillStyle='#0f172a';
  rr(ctx,px-22+legSwing,py+78,24,10,5); ctx.fill();
  rr(ctx,px-4-legSwing,py+78,24,10,5); ctx.fill();
  // body
  shadow(ctx,8,'rgba(0,0,0,0.1)');
  rr(ctx,px-24,py,48,38,10); ctx.fillStyle='#60a5fa'; ctx.fill();
  noShadow(ctx);
  // neck + head
  ctx.fillStyle='#fcd9b6'; rr(ctx,px-8,py-14,16,16,5); ctx.fill();
  ctx.beginPath(); ctx.arc(px,py-30,22,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(px,py-36,22,Math.PI,0); ctx.fillStyle='#78350f'; ctx.fill();
  ctx.fillStyle='#1e293b';
  ctx.beginPath(); ctx.arc(px-9,py-32,3,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(px+9,py-32,3,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(px,py-22,8,0.1,Math.PI-.1);
  ctx.strokeStyle='#b45309'; ctx.lineWidth=2; ctx.stroke();
  // phone in hand
  rr(ctx,px+20,py+8,16,28,4); ctx.fillStyle='#1e293b'; ctx.fill();
  rr(ctx,px+21.5,py+10,13,24,3); ctx.fillStyle='#38bdf8'; ctx.fill();

  // ── arrived badge ──
  if (t>.45) {
    const bt=easeOut(clamp((t-.45)/.15,0,1));
    ctx.globalAlpha=bt;
    shadow(ctx,20,'rgba(0,0,0,0.12)');
    rr(ctx,W*.5-180,H*.06,360,48,16); ctx.fillStyle='rgba(240,253,244,0.98)'; ctx.fill();
    noShadow(ctx);
    ctx.strokeStyle='#86efac'; ctx.lineWidth=2; rr(ctx,W*.5-180,H*.06,360,48,16); ctx.stroke();
    ctx.fillStyle='#15803d'; ctx.font='bold 15px sans-serif'; ctx.textAlign='center';
    ctx.fillText('📍  Arrived at Hospital', W*.5, H*.06+20);
    ctx.fillStyle='#16a34a'; ctx.font='10px sans-serif';
    ctx.fillText('Status: Arrived  ·  Token #7  ·  Apollo Hospitals', W*.5, H*.06+38);
    ctx.globalAlpha=1;
  }
  // ── queue token ──
  if (t>.55) {
    const qt=easeOut(clamp((t-.55)/.18,0,1));
    ctx.globalAlpha=qt;
    shadow(ctx,24,'rgba(0,0,0,0.12)');
    rr(ctx,W*.72,H*.22,180,170,16); ctx.fillStyle='rgba(255,255,255,0.97)'; ctx.fill();
    noShadow(ctx);
    ctx.fillStyle='#64748b'; ctx.font='10px sans-serif'; ctx.textAlign='center';
    ctx.fillText('Your Token', W*.72+90, H*.22+22);
    ctx.fillStyle='#0d9488'; ctx.font='bold 58px sans-serif';
    ctx.fillText('#7', W*.72+90, H*.22+82);
    ctx.fillStyle='#64748b'; ctx.font='10px sans-serif';
    ctx.fillText('1 patient ahead · ~2 min', W*.72+90, H*.22+102);
    rr(ctx,W*.72+15,H*.22+114,150,12,6); ctx.fillStyle='#e2e8f0'; ctx.fill();
    const prog=clamp((t-.55)/.4,0,1);
    rr(ctx,W*.72+15,H*.22+114,150*prog*.9,12,6);
    const pg=ctx.createLinearGradient(W*.72+15,0,W*.72+165,0);
    pg.addColorStop(0,'#14b8a6'); pg.addColorStop(1,'#3b82f6');
    ctx.fillStyle=pg; ctx.fill();
    ctx.fillStyle='#0f172a'; ctx.font='bold 11px sans-serif';
    ctx.fillText('⏱️  Almost your turn!', W*.72+90, H*.22+150);
    ctx.globalAlpha=1;
  }
}

/* ════════════════════════════════════════════════════════
   ACT 4 — CONSULTATION: doctor & patient at desk
════════════════════════════════════════════════════════ */
function drawAct4(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  drawHospitalInterior(ctx,W,H);

  const dT=easeOut(clamp(t/.3,0,1));
  const pT=easeOut(clamp((t-.1)/.3,0,1));

  // ── DOCTOR (left) ──
  const docX=W*.35, docY=H*.57;
  ctx.globalAlpha=dT;
  // white coat body
  shadow(ctx,10,'rgba(0,0,0,0.12)');
  rr(ctx,docX-28,docY,56,52,12); ctx.fillStyle='#f8fafc'; ctx.fill();
  // blue scrubs
  rr(ctx,docX-20,docY+6,40,28,8); ctx.fillStyle='#0ea5e9'; ctx.fill();
  noShadow(ctx);
  // stethoscope
  ctx.strokeStyle='#374151'; ctx.lineWidth=3; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(docX-10,docY+18); ctx.quadraticCurveTo(docX-28,docY+42,docX-18,docY+58); ctx.stroke();
  ctx.beginPath(); ctx.arc(docX-18,docY+62,5,0,Math.PI*2); ctx.fillStyle='#374151'; ctx.fill();
  // legs
  ctx.fillStyle='#1e293b'; rr(ctx,docX-20,docY+52,16,42,6); ctx.fill(); rr(ctx,docX+4,docY+52,16,42,6); ctx.fill();
  ctx.fillStyle='#0f172a'; rr(ctx,docX-24,docY+88,22,10,5); ctx.fill(); rr(ctx,docX,docY+88,22,10,5); ctx.fill();
  // neck
  ctx.fillStyle='#fcd9b6'; rr(ctx,docX-9,docY-16,18,18,5); ctx.fill();
  // head
  shadow(ctx,6,'rgba(0,0,0,0.1)');
  ctx.beginPath(); ctx.arc(docX,docY-30,24,0,Math.PI*2); ctx.fillStyle='#fcd9b6'; ctx.fill();
  noShadow(ctx);
  // hair dark
  ctx.beginPath(); ctx.arc(docX,docY-36,24,Math.PI,0); ctx.fillStyle='#1c1917'; ctx.fill();
  rr(ctx,docX-24,docY-50,48,20,10); ctx.fillStyle='#1c1917'; ctx.fill();
  // glasses
  ctx.strokeStyle='#374151'; ctx.lineWidth=1.8;
  ctx.beginPath(); ctx.arc(docX-10,docY-32,7,0,Math.PI*2); ctx.stroke();
  ctx.beginPath(); ctx.arc(docX+10,docY-32,7,0,Math.PI*2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(docX-3,docY-32); ctx.lineTo(docX+3,docY-32); ctx.stroke();
  // eyes
  ctx.fillStyle='#1e293b';
  ctx.beginPath(); ctx.arc(docX-10,docY-32,2.5,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(docX+10,docY-32,2.5,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(docX,docY-20,8,0.1,Math.PI-.1);
  ctx.strokeStyle='#b45309'; ctx.lineWidth=2; ctx.stroke();
  // clipboard
  shadow(ctx,8,'rgba(0,0,0,0.1)');
  rr(ctx,docX+16,docY+2,32,42,4); ctx.fillStyle='#f8fafc'; ctx.fill();
  rr(ctx,docX+16,docY-4,14,8,3); ctx.fillStyle='#94a3b8'; ctx.fill();
  for(let i=0;i<4;i++){ ctx.fillStyle='#cbd5e1'; ctx.fillRect(docX+20,docY+12+i*8,24,3); }
  noShadow(ctx);
  ctx.globalAlpha=1;

  // ── PATIENT (right) ──
  const patX=W*.65, patY=H*.57;
  ctx.globalAlpha=pT;
  // body
  rr(ctx,patX-24,patY,48,52,12); ctx.fillStyle='#60a5fa'; ctx.fill();
  // legs
  ctx.fillStyle='#1e40af'; rr(ctx,patX-18,patY+52,16,40,6); ctx.fill(); rr(ctx,patX+2,patY+52,16,40,6); ctx.fill();
  ctx.fillStyle='#0f172a'; rr(ctx,patX-22,patY+86,22,10,5); ctx.fill(); rr(ctx,patX,patY+86,22,10,5); ctx.fill();
  // neck
  ctx.fillStyle='#fcd9b6'; rr(ctx,patX-8,patY-14,16,16,5); ctx.fill();
  // head
  ctx.beginPath(); ctx.arc(patX,patY-28,22,0,Math.PI*2); ctx.fillStyle='#fcd9b6'; ctx.fill();
  ctx.beginPath(); ctx.arc(patX,patY-34,22,Math.PI,0); ctx.fillStyle='#78350f'; ctx.fill();
  ctx.fillStyle='#1e293b';
  ctx.beginPath(); ctx.arc(patX-8,patY-30,3,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(patX+8,patY-30,3,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(patX,patY-20,7,0.1,Math.PI-.1);
  ctx.strokeStyle='#b45309'; ctx.lineWidth=2; ctx.stroke();
  ctx.globalAlpha=1;

  // ── speech bubble ──
  if (t>.42) {
    const st=easeOut(clamp((t-.42)/.18,0,1));
    ctx.globalAlpha=st;
    shadow(ctx,16,'rgba(0,0,0,0.12)');
    rr(ctx,W*.05,H*.18,260,62,14); ctx.fillStyle='rgba(255,255,255,0.97)'; ctx.fill();
    noShadow(ctx);
    ctx.strokeStyle='#99f6e4'; ctx.lineWidth=1.5; rr(ctx,W*.05,H*.18,260,62,14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W*.05+30,H*.18+62); ctx.lineTo(W*.05+16,H*.18+78); ctx.lineTo(W*.05+54,H*.18+62); ctx.closePath();
    ctx.fillStyle='rgba(255,255,255,0.97)'; ctx.fill();
    ctx.fillStyle='#0f172a'; ctx.font='bold 11px sans-serif'; ctx.textAlign='left';
    ctx.fillText('"Your heart looks perfect! 😊', W*.05+14, H*.18+22);
    ctx.fillStyle='#475569'; ctx.font='10px sans-serif';
    ctx.fillText('Nothing to worry about at all."', W*.05+14, H*.18+40);
    ctx.fillStyle='#0d9488'; ctx.font='bold 9px sans-serif';
    ctx.fillText('Dr. Priya Sharma · Cardiologist', W*.05+14, H*.18+58);
    ctx.globalAlpha=1;
  }
  // ── prescription ──
  if (t>.58) {
    const rt=easeOut(clamp((t-.58)/.18,0,1));
    ctx.globalAlpha=rt;
    shadow(ctx,20,'rgba(0,0,0,0.12)');
    rr(ctx,W*.75,H*.1,180,180,14); ctx.fillStyle='rgba(255,255,255,0.97)'; ctx.fill();
    noShadow(ctx);
    ctx.fillStyle='#0f172a'; ctx.font='bold 12px sans-serif'; ctx.textAlign='left';
    ctx.fillText('💊  Prescription', W*.75+14,H*.1+24);
    ctx.strokeStyle='#e2e8f0'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(W*.75+14,H*.1+32); ctx.lineTo(W*.75+166,H*.1+32); ctx.stroke();
    [['Amoxicillin 500mg','Twice daily · 7 days'],
     ['Paracetamol 650mg','As needed · SOS'],
     ['Ecosprin 75mg','Once daily · 30 days']].forEach(([med,dose],i)=>{
      ctx.fillStyle='#0d9488'; ctx.font='9px sans-serif'; ctx.fillText('●',W*.75+14,H*.1+50+i*34);
      ctx.fillStyle='#1e293b'; ctx.font='bold 10px sans-serif'; ctx.fillText(med,W*.75+26,H*.1+50+i*34);
      ctx.fillStyle='#94a3b8'; ctx.font='9px sans-serif'; ctx.fillText(dose,W*.75+26,H*.1+64+i*34);
    });
    ctx.fillStyle='#64748b'; ctx.font='9px sans-serif';
    ctx.fillText('✍️  Dr. Priya Sharma', W*.75+14,H*.1+162);
    ctx.globalAlpha=1;
  }
  // ── timer ──
  const mins=Math.floor(t*10), secs=Math.floor((t*10-mins)*60);
  rr(ctx,W*.04,H*.06,170,46,12); ctx.fillStyle='rgba(240,253,250,0.97)'; ctx.fill();
  ctx.strokeStyle='#99f6e4'; ctx.lineWidth=1.5; rr(ctx,W*.04,H*.06,170,46,12); ctx.stroke();
  ctx.fillStyle='#0f766e'; ctx.font='9px sans-serif'; ctx.textAlign='center';
  ctx.fillText('Consultation in Progress', W*.04+85, H*.06+16);
  ctx.fillStyle='#0d9488'; ctx.font=`bold 20px monospace`;
  ctx.fillText(`0${mins}:${secs<10?'0':''}${secs}`, W*.04+85, H*.06+38);
}

/* ════════════════════════════════════════════════════════
   ACT 5 — DONE: completion screen
════════════════════════════════════════════════════════ */
function drawAct5(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  // bright gradient bg
  const bg=ctx.createLinearGradient(0,0,W,H);
  bg.addColorStop(0,'#ecfdf5'); bg.addColorStop(0.4,'#f0f9ff'); bg.addColorStop(1,'#f5f3ff');
  ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

  // confetti particles
  const cols=['#f43f5e','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ec4899','#06b6d4','#84cc16'];
  for(let i=0;i<60;i++){
    const angle=i*137.5*(Math.PI/180);
    const radius=100+i*8;
    const px2=W*.5+Math.cos(angle+t*2)*radius*(0.4+i*.03);
    const py2=H*.5+Math.sin(angle+t*1.5)*radius*(0.3+i*.02)*0.7;
    ctx.save();
    ctx.translate(px2,py2);
    ctx.rotate(angle+t*4);
    ctx.globalAlpha=Math.max(0,0.7-i*.01);
    ctx.fillStyle=cols[i%cols.length];
    ctx.fillRect(-5,-3,10,6);
    ctx.restore();
  }
  ctx.globalAlpha=1;

  // main card
  const cardT=easeOut(clamp(t/.3,0,1));
  const cw=clamp(360*cardT,0,360), ch=clamp(300*cardT,0,300);
  const cx2=W*.5-cw/2, cy2=H*.5-ch/2;
  shadow(ctx,40,'rgba(16,185,129,0.25)');
  rr(ctx,cx2,cy2,cw,ch,20); ctx.fillStyle='rgba(255,255,255,0.98)'; ctx.fill();
  noShadow(ctx);

  if(cardT>.55){
    const ft=easeOut((cardT-.55)/.45);
    ctx.globalAlpha=ft;
    // emoji
    const bounce=Math.sin(t*5)*6*(1-Math.min(t*.5,1));
    ctx.font='52px sans-serif'; ctx.textAlign='center';
    ctx.fillText('🎉', W*.5, cy2+68+bounce);
    ctx.fillStyle='#0f172a'; ctx.font='bold 22px sans-serif';
    ctx.fillText('Appointment Complete!', W*.5, cy2+108);
    ctx.fillStyle='#16a34a'; ctx.font='bold 12px sans-serif';
    ctx.fillText('Consultation Finished in 10 Minutes ✅', W*.5, cy2+132);
    // green status
    rr(ctx,W*.5-155,cy2+142,310,40,10); ctx.fillStyle='#f0fdf4'; ctx.fill();
    ctx.strokeStyle='#86efac'; ctx.lineWidth=1.5; rr(ctx,W*.5-155,cy2+142,310,40,10); ctx.stroke();
    ctx.fillStyle='#15803d'; ctx.font='bold 10px sans-serif';
    ctx.fillText('📱  App Status: Appointment Completed – Finished in 10 Minutes', W*.5, cy2+157);
    ctx.fillStyle='#16a34a'; ctx.font='9px sans-serif';
    ctx.fillText('Prescription sent to your phone & email', W*.5, cy2+174);
    // summary pills
    [['⏱️','10 min','Total'],['💊','3 Meds','Prescribed'],['📅','2 wks','Follow-up']].forEach(([ic,vl,lb],i)=>{
      const px2=W*.5-110+i*110, py2=cy2+194;
      rr(ctx,px2-40,py2,80,50,10); ctx.fillStyle='#f8fafc'; ctx.fill();
      ctx.strokeStyle='#e2e8f0'; ctx.lineWidth=1; rr(ctx,px2-40,py2,80,50,10); ctx.stroke();
      ctx.font='20px sans-serif'; ctx.fillText(ic,px2,py2+22);
      ctx.fillStyle='#0f172a'; ctx.font='bold 12px sans-serif'; ctx.fillText(vl,px2,py2+38);
      ctx.fillStyle='#94a3b8'; ctx.font='8px sans-serif'; ctx.fillText(lb,px2,py2+48);
    });
    // stars
    const starN=Math.min(5,Math.floor((t-.15)/.1));
    for(let si=0;si<starN;si++){
      ctx.fillStyle='#f59e0b'; ctx.font='28px sans-serif';
      ctx.fillText('★',W*.5-56+si*28,cy2+268);
    }
    ctx.globalAlpha=1;
  }
  // happy badge
  if(t>.5){
    const hbt=easeOut(clamp((t-.5)/.2,0,1));
    const hby=H*.82-Math.sin(t*3)*10;
    ctx.globalAlpha=hbt;
    shadow(ctx,20,'rgba(0,0,0,0.1)');
    rr(ctx,W*.73,hby,200,56,14); ctx.fillStyle='rgba(255,255,255,0.97)'; ctx.fill();
    noShadow(ctx);
    ctx.font='30px sans-serif'; ctx.textAlign='left'; ctx.fillText('😊',W*.73+10,hby+36);
    ctx.fillStyle='#0f172a'; ctx.font='bold 12px sans-serif'; ctx.fillText('Patient is Happy!',W*.73+48,hby+22);
    ctx.fillStyle='#16a34a'; ctx.font='10px sans-serif'; ctx.fillText('Healthy & satisfied',W*.73+48,hby+38);
    ctx.globalAlpha=1;
  }
}

/* ════════════════════════════════════════════════════════
   Stage label pill
════════════════════════════════════════════════════════ */
const LABELS=['📱 Booking Appointment','🚗 Travelling to Hospital','🏥 Arrived at Hospital','👨‍⚕️ Doctor Consultation','🎉 Appointment Completed'];

function drawLabel(ctx: CanvasRenderingContext2D, W: number, H: number, act: number, alpha: number) {
  ctx.globalAlpha=alpha;
  shadow(ctx,14,'rgba(0,0,0,0.1)');
  const lw=320, lh=36, lx=W*.5-lw/2, ly=H*.9;
  rr(ctx,lx,ly,lw,lh,18); ctx.fillStyle='rgba(255,255,255,0.95)'; ctx.fill();
  noShadow(ctx);
  ctx.strokeStyle='#99f6e4'; ctx.lineWidth=1.5; rr(ctx,lx,ly,lw,lh,18); ctx.stroke();
  ctx.fillStyle='#0f766e'; ctx.font='bold 13px sans-serif'; ctx.textAlign='center';
  ctx.fillText(LABELS[act], W*.5, ly+24);
  ctx.globalAlpha=1;
}

/* ════════════════════════════════════════════════════════
   Journey dots (right side)
════════════════════════════════════════════════════════ */
function drawJourney(ctx: CanvasRenderingContext2D, W: number, H: number, act: number, t: number) {
  const steps=['📱','🚗','🏥','👨‍⚕️','🎉'];
  const labels=['Book','Travel','Arrive','Consult','Done'];
  const startY=H*.3, gap=H*.1;
  const x=W*.95;
  steps.forEach((ic,i)=>{
    const done=i<act, cur=i===act;
    if(i>0){
      const ly=startY+(i-.5)*gap;
      ctx.strokeStyle=done?'#14b8a6':'#e2e8f0';
      ctx.lineWidth=2; ctx.setLineDash([4,3]);
      ctx.beginPath(); ctx.moveTo(x,ly-gap*.4); ctx.lineTo(x,ly+gap*.1); ctx.stroke();
      ctx.setLineDash([]);
    }
    shadow(ctx,cur?12:4, cur?'rgba(13,148,136,0.3)':'rgba(0,0,0,0.08)');
    ctx.beginPath(); ctx.arc(x,startY+i*gap,cur?20:16,0,Math.PI*2);
    ctx.fillStyle=done?'#0d9488':cur?'#fff':'rgba(255,255,255,0.8)';
    ctx.fill();
    noShadow(ctx);
    if(cur){
      ctx.strokeStyle='#0d9488'; ctx.lineWidth=2.5;
      ctx.beginPath(); ctx.arc(x,startY+i*gap,20,0,Math.PI*2); ctx.stroke();
      // fill arc
      ctx.strokeStyle='#14b8a6'; ctx.lineWidth=3;
      ctx.beginPath(); ctx.arc(x,startY+i*gap,20,-Math.PI/2,-Math.PI/2+t*2*Math.PI); ctx.stroke();
    }
    if(done){
      ctx.fillStyle='#fff'; ctx.font='bold 12px sans-serif'; ctx.textAlign='center';
      ctx.fillText('✓',x,startY+i*gap+5);
    } else {
      ctx.font='13px sans-serif';
      ctx.fillText(ic,x,startY+i*gap+5);
    }
    ctx.fillStyle=cur?'#0f766e':done?'#0d9488':'#94a3b8';
    ctx.font=`${cur?'bold ':''} 8px sans-serif`; ctx.textAlign='center';
    ctx.fillText(labels[i],x,startY+i*gap+28);
  });
}

/* ════════════════════════════════════════════════════════
   Main component
════════════════════════════════════════════════════════ */
export default function HeroVideo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);
  const startRef  = useRef<number>(0);

  useEffect(()=>{
    const canvasEl = canvasRef.current;
    if(!canvasEl) return;
    const canvas = canvasEl as HTMLCanvasElement;
    const ctx = canvas.getContext('2d')!;

    function resize(){
      const dpr = window.devicePixelRatio || 1;
      canvas.width  = canvas.offsetWidth  * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    }
    resize();
    window.addEventListener('resize', resize);

    function frame(ts: number){
      if(!startRef.current) startRef.current=ts;
      const W=canvas.offsetWidth, H=canvas.offsetHeight;
      const elapsed=(ts-startRef.current) % TOTAL;
      const act=Math.floor(elapsed/ACT);
      const t=(elapsed % ACT)/ACT;         // 0→1 within current act
      const fadeIn  = t<.08 ? t/.08 : 1;
      const fadeOut = t>.92 ? (1-t)/.08 : 1;
      const alpha   = Math.min(fadeIn, fadeOut);

      ctx.clearRect(0,0,W,H);
      ctx.globalAlpha=alpha;

      switch(act){
        case 0: drawAct1(ctx,W,H,t); break;
        case 1: drawAct2(ctx,W,H,t); break;
        case 2: drawAct3(ctx,W,H,t); break;
        case 3: drawAct4(ctx,W,H,t); break;
        case 4: drawAct5(ctx,W,H,t); break;
      }

      ctx.globalAlpha=1;
      drawLabel(ctx,W,H,act,alpha);
      drawJourney(ctx,W,H,act,t);

      rafRef.current=requestAnimationFrame(frame);
    }

    rafRef.current=requestAnimationFrame(frame);
    return ()=>{
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  },[]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display:'block' }}
    />
  );
}
