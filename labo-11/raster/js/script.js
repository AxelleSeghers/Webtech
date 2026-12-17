// js/script.js - oefening 2: het raster
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const kleuren = ["rood", "geel", "blauw", "wit"];

const knopref =document.querySelector(".opnieuw");
const mainref= document.querySelector("main")

function generate(){
     mainref.innerHTML = "";
 for(let teller =0; teller<300;teller++){
        const p =document.createElement("p")
        p.classList.add(kleuren[Math.floor(Math.random() * kleuren.length)]);
        mainref.append(p);
    };
}
generate();
knopref.addEventListener("click", generate);
   
