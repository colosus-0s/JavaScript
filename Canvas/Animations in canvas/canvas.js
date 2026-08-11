// let canvas = document.querySelector("canvas");
// canvas.width = window.innerWidth;
// canvas.height = window.innerHeight;
// let ctx = canvas.getContext("2d");

// // let x = Math.random() * window.innerWidth;
// // let y = Math.random() * window.innerHeight;
// // let dx = (Math.random() - 0.5) * 5; //velocity of our circle
// // let dy = (Math.random() - 0.5) * 5;
// // let radius = 30;

// function Circle(x, y, dx, dy, radius, color) {
//   this.x = x;
//   this.y = y;
//   this.dx = dx;
//   this.dy = dy;
//   this.radius = radius;
//   this.color = color;

//   this.draw = function () {
//     ctx.beginPath();
//     ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
//     ctx.strokeStyle = color;
//     ctx.stroke();
//     ctx.fillStyle = this.color;
//     ctx.fill();
//   };
//   this.update = function () {
//     if (
//       this.x + this.radius >= window.innerWidth ||
//       this.x - this.radius <= 0
//     ) {
//       this.dx = -this.dx;
//     }
//     if (this.y + this.radius > window.innerHeight || this.y - this.radius < 0) {
//       this.dy = -this.dy;
//     }
//     this.x += this.dx;
//     this.y += this.dy;
//     this.draw();
//   };
// }

// // let circle = new Circle(x, y, dx, dy, radius);

// let circleArray = [];
// for (let i = 0; i < 200; i++) {
//   let radius = Math.random() * 30;

//   let x = Math.random() * (innerWidth - radius * 2) + radius;
//   let y = Math.random() * (innerHeight - radius * 2) + radius;
//   let dx = Math.random() - 0.5 ; //velocity of our circle
//   let dy = Math.random() - 0.5 ;
//   let r = Math.random() * 255;
//   let g = Math.random() * 255;
//   let b = Math.random() * 255;
//   let a = Math.random()
//   let rgb = `rgb(${r},${g},${b})`;
//   circleArray.push(new Circle(x, y, dx, dy, radius, rgb));
// }
// console.log(circleArray);

// function animate() {
//   requestAnimationFrame(animate);
//   ctx.clearRect(0, 0, innerWidth, innerHeight);

//   for (let i = 0; i < circleArray.length; i++) {
//     circleArray[i].update();
//   }
// }
// animate();

let canvas = document.querySelector("canvas");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let ctx = canvas.getContext("2d");

function Circle(x, y, dx, dy, radius,color) {
  this.x = x;
  this.y = y;
  this.dx = dx;
  this.dy = dy;
  this.radius = radius;

  this.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    // ctx.strokeStyle = color
    ctx.stroke();
    ctx.fillStyle=
    ctx.fill()
  };

  this.update = function () {
    if (
      this.x + this.radius >= window.innerWidth ||
      this.x - this.radius <= 0
    ) {
      this.dx = -this.dx;
    }
    if (
      this.y + this.radius >= window.innerHeight ||
      this.y - this.radius <= 0
    ) {
      this.dy = -this.dy;
    }

    this.x += this.dx;
    this.y += this.dy;

    this.draw();
  };
}

// let circle = new Circle(x, y, dx, dy, radius);

let circleArray = [];

for (let i = 0; i < 100; i++) {
  let radius = Math.random()*30

  let x = Math.random() * (innerWidth - radius * 2) + radius;
  let y = Math.random() * (innerHeight - radius * 2) + radius;
  let dx = Math.random() - 0.5  ;
  let dy = Math.random() - 0.5 ;
  let r = Math.random()*255
  let g = Math.random()*255
  let b = Math.random()*255
  let rgb = `rgb(${r},${g},${b})`
  circleArray.push(new Circle(x, y, dx, dy, radius,rgb));
}

console.log(circleArray);

function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, innerWidth, innerHeight);  

  for (let i = 0; i < circleArray.length; i++) {
    circleArray[i].update();
  }
}
animate();

// let canvas = document.querySelector("canvas")
// canvas.width = window.innerWidth
// canvas.height = window.innerHeight

// let ctx = canvas.getContext('2d')
// let x = 400
// let y = 400
// let r = 20
// ctx.beginPath()
// ctx.arc(x,y,r,0,2*Math.PI,false)
// ctx.strokeStyle = "blue"
// ctx.stroke()

// function animate(){
//     requestAnimationFrame(animate)

// }

// animate()

