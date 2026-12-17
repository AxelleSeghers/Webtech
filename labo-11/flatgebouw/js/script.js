// js/script.js - oefening 3: het flatgebouw
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const raamref = document.querySelectorAll(".raam"); 
const knopref =document.querySelector(".deur");
const optellingref= document.querySelector(".plaatje");
const raamvol =document.querySelector(".raam.vol")

knopref.addEventListener("click", function(){
        raamref.forEach(function(raam) {
        const bewoners = Math.floor(Math.random() * 5) + 1;
        raam.textContent = bewoners;
        if(bewoners ==5)
        {
            raam.classList.add("vol");
        }
        else{
            raam.classList.remove("vol");

        }
    });
})
