// Select the form container
const remider = [];
const form = document.querySelector("form");
const formContainer = document.querySelector(".form-container");
const noteContainer = document.querySelector(".note-container");
const upBtn = document.querySelector("#upBtn");
const stack = document.querySelector(".stack");
const downBtn = document.querySelector("#downBtn");

// Input fields
const imageUrl = form.querySelector(
  "input[placeholder='https://example.com/photo.jpg']"
);
const fullName = form.querySelector("input[placeholder='Enter full name']");
const homeTown = form.querySelector("input[placeholder='Enter home town']");
const purpose = form.querySelector(
  "input[placeholder='e.g., Quick appointment note']"
);

// Radio buttons (category)
const categories = form.querySelectorAll("input[name='choose']");

// Buttons
const createBtn = form.querySelector(".create");
const closeBtn = form.querySelector(".close");
const addBtn = document.querySelector("#add-note");

// CODE STARTS HERE

function saveLocalStorage(obj) {
  if (localStorage.getItem("tasks") === null) {
    let oldTasks = [];
    oldTasks.push(obj);
    localStorage.setItem("tasks", JSON.stringify(oldTasks));
  } else {
    let oldTasks = localStorage.getItem("tasks");
    oldTasks = JSON.parse(oldTasks);
    oldTasks.push(obj);
    localStorage.setItem("tasks", JSON.stringify(oldTasks));
  }
}

addBtn.addEventListener("click", function () {
  noteContainer.style.display = "none";
  formContainer.style.display = "initial";
});
closeBtn.addEventListener("click", function () {
  formContainer.style.display = "none";
  noteContainer.style.display = "initial";
});

form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  const url = imageUrl.value.trim();
  const name = fullName.value.trim();
  const home = homeTown.value.trim();
  const purp = purpose.value.trim();

  let selectedValue = false;
  categories.forEach(function (dets) {
    if (dets.checked) {
      selectedValue = dets.value;
    }
  });

  if (url === "") {
    alert("please enter and image Url.");
    return;
  }

  if (name === "") {
    alert("Please enter your full name.");
    return;
  }

  if (home === "") {
    alert("Please enter your home town.");
    return;
  }
  if (purp === "") {
    alert("Please enter the purpose");
    return;
  }

  if (!selectedValue) {
    alert("Please select a catogory");
    return;
  }

  saveLocalStorage({
    url,
    name,
    home,
    purp,
    selectedValue,
  });

  form.reset();
  formContainer.style.display = "none";
  noteContainer.style.display = "initial";
  showCards()

});

function showCards() {
  stack.innerHTML=""
  let allTasks = JSON.parse(localStorage.getItem("tasks"));
  allTasks.forEach(function (task) {
    // Create main container
    const noteCard = document.createElement("div");
    noteCard.className = "note-card";

    // Left section
    const leftSection = document.createElement("div");
    leftSection.className = "left-section";

    const img = document.createElement("img");
    img.src = task.url;
    img.alt = "user";
    img.className = "profile-pic";

    const h3 = document.createElement("h3");
    h3.textContent = task.name;

    // Append to left section
    leftSection.appendChild(img);
    leftSection.appendChild(h3);

    // Right section
    const rightSection = document.createElement("div");
    rightSection.className = "right-section";

    const p1 = document.createElement("p");
    p1.innerHTML = `Home town <span>${task.home}</span>`;

    const p2 = document.createElement("p");
    p2.innerHTML = `Purpose <span>${task.purp}</span>`;

    const actions = document.createElement("div");
    actions.className = "actions";

    const callBtn = document.createElement("button");
    callBtn.className = "call";
    callBtn.innerHTML = '<i class="ri-phone-line"></i> Call';

    const msgBtn = document.createElement("button");
    msgBtn.className = "msg";
    msgBtn.textContent = "Message";

    actions.appendChild(callBtn);
    actions.appendChild(msgBtn);

    // Append to right section
    rightSection.appendChild(p1);
    rightSection.appendChild(p2);
    rightSection.appendChild(actions);

    // Append sections to card
    noteCard.appendChild(leftSection);
    noteCard.appendChild(rightSection);

    // Finally, add to body or any container
    document.querySelector(".stack").appendChild(noteCard);
    
  });
}
showCards();
updateStack();

function updateStack() {
  const cards = document.querySelectorAll(".stack .note-card");
  const total = cards.length;

  cards.forEach((card, i) => {
    // Reset everything first
    card.style.transition = "all 0.3s ease";
    card.style.zIndex = total - i;
    card.style.transform = `translateY(${i * 10}px) scale(${1 - i * 0.04})`;
    card.style.opacity = `${1 - i * 0.1}`;
  });
}
upBtn.addEventListener("click", function () {
  let lastChild = stack.lastElementChild;
  if (lastChild) {
    stack.insertBefore(lastChild, stack.firstElementChild);
    //update
    updateStack();
  }
});

downBtn.addEventListener("click", function () {
  let firstChild = stack.firstElementChild;
  if (firstChild) {
    stack.appendChild(firstChild);
    //update
    updateStack();
  }
});
