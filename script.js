let ad = document.getElementById("ad")
let cbtn = document.getElementById("cbtn")
let menuopen = document.getElementById("menuopen")
let menuclose = document.getElementById("menuclose")
let menucontainer = document.querySelector(".menucontainer")

cbtn.addEventListener("click", function() {
    ad.style.display = "none"
})

menuopen.addEventListener("click", function(){
    menucontainer.style.display = "block"
})

menuclose.addEventListener("click", function(){
    menucontainer.style.display = "none"
})

let opencontact = document.querySelector(".open-contact")
let contact = document.querySelector(".contact")
let overlay = document.querySelector(".overlay")
let closecontact  = document.querySelector(".close-contact")

opencontact.addEventListener("click",function(){
    contact.classList.remove("hide")
    overlay.classList.remove("hide")

})

closecontact.addEventListener("click",function(){
    contact.classList.add("hide")
    overlay.classList.add("hide")
})
