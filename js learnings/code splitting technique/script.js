let button = document.querySelector("button")

button.addEventListener("click",async function(){
       let heavy = await import("./heavy.js")
       heavy.heavyCode()
})