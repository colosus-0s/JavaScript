// var throttleFunction = (func, delay) => {
//   let prev = 0;
//   return (...args) => {
//     let now = new Date().getTime();
//     if (now - prev > delay) {
//       prev = now;

//       return func(...args);
//     }
//   };
// };

// var rect = document.querySelector(".center");

// rect.addEventListener(
//   "mousemove",
//   throttleFunction((dets) => {
//     var div = document.createElement("div");
//     div.classList.add("imagediv");
//     div.style.left = dets.clientX + `px`;
//     div.style.top = dets.clientY + `px`;

//     var img = document.createElement("img");
//     img.setAttribute(
//       "src",
//       "https://images.unsplash.com/photo-1741975520592-3a7fdaad929f?q=80&w=1449&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//     );

//     div.appendChild(img);
//     document.body.appendChild(div);

//     gsap.to(img, {
//       y:"0",
//       ease:Power1,
//       duration:.3
//     })

//     gsap.to(img,{
//       y:"100%",
//       ease:Power2,
//       delay:.4
//     })

//     setTimeout(function () {
//       div.remove();
//     }, 1000);
//   }, 100)
// );

// var throttleFunction = (func, delay) => {
//   var prev = 0;
//   return (...args) => {
//     let now = new Date().getTime();
//     if (now - prev > delay) {
//       prev = now;
//       return func(...args);
//     }
//   };
// };

// var rect = document.querySelector(".center");
// rect.addEventListener(
//   "mousemove",
//   throttleFunction((dets) => {
//     var div = document.createElement("div");
//     div.classList.add("imagediv");
//     div.style.left = dets.clientX + `px`;
//     div.style.top = dets.clientY + `px`;

//     var img = document.createElement("img");
//     img.setAttribute(
//       "src",
//       "https://images.unsplash.com/photo-1752350434950-50e8df9c268e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//     );

//     div.appendChild(img);
//     document.body.appendChild(div);

//     gsap.to(img, {
//       y: 0,
//       ease: Power2,
//       duration: 0.3,
//     });

//     gsap.to(img, {
//       y: "100%",
//       ease: Power1,
//       delay: 0.4,
//     });

//     setTimeout(function () {
//       div.remove();
//     }, 1000);
//   }, 100)
// );

// var throttleFunction = (func, delay) => {
//   var prev = 0;
//   return (...args) => {
//     let now = new Date().getTime();
//     if (now - prev > delay) {
//       prev = now;
//       return func(...args);
//     }
//   };
// };

// var rect = document.querySelector(".center");
// rect.addEventListener(
//   "mousemove",
//   throttleFunction((dets) => {
//     var div = document.createElement("div");
//     div.classList.add("imagediv");
//     div.style.left = dets.x + "px";
//     div.style.top = dets.y + "px";
//     document.body.appendChild(div);
//     var img = document.createElement("img");
//     img.setAttribute(
//       "src",
//       "https://images.unsplash.com/photo-1752350434950-50e8df9c268e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//     );
//     div.appendChild(img)

//     gsap.to(img,{
//       y:0,
//       ease:Power2,
//       duration:0.5
//     })

//     setTimeout(() => {
//       div.remove();
//     }, 1000);
//   }, 500)
// );

var throttleFunction = (func, delay) => {
  var prev = 0;
  return (...args) => {
    var now = new Date().getTime();
    if (now - prev > delay) {
      prev = now;

      return func(...args);
    }
  };
};

var rect = document.querySelector(".center");
rect.addEventListener(
  "mousemove",
  throttleFunction((dets) => {
    var div = document.createElement("div");
    div.classList.add("imagediv");
    div.style.left = dets.x + "px";
    div.style.top = dets.y + "px";

    document.body.appendChild(div);
    var img = document.createElement("img");
    img.setAttribute(
      "src",
      "https://images.unsplash.com/photo-1752350434950-50e8df9c268e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    );
    div.appendChild(img);

    gsap.to(img, {
      y: 0,
      ease: Power3,
      duration: 0.5,
    });

    setTimeout(function () {
      div.remove();
    }, 1000);
  }, 500)
);
