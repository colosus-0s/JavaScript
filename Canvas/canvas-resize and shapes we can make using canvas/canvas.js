let canvas = document.querySelector("canvas");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let ctx = canvas.getContext("2d");

ctx.fillRect(100, 100, 100, 100);
ctx.fillStyle = "rgba(255,0,0,0.6)";
ctx.clearRect(120, 120, 60, 60);
ctx.fillRect(130, 130, 40, 40);
ctx.strokeStyle = "green";
ctx.strokeRect(125, 125, 50, 50);

ctx.fillStyle = "rgba(0,255,0,0.6)";
ctx.fillRect(400, 100, 100, 100);
ctx.fillStyle = "rgba(0,0,255,0.6)";
ctx.fillRect(250, 250, 100, 100);

ctx.beginPath();
ctx.moveTo(250, 150);
ctx.lineTo(250, 350);
ctx.lineTo(350, 350);
ctx.lineTo(350, 150);
ctx.lineTo(250, 150);
ctx.strokeStyle = "rgba(252,155,0,1)";
ctx.stroke();

ctx.beginPath();
ctx.arc(300, 450, 60, 0, Math.PI, false);
ctx.stroke();

for (let i = 0; i <= 1000; i++) {

    let interval = setInterval(() => {
      let r = Math.random() * 255;
      let g = Math.random() * 255;
      let b = Math.random() * 255;
      let a = Math.random()
      let x = Math.random() * window.innerWidth;
      let y = Math.random() * window.innerHeight;
      // ctx.beginPath();
      ctx.strokeStyle = `rgba(${r},${g},${b},${a})`;
      ctx.arc(x, y, 30, 0, Math.PI * 2, false);
      ctx.stroke();
    }, 200);
    setTimeout(() => {
      clearInterval(interval)
    }, 3000);
  
}
