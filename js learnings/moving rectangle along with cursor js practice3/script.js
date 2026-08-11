// window.addEventListener("mousemove", (details) => {
//   var rect = document.querySelector(".rect");
//   var xval = gsap.utils.mapRange(
//     0,
//     window.innerWidth,
//     100 + rect.getBoundingClientRect().width / 2,
//     window.innerWidth - (100 + rect.getBoundingClientRect().width / 2),
//     details.clientX
//   );
//   var yval = gsap.utils.mapRange(
//     0,
//     window.innerHeight,
//     100 + rect.getBoundingClientRect().height / 2,
//     window.innerHeight - (100 + rect.getBoundingClientRect().height / 2),
//     details.clientY
//   );

//   gsap.to(".rect", {
//     left: xval,
//     top: yval,
//     ease: Power3,
//   });
// });

// window.addEventListener("mousemove", function (details) {
//   var rect = document.querySelector(".rect");

//   var xval = gsap.utils.mapRange(
//     0,
//     window.innerWidth,
//     100 + rect.getBoundingClientRect().width / 2,
//     window.innerWidth - (100 + rect.getBoundingClientRect().width / 2),
//     details.clientX
//   );

//   var yval = gsap.utils.mapRange(
//     0,
//     window.innerHeight,
//     100 + rect.getBoundingClientRect().height / 2,
//     window.innerHeight - (100 + rect.getBoundingClientRect().height / 2),
//     details.clientY
//   );

//   gsap.to(".rect", {
//     left: xval,
//     top: yval,
//     ease: Power3,
//   });
// });

// window.addEventListener("mousemove", function (details) {
//   var rect = document.querySelector(".rect");

//   var xval = gsap.utils.mapRange(
//     0,
//     window.innerWidth,
//     100 + rect.getBoundingClientRect().width / 2,
//     window.innerWidth - (100 + rect.getBoundingClientRect().width / 2),
//     details.clientX
//   );

//   var yval = gsap.utils.mapRange(
//     0,
//     window.innerHeight,
//     100 + rect.getBoundingClientRect().height / 2,
//     window.innerHeight - (100 + rect.getBoundingClientRect().height / 2),
//     details.clientY
//   );

//   gsap.to(".rect", {
//     left: xval,
//     top: yval,
//   });
// });

window.addEventListener("mousemove", function (details) {
  var rect = document.querySelector(".rect");

  var xval = gsap.utils.mapRange(
    0,
    window.innerWidth,
    100 + rect.getBoundingClientRect().width / 2,
    window.innerWidth - (100 + rect.getBoundingClientRect().width / 2),
    details.clientX
  );

  var yval = gsap.utils.mapRange(
    0,
    window.innerHeight,
    100 + rect.getBoundingClientRect().height/2,
    window.innerHeight - (100 + rect.getBoundingClientRect().height / 2),
    details.clientY
  );


  // rect.style.left=xval+"px"
  // rect.style.top= yval+"px"
  // rect.transition="all linear 1s"
  gsap.to(rect, {
    left: xval,
    top: yval,
  });
});
