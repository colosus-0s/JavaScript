let tl = gsap.timeline();
gsap.from("h2", {
  y: -20,
  opacity: 0,
  duration: 1,
});
// tl.from("h4", {
//   y: -20,
//   opacity: 0,
//   duration: 0.5,
//   stagger: 0.1,
// });

let menu = document.querySelector("#nav i");
let cross = document.querySelector("#part2 i");

tl.to("#part2", {
  right: 0,
  duration: 0.2,
});

tl.from("#part2 h4", {
  x: 150,
  duration: 0.4,
  stagger: 0.1,
  opacity: 0,
});

tl.from("#part2 i", {
  opacity: 0,
});

tl.pause();

menu.addEventListener("click", function () {
  tl.play();
});
cross.addEventListener("click", function () {
  tl.reverse();
});

tl.from("#text", {
  y: -40,
  opacity: 0,
  scale: 0,

  duration: 0.5,
  //   stagger: 0.1,
  scrollTrigger: {
    trigger: "#text",
    scroller: "body",
    start: "top 30%",
    end: "top 20%",
    //     markers: true,
    scrub: 2,
  },
});

tl.from("#impulse", {
  y: -40,
  // color:"crimson",
  opacity: 0,
  // scale:0.2,
  duration: 0.5,
  scrollTrigger: {
    trigger: "#impulse",
    scroller: "body",
    start: "top 30%",
    end: "top 20%",
    //   markers: true,
    scrub: 1,
  },
  // stagger:0.3
});

tl.to("#line", {
  duration: 0.5,
  opacity: 1,
  y: -20,
  scrollTrigger: {
    trigger: "#line",
    scroller: "body",
    start: "top 55%",
    end: "top 20%",
    //   markers: true,
    scrub: 1,
  },
});

let h1 = document.querySelector("#quote");

let text =
  " “Like thunder before the storm, one impulse can shake everything.”";
// const h3 = document.querySelector("h3");
// let newText = text.split("");
// for (let i = 0; i < newText.length; i++) {
//   let span = document.createElement("span");
//   span.textContent = newText[i];
//   h3.appendChild(span);
// }

let splittedText = text.split("");

let halfValue = splittedText.length / 2;

let clutter = "";
splittedText.forEach(function (val, idx) {
  if (idx < halfValue) {
    clutter += `<span class="a">${val}</span>`;
  } else {
    clutter += `<span class="b">${val}</span>`;
  }
});

h1.innerHTML = clutter;

tl.from("#quote .a", {
  y: 50,
  opacity: 0,
  duration: 0.5,
  stagger: 0.05,
  scrollTrigger: {
    trigger: "#quote .a",
    scroller: "body",
    start: "top 40%",
    end: "top 10%",
    // markers: true,
    scrub: 2,
  },
});
tl.from("#quote .b", {
  y: 50,
  opacity: 0,
  duration: 0.5,
  stagger: -0.05,
  scrollTrigger: {
    trigger: "#quote .a",
    scroller: "body",
    start: "top 40%",
    end: "top 10%",
    // markers: true,
    scrub: 2,
  },
});

tl.from("#page1 #scroll h1", {
  transform: "translateX(-200%)",
  opacity: 0,
  scrollTrigger: {
    trigger: "#page1",
    scroller: "body",
    // markers:true,
    scrub: 2,
    start: "top 0%",
    end: "top -100%",
    pin: true,
  },
});

let string = document.querySelector("#string");

gsap.from("#string", {
  x: 400,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: "#string",
    scroller: "body",
    // markers: true,
    start: "top 30%",
    end: "top -40%",
    scrub: 2,
  },
});

let path = `M 150 50 Q 900 50 1750 50`;
let finalPath = `M 150 50 Q 900 50 1750 50`;

string.addEventListener("mousemove", function (dets) {
  let rect = string.getBoundingClientRect();
  let y = dets.clientY - rect.top;
  let x = dets.clientX - rect.left;
  // console.log(dets.y);
  path = `M 150 50 Q ${x} ${y} 1750 50`;
  gsap.to("svg path", {
    attr: {
      d: path,
    },
    duration: 0.1,
    overwrite: true,
    ease: "elastic.out(1, 0.3)",
  });
});

string.addEventListener("mouseleave", function (event) {
  gsap.to("svg path", {
    attr: {
      d: finalPath,
    },
    duration: 0.8,
    ease: "elastic.out(1,0.2)",
  });
});

let main = document.querySelector("#main");
let cursor = document.querySelector("#cursor");

let page = document.querySelector("#page2");
main.addEventListener("mousemove", function (dets) {
  gsap.to(cursor, {
    x: dets.x,
    y: dets.y,
    duration: 0.6,
    ease: "back.out(1)",
    // filter:"blur(20px)"
    mixBlendMode: "difference",
    filter: "blur(20px)",
  });
});

let tl2 = gsap.timeline()
// let day = document.querySelector("#day")

gsap.from("#day",{
  y:100,
  opacity:1,
  // duration:0.5,
  // delay:1,
  // stagger:0.02,
  scrollTrigger:{
    trigger:"#day",
    scroller:"body",
    // markers:true,
    start:"top 50%",
    end:"top 30%",
    scrub:1
  }
})
gsap.from("#clock",{
  y:-100,
  opacity:1,
  stagger:0.2,
    scrollTrigger:{
    trigger:"#clock",
    scroller:"body",
    // markers:true,
    start:"top 40%",
    end:"top 20%",
    scrub:1
  }

})

gsap.to("#date",{
  opacity:0,
  scrollTrigger:{
    trigger:"#date",
    scroller:"body",
    // markers:true,
    start:'top 5%',
    end:"top 0%",
    scrub:2,
  }
})





let tween = gsap
  .to(".marque", {
    xPercent: -100,
    duration: 4,
    repeat: -1,
    ease: "none",
  })
  .totalProgress(0.5);

let arrow = gsap.to(".marque img", {
  rotate: 180,
});

let scrollDown = true;

window.addEventListener("wheel", function (dets) {
  if (dets.deltaY > 0 && !scrollDown) {
    ((scrollDown = true), tween.play());
    arrow.play();
  } else if (dets.deltaY < 0 && scrollDown) {
    ((scrollDown = false), tween.reverse());
    arrow.reverse();
  }
});

// swiper.js

let wrapper = document.querySelector(".wrapper");

function createSwiper() {
  let swiper = document.createElement("div");
  swiper.classList.add("swiper");
  swiper.classList.add("mySwiper");
  let swiperWrapper = document.createElement("div");
  swiperWrapper.classList.add("swiper-wrapper");

  swiper.appendChild(swiperWrapper);
  wrapper.appendChild(swiper);
  // return swiper; // return the created swiper element
}



// Define three separate groups (arrays) of image URLs.
// Put the image URLs you want for each section here.
let groupA = [
  "./wallpaperflare.com_wallpaper.jpg",
  "./wallpaperflare.com_wallpaper.jpg",
  "./wallpaperflare.com_wallpaper.jpg",
];

let groupB = [
  "./wallpaperflare.com_wallpaper.jpg",
  "./wallpaperflare.com_wallpaper.jpg",
  "./wallpaperflare.com_wallpaper.jpg",
  "./wallpaperflare.com_wallpaper.jpg",
  "./wallpaperflare.com_wallpaper.jpg",
  "./wallpaperflare.com_wallpaper.jpg",
];

let groupC = [
  "./wallpaperflare.com_wallpaper.jpg",
  "./wallpaperflare.com_wallpaper.jpg",
  "./wallpaperflare.com_wallpaper.jpg",
];

let groups = [groupA, groupB, groupC];

function createSwiperSlide(swiperWrapperEl, imageSrc) {
  let swiperSlide = document.createElement("div");
  swiperSlide.classList.add("swiper-slide");
  swiperWrapperEl.appendChild(swiperSlide);
  let img = document.createElement("img");
  img.setAttribute("src", imageSrc);
  swiperSlide.appendChild(img);
}

// // Create one swiper per group
for (let i = 0; i < groups.length; i++) {
  createSwiper();
}

// let wrappers = document.querySelectorAll(".swiper-wrapper");
// wrappers.forEach(function (wrapperEl, idx) {
//   let group = groups[idx] || [];
//   group.forEach(function (src) {
//     createSwiperSlide(wrapperEl, src);
//   });
// });

let wrappers = document.querySelectorAll(".swiper-wrapper")

wrappers.forEach(function(wrapperEl,idx){
  let group = groups[idx]
  group.forEach(function(src){
    createSwiperSlide(wrapperEl,src)
  })
})

// let img = document.querySelectorAll(".swiper-slide img")
// img.forEach(function(val){
//   val.addEventListener("click",function(dets){
    
//   })
// })



// initialize a Swiper instance for each created .mySwiper
document.querySelectorAll('.mySwiper').forEach(function(el){
  new Swiper(el, {
    effect: 'cards',
    grabCursor: true,
    // autoplay: {
    //   delay: 1000,
    //   disableOnInteraction: false,
    // },
  });
});

let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]

setInterval(() => {
let hour = document.querySelector('#hour')  
let minute = document.querySelector("#minutes")
let second = document.querySelector("#seconds")
let day = document.querySelector("#day")

  let date = new Date()
  hour.textContent = String(date.getHours()).padStart(2, "0")
  minute.textContent = String(date.getMinutes()).padStart(2, "0")
  day.textContent = days[date.getDay()]
  second.textContent = String(date.getSeconds()).padStart(2, "0")
  // clock.textContent = date.toLocaleTimeString()
}, 1000);
  