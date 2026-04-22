let nombre1=12;
let nombre2=53;
let multiplication=nombre1*nombre2;

console.log(multiplication);

let nombre3=30
if (nombre3.between(1,30)) {
    console.log("yes")
}    else {
    console.log("non")
}

for(let compteur=1;compteur<=50;compteur++) {
    console.log(compteur);

}


const time = new Date();
console.log(time);



//Boucles, répétitions 
//for
//while

//conditionnel

let nom=prompt("Donnes-ton nom ?");

    console.log (nom.toUpperCase())

// if (nom=="Jérôme") {
//     console.log("Tu as le droit à un chocolat");
// }
// if (nom=="Caroline") {
//     console.log("CAROLINE");
// }

let mot="Cyno";
let lettre=prompt("donne une lettre")
if (lettre=="C"||lettre=="y"||lettre=="n"||lettre=="o"){
    console.log("la lettre fait partie du mot")
    }

console.log("Salut Caro");

/*

1 - Faire un programme permettant de mettre dans la console de 1 à 50
2 - Faire un programme permettant d'afficher dans la console la date et heure de l'ordinateur
3 - Faire un programme qui affiche dans la console le résultat d'une multiplication 12x53
4 - Demander avec un prompt un nom et l'afficher dans la console en majuscules
5 - Déclarer deux nombres (variables) (Ex : 1 et 10), demander avec un prompt un autre nombre et le programme doit déterminer si ce nombre est entre le deux autres nombres (Ex : si c'est 5 c'est oui, si c'est 15 c'est non)
6 - Déclarer avec un let un mot, avec un prompt demander une lettre et le programme doit dire si la lettre est présente dans le mot 

*/


