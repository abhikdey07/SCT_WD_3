// QUESTION BANK (DIFFERENT FOR EACH LEVEL)
const questionBank = {
  easy: [
    {type:"single", q:"2+2?", o:["3","4","5"], a:"4"},
    {type:"multi", q:"Even numbers?", o:["2","3","4"], a:["2","4"]},
    {type:"fill", q:"Sun rises from ____", a:"east"},
    {type:"single", q:"Water color?", o:["Blue","Red"], a:"Blue"},
    {type:"single", q:"5-2?", o:["2","3"], a:"3"}
  ],

  medium: [
    {type:"single", q:"HTML stands for?", o:["Markup","Machine"], a:"Markup"},
    {type:"multi", q:"Frontend tech?", o:["HTML","Node","CSS"], a:["HTML","CSS"]},
    {type:"fill", q:"CSS is used for ____", a:"style"},
    {type:"single", q:"React is?", o:["Library","OS"], a:"Library"},
    {type:"single", q:"5*6?", o:["30","25"], a:"30"}
  ],

  hard: [
    {type:"single", q:"DOM stands for?", o:["Document Object Model","Data Object"], a:"Document Object Model"},
    {type:"multi", q:"Backend tech?", o:["Node","CSS","Python"], a:["Node","Python"]},
    {type:"fill", q:"HTTP 404 means ____", a:"not found"},
    {type:"single", q:"API means?", o:["Application Programming Interface","App Page"], a:"Application Programming Interface"},
    {type:"single", q:"JS framework?", o:["React","HTML"], a:"React"}
  ]
};

let questions=[],current=0,answers=[],timer,timeLeft=15;
let selectedDifficulty="easy";

// SELECT DIFFICULTY
document.querySelectorAll(".select-card").forEach(card=>{
  card.onclick=()=>{
    document.querySelectorAll(".select-card").forEach(c=>c.classList.remove("active"));
    card.classList.add("active");
    selectedDifficulty=card.dataset.value;
  };
});

// START
startBtn.onclick=()=>{
  questions = questionBank[selectedDifficulty]; // 🔥 FIXED
  answers = new Array(questions.length).fill(null);
  current = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  loadQ();
};

// LOAD QUESTION
function loadQ(){
  resetTimer();

  let q = questions[current];
  question.innerText = q.q;
  options.innerHTML = "";

  progressBar.style.width = ((current+1)/questions.length*100)+"%";

  if(q.type==="single"){
    q.o.forEach(opt=>{
      let d=document.createElement("div");
      d.className="option";
      d.innerText=opt;

      if(answers[current]===opt) d.classList.add("selected");

      d.onclick=()=>{
        document.querySelectorAll(".option").forEach(o=>o.classList.remove("selected"));
        d.classList.add("selected");
        answers[current]=opt;
      };

      options.appendChild(d);
    });
  }

  else if(q.type==="multi"){
    answers[current]=answers[current]||[];

    q.o.forEach(opt=>{
      let d=document.createElement("div");
      d.className="option";
      d.innerText=opt;

      if(answers[current].includes(opt)) d.classList.add("selected");

      d.onclick=()=>{
        d.classList.toggle("selected");

        if(answers[current].includes(opt)){
          answers[current]=answers[current].filter(v=>v!==opt);
        } else {
          answers[current].push(opt);
        }
      };

      options.appendChild(d);
    });
  }

  else if(q.type==="fill"){
    let input=document.createElement("input");
    input.placeholder="Type answer...";
    input.value=answers[current]||"";

    input.oninput=()=>answers[current]=input.value.toLowerCase();

    options.appendChild(input);
  }
}

// TIMER FIXED
function resetTimer(){
  clearInterval(timer);
  timeLeft=15;

  timer=setInterval(()=>{
    timeLeft--;
    document.getElementById("timer").innerText="00:"+(timeLeft<10?"0"+timeLeft:timeLeft);

    if(timeLeft<=0) nextQ();
  },1000);
}

// NAV
nextBtn.onclick=nextQ;
function nextQ(){
  current++;
  if(current<questions.length) loadQ();
  else showResult();
}

prevBtn.onclick=()=>{
  if(current>0){
    current--;
    loadQ();
  }
};

// RESULT
function showResult(){
  clearInterval(timer);

  let score=0;

  questions.forEach((q,i)=>{
    if(q.type==="single" && answers[i]===q.a) score++;
    else if(q.type==="multi" && JSON.stringify((answers[i]||[]).sort())===JSON.stringify(q.a.sort())) score++;
    else if(q.type==="fill" && answers[i]===q.a) score++;
  });

  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  let percent=Math.round(score/questions.length*100);

  let count=0;
  let interval=setInterval(()=>{
    count++;
    scoreCircle.innerText=count+"%";
    if(count>=percent) clearInterval(interval);
  },20);

  scoreText.innerText=`${score}/${questions.length}`;

 document.getElementById("performance").innerText =
  percent >= 80 ? "🔥 Excellent Performance!" :
  percent >= 50 ? "👍 Good Effort!" :
  "⚠️ Needs Improvement!";

  launchConfetti();
}

// SHORT CONFETTI
function launchConfetti(){
  const canvas=document.getElementById("confetti");
  const ctx=canvas.getContext("2d");

  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;

  let pieces=[];
  for(let i=0;i<40;i++){
    pieces.push({
      x:Math.random()*canvas.width,
      y:Math.random()*canvas.height,
      r:Math.random()*4+2,
      color:`hsl(${Math.random()*360},100%,50%)`
    });
  }

  let frame=0;
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    pieces.forEach(p=>{
      ctx.beginPath();
      ctx.fillStyle=p.color;
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();

      p.y+=3;
      if(p.y>canvas.height)p.y=0;
    });

    frame++;
    if(frame<100) requestAnimationFrame(draw);
    else canvas.remove();
  }

  draw();
}

// PROFILE FLOW
saveProfile.onclick=()=>{
  profileScreen.classList.remove("active");
  startScreen.classList.add("active");
};

// RESTART
restartBtn.onclick=()=>location.reload();