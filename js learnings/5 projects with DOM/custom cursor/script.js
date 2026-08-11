// var cursor = document.querySelector(".cursor")
// var main = document.querySelector(".main")
// main.addEventListener("mousemove",function(e){


//             cursor.style.left=e.x +`px`
//             cursor.style.top=e.y +`px`
// })

var crsr = document.querySelector(".cursor")
var main = document.querySelector(".main")
main.addEventListener("mousemove",function(dets){
      // gsap.to(crsr,{
      //       left:dets.x+"px",
      //       top:dets.y+"px"
      // })

     var x = dets.clientX
      var y = dets.clientY


      var rect = crsr.getBoundingClientRect()
      var offsetX = rect.width/2
      var offsetY = rect.width/2


      crsr.style.transform=`translate(${x - offsetX}px, ${y - offsetY}px)`

      console.log(x,y)
})