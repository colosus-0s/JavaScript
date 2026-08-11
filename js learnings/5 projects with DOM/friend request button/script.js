var add = document.querySelector(".add");
var friends = document.querySelector("h5");
var val = 0
add.addEventListener("click", function () {
      if(val == 0){

            friends.innerHTML = "Friends";
            friends.style.color="green"
            val = 1
            add.innerHTML="Remove Friend"
      }else{
            friends.innerHTML="Stranger"
            friends.style.color="red"
            val = 0
            add.innerHTML="Add Friends"


      }

});


