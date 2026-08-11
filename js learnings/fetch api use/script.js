function getUsers() {
  fetch("https://randomuser.me/api/?results=3")
    .then((raw) => raw.json())
    .then((data) => {
      document.querySelector(".user").innerHTML = "";
      data.results.forEach((user) => {
        // Create main container div
        const card = document.createElement("div");
        card.className =
          "max-w-sm bg-gray-800 rounded-xl shadow-md overflow-hidden";

        // Create inner flex container
        const innerDiv = document.createElement("div");
        innerDiv.className = "flex items-center p-6";

        // Create image
        const img = document.createElement("img");
        img.className =
          "h-16 w-16 rounded-full object-cover border-2 border-blue-500";
        img.src = user.picture.large;
        img.alt = "User avatar";

        // Create info div
        const infoDiv = document.createElement("div");
        infoDiv.className = "ml-4";

        // Create name (h2)
        const name = document.createElement("h2");
        name.className = "text-xl font-semibold text-gray-100";
        name.textContent = user.name.first + " " + user.name.last;

        // Create role (p)
        const phone = document.createElement("p");
        phone.className = "text-gray-200";
        phone.textContent = user.phone;

        // Create email (p)
        const email = document.createElement("p");
        email.className = "text-sm text-gray-400 mt-2";
        email.textContent = user.email;

        // Append elements
        infoDiv.appendChild(name);
        infoDiv.appendChild(phone);
        infoDiv.appendChild(email);

        innerDiv.appendChild(img);
        innerDiv.appendChild(infoDiv);

        card.appendChild(innerDiv);

        // Finally, append to body (or any container)
        document.querySelector(".user").appendChild(card);
      });
    });
}
getUsers();

document.querySelector("#refreshBtn").addEventListener("click", function () {
  getUsers();
});
