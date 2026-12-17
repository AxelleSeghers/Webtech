// js/script.js - oefening 1: het paneel en de teller
// Lees de opgave. index.html en css/stijl.css wijzig je niet.co
//referenties

const knopref = document.querySelector(".paneelknop");
const paneelref = document.querySelector(".paneel");
const bestelref =document.querySelector(".bestel");
const tellerref =document.querySelector(".teller");

knopref.addEventListener("click", function(){
    paneelref.classList.toggle("open")
});
let teller =0;

bestelref.addEventListener("click", function (){
teller++;
tellerref.textContent = `${teller} koffie${teller==1 ? "": "s"} besteld`;
if (teller >=5){
    tellerref.classList.add("druk")
}
});
