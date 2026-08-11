// var timer = 60;
// var score = 0;

// var hitRn = 0;
// function increaseScore() {
//   score += 10;
//   document.querySelector("#scoreval").textContent = score;
// }

// function getNewHit() {
//   hitRn= Math.floor(Math.random() * 10);
//   document.querySelector("#Hitval").textContent = hitRn;
// }

// function makeBubble() {
//   var clutter = "";
//   for (var i = 1; i <= 168; i++) {
//     var rn = Math.floor(Math.random() * 10);
//     clutter += `<div class="bubble">${rn}</div>`;
//   }

//   document.querySelector(".pbtm").innerHTML = clutter;
// }

// function runTimer() {
//   var timerint = setInterval(function () {
//     if (timer > 0) {
//       timer--;
//       document.querySelector("#timerval").textContent = timer;
//     } else {
//       clearInterval(timerint);
//       document.querySelector(".pbtm").innerHTML=`<h1>Game Over</h1>`
//       // document.querySelector("#scoreval").innerHTML="0"
//     }
//   }, 1000);
// }

// document.querySelector(".pbtm")
// .addEventListener("click", function (dets) {
// var clickedNum = Number(dets.target.textContent)
// if(clickedNum === hitRn){
//   increaseScore();
//   makeBubble();
//   getNewHit();
// }

// });

// getNewHit();
// runTimer();
// makeBubble();

// var timer = 60;
// var score = 0;
// var hitRn = 0;

// function makeBubble() {
//   var clutter = "";
//   for (var i = 1; i <= 168; i++) {
//     var rn = Math.floor(Math.random() * 10);
//     clutter += `<div class="bubble">${rn}</div>`;
//   }
//   document.querySelector(".bottom").innerHTML = clutter;
// }
// makeBubble();

// function increaseScore() {
//   score += 10;
//   document.querySelector("#scoreval").textContent = score;
// }
// increaseScore();

// function getNewHit() {
//   hitRn = Math.floor(Math.random() * 10);
//   document.querySelector("#hitval").textContent = hitRn;
// }
// getNewHit()

// function runTimer(){
//   var timerint = setInterval(() => {
//     if(timer>0){
//       timer--
//       document.querySelector("#timerval").textContent=timer
//     }else{
//       clearInterval(timerint)
//       document.querySelector(".bottom").innerHTML=`<h1>GAME OVER</h1>`
//       document.querySelector("#scoreval").innerHTML="0"
//     }
//   }, 1000);
// }
// runTimer()

// document.querySelector(".bottom").addEventListener("click", function (dets) {
//   var clickedNum = Number(dets.target.textContent);
//   if (clickedNum === hitRn) {
//     increaseScore();
//     getNewHit();
//     makeBubble()
//   }
// });

// var timer = 60;
// var hitRn = 0;
// var score = 0;

// function makeBubble() {
//   var clutter = "";

//   for (var i = 1; i <= 168; i++) {
//     var rn = Math.floor(Math.random() * 10);
//     clutter += `<div class="bubble">${rn}</div>`;
//   }
//   document.querySelector(".bottom").innerHTML = clutter;
// }
// makeBubble();

// function runTimer() {
//   var timerInt = setInterval(function () {
//     if (timer > 0) {
//       timer--;
//       document.querySelector("#timerval").textContent = timer;
//     } else {
//       clearInterval(timerInt);
//     }
//   }, 1000);
// }
// runTimer();

// function getNewHit() {
//   hitRn = Math.floor(Math.random() * 10);
//   document.querySelector("#hitval").textContent = hitRn;
// }
// getNewHit();

// function increaseScore() {
//   score += 10;
//   document.querySelector("#scoreval").textContent = score;
// }
// increaseScore();

// document.querySelector(".bottom").addEventListener("click", function (dets) {
//   var clickedNum = Number(dets.target.textContent);
//   if (clickedNum === hitRn) {
//     increaseScore();
//     getNewHit();
//     makeBubble();
//   }
// });

// var timer = 6
// var score = 0
// var hitRn = 0

// function makeBubble(){
//   var clutter = ""

//   for(var i = 1; i<=168; i++){
//     var rn = Math.floor(Math.random()*10)
//     clutter += `<div class="bubble">${rn}</div>`
//   }
//   document.querySelector(".bottom").innerHTML= clutter
// }
// makeBubble()

// function runTimer(){
//   var timerInt = setInterval(function(){
//     if(timer > 0){

//       timer--;
//       document.querySelector("#timerval").textContent=timer
//     }else{
//       clearInterval(timerInt)
//       document.querySelector(".bottom").innerHTML=`<h1>Game Over</h1>`
//       document.querySelector("#scoreval").innerHTML=`0`
//       document.querySelector("#hitval").innerHTML=`0`
//     }
//   },1000)
// }
// runTimer()

// function getNewHit(){
//   hitRn = Math.floor(Math.random()*10)
//   document.querySelector("#hitval").textContent= hitRn

// }
// getNewHit()

// function increaseScore(){
//   score += 10
//   document.querySelector("#scoreval").textContent= score
// }
// increaseScore()

// document.querySelector(".bottom").addEventListener("click", function(dets){
//   var clickedNum = Number(dets.target.textContent)
//   if(clickedNum === hitRn){
//     increaseScore()
//     getNewHit()
//     makeBubble()

//   }
// })

//  var reset = document.querySelector(".container>button")
//  reset.addEventListener("click",function(){
//   makeBubble()
//   getNewHit()

//  })

// let timer = 60;
// let score = 0;
// hitRn = 0;

// function makeBubble() {
//   let clutter = "";
//   for (let i = 1; i <= 168; i++) {
//     let rn = Math.floor(Math.random() * 10);

//     clutter += `<div class="bubble">${rn}</div>`;
//   }
//   document.querySelector(".bottom").innerHTML = clutter;
// }
// makeBubble();

let bottom = document.querySelector(".bottom");
let hitVal = 0;
let score = 0;
function makeBubble() {
  for (let i = 0; i < 168; i++) {
    let rn = Math.floor(Math.random() * 10);
    let div = document.createElement("div");
    div.classList.add("bubble");
    div.textContent = rn;
    bottom.appendChild(div);
  }
}
makeBubble();
let bubble = document.querySelectorAll(".bubble");

let timer = 60;

let timerval = document.querySelector("#timerval");
let timerId = [];
function runTimer() {
  if (timer === 60) {
    for (let i = 0; i <= timer; i++) {
      let time = setTimeout(() => {
        timerval.textContent = timer--;
        if (timer === -1) {
          clearTimeout(time);
          bottom.innerHTML = "<h1>Game Over</h1>";
          document.querySelector("#hitval").textContent = 0;
          document.querySelector("#scoreval").textContent = 0;
        }
      }, i * 1000);
      timerId.push(time);
    }
  }
}

bottom.addEventListener("click", function (dets) {
  clickedNum = Number(dets.target.textContent);
  if (clickedNum === hitVal) {
    bottom.textContent = "";
    makeBubble();
    attachBubbleListeners();
    getNewHit();
    increaseScore();
  }
});

bubble.forEach(function (val) {
  val.addEventListener("click", runTimer);
});

function getNewHit() {
  hitVal = Math.floor(Math.random() * 10);
  document.querySelector("#hitval").textContent = hitVal;
}
getNewHit();

function attachBubbleListeners() {
  let bubbles = document.querySelectorAll(".bubble");

  bubbles.forEach(function (val) {
    val.addEventListener("click", runTimer);
  });
}

function increaseScore() {
  score += 10;
  document.querySelector("#scoreval").textContent = score;
}

let button = document.querySelector(".reset");
button.addEventListener("click", function () {
  bottom.innerHTML = "";
  timerId.forEach(function (val) {
    clearTimeout(val);
  });
  timerId = [];
  timer = 60;
  timerval.textContent = timer;
  makeBubble();
  attachBubbleListeners();
  getNewHit();
  score = 0;
  document.querySelector("#scoreval").textContent = score;
});
