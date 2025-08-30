var next = document.getElementById("next");
var prev = document.getElementById("prev");
var thumbnail = document.getElementsByClassName("thumbnail");
var hero = document.getElementById("main");
var backgroundImg = new Array(
    "gallery/9.jpg",
    "gallery/8.jpg",
    "gallery/2.jpg",
    "gallery/17.jpg",
    "gallery/16.jpg",
);
let i = 0;
next.onclick = function(){
    if(i < 4){
        hero.style.backgroundImage = 'url("'+backgroundImg[i+1]+'")';
        thumbnail[i+1].classList.add("active");
        thumbnail[i].classList.remove("active");
        i++;
       
    }
}
prev.onclick = function(){
    if(i > 0){
        hero.style.backgroundImage = 'url("'+backgroundImg[i-1]+'")';
        thumbnail[i-1].classList.add("active");
        thumbnail[i].classList.remove("active");
        i--;
    }
}
