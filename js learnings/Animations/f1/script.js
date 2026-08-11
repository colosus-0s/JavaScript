// gsap usages and examples and syntaxes and properties

// svgs

// let initialPath = `M 10 100 Q 500 100 990 100`;
// let finalPath = `M 10 100 Q 500 100 990 100`;

// let string = document.querySelector("#string");

// string.addEventListener("mousemove", function (event) {
//   initialPath = `M 10 100 Q ${event.x} ${event.y} 990 100`;
//   gsap.to("svg path", {
//     attr: {
//       d: initialPath,
//     },
//     duration: 0.1,
//     ease: "power3.out",
//   });
// });

// string.addEventListener("mouseleave", function (event) {
//   gsap.to("svg path", {
//     attr: {
//       d: finalPath,
//     },
//     duration: 0.8,
//     ease: "elastic.out(1,0.2)",
//   });
// });

// aniamted texts

// function breakText(){
// let h1 = document.querySelector("h1")
// let text = h1.textContent

// let splittedText = text.split("")
// let clutter = ""

// let halfValue = Math.floor(splittedText.length/2)

// splittedText.forEach(function(val,idx){
//       if(idx<halfValue){
//             clutter+=`<span class="a">${val}</span>`
//       }else{
//             clutter+=`<span class="b">${val}</span>`
//       }
// })
// h1.innerHTML =clutter
// }
// breakText()

// gsap.from("h1 .a",{
//       y:100,
//       duration:0.5,
//       opacity:0,
//       stagger:0.1,
//       })

//    gsap.from("h1 .b",{
//       y:100,
//       duration:0.5,
//       opacity:0,
//       stagger:-0.1,
//    })

// scrolling text animation


let tween = gsap.to(".marque",{
      xPercent:-100,
      duration:4,
      repeat:-1,
      ease:"none"
}).totalProgress(0.5)

let arrow = gsap.to(".marque img",{
      rotate:180
})

let scrollDown = true

window.addEventListener("wheel", function (event) {
  console.log(event.deltaY);
  if (event.deltaY > 0 &&!scrollDown) {
      scrollDown = true
      tween.play()
      arrow.play()
  } else if(event.deltaY< 0 && scrollDown) {
    scrollDown = false
    tween.reverse()
    arrow.reverse()
  }
});

// custom cursers

// let main = document.querySelector("#main")
// let cursor = document.querySelector("#cursor")

// let imageDiv = document.querySelector("#image")

// main.addEventListener("mousemove",function(dets){
//       gsap.to(cursor,{
//             x:dets.x,
//             y:dets.y,
//             duration:1,
//             ease:"back.out(1)",

//       })

// })

// imageDiv.addEventListener("mouseenter",function(){
//       cursor.innerHTML="view more"
//       gsap.to(cursor,{
//             // filter:"blur(10px)",
//             scale:4,
//             backgroundColor:"#ffff0062"

//       })
// })

// imageDiv.addEventListener("mouseleave",function(){
//       cursor.innerHTML=""

//       gsap.to(cursor,{
//             // filter:"blur(0px)",
//             scale:1,
//             backgroundColor:"#fff"
//       })
// })

// pinning text feature

// gsap.to(".page2 h1",{
//       transform:"translateX(-150%)",
//       scrollTrigger:{
//             trigger:".page2",
//             scroller:"body",
//             markers:true,
//             scrub:2,
//             start:"top 0%",
//             end:"top -250%",
//             pin:true,
//       }
// })

// gsap.to('#circle',{
//       x:500,
//       duration:2,
//       delay:1,
//       borderRadius:"10px",
//       backgroundColor:"crimson",
//       rotate:360,
//       repeat:-1,
//       yoyo:true

// })

// // let tl = gsap.timeline()

// // tl.to("#box1",{
// //       x:530,
// //       duration:1,
// //       delay:1,
// //       repeat:1,
// //       yoyo:true

// // })

// // tl.to("#box2",{
// //       x:530,
// //       duration:1,
// //       rotate:360,
// //       repeat:1,
// //       yoyo:true
// // })

// // tl.to("#box3",{
// //       x:530,
// //       duration:1,
// //       rotate:-360,
// //       repeat:1,
// //       yoyo:true

// // })

// // tl.to("#box4",{
// //       x:530,
// //       duration:1,
// //       repeat:1,
// //       yoyo:true
// // })

// gsap.from("#page1 #box",{
//       scale:0,
//       rotate:360,
//       duration:1,
//       // delay:1
//       scrollTrigger:{
//             trigger:"#page1 #box",
//             scroller:'body',
//             // markers:true,
//             start:"top 40%",
//             end:"top 20%",
//             scrub:2,
//             pin:true
//       }

// })
// gsap.to("#page2 #box",{
//       // scale:0,
//       x:530,
//       // rotate:360,
//       duration:1,
//       // delay:1,
//       scrollTrigger:{
//             trigger:"#page2 #box",
//             scroller:"body",
//             markers:true,
//             start:"top 60%",
//             end:"top 30%",
//             scrub:2,
//             pin:true
//       }

// })

// gsap.to("#page3 #box",{
//       scale:0,
//       rotate:360,
//       duration:1,
//       scrollTrigger:{
//             trigger:'#page3 #box',
//             scroller:'body',
//             // markers:true,
//             start:"top 50%",
//             end:"top 30%",
//             scrub:2
//       }
// })

// locomotive codes here

// const main = document.querySelector("#main")
// const scroll = new LocomotiveScroll({
//       el:document.querySelector("[data-scroll-container]"),
//       smooth:true,
//       lerp:0.01,
// })

// lenis code here

// let lenis = new Lenis()

// function raf(time){
//       lenis.raf(time)
//       requestAnimationFrame(raf)
// }

// requestAnimationFrame(raf)

// swiperjs code here

// let swiper = new Swiper('.swiper',{
//       effect:"cards",
//       grabCursor:true,
//       loop:true,
//       autoPlay:true
// })
