/* ============================
   Initialization & Utilities
   ============================ */
const body = document.documentElement;
const bgMusic = document.getElementById('bgMusic');
const enterBtn = document.getElementById('enterBtn');
const nameInput = document.getElementById('nameInput');
const questionInput = document.getElementById('question');
const happyText = document.getElementById('happyText');
const finalName = document.getElementById('finalName');
const musicToggle = document.getElementById('musicToggle');
const afterGate = document.getElementById('contentAfterGate');
const surpriseVideo = document.getElementById('surpriseVideo');
const videoCover = document.getElementById('videoCover');
const globalPetals = document.getElementById('globalPetals');
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

/* Theme toggle */
// Force dark theme
document.documentElement.setAttribute('data-theme', 'dark');

/* Update name placeholders on input */
nameInput.addEventListener('input', ()=>{
  const nm = nameInput.value.trim() || 'Madhulagnaa';
  happyText.textContent = `Happy Birthday ${nm} 🎂🎁`;
  finalName.textContent = nm;
});

/* Play / Pause music control */
function updateMusicLabel(){
  // minimal icon-only label for compact navbar
  musicToggle.textContent = bgMusic.paused ? '🎵' : '⏸️';
}
musicToggle.addEventListener('click', ()=>{
  if(bgMusic.paused){
    bgMusic.play().catch(()=>{});
  } else {
    bgMusic.pause();
  }
});
bgMusic.addEventListener('play', updateMusicLabel);
bgMusic.addEventListener('pause', updateMusicLabel);
updateMusicLabel();

/* Mobile nav toggle */
if(menuToggle && siteNav){
  menuToggle.addEventListener('click', ()=>{
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  // Close on link click (small screens)
  siteNav.addEventListener('click', (e)=>{
    if(e.target.closest('a') && siteNav.classList.contains('open')){
      siteNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* Ensures music is activated after user clicks Enter */
enterBtn.addEventListener('click', enterSite);

/* Enter gate behavior */
function enterSite(){
  const nm = nameInput.value.trim() || 'Madhulagnaa';
  const ans = questionInput.value.trim() || 'You are amazing!';
  // personalize
  happyText.textContent = `Happy Birthday ${nm} 🎂🎁`;
  finalName.textContent = nm;

  // Play music (user initiated)
  bgMusic.play().catch(()=>{});
  musicToggle.textContent = '⏸️ Pause Music';

  // launch confetti & fireworks
  startConfetti();
  launchFireworksBurst();

  // Typewriter the letter
  startTypewriter(ans);

  // small toast / animation
  enterBtn.textContent = 'Welcome!';
  enterBtn.disabled = true;

  setTimeout(()=>{ enterBtn.textContent = 'Enjoy 🎉'; }, 1400);

  // Reveal rest of the page
  if(afterGate){
    afterGate.classList.remove('hidden');
    requestAnimationFrame(()=>{ afterGate.classList.add('show'); });
  }
  const firstSection = document.getElementById('cakeSection');
  if(firstSection){ firstSection.scrollIntoView({behavior:'smooth', block:'start'}); }
}

/* ============================
   Typewriter for the letter
   ============================ */
const letterText = `Dear {NAME},

On your special day I just want to tell you how much light you bring into my life.
Your laughter, your kindness, your endless support — they mean the world to me.
May this year bring you joy, adventures, and every dream you wish for.

Always with love,
— Someone who adores you 💖
`;
function startTypewriter(answer){
  const typeEl = document.getElementById('typewriter');
  typeEl.textContent = '';
  const name = nameInput.value.trim() || 'Madhulagnaa';
  const text = letterText.replace('{NAME}', name) + '\n\nPS: ' + (answer || '');
  let i = 0;
  const speed = 24; // ms per char
  const cursor = document.createElement('span');
  cursor.textContent = '|'; cursor.style.marginLeft='4px'; cursor.style.opacity=0.8;
  typeEl.appendChild(cursor);

  function step(){
    if(i < text.length){
      // insert before cursor
      cursor.insertAdjacentText('beforebegin', text[i]);
      i++;
      setTimeout(step, speed + (Math.random()*40));
    } else {
      cursor.remove();
    }
  }
  step();
}

/* floating hearts background */
(function spawnHearts(){
  const hearts = document.getElementById('hearts');
  for(let i=0;i<12;i++){
    const h = document.createElement('div');
    h.style.position='absolute';
    h.style.left = (Math.random()*100)+'%';
    h.style.top = (Math.random()*100)+'%';
    h.style.width = (8 + Math.random()*22)+'px';
    h.style.height = h.style.width;
    h.style.background = 'radial-gradient(circle at 30% 30%, rgba(255,200,215,0.9), rgba(255,120,160,0.6))';
    h.style.borderRadius='50%';
    h.style.opacity = 0.6;
    h.style.transform = `translateY(${Math.random()*40}px)`;
    h.style.animation = `floaty ${8 + Math.random()*8}s ease-in-out ${Math.random()*3}s infinite`;
    hearts.appendChild(h);
  }
})();

/* ============================
   Candle blowing & sparks
   ============================ */
const candles = Array.from(document.querySelectorAll('.candle'));
let candlesLeft = candles.length;
const candlesLeftEl = document.getElementById('candlesLeft');
const sparksContainer = document.getElementById('sparks');

candles.forEach(c=>c.addEventListener('click', blowCandle));
candles.forEach(c=>c.addEventListener('touchstart', blowCandle));

function blowCandle(e){
  const el = e.currentTarget;
  if(el.classList.contains('out')) return;
  el.classList.add('out');
  candlesLeft--;
  candlesLeftEl.textContent = candlesLeft;
  // spark animation
  makeSparks(el);
  // small confetti burst
  startConfetti({x:el.getBoundingClientRect().left + el.offsetWidth/2, y:el.getBoundingClientRect().top + 10});
  // if all blown, celebration
  if(candlesLeft === 0){
    setTimeout(()=>launchFireworksBurst(), 700);
    setTimeout(()=>singleConfettiRogue(), 1200);
  }
}

function makeSparks(el){
  // DOM particle simple approach
  const rect = el.getBoundingClientRect();
  const r = document.createElement('div');
  r.style.position='absolute';
  r.style.left = (rect.left - document.body.getBoundingClientRect().left + (el.offsetWidth/2) - 20) + 'px';
  r.style.top = (rect.top - document.body.getBoundingClientRect().top - 16) + 'px';
  r.style.pointerEvents='none';
  r.innerHTML = Array.from({length:14}).map(()=>`<span style="
    position:absolute;
    width:6px;height:6px;border-radius:50%;
    background:linear-gradient(45deg,#ffd36a,#ff6b6b);
    left:${Math.random()*40}px; top:${Math.random()*40}px;
    opacity:1; transform:translateY(0) scale(1);
    animation: sparkAnim ${600 + Math.random()*400}ms linear forwards;
    "></span>`).join('');
  sparksContainer.appendChild(r);
  setTimeout(()=>r.remove(), 1500);
}

/* small spark keyframes inserted */
const styleSheet = document.createElement('style');
styleSheet.innerHTML = `
@keyframes sparkAnim {
  to { opacity:0; transform: translateY(-40px) translateX(20px) scale(0.2); }
}`;
document.head.appendChild(styleSheet);

/* ============================
   Confetti canvas (simplified)
   ============================ */
const confettiCanvas = document.getElementById('confetti');
const confettiCtx = confettiCanvas.getContext('2d');
let confettiParticles = [];
function resizeCanvas(){
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function randomBetween(a,b){ return a + Math.random()*(b-a); }

function startConfetti(origin){
  // create burst at center or origin
  const cx = origin?.x ?? window.innerWidth/2;
  const cy = origin?.y ?? window.innerHeight/3;
  for(let i=0;i<60;i++){
    confettiParticles.push({
      x: cx + randomBetween(-60,60),
      y: cy + randomBetween(-20,20),
      vx: randomBetween(-5,5),
      vy: randomBetween(-8,-2),
      size: randomBetween(6,14),
      color: `hsl(${Math.random()*60 + 320}, 80%, ${50 + Math.random()*10}%)`,
      rot: Math.random()*360,
      vr: randomBetween(-8,8),
      life: 120 + Math.random()*60
    });
  }
  if(!confettiRunning) { confettiRunning = true; confettiLoop(); }
}
let confettiRunning = false;
function confettiLoop(){
  confettiCtx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
  for(let i=confettiParticles.length-1;i>=0;i--){
    const p = confettiParticles[i];
    p.life--;
    p.vy += 0.18;
    p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot * Math.PI/180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.size/2, -p.size/2, p.size, p.size*1.6);
    confettiCtx.restore();
    if(p.life <= 0 || p.y > confettiCanvas.height + 50){
      confettiParticles.splice(i,1);
    }
  }
  if(confettiParticles.length>0) requestAnimationFrame(confettiLoop);
  else confettiRunning = false;
}

/* single quick confetti */
function singleConfettiRogue(){ startConfetti(); }

/* ============================
   Fireworks canvas (simplified)
   ============================ */
const fwCanvas = document.getElementById('fireworks');
const fwCtx = fwCanvas.getContext('2d');
fwCanvas.width = window.innerWidth;
fwCanvas.height = window.innerHeight;
window.addEventListener('resize', ()=>{fwCanvas.width = window.innerWidth; fwCanvas.height = window.innerHeight;});

let fwParticles = [];

function launchFireworksBurst(){
  const x = randomBetween(100, window.innerWidth - 100);
  const y = randomBetween(80, window.innerHeight/2);
  const colors = ['#ff9bb3','#ffd166','#9be7ff','#c3f584','#f9a8d4'];
  for(let i=0;i<64;i++){
    fwParticles.push({
      x,y,
      vx: Math.cos(i/10 * Math.PI)*randomBetween(1,6),
      vy: Math.sin(i/10 * Math.PI)*randomBetween(1,6),
      life: 60+Math.random()*40,
      color: colors[Math.floor(Math.random()*colors.length)],
      size: 2 + Math.random()*3
    });
  }
  if(!fwRunning){ fwRunning=true; fwLoop(); }
}
let fwRunning=false;
function fwLoop(){
  fwCtx.clearRect(0,0,fwCanvas.width, fwCanvas.height);
  for(let i=fwParticles.length-1;i>=0;i--){
    const p = fwParticles[i];
    p.x += p.vx; p.y += p.vy; p.vy += 0.06;
    p.life--;
    fwCtx.beginPath();
    fwCtx.fillStyle = p.color;
    fwCtx.arc(p.x, p.y, p.size,0,Math.PI*2);
    fwCtx.fill();
    if(p.life<=0){
      fwParticles.splice(i,1);
    }
  }
  if(fwParticles.length>0) requestAnimationFrame(fwLoop);
  else fwRunning=false;
}

/* ============================
   Gallery click (polaroid effect / modal)
   ============================ */
const circularGallery = document.getElementById('circularGallery');
if(circularGallery){
  // define image list from folder
  const imageList = [
    'images/10.jpg',
    'images/12.jpg',
    'images/13.jpg',
    'images/14.jpg',
    'images/15.jpg',
    'images/18.jpg',
    'images/19.jpg',
    'images/23.jpg',
    'images/28.jpg',
    'images/30.jpg',
  
  ];
  // clear and populate
  circularGallery.innerHTML = '';
  imageList.forEach((src)=>{
    const item = document.createElement('div');
    item.className = 'polaroid';
    item.style.animationDuration = '18s';
    item.innerHTML = `<img src="${src}" alt="Memory" />`;
    circularGallery.appendChild(item);
  });
  const items = Array.from(circularGallery.querySelectorAll('.polaroid'));
  // set orbit radius responsively via CSS variable
  function setOrbitRadius(){
    const containerWidth = circularGallery.clientWidth || window.innerWidth;
    const computed = Math.max(120, Math.min(containerWidth * 0.28, 280));
    circularGallery.style.setProperty('--orbit-r', computed + 'px');
  }
  setOrbitRadius();
  window.addEventListener('resize', setOrbitRadius);
  // spread around circle evenly
  items.forEach((el, idx)=>{
    const angle = (360 / items.length) * idx;
    el.style.transform = `rotate(${angle}deg) translateX(var(--orbit-r)) rotate(-${angle}deg)`;
    el.style.animationDelay = `${-(idx * (18 / items.length))}s`;
  });
  // click to open
  circularGallery.addEventListener('click', (e)=>{
    const polaroid = e.target.closest('.polaroid');
    if(!polaroid) return;
    const img = polaroid.querySelector('img');
    const src = img?.src;
    const caption = img?.alt || '';
    if(src) openPolaroid(src, caption);
  });
  // rotate 'front' class among items to bring each to front
  let frontIdx = 0;
  function updateFront(){
    items.forEach((el,i)=>{ if(i===frontIdx) el.classList.add('front'); else el.classList.remove('front'); });
    frontIdx = (frontIdx + 1) % items.length;
  }
  if(items.length){ updateFront(); setInterval(updateFront, 2500); }
}

/* ============================
   Video reveal + music sync
   ============================ */
const revealBtn = document.getElementById('revealVideo');
if(revealBtn){
  revealBtn.addEventListener('click', ()=>{
    if(videoCover) videoCover.style.display='none';
    if(surpriseVideo){
      surpriseVideo.style.display='block';
      try{ bgMusic.pause(); }catch(e){}
      surpriseVideo.play().catch(()=>{});
    }
  });
}
if(surpriseVideo){
  surpriseVideo.addEventListener('play', ()=>{ try{ bgMusic.pause(); }catch(e){} });
  surpriseVideo.addEventListener('pause', ()=>{
    // do nothing, manual resume handled on end
  });
  surpriseVideo.addEventListener('ended', ()=>{
    try{ bgMusic.play(); }catch(e){}
  });
}

function openPolaroid(src, caption){
  const overlay = document.createElement('div');
  overlay.style.position='fixed'; overlay.style.inset=0; overlay.style.background='rgba(2,6,23,0.7)';
  overlay.style.display='grid'; overlay.style.placeItems='center'; overlay.style.zIndex=9999;
  overlay.innerHTML = `
    <div style="max-width:92%;max-height:92%;background:white;border-radius:12px;padding:12px">
      <img src="${src}" style="max-width:100%;max-height:70vh;border-radius:8px;display:block;margin-bottom:8px">
      <div style="font-weight:700;color:#333">${caption}</div>
      <div style="margin-top:8px;text-align:right">
        <button id=\"closePol\" class=\"btn\">Close</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector('#closePol').addEventListener('click', ()=>overlay.remove());
  overlay.addEventListener('click', (ev)=>{ if(ev.target===overlay) overlay.remove(); });
}

/* ============================
   Balloons game & quiz
   ============================ */
const balloonsWrap = document.getElementById('balloons');
const wishReveal = document.getElementById('wishReveal');
balloonsWrap.addEventListener('click', (e)=>{
  const b = e.target.closest('.balloon');
  if(!b || b.classList.contains('popped')) return;
  b.classList.add('popped');
  wishReveal.textContent = b.dataset.wish || 'A wish for you!';
  startConfetti({x: b.getBoundingClientRect().left + 40, y: b.getBoundingClientRect().top + 40});
});

document.querySelectorAll('#funSection .btn').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    const answer = e.currentTarget.dataset.answer;
    const result = document.getElementById('quizResult');
    // naive correct = B (change as needed)
    if(answer === 'B') result.textContent = 'Correct! She loves samosa 😄';
    else result.textContent = 'Nice guess — close! Try another.';
  });
});

/* ============================
   Surprise box open + reveal content
   ============================ */
const surpriseBox = document.getElementById('surpriseBox');
const giftReveal = document.getElementById('giftReveal');
const poemEl = document.getElementById('poem');
const qrEl = document.getElementById('qr');

surpriseBox.addEventListener('click', openBox);
surpriseBox.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') openBox(); });

let boxOpened = false;
function openBox(){
  if(boxOpened) return;
  boxOpened = true;
  surpriseBox.classList.add('box-open');
  surpriseBox.textContent = 'Opening...';
  // animate then reveal
  setTimeout(()=>{
    surpriseBox.textContent = '🎉 Opened!';
    // reveal poem and QR alternately
    poemEl.classList.remove('hidden');
    qrEl.classList.remove('hidden');
    startConfetti();
    spawnPetals(document.getElementById('poemPetals'));
  }, 900);
}

/* Floating petals for poem */
function spawnPetals(container){
  if(!container) return;
  for(let i=0;i<24;i++){
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.left = Math.random()*100 + '%';
    p.style.top = (-10 - Math.random()*30) + 'px';
    const duration = 6 + Math.random()*6;
    p.style.animation = `fall ${duration}s linear ${Math.random()*3}s infinite`;
    container.appendChild(p);
  }
}

/* Global petals background */
function startGlobalPetals(){
  if(!globalPetals) return;
  // initial fill
  for(let i=0;i<36;i++) addPetal(globalPetals, true);
  // spawn over time
  setInterval(()=> addPetal(globalPetals, false), 500);
}
function addPetal(container, randomY){
  const p = document.createElement('div');
  p.className = 'petal';
  const size = 10 + Math.random()*14;
  p.style.width = size + 'px';
  p.style.height = size + 'px';
  p.style.left = Math.random()*100 + '%';
  p.style.top = randomY ? (Math.random()*100)+'%' : (-10 - Math.random()*20)+'px';
  const duration = 10 + Math.random()*10;
  const delay = Math.random()*5;
  const rotate = Math.random() > 0.5 ? 180 : -180;
  p.style.opacity = 0.75 + Math.random()*0.25;
  p.style.animation = `fall ${duration}s linear ${delay}s infinite`;
  p.style.transform = `rotate(${rotate}deg)`;
  container.appendChild(p);
  // cleanup old petals to avoid DOM bloat
  setTimeout(()=>{ if(p.parentNode) p.parentNode.removeChild(p); }, (duration+delay)*1000 * 2);
}

/* ============================
   Final surprise button
   ============================ */
document.getElementById('finalBtn').addEventListener('click', ()=>{
  // reveal hidden note overlay
  const nm = nameInput.value.trim() || 'Madhulagnaa';
  const overlay = document.createElement('div');
  overlay.style.position='fixed'; overlay.style.inset=0; overlay.style.background='rgba(2,6,23,0.85)';
  overlay.style.display='grid'; overlay.style.placeItems='center'; overlay.style.zIndex=9999;
  overlay.innerHTML = `
    <div style="width:92%;max-width:520px;background:linear-gradient(180deg,#fff,#fffcf8);border-radius:16px;padding:20px;text-align:center;color:#111">
      <h2 style="margin:0 0 6px;font-family:'Great Vibes',cursive;font-size:2rem;color:#ff6b9a">One last surprise</h2>
      <p style="color:#333;margin-top:6px">Dear ${nm}, your smile brightens everything. Here's to every adventure ahead — and to you, always.</p>
      <div style="margin-top:14px">
        <button id=\"closeFinal\" class=\"btn\">Close</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.getElementById('closeFinal').addEventListener('click', ()=>{ overlay.remove(); startConfetti(); });
});

/* ============================
   Small beat visualizer effect (reacts to music time)
   ============================ */
const beatVis = document.getElementById('beatVis');
let beatInterval = null;
function startBeatVisualization(){
  if(beatInterval) clearInterval(beatInterval);
  beatInterval = setInterval(()=>{
    const t = bgMusic.currentTime || 0;
    // simple pulsing effect, sync with audio amplitude approx by time
    const scale = 1 + (0.12 * Math.abs(Math.sin(t * 1.8)));
    beatVis.style.transform = `scale(${scale})`;
  }, 120);
}
bgMusic.addEventListener('play', startBeatVisualization);
bgMusic.addEventListener('pause', ()=>{ if(beatInterval) clearInterval(beatInterval); beatVis.style.transform='scale(1)'; });

/* ============================
   Accessibility: keyboard shortcuts
   ============================ */
window.addEventListener('keydown',(e)=>{
  if(e.key === 'm'){ // toggle music with 'm'
    musicToggle.click();
  } else if(e.key === 't'){ themeBtn.click(); }
});

/* ============================
   Helpful: prompt to replace placeholders
   ============================ */
console.log("Replace demo images, playlist links, QR target and video URLs in the HTML for full personalization.");

/* ============================
   Simple Auth Gate (client-side)
   ============================ */
const authOverlay = document.getElementById('authOverlay');
const authSubmit = document.getElementById('authSubmit');
const riddle = document.getElementById('riddle');

function normalize(str){
  return (str || '').toLowerCase().replace(/\s+/g,'').trim();
}

function showAuth(){
  authOverlay.style.display = 'grid';
}
function hideAuth(){
  if(authOverlay && authOverlay.parentNode){ authOverlay.parentNode.removeChild(authOverlay); }
}

// Expected answer for riddle (accepts minor spacing/case variations)
const expectedName = ['madhulagnaa'];

function validateAuth(){
  const ans = normalize(riddle.value);
  const ok = expectedName.includes(ans);
  if(ok){
    hideAuth();
    startConfetti();
    launchFireworksBurst();
    // Ensure music starts right after successful auth
    try{ bgMusic.play(); }catch(e){}
  } else {
    alert('Not quite! Try the sweet, shining name.');
  }
}

authSubmit.addEventListener('click', validateAuth);
riddle.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ e.preventDefault(); validateAuth(); }});

// Show on load
window.addEventListener('load', ()=>{
  showAuth();

  // Scroll-in animations using IntersectionObserver
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, {root:null, rootMargin:'0px 0px -10% 0px', threshold:0.12});

  document.querySelectorAll('section.card').forEach(sec=>{
    sec.classList.add('reveal');
    io.observe(sec);
  });
  // start global petals background
  startGlobalPetals();
  // set current year in footer
  const y = document.getElementById('yearNow');
  if(y){ y.textContent = String(new Date().getFullYear()); }
});

/* ============================
   Mini Game: Catch the Hearts
   ============================ */
(function heartsGame(){
  const area = document.getElementById('gameArea');
  const startBtn = document.getElementById('startGame');
  const scoreEl = document.getElementById('score');
  const timeEl = document.getElementById('time');
  if(!area || !startBtn) return;
  let score = 0, timeLeft = 15, timerId = null, spawnId = null;
  function spawnHeart(){
    const h = document.createElement('div');
    h.style.position='absolute';
    h.style.left = (Math.random()*(area.clientWidth-30))+'px';
    h.style.top = (Math.random()*(area.clientHeight-30))+'px';
    h.style.width='26px';h.style.height='26px';
    h.style.background='radial-gradient(circle at 30% 30%, #ffb3c7, #ff6f9a)';
    h.style.borderRadius='60% 60% 40% 40%';
    h.style.transform='rotate(45deg)';
    h.style.cursor='pointer';
    h.style.boxShadow='0 8px 18px rgba(0,0,0,.3)';
    area.appendChild(h);
    const remove = ()=>{ if(h.parentNode) h.parentNode.removeChild(h); };
    h.addEventListener('click', ()=>{ score++; scoreEl.textContent = String(score); startConfetti({x:h.getBoundingClientRect().left, y:h.getBoundingClientRect().top}); remove(); });
    setTimeout(remove, 1800);
  }
  function endGame(){
    clearInterval(timerId); clearInterval(spawnId);
    const msg = document.createElement('div');
    msg.style.position='absolute'; msg.style.inset='0'; msg.style.display='grid'; msg.style.placeItems='center'; msg.style.background='rgba(2,6,23,0.6)';
    msg.innerHTML = `<div style="background:var(--card);padding:12px 16px;border-radius:12px;border:1px solid var(--glass-border)">Time! Final score: <strong>${score}</strong></div>`;
    area.appendChild(msg);
    setTimeout(()=>msg.remove(), 1600);
  }
  startBtn.addEventListener('click', ()=>{
    area.innerHTML=''; score=0; timeLeft=15; scoreEl.textContent='0'; timeEl.textContent='15';
    timerId = setInterval(()=>{ timeLeft--; timeEl.textContent = String(timeLeft); if(timeLeft<=0) endGame(); }, 1000);
    spawnId = setInterval(spawnHeart, 450);
  });
})();


/* ============================
   Feedback sending via EmailJS
   ============================ */
// Configure these (or leave empty to use Gmail/web fallback)
const EMAILJS_SERVICE_ID = 'service_nof0mr7';
const EMAILJS_TEMPLATE_ID = 'template_bkuwbz4';
const EMAILJS_TO_EMAIL = 'subhasundarbarik@gmail.com';
const fbForm = document.getElementById('feedbackForm');
const fbName = document.getElementById('fbName');
const fbMessage = document.getElementById('fbMessage');
const fbSend = document.getElementById('fbSend');
const fbStatus = document.getElementById('fbStatus');

function setFbStatus(text, ok){ if(fbStatus){ fbStatus.textContent = text; fbStatus.style.color = ok ? '#8be28b' : 'var(--muted)'; } }

function sendFeedback(){
  const name = (fbName?.value || '').trim() || 'Anonymous';
  const message = (fbMessage?.value || '').trim();
  if(!message){ setFbStatus('Please write a message first.', false); return; }
  setFbStatus('Sending...', false);
  const canUseEmailJS = typeof emailjs !== 'undefined' && typeof emailjs.send === 'function' && EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID;
  if(canUseEmailJS){
    try{
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: EMAILJS_TO_EMAIL,
        from_name: name,
        message: message,
      }).then(()=>{
        setFbStatus('Sent! Thank you for sharing ❤️', true);
        if(fbMessage) fbMessage.value='';
      }).catch(()=>{
        fallbackMail(name, message);
      });
    } catch(e){
      fallbackMail(name, message);
    }
  } else {
    fallbackMail(name, message);
  }
}

if(fbSend){ fbSend.addEventListener('click', sendFeedback); }

function fallbackMail(name, message){
  try{
    // Save locally so it isn't lost
    const prev = JSON.parse(localStorage.getItem('pendingFeedback') || '[]');
    prev.push({ name, message, ts: Date.now() });
    localStorage.setItem('pendingFeedback', JSON.stringify(prev));
  }catch(_){/* ignore */}
  const subject = encodeURIComponent('Birthday Page Feedback');
  const body = encodeURIComponent(`From: ${name}\n\n${message}`);
  // Try to open Gmail compose in a new tab (works well on most browsers)
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAILJS_TO_EMAIL)}&su=${subject}&body=${body}`;
  const win = window.open(gmailUrl, '_blank');
  if(!win || win.closed || typeof win.closed === 'undefined'){
    // Fallback to mailto if popup blocked
    const link = document.createElement('a');
    link.href = `mailto:${EMAILJS_TO_EMAIL}?subject=${subject}&body=${body}`;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(()=>{ if(link.parentNode) link.parentNode.removeChild(link); }, 0);
  }
  setFbStatus('Opened your email composer with the message. Please send it.', true);
}

