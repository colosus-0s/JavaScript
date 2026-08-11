const form = document.querySelector("form");
const username = document.querySelector("#name");
const role = document.querySelector("#role");
const bio = document.querySelector("#bio");
const photo = document.querySelector("#photo");
const userManager = {
  users: [],
  init: function () {
    form.addEventListener("submit", this.submitForm.bind(this));
  },
  submitForm: function (e) {
    e.preventDefault();
    this.addUser();
  },
  addUser: function () {
    this.users.push({
      username: username.value,
      role: role.value,
      bio: bio.value,
      photo: photo.value,
    });

    form.reset();
    this.renderUi();
  },
  renderUi: function () {
    document.querySelector(".users").innerHTML = "";

    this.users.forEach(function (user) {
      const card = document.createElement("div");
      card.className = `bg-white/90 backdrop-blur rounded-2xl shadow-xl p-8 flex flex-col items-center border border-blue-100 w-64 h-80 hover:scale-105 transition
                  `;
      //image
      const image = document.createElement("img");
      image.className = `w-28 h-28 rounded-full object-cover mb-5 border-4 border-blue-200 shadow`;
      image.src = user.photo;
      image.alt = "User Photo";
      card.appendChild(image);

      //name
      const name = document.createElement("h2");
      name.className = `text-2xl font-bold mb-1 text-blue-700`;
      name.textContent = user.username;
      card.appendChild(name);

      //Role
      const role = document.createElement("p");
      role.className = `text-purple-500 mb-2 font-medium`;
      role.textContent = user.role;
      card.appendChild(role);

      //Description
      const desc = document.createElement("p");
      desc.className = `text-gray-700 text-center overflow-y-hidden break-all max-h-20`;
      desc.textContent = user.bio;
      card.appendChild(desc);

      //finally append the card whenever needed, for example
      document.querySelector(".users").appendChild(card);
    });
  },
  removeUser: function () {},
};

userManager.init();


