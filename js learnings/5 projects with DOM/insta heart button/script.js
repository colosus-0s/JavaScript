var con = document.querySelector(".container");
var i = document.querySelector("i");
con.addEventListener("dblclick", function () {
  i.style.transform = "translate(-50%, -50% ) scale(1)";
  i.style.color = "#dc3b3b";
  i.style.opacity = 0.8;



  setTimeout(() => {
      i.style.opacity=0
  }, 1000);
  setTimeout(function () {
    i.style.transform = "translate(-50%, -50% ) scale(0)";
    i.style.color = "#dc3b3b";
  }, 2000);
});
