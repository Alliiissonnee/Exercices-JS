// 6 - Déclarer avec un let un mot, avec un prompt demander une lettre et le programme doit dire si la lettre est présente dans le mot 

let mot="Cyno";
let lettre=prompt("donne une lettre")
// console.log(mot.include(lettre))
if (lettre=="C"||lettre=="y"||lettre=="n"||lettre=="o"){
    console.log("la lettre fait partie du mot")
    }




// calculer moyenne et définir le nombre de chiffre supérieur à la moyenne



// for (let i =0; i < 5;i++ ) {
// if (tab[i]>moyenne){
//     supérieur++;

// }
// }
// console.log(supérieur)


let somme = 0;

for (let compt = 1; compt <= 5; compt++) {
  let prix = Number(prompt("ecrire un montant"))
  somme = somme + prix;
}

console.log("la somme est:" + somme)






// Recevoir un paiement

let paiement = Number(prompt("Payement"))

console.log("le paiement est de:" + paiement)


// Refund nb de billet

let Billet50 = 0;
let Billet20 = 0;
let Billet10 = 0;
let Billet5 = 0;
let Pièces2 = 0;
let Pièce1 = 0;

let refund = (paiement - somme)
console.log("le remboursement est de:" + refund)


while (refund >= 50) {
  refund -= 50;
  Billet50++
    
}



while (refund >= 20) {
  refund -= 20;
  Billet20++
    
}

while (refund >= 10) {
  refund -= 10;
  Billet10++
    
}
while (refund >= 5) {
  refund -= 5;
  Billet5++
    
}
while (refund >= 2) {
  refund -= 2;
  Pièces2++
    
}
while (refund >= 1) {
  refund -= 1;
  Pièce1++
    
}
// autre facon de faire :

// Billet10 = Math.floor(refund / 10);
// Billet5 = Math.floor((refund % 10) / 5);
// Pièces2 = Math.floor((refund % 5) / 2);
// Pièce1 = Math.floor((refund % 2) / 1);
console.log("le remboursement contient(Billet de 50 euros):" + Billet50)
console.log("le remboursement contient(Billet de 20 euros):" + Billet20)
console.log("le remboursement contient(Billet de 10 euros):" + Billet10)
console.log("le remboursement contient(Billet de 5 euros):" + Billet5)
console.log("le remboursement contient(Pièces de 2 euros):" + Pièces2)
console.log("le remboursement contient(Pièce de 1 euro):" + Pièce1)








// let negative=0;

// for(let compteur=1;compteur<=5;compteur++) {
// let nombre=Number(prompt ("ecrire un chiffre"))
// if (nombre<0){
//    negative = negative +1
// }

// if (nombre>0){
//     positive = positive +1
// }

// }

// console.log("nombre negative "+negative);
// console.log("nombre postive "+positive);





