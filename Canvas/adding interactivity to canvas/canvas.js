// let canvas = document.querySelector("canvas");
// canvas.width = window.innerWidth;
// canvas.height = window.innerHeight;
// let ctx = canvas.getContext("2d");


// let mouse = {
//       x:undefined,
//       y:undefined
// }

// window.addEventListener('mousemove',function(event){
//       mouse.x = event.x
//       mouse.y = event.y
// })

// function Circle(x, y, px, py, r) {
//   this.x = x;
//   this.y = y;
//   this.px = px;
//   this.py = py;
//   this.r = r

//   this.draw = function () {
//     ctx.beginPath();
//     ctx.arc(this.x, this.y, this.r, 0, 2 * Math.PI, false);
//     // ctx.strokeStyle = "blue";
//     ctx.stroke();
//     ctx.fill()
//   };
//   this.update = function () {
//     if (this.x + this.r >= window.innerWidth || this.x - this.r < 0) {
//       this.px = -this.px;
//     }
//     if (this.y + this.r >= window.innerHeight || this.y - this.r < 0) {
//       this.py = -this.py;
//     }
    
//     this.x += this.px;
//     this.y += this.py;

//     if(mouse.x - this.x< 50 && mouse.x - this.x > -50 && mouse.y - this.y<50 && mouse.y - this.y > -50){
//       if(this.r< 30){
//             this.r+=2

//       }
//     }else if(this.r >=2){
//       this.r -=1
//     }



//     this.draw()
//   };
// }


// let cirlceArray = [];

// for (let i = 0; i < 1000; i++) {
//   let r = Math.random()*20;
//   let x = Math.random() * (innerWidth - 2*r)+r;
//   let y = Math.random() * (innerWidth - 2*r)+r;
//   let px = (Math.random() - 0.5) *2 ;
//   let py = (Math.random() - 0.5) *2;

//   cirlceArray.push(new Circle(x, y, px, py, r));
// }
// // console.log(cirlceArray);

// // let circle = new Circle(x, y, px, py, r);

// function animate() {
//   requestAnimationFrame(animate);
//   ctx.clearRect(0, 0, innerWidth, innerHeight);
//   for (let i = 0; i < cirlceArray.length; i++) {
//     cirlceArray[i].update();
//   }
// }

// animate();


let canvas = document.querySelector("canvas");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let ctx = canvas.getContext("2d");

let maxRadius = 40;
let minRadius = 2;

let colorArray = [
  "#ffaa33",
  "#99ffaa",
  "#00ff00",
  "#4411aa",
  "#ff1100"
]
let mouse = {
      x:undefined,
      y:undefined
}

window.addEventListener('mousemove',function(event){
      mouse.x = event.x
      mouse.y = event.y
})

function Circle(x, y, px, py, r) {
  this.x = x;
  this.y = y;
  this.px = px;
  this.py = py;
  this.r = r
  this.color = colorArray[Math.floor(Math.random() * colorArray.length)]

  this.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, 2 * Math.PI, false);
    // ctx.strokeStyle = "blue";
    // ctx.stroke();
    ctx.fill()
    ctx.fillStyle = this.color
  };
  this.update = function () {
    if (this.x + this.r >= window.innerWidth || this.x - this.r < 0) {
      this.px = -this.px;
    }
    if (this.y + this.r >= window.innerHeight || this.y - this.r < 0) {
      this.py = -this.py;
    }
    
    this.x += this.px;
    this.y += this.py;

    if(mouse.x - this.x< 50 && mouse.x - this.x > -50 && mouse.y - this.y<50 && mouse.y - this.y > -50){
      if(this.r< maxRadius){
            this.r+=2

      }
    }else if(this.r >=minRadius){
      this.r -=1
    }



    this.draw()
  };
}


let cirlceArray = []

for (let i = 0; i < 200; i++) {
  let r = Math.random()*20;
  let x = Math.random() * (innerWidth - 2*r)+r;
  let y = Math.random() * (innerWidth - 2*r)+r;
  let px = (Math.random() - 0.5)  ;
  let py = (Math.random() - 0.5) ;

  cirlceArray.push(new Circle(x, y, px, py, r));
}
// console.log(cirlceArray);

// let circle = new Circle(x, y, px, py, r);

function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (let i = 0; i < cirlceArray.length; i++) {
    cirlceArray[i].update();
  }
}

animate();