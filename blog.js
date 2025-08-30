"use strict";

const userId = {
    name: null,
    identify: null,
    Image: null,
    message: null,
    date: null
}

const usercomment = document.querySelector(".usercomment");
const Post = document.querySelector("#post");
const comments = document.querySelector(".comments");
const userName = document.querySelector(".user");

usercomment.addEventListener("input", e => {
    if (!usercomment.value){
        Post.setAttribute("disabled", "disabled");
        Post.classList.remove("abled")
    }
    else{
        Post.removeAttribute("disabled");
        Post.classList.add("abled")
    }
})

function addpost(){
    console.log("the button works");
    if(!usercomment.value) return;
    userId.name = userName.value;
    if(userId.name === "Kirti Patidar"){
        userId.identify = false;
        userId.Image = "user1.png";
    }
    else{
        userId.identify = true;
        userId.Image = "user.jpg"
    }
  userId.message = usercomment.value;
  userId.date = new Date().toLocaleString();
  let posted = 
  `<div class="parents">
    <img src= "${userId.Image}">
    <div>
     <h1>${userId.name}<h1>
     <p>${userId.message}</p>
     <div class="engagements"><img src="like.png"><img src="share.png"></div>
     <span class="date">${userId.date}</span>
    </div>
  </div>`;

  comments.innerHTML += posted;
  usercomment.value = " ";
}

Post.addEventListener("click", addpost)
