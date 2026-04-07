let time = 25 * 60;
let interval = null;

const timerEl = document.getElementById("timer");
const quoteEl = document.getElementById("quote");

const quotes = [
  "🍓 Focus gently, progress surely.",
  "🌙 Calm mind, strong work.",
  "✨ One step, one breath, one win.",
  "🍓 Soft focus beats hard stress."
];

function updateDisplay() {
  const minutes = String(Math.floor(time / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");
  timerEl.textContent = `${minutes}:${seconds}`;
}

function setTime(min) {
  stopTimer();
  time = min * 60;
  updateDisplay();
}

function startTimer() {
  if (interval) return; // already running

  if (isPomodoro) {
    interval = setInterval(() => {
      if (time > 0) {
        time--;
        updateDisplay();
      } else stopTimer();
    }, 1000);
  } else { // stopwatch
    interval = setInterval(() => {
      time++;
      updateDisplay();
    }, 1000);
  }
}

function stopTimer() {
  clearInterval(interval);
  interval = null;
}

/* Auto change quotes */
setInterval(() => {
  const random = Math.floor(Math.random() * quotes.length);
  quoteEl.textContent = quotes[random];
}, 15000);

/* Popup system */
const popups = document.querySelectorAll(".popup");
function closeAllPopups() {
  popups.forEach(p => p.style.display = "none");
}
function togglePopup(id) {
  const popup = document.getElementById(id);
  const isOpen = popup.style.display === "block";
  closeAllPopups();
  popup.style.display = isOpen ? "none" : "block";
}

/* Music system */
const player = document.getElementById("musicPlayer");
const tracks = [
  "sounds/rain.mp3",
  "sounds/lofi.mp3",
  "sounds/forest.mp3",
  "sounds/relax.mp3",
  "sounds/CAFE.mp3",
  "sounds/bird.mp3",
  "sounds/night.mp3"
];

function playMusic(index) {
  player.src = tracks[index];
  player.volume = document.getElementById("volumeSlider").value || 0.5;
  player.play().catch(err => console.log("Autoplay blocked:", err));
}

/* Volume control */
const volumeSlider = document.getElementById("volumeSlider");
volumeSlider.addEventListener("input", e => player.volume = e.target.value);

/* Theme system */
function setTheme(theme) {
  document.body.className = '';
  document.body.classList.add(theme);

  const video = document.getElementById("bgVideo");

  if (theme === "rainy") video.src = "vedios/rain.mp4";
  else if (theme === "forest") video.src = "vedios/forest.mp4";
  else if (theme === "rose") video.src = "vedios/rose.mp4";
  else if (theme === "space") video.src = "vedios/space.mp4";

  if (["rainy","forest","rose","space"].includes(theme)) {
    video.style.display = "block";
    video.muted = true;
    video.load();
    video.play().catch(err => console.log("Autoplay blocked:", err));
  } else {
    video.pause();
    video.style.display = "none";
  }
}

/* Mood Animations (fireflies, rainDrops, bubbles) */
function setMood(mood){
  const existingCanvas = document.getElementById('moodCanvas');
  if(existingCanvas) existingCanvas.remove();

  if(["fireflies","rainDrops","bubbles"].includes(mood)){
    const canvas = document.createElement('canvas');
    canvas.id='moodCanvas';
    canvas.style.position='fixed';
    canvas.style.top='0';
    canvas.style.left='0';
    canvas.style.width='100%';
    canvas.style.height='100%';
    canvas.style.pointerEvents='none';
    canvas.style.zIndex='0';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', ()=>{
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    if(mood==='fireflies') animateFireflies(ctx,canvas);
    if(mood==='rainDrops') animateRain(ctx,canvas);
    if(mood==='bubbles') animateBubbles(ctx,canvas);
  }
}

/* Fireflies animation */
function animateFireflies(ctx, canvas){
  const particles=[];
  for(let i=0;i<50;i++){
    particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*3+1,dx:(Math.random()-0.5),dy:(Math.random()-0.5)});
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(let p of particles){
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle='rgba(255,255,200,0.7)';
      ctx.fill();
      p.x+=p.dx; p.y+=p.dy;
      if(p.x>canvas.width)p.x=0;
      if(p.x<0)p.x=canvas.width;
      if(p.y>canvas.height)p.y=0;
      if(p.y<0)p.y=canvas.height;
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* Rain animation */
function animateRain(ctx, canvas){
  const drops=[];
  for(let i=0;i<200;i++){
    drops.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,l:Math.random()*20+10,speed:Math.random()*4+2});
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle='rgba(174,194,224,0.5)';
    ctx.lineWidth=1; ctx.lineCap='round';
    for(let d of drops){
      ctx.beginPath();
      ctx.moveTo(d.x,d.y);
      ctx.lineTo(d.x,d.y+d.l);
      ctx.stroke();
      d.y+=d.speed;
      if(d.y>canvas.height){d.y=-20; d.x=Math.random()*canvas.width;}
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* Bubbles animation */
function animateBubbles(ctx, canvas){
  const bubbles=[];
  for(let i=0;i<80;i++){
    bubbles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*8+2,speed:Math.random()*2+0.5});
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(let b of bubbles){
      ctx.beginPath();
      ctx.arc(b.x,b.y,b.r,0,Math.PI*2);
      ctx.fillStyle='rgba(173,216,230,0.6)';
      ctx.fill();
      b.y-=b.speed;
      if(b.y<-10){b.y=canvas.height+10;b.x=Math.random()*canvas.width;}
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* Pomodoro / Stopwatch toggle */
const pomodoroTab = document.getElementById("pomodoroTab");
const stopwatchTab = document.getElementById("stopwatchTab");
const pomodoroModes = document.getElementById("pomodoroModes");
let isPomodoro = true;

pomodoroTab.addEventListener("click", () => {
  if (isPomodoro) return;
  isPomodoro = true;
  pomodoroTab.classList.add("active");
  stopwatchTab.classList.remove("active");
  pomodoroModes.style.display = "flex";
  setTime(25);
});

stopwatchTab.addEventListener("click", () => {
  if (!isPomodoro) return;
  isPomodoro = false;
  stopwatchTab.classList.add("active");
  pomodoroTab.classList.remove("active");
  pomodoroModes.style.display = "none";
  setTime(0);
});

/* Notifications ON/OFF with fun effect */
let notificationsOn = false;
const notifyOnBtn = document.querySelector("#notifyPopup button:nth-child(2)");
const notifyOffBtn = document.querySelector("#notifyPopup button:nth-child(3)");

notifyOnBtn.addEventListener("click", () => {
  notificationsOn = true;
  alert("🔔 Notifications ON! Fun effect enabled!");
  document.body.style.animation = "pulse 1s infinite";
});

notifyOffBtn.addEventListener("click", () => {
  notificationsOn = false;
  alert("🔕 Notifications OFF!");
  document.body.style.animation = "none";
});

updateDisplay();


const clockTab = document.getElementById("clockTab");
let isClock = false;
let clockIntervalFS = null;

const fullscreenClockDiv = document.createElement("div");
fullscreenClockDiv.id = "fullscreenClockMode";
fullscreenClockDiv.classList.add("fullscreen-clock-mode");
document.body.appendChild(fullscreenClockDiv);

clockTab.addEventListener("click", () => {
  if (isClock) return;
  isClock = true;
  isPomodoro = false;

  // Active classes
  clockTab.classList.add("active");
  pomodoroTab.classList.remove("active");
  stopwatchTab.classList.remove("active");

  // Hide main card & controls
  document.querySelector(".card").style.display = "none";

  // Start system time
  function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");
    fullscreenClockDiv.textContent = `${h}:${m}:${s}`;
  }

  updateClock();
  clockIntervalFS = setInterval(updateClock, 1000);
});

// Deactivate Clock when Pomodoro/Stopwatch clicked
function deactivateClock() {
  if (!isClock) return;
  isClock = false;
  clearInterval(clockIntervalFS);
  fullscreenClockDiv.textContent = "";
  document.querySelector(".card").style.display = "block"; // card back
}

pomodoroTab.addEventListener("click", () => {
  deactivateClock();
  if (isPomodoro) return;
  isPomodoro = true;
  pomodoroTab.classList.add("active");
  stopwatchTab.classList.remove("active");
  clockTab.classList.remove("active");
  pomodoroModes.style.display = "flex";
  setTime(25);
});

stopwatchTab.addEventListener("click", () => {
  deactivateClock();
  if (!isPomodoro) return;
  isPomodoro = false;
  stopwatchTab.classList.add("active");
  pomodoroTab.classList.remove("active");
  clockTab.classList.remove("active");
  pomodoroModes.style.display = "none";
  setTime(0);
});
