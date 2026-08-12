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

// let canvas = document.querySelector("canvas");
// canvas.width = window.innerWidth;
// canvas.height = window.innerHeight;
// let ctx = canvas.getContext("2d");

// function Circle(x, y, dx, dy, radius,color) {
//   this.x = x;
//   this.y = y;
//   this.dx = dx;
//   this.dy = dy;
//   this.radius = radius;

//   this.draw = function () {
//     ctx.beginPath();
//     ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
//     // ctx.strokeStyle = color
//     ctx.stroke();
//     ctx.fillStyle=
//     ctx.fill()
//   };

//   this.update = function () {
//     if (
//       this.x + this.radius >= window.innerWidth ||
//       this.x - this.radius <= 0
//     ) {
//       this.dx = -this.dx;
//     }
//     if (
//       this.y + this.radius >= window.innerHeight ||
//       this.y - this.radius <= 0
//     ) {
//       this.dy = -this.dy;
//     }

//     this.x += this.dx;
//     this.y += this.dy;

//     this.draw();
//   };
// }

// // let circle = new Circle(x, y, dx, dy, radius);

// let circleArray = [];

// for (let i = 0; i < 100; i++) {
//   let radius = Math.random()*30

//   let x = Math.random() * (innerWidth - radius * 2) + radius;
//   let y = Math.random() * (innerHeight - radius * 2) + radius;
//   let dx = Math.random() - 0.5  ;
//   let dy = Math.random() - 0.5 ;
//   let r = Math.random()*255
//   let g = Math.random()*255
//   let b = Math.random()*255
//   let rgb = `rgb(${r},${g},${b})`
//   circleArray.push(new Circle(x, y, dx, dy, radius,rgb));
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

function Circle(x, y, px, py, r) {
  this.x = x;
  this.y = y;
  this.px = px;
  this.py = py;
  this.r = r

  this.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, 2 * Math.PI, false);
    // ctx.strokeStyle = "blue";
    ctx.stroke();
    ctx.fill()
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

    this.draw()
  };
}

let cirlceArray = [];

for (let i = 0; i < 100; i++) {
  let r = Math.random()*10;
  let x = Math.random() * (innerWidth - 2*r)+r;
  let y = Math.random() * (innerWidth - 2*r)+r;
  let px = (Math.random() - 0.5) * 4;
  let py = (Math.random() - 0.5) * 4;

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
