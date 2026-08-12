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