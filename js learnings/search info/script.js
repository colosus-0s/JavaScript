const users = [
  {
    name: "amisha rathode",
    pic: "https://i.pinimg.com/736x/2f/49/df/2f49dfa3f97e24eec56d24e9d704c43b.jpg",
    bio: "silent chaos in a loud world 🖤⚫ | not for everyone",
  },
  {
    name: "Priya Sharma",
    pic: "https://i.pinimg.com/736x/40/ef/36/40ef364064de4c7ec6a9672443da40f9.jpg",
    bio: "dreamer under the stars 🌌 | lost in my own universe",
  },
  {
    name: "Kunal Desai",
    pic: "https://i.pinimg.com/736x/2f/e4/64/2fe4642b827029df8e299f5998117dc2.jpg",
    bio: "chasing shadows and sunsets 🌅 | silent rebel",
  },
  {
    name: "Neha Patel",
    pic: "https://i.pinimg.com/736x/00/2f/5c/002f5cd1f568d8252b2ca8a3ab24ff55.jpg",
    bio: "whispering winds and wild thoughts 🍃 | free spirit",
  },
  {
    name: "Rohan Singh",
    pic: "https://i.pinimg.com/736x/57/ed/10/57ed10178667bab8f5cca8ec105f3a2c.jpg",
    bio: "midnight thinker 🌙 | chaos in harmony",
  },
  {
    name: "Anjali Mehta",
    pic: "https://i.pinimg.com/736x/b1/e7/c8/b1e7c85cebbbe97008687a7ef63b6065.jpg",
    bio: "dancing with shadows 🖤 | soul of the night",
  },

  {
    name: "Vikram Kapoor",
    pic: "https://i.pinimg.com/736x/3c/77/62/3c77626bb46d1d645003f388aa7e915f.jpg",
    bio: "wandering soul under the moonlight 🌜 | seeker of silence",
  },
];

function showUsers(arr) {
  arr.forEach((user) => {
    const container = document.querySelector(".container");

    // create card
    const card = document.createElement("div");
    card.classList.add("card");

    // create img
    const img = document.createElement("img");
    img.setAttribute("src", user.pic);
    img.classList.add("bg-img");

    // create blurred layer
    const blurredLayer = document.createElement("div");
    blurredLayer.classList.add("blurred-layer");
    blurredLayer.style.backgroundImage = `url(${user.pic})`;

    // create content
    const content = document.createElement("div");
    content.classList.add("content");
    const h3 = document.createElement("h3");
    h3.textContent = user.name;
    const p = document.createElement("p");
    p.textContent = user.bio;

    // add to html
    container.appendChild(card);
    card.append(img);
    card.append(blurredLayer);
    card.append(content);
    content.appendChild(h3);
    content.append(p);
  });
}
showUsers(users);

let inp = document.querySelector(".inp");

inp.addEventListener("input", function () {
  let newUser = users.filter(function (user) {
    return user.name.toLowerCase().startsWith(inp.value.toLowerCase());
  });

  document.querySelector(".container").innerHTML = "";

  //     let card = document.querySelector(".card");

  if (newUser.length === 0) {
    let div = document.createElement("div");
    div.classList.add("not-found");
    div.textContent = "No user Found";


    document.querySelector(".container").appendChild(div);
  } else {
    showUsers(newUser);
  }

  //   showUsers(newUser);
});
