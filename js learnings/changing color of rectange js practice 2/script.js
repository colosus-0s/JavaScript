// var rect = document.querySelector(".center");

// rect.addEventListener("mousemove", function (details) {
//   var rectangleLocation = rect.getBoundingClientRect();
//   var insideRectVal = details.clientX - rectangleLocation.left;

//   if (insideRectVal < rectangleLocation.width / 2) {
//     var redColor = gsap.utils.mapRange(
//       0,
//       rectangleLocation.width / 2,
//       255,
//       0,
//       insideRectVal
//     );
//     gsap.to(rect, {
//       backgroundColor: `rgb(${redColor},0,0)`,
//       ease: Power2
//     });
//   } else {
//       var blueColor = gsap.utils.mapRange(
//             rectangleLocation.width/2,
//             rectangleLocation.width,
//             0,
//             255,
//             insideRectVal
//       );
//       gsap.to(rect, {
//             backgroundColor:`rgb(0,0,${blueColor})`,
//             ease:Power2
//       })
//   }
// });

// rect.addEventListener("mouseleave", function(){
//       gsap.to(rect, {
//             backgroundColor:`whitex`
//       })
// })

// var rect = document.querySelector(".center");

// rect.addEventListener("mousemove", function (details) {
//   // var rectangleLocation = rect.getBoundingClientRect()

//   // var insideRectVal = details.clientX- rectangleLocation.left

//   var rectangleLocation = rect.getBoundingClientRect();
//   var insideRectVal = details.clientX - rectangleLocation.left;
//   if (insideRectVal < rectangleLocation.width / 2) {
//     var redColor = gsap.utils.mapRange(
//       0,
//       rectangleLocation.width / 2,
//       255,
//       0,
//       insideRectVal
//     );

//     gsap.to(rect, {
//       backgroundColor: `rgb(${redColor},0,0)`,
//     });
//   } else {
//     var blueColor = gsap.utils.mapRange(
//       rectangleLocation.width / 2,
//       rectangleLocation.width,
//       0,
//       255,
//       insideRectVal
//     );
//     gsap.to(rect, {
//       backgroundColor: `rgb(0,0,${blueColor})`,
//     });
//   }
// });

// rect.addEventListener("mouseleave",function(){
//       gsap.to(rect, {
//             backgroundColor:`white`
//       })
// })

// var rect = document.querySelector(".center");

// rect.addEventListener("mousemove", function (details) {
//   var rectangleLocation = rect.getBoundingClientRect();
//   var insideRectVal = details.clientX - rectangleLocation.left;
//   if (insideRectVal < rectangleLocation.width / 2) {
//     var redColor = gsap.utils.mapRange(
//       0,
//       rectangleLocation.width / 2,
//       255,
//       0,
//       insideRectVal
//     );
//     gsap.to(rect, {
//       backgroundColor: `rgb(${redColor},0,0)`,
//       ease: Power2,
//     });
//   } else {
//     var blueColor = gsap.utils.mapRange(
//       rectangleLocation.width / 2,
//       rectangleLocation.width,
//       0,
//       255,
//       insideRectVal
//     );

//     gsap.to(rect, {
//       backgroundColor: `rgb(0,0,${blueColor})`,
//       ease: Power2,
//     });
//   }
// });

// rect.addEventListener("mouseleave", function () {
//   gsap.to(rect, {
//     backgroundColor: `white`,
//   });
// });

// var rect = document.querySelector(".center")
// rect.addEventListener("mousemove", function(details){
//   var rectangleLocation = rect.getBoundingClientRect()
//    var insideRectVal = details.clientX - rectangleLocation.left
//    if(insideRectVal < rectangleLocation.width/2){
//       var redColor = gsap.utils.mapRange(0,rectangleLocation.width/2,255,0,insideRectVal)

//       gsap.to(rect,{
//         backgroundColor:`rgb(${redColor},0,0)`,
//         ease:Power2
//       })

//    }else{
//     var blueColor = gsap.utils.mapRange(rectangleLocation.width/2,rectangleLocation.width, 0,255,insideRectVal)

//       gsap.to(rect,{
//         backgroundColor:`rgb(0,0,${blueColor})`,
//         ease:Power2
//       })
//    }

// })

// rect.addEventListener("mouseleave", function(){
//   gsap.to(rect,{
//     backgroundColor:`white`
//   })
// })

// var rect = document.querySelector(".center");

// rect.addEventListener("mousemove", function (details) {
//   var rectangleLocation = rect.getBoundingClientRect();
//   var insideRectVal = details.clientX - rectangleLocation.left;
//   if(insideRectVal< rectangleLocation.width/2){
//     var redColor = gsap.utils.mapRange(0,rectangleLocation.width/2,255,0,insideRectVal)

//     gsap.to(rect,{
//       backgroundColor:`rgb(${redColor}, 0, 0)`
//     })
//   }else{
//    var blueColor = gsap.utils.mapRange(rectangleLocation.width/2,rectangleLocation.width,0,255,insideRectVal)

//     gsap.to(rect,{
//       backgroundColor:`rgb(0, 0,${blueColor})`
//     })
//   }
// });

// var rect = document.querySelector(".center");
// rect.addEventListener("mousemove", function (dets) {
//   var rectangleLocation = rect.getBoundingClientRect();
//   var insideRectVal = dets.x - rect.getBoundingClientRect().left;
//   if (insideRectVal < rectangleLocation.width / 2) {
//     var redColor = gsap.utils.mapRange(
//       0,
//       rectangleLocation.width / 2,
//       255,
//       0,
//       insideRectVal
//     );

//     rect.style.backgroundColor = `rgb(${redColor},0,0)`;
//     rect.style.transition = `all 0.1s ease-in`;

//   } else {
//     var blueColor = gsap.utils.mapRange(
//       rectangleLocation.width / 2,
//       rectangleLocation.width,
//       0,
//       255,
//       insideRectVal
//     );
//     rect.style.backgroundColor = `rgb(0,0,${blueColor})`;
//     rect.style.transition = `all 0.1s ease-in`;
//   }
// });

// rect.addEventListener("mouseleave", function () {
//   rect.style.backgroundColor = `#fff`;
//   rect.style.transition = `all 0.1s ease-in`;
// });

var rect = document.querySelector(".center");
rect.addEventListener("mousemove", function (dets) {
  var rectangleLocation = rect.getBoundingClientRect();
  var insideRectVal = dets.x - rectangleLocation.left;
  if (insideRectVal < rectangleLocation.width / 2) {
    function mapRange(num, inMin, inMax, outMin, outMax) {
      return outMin + ((num - inMin) * (outMax - outMin)) / (inMax - inMin);
    }

    var redColor = mapRange(
      insideRectVal,
      0,
      rectangleLocation.width / 2,
      255,
      0
    );

    rect.style.backgroundColor = `rgb(${redColor},0,0)`;
    rect.style.transition = `all 0.3s ease`;
  } else {
    function mapRange(inMin, inMax, outMin, outMax, num) {
      return outMin + ((num - inMin) * (outMax - outMin)) / (inMax - inMin);
    }

    var blueColor = mapRange(
      rectangleLocation.width / 2,
      rectangleLocation.width,
      0,
      255,
      insideRectVal
    );

    rect.style.backgroundColor = `rgb(0,0,${blueColor})`;
    rect.style.transition = `all 0.3s ease`;
  }
});

rect.addEventListener("mouseleave", function () {
  rect.style.backgroundColor = `#fff`;
  rect.style.transition = `all 0.3s ease`;
});
