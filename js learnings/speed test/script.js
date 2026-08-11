const sentence = [
  [
    " Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel excepturi doloribus aperiam quae expedita animi, quaerat nihil ad aut distinctio inventore mollitia pariatur tempore nulla totam laboriosam incidunt culpa sapiente cumque in voluptates. Hic possimus at molestias aliquid iure, repudiandae dignissimos similique velit, maxime cum veniam aperiam voluptatibus natus labore vitae harum itaque facere atque quis alias? Vitae, ducimus",
  ],
  [
    "fugit aspernatur, eum delectus nam veniam voluptate explicabo culpa molestias dolorem? Eos maxime veritatis eligendi, est nostrum nisi laboriosam incidunt culpa sapiente cumque in voluptates. Hic possimus at molestias aliquid iure, repudiandae dignissimos similique velit, maxime cum veniam aperiam voluptatibus natus ",
  ],
  [
    "officiis delectus, nam sint quaerat rem iste temporibus recusandae fugiat quam possimus ipsam quasi veritatis modi quis repellat voluptatibus! Rerum beatae sit exercitationem, commodi inventore nulla saepe blanditiis ducimus sed cumque neque. Quasi hic tempora, ullam cupiditate asperiores libero, nesciunt explicabo sint provident architecto vel velit dolor corrupti consequatur",
  ],
  [
    "quas non in quaerat? Quis tempora quod mollitia rem repellat eius deserunt labore quas sed dignissimos at necessitatibus dolor nostrum accusantium, iste aperiam possimus ut cumque ipsum quasi animi. Quibusdam deleniti ipsa natus expedita maiores saepe alias.",
  ],
  [
    "labore vitae harum itaque facere atque quis alias? Vitae, ducimus recusandae illo inventore nam accusantium iste quo? Nesciunt, placeat? Ex cupiditate, earum dolore vel doloremque harum at eligendi aperiam ullam, tempore sapiente dicta.",
  ],
];



let btn = document.querySelector("button")
let input = document.querySelector("textarea")
btn.addEventListener("click",function(){
      let random = Math.floor(Math.random()*sentence.length)
      document.querySelector("#quote").textContent= sentence[random]


  input.value =""
  input.disabled = false

  startTime = Date.now()

      
})

