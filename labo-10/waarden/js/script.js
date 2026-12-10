// js/script.js - oefening 2: waarden en rekenen
// Schrijf onder elke opdracht je code. Alles verschijnt in de console.
// Regels: const tenzij je een reden hebt voor let, template literals, puntkomma's.

// 2.1 Maak variabelen voor je voornaam, je naam en je woonplaats.
//     Toon: Hallo, ik ben Bert Sterkx en ik woon in Antwerpen.
//     (met je eigen gegevens, in één template literal)
const naam ="Seghers";
const voornaam="Axelle"
const woonplaats="kapellen";
console.log(`Hallo, ik ben ${voornaam} ${naam} en ik woon in ${woonplaats}`)
// 2.2 Maak urenInEenDag, dagenInEenJaar en urenInEenJaar (die laatste bereken je).
//     Toon: In een jaar zijn er 8760 uren.
let UrenInEenDag =24;
let DagenInEenJaar =365;
let UrenInEenJaar = UrenInEenDag * DagenInEenJaar;
console.log(`In een jaar zijn er ${UrenInEenJaar}`);

// 2.3 Bereken op dezelfde manier het aantal minuten in een decennium (reken met 365 dagen).
//     Kies zelf goede namen. Toon: In een decennium zijn er ... minuten.
const AantalMin= 1140;
const AantalDagDecennium= DagenInEenJaar*10;
let MinInDecennium =AantalDagDecennium*AantalMin;
console.log(`In een deccenium zijn er ${MinInDecennium} minuten`)

// 2.4 Hoeveel seconden ben jij oud? Vertrek van je leeftijd in jaren.
//     Toon: Ik ben ongeveer ... seconden oud.
let leeftijd =23;
const AantalSeconden= 86400;
const LeeftijdInSeconden = leeftijd* AantalSeconden;
console.log(`Ik ben ongeveer ${LeeftijdInSeconden} seconden oud`)

// 2.5 Iemand is 912000000 seconden oud. Hoeveel volledige jaren is dat?
//     Toon: Wie 912000000 seconden oud is, is ... jaar.
const leeftijdInJaren= 912000000 / 60/ 60 / 24/ 365;

console.log(`Wie 912000000 seconden oud is, is ${Math.round(leeftijdInJaren)} jaar`);


// 2.6 Een rechthoek: basisInCm is 2, hoogteInCm is 3.
//     Toon: De oppervlakte is 6 cm².
//     Toon: De omtrek is 10 cm.
let basisInCm =2;
let hoogteIncm =3;
let oppervlakte =basisInCm*hoogteIncm;
let omtrek = 2*(basisInCm+hoogteIncm);
console.log(`De oppervlakte is ${oppervlakte} cm²`);
console.log(`De omtrek is ${omtrek} cm`)

// 2.7 Een koffie kost 3.2 euro. Je bestelt er 3.
//     Toon eerst het totaal zoals JavaScript het berekent.
//     Toon dan: Totaal: 9.60 euro

const koffie =3.2
let aantalProduct =3
let bestelling =koffie*aantalProduct;
console.log(`Totaal: ${bestelling}`);
console.log(`Totaal: ${bestelling.toFixed(2)}`);

// 2.8 Een string heeft eigenschappen en methods.
const zin = "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
let opvang;
//     Toon het aantal tekens van zin.
//     Toon alleen het stuk "French artist" (slice).
//     Toon de zin met "famous" vervangen door "known".
//     Toon de zin in hoofdletters.
//     Toon of het woord "dance" in de zin staat.
console.log(zin.length);
console.log(zin.slice(18, 31));
console.log(zin.replace("famous", "known"));
console.log(zin.toUpperCase());
console.log(zin.includes("dance"));



