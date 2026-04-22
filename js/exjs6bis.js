let max = 0;

for (let compteur = 1; compteur <= 5; compteur++) {
    let nombre = prompt("ecrire un chiffre")
    if (nombre > max) {
        max = nombre
    }
}

console.log(max);

// if (number>nombre3&&number<nombre4) {
//     console.log("yes")
// }    else {
//     console.log("non")


let positive = 0;
let negative = 0;

for (let compteur = 1; compteur <= 5; compteur++) {
    let nombre = Number(prompt("ecrire un chiffre"))
    if (nombre < 0) {
        negative = negative + 1
    }

    if (nombre > 0) {
        positive = positive + 1
    }

}

console.log("nombre negative " + negative);
console.log("nombre postive " + positive);



// ne pas laisser entrer quelqu'un de moins de 18ans
let maxAge = 18;



let age = Number(prompt("votre âge?"))

if (age >= maxAge) {
    alert("OK")
} else {
    alert("Non")
}




const seuilmajsalaire = 1800.00;
const majbas_salaire = 0.10;
const tauxcelib = 0.20;
const tauxnoncelib = 0.25;
const tauxenfant = 0.15;
const tauxmaxpart = 0.50;

let reponse;
let Nbenfants;
let Celib;
let montantRemuneration;
let tauxParticipation = 0;

Celib = prompt("l'employé est célibataire? Oui/Non")
Celib = Celib === 'Oui' || Celib === 'oui';
// if (Célib =='Oui' || Célib == 'oui'){
//     Célib = true;
// }
// else {
//     Célib = false;
// }

Nbenfants = parseInt(prompt("Nombre d'enfants?"));
remuneration = parseFloat(prompt("Montant du salaire?")).toFixed(2);

tauxParticipation = (Celib) ? tauxcelib : tauxnoncelib;
//  ou peut sécrire :
// if (Célib){
//     tauxParticipation = tauxcelib;
// } else {
//     tauxParticipation = tauxnoncelib;
// }
tauxParticipation += (Nbenfants * tauxenfant);

if (remuneration < seuilmajsalaire) {
    tauxParticipation += majbas_salaire;
}
if (tauxParticipation > tauxmaxpart) {
    tauxParticipation = tauxmaxpart;
}
tauxParticipation = (tauxParticipation * 100).toFixed(2);

console.log('Le taux de participation est ' + tauxParticipation + " %");
// ou
console.log(`Le taux de participation est ${tauxParticipation} % `);

