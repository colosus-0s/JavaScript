// let email = document.querySelector("#email");
// let password = document.querySelector("#password");
// let form = document.querySelector("form");

// form.addEventListener("submit", function (dets) {
//   dets.preventDefault();
//   document.querySelector(".emailerror").textContent = "";
//   document.querySelector(".passworderror").textContent = "";

//   const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

//   const passwordRegex =
//     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

//     let isvalid = true
//   let emailans = emailRegex.test(email.value);
//   let passwordans = passwordRegex.test(password.value);

//   if (!emailans) {
//     document.querySelector(".emailerror").textContent = "Email is Incorrect";
//     document.querySelector(".emailerror").style.display = "initial";
//     isvalid = false
//   }
//   if (!passwordans) {
//     document.querySelector(".passworderror").textContent =
//       "password is incorrect";
//     document.querySelector(".passworderror").style.display = "initial";
//     isvalid = false
//   }

//   if(isvalid){
//       document.querySelector(".resultmessage").textContent="Everything is Correct"
//   }
// });

let form = document.querySelector("form");
let email = document.querySelector("#email");
let password = document.querySelector("#password");

form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  document.querySelector(".emailerror").textContent = "";
  document.querySelector(".passworderror").textContent = "";

  let isvalid = true;
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  let emailans = emailRegex.test(email.value);
  let passwordans = passwordRegex.test(password.value);

  if (!emailans) {
    document.querySelector(".emailerror").textContent = "Email is incorrect";
    document.querySelector(".emailerror").style.display = "initial";
    isvalid = false;
  }
  if (!passwordans) {
    document.querySelector(".passworderror").textContent =
      "Password in incorrect";
    document.querySelector(".passworderror").style.display = "initial";
    isvalid = false;
  }

  if (isvalid) {
    document.querySelector(".resultmessage").textContent =
      "Everything is correct";
  }
});

