
var a = prompt("Entrez le premier nombre :");
var b = prompt("Entrez le deuxieme nombre :");
a = parseFloat(a);
b = parseFloat(b);
var somme = a + b;
var difference = a - b;
var produit = a * b;
var quotient = a / b;
console.log(" Résultats de l'Exercice 1 ");
console.log("Somme : " + somme);
console.log("Difference : " + difference);
console.log("Produit : " + produit);
if (b !== 0) {
    console.log("Quotient : " + quotient);
} else {
    console.log("Division par zéro impossible");
}