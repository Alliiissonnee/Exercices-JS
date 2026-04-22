// // Exercice 1.1

// A = 1;
// B = A + 3;
// A = 3;
// console.log(A);
// console.log(B);

// // Exercice 1.6
// a = 5;
// b = 9;
// a = b;
// b = a;

// // Exercice 1.7
// a = 12;
// b = 3;
// c = 8;
// b = a;
// c = b;
// a = c;

// // Exercice 2.1

// val = 231;
// double = val * 2;
// console.log(val);
// console.log(double);

// // Exercice 2.2

// nombre = prompt("donner un chiffre");
// nombre = nombre * nombre;
// // nombre=nombre**2
// console.log("nombre au carré est   " + nombre)

// // Exercice 2.3

// prix = prompt("donner un prix");
// console.log("le prix HT est " + prix);
// let tva = 0.12;
// let tt = (prix * tva) / 100;
// let ttc = prix - tt;
// console.log("le prix ttc est " + ttc);

// // Exercice 2.4

// let text = "belle marquise ";
// let text2 = " vos beaux yeux "
// let text3 = " me font ";
// let text4 = " mourir d'amour ";
// console.log(text + text2 + text3 + text4);

// // Exercice 3.2

// positif = 0;
// negatif = 0;
// for (let compt = 1; compt <= 2; compt++) {
//     let nombre = Number(prompt("ecrire un chiffre"))
//     if (nombre > 0) {
//         positif = positif + 1;
//     }
//     if (nombre < 0) {
//         negatif = negatif + 1;
//     }
// }
// console.log(positif);
// console.log(negatif);

// // Exercice 3.3


// let name0 = prompt("écrire un nom");
// let name1 = prompt("écrire un 2ème nom");
// let name3 = prompt("écrire un 3ème nom");

// if (name0 < name1 && name1 < name3) {
//     console.log("c'est dans l'ordre alphabetique");
// }
// else {
//     console.log("ce n'est pas dans l'ordre alphabétique");
// }

// // Exercice 3.6


// let age = prompt("Age de l'enfant?")
// if (age >= 6 && age <= 7) {
//     console.log("Poussin")
// }
// else if (age >= 8 && age <= 9) {
//     console.log("Pupille");
// }
// else if (age>=10 && age <= 11){
//     console.log("minime");
// }
// else if (age>=12){
//     console.log("cadet");
// }

// // Exercice 4.3

// let heure = prompt("heure");
// let minute = prompt("minutes");
// let seconds = prompt("seconds");
// let hour=parseInt(heure);
// let minuts=parseInt(minute);
// let sec=parseInt(seconds);

// sec = parseInt(seconds)+1 

// if (sec > 59) {
//     minuts = parseInt(minute)+ 1;
//     sec = 0;

//     if (minuts > 59) {
//         hour = parseInt(heure)+ 1;
//         minuts = 0;
//     }

//     if (hour == 24) {
//         hour = 0;
//     }
// }



// console.log("Dans une seconde il sera", hour, minuts, sec);

// // Exercice 4.5

// let sexe = prompt("Êtes vous un homme ou une femme?")

// if (sexe == "homme") {
//     let ageh = prompt("Quel âge avez-vous?");
//     if (ageh >= 20) {
//         console.log("Vous êtes imposable");
//     }
//     else {
//         console.log("vous n'êtes pas imposable");
//     }
// }

// if (sexe == "femme") {
//     let agef = prompt("Quel est vôtre âge? ");
//     if (agef > 18 && agef < 35) {
//         console.log("Sorry... Vous êtes imposable");
//     }
//     else {
//         console.log("vous n'êtes pas imposable");
//     }



// }
// // Exercice 4.6

// let candidat1=prompt("Pourcentage 1er candidat");
// let candidat2=prompt("Pourcentage 2ème candidat");
// let candidat3=prompt("Pourcentage 3ème candidat");
// let candidat4=prompt("Pourcentage 4ème candidat");

// console.log(candidat1);
// console.log(candidat2);
// console.log(candidat3);
// console.log(candidat4);

// if (candidat1>50){
//     console.log("Le candidat1 est élu FELICIATION !!!");
// }
// if (candidat1>=12.5 && candidat1<50){
//     console.log("le candidat1 passe au 2nd tour");
//     if (candidat1>candidat2 || candidat1>candidat3 || candidat1>candidat4){
//     console.log("Favorable");
//     }
//     else if (candidat1<candidat2 || candidat1<candidat3 || candidat1<candidat4){
//         console.log("Defavorable");
//     }
// }

// // Exercice 4.7

// let age = prompt("Quel est votre âge?");
// let duree = prompt("Depuis quand avez vous le permis ?");
// let accident = prompt("Avez vous déjà été responsable d'un accident ? Si oui repondez juste par le nombre d'accidents résponsable.");
// let fidele= prompt("Depuis quand êtes vous assurés chez nous?");
// let client;

// if (age < 25 && duree < 2 && accident == 0) {
//     client = "ROUGE";
//     console.log("Vous êtes assurés au tarif ROUGE");
// }
// if (age < 25 && duree < 2 && accident >= 1) {
//     client = "REFUSEE";
//     console.log("Vous êtes refusés");
// }

// if (age < 25 && duree > 2 && accident == 0 || age >= 25 && duree < 2 && accident == 0) {
//     client = "ORANGE";
//     console.log("Vous êtes assurés au tarif ORANGE");
// }
// if (age < 25 && duree > 2 && accident >= 1 || age >= 25 && duree < 2 && accident >= 1) {
//     client = "ROUGE";
//     console.log("Vous êtes assurés au tarif ROUGE");
// }
// if (age > 25 && duree > 2 && accident == 0) {
//     client = "VERT";
//     console.log("Vous êtes assurés au tarif VERT");
// }
// if (age > 25 && duree > 2 && accident == 1) {
//     client = "ORANGE";
//     console.log("Vous êtes assurés au tarif ORANGE");
// }
// if (age > 25 && duree > 2 && accident == 2) {
//     client = "ROUGE";
//     console.log("Vous êtes assurés au tarif ROUGE");
// }
// if (age > 25 && duree > 2 && accident > 2) {
//     client = "REFUSEE";
//     console.log("Vous êtes refusés");
// }

// if (fidele>1 && client=="ROUGE"){
//     console.log("Le client est assurée au niveau supérieur; ORANGE Félicitation !!!");
// }
// if (fidele>1 && client=="ORANGE"){
//     console.log("Le client est assurée au niveau supérieur; VERT Félicitation !!!");
// }
// if (fidele>1 && client=="VERT"){
//     console.log("Le client est assurée au niveau supérieur; BLEU Félicitation !!!");
// }

// // Exercice 4.8

// let jour = parseInt(prompt("Donner un jour en 2 chiffres:"));
// let mois = parseInt(prompt("Donner un mois en 2 chiffres:"));
// let annee = parseInt(prompt("Donner une année en 4 chiffres:"));
// let date = new Date(jour, mois, annee);

// console.log("La date choisi est:" + jour + mois + annee);

// if (mois == 1 || mois == 3 || mois == 5 || mois == 7 || mois == 8 || mois == 10 || mois == 12) {
//     if (jour < 1 || jour > 31) {
//         console.log("jour inccorrect");
//     }
// }

// if (mois > 12 || mois < 1) {
//     console.log("mois incorrect");
// }

// if (mois == 4 || mois == 6 || mois == 9 || mois == 11) {
//     if (jour < 1 || jour > 30) {
//         console.log("jour incorrect");
//     }
// }
// let x = ((annee % 4) == 0 && (annee % 100) !== 0) || ((annee % 4) == 0 && (annee % 100) == 0 && (annee % 400) == 0);
// console.log(x);

// switch (x) {
//     case true:
//         if (mois == 2) {
//             if (jour < 1 || jour > 29) {
//                 console.log("jour invalide")
//             } else {
//                 console.log("jour valide");
//             }
//         }

//         break;
//     case false:
//         if (mois == 2) {
//             if (jour < 1 || jour > 28) {
//                 console.log("jour invalide")
//             }
//             else {
//                 console.log("jour valide");
//             }
//         }
//         break;
// }

// //Exercice 5.2


//     let nombre=parseInt(prompt("écrire un chiffre"));

//     if (nombre<10){
//         alert("Plus grand!");
//     }
//     if (nombre>20){
//         alert("Plus petit!");
//     }

// // Exercice 5.3
// let nombre=parseInt(prompt("écrire un chiffre"));

// for(let compteur= 0;compteur<10 ;compteur++) {
//     nombre++
//     console.log(nombre);

// }

// Exercice 5.4

// let x=parseInt(prompt("écrire un chiffre"));

// let y=1+i;

// EXERCICES 21/04

//1 J'ai un tableau avec 5 valeurs numériques le programme doit determiner la valeur maximale et sa position dans le tableau

// let tab = [1, 12, 54, 3, 5];
// console.log(tab);
// let max = Math.max(...tab);
// console.log(max);
// console.log(tab.indexOf(max));


//2 / j'ai un tableau avec 5 valeurs

// Ex : -2, 0, 5 , 1, -4
// Le programme doit me déterminer combien de valeurs sont positives et combien sont négatives
// Ici le résultat c'est 2 valeurs positives et 2 valeurs négatives

// let tab = [1, -12, 54, -3, 5];
// let positif = 0;
// let negatif = 0;
// console.log(tab);

// for (let i = 0; i < 5; i++) {
//     console.log(tab[i]);
// if (tab[i] < 0) {
//     negatif=negatif+1

// }
// if (tab[i] > 0) {

//   positif=positif+1


// }
// }

//   console.log(positif);
//  console.log(negatif);

// 3 / J'ai un tableau de 5 valeurs, je dois calculer la moyenne de toutes les valeurs
// et je dois déterminer combien de valeurs sont supérieures à la moyenne
// Exemple : 8, 12, 11, 10, 9
// Le moyenne est de 10
// Les valeurs supérieures à la moyenne sont au nombre de 2

// let tab = [8, 12, 11, 10, 9];
// let moyenne=0;
// let supérieur=0;
// let somme=0;

// for (let i=0;i<5;i++){
//     somme+=tab[i];
// }
// console.log(moyenne=somme/5)

// for(let x=0;x<5;x++){
// if(tab[x]>moyenne){
//     supérieur++;

// }
// }

// console.log(supérieur)




// 4 / On crée un tableau en JS de cette manière : let tableau=[10,15,2,3,9];

// console.log(tableau);

// Ecrivez un script js constituant un tableau, à partir de deux tableaux de même longueur préalablement saisis. 
// Le nouveau tableau sera la somme des éléments des deux tableaux de départ. 

// let tab1 = [4, 8, 7, 9, 1, 5, 4, 6];
// let tab2 = [7, 6, 5, 2, 1, 3, 7, 4];
// let tab3 = [0];

// console.log(tab1);
// console.log(tab2);

// for (let x = 0; x < 8; x++) {
//  tab3[x]= tab1[x]+tab2[x];
// }

// console.log(tab3);

// 5 / Faire un tableau contenant tous les noms des personnes de la formation et faire en sorte d'afficher dans la console le tableau trié

// let tab=["Caroline","Aurore","Reinier","Wallace","Alison","Davy","Manuel","Gaylor","Mathieu","Doryann","Dorian","Edwin","Maxence","Kylian"];
// tab.sort();
// console.log(tab);


// 6 Schtroumpf des deux tableaux.

let tab1 = [4, 8, 7, 12];
let tab2 = [3, 6];
let resultat = 0;

for (let x = 0; x < 4; x++){
    for (let y=0; y<2; y++){
        resultat=resultat+tab1[x]*tab2[y];
    }

}

console.log(resultat);





