//výpis hodnot proměných
console.log("Tohle je tvoje první JavaScript appka");

//proměnné
//datové typy umí JavaScript sám rozeznat, protože má dynamický typový systém

let number =5; //celé číslo
let floatNumber = 5.5; //desetinné číslo
let message = "Těšíme se na výlet do Dukovan"; //řetězec
let isAdmin = true; //pravdivostný typ

//pole je datová struktura, která dokáže uložit více hodnot
let fruits = ["mango", "pineapple", "raspberry", "banana", "kiwi"];
let numbers = [10, -5, 0, -67, 56, 71, 666, 420, 714];
let mix = [true, 3.59, "chleba", 1456, "lama"];

//výpis do konzole
console.log("Number :" + number);
console.log("Float number :" + floatNumber);
console.log("String :" + message);
console.log("Bool :" + isAdmin);
console.log("Fruits :" + fruits);
console.log("Numbers :" + numbers);
console.log("Mix :" + mix);

//načíst hodnoty od uživatele
let numberA = Number(prompt("First number?"));
let numberB = Number(prompt("Seconf number?"));
//výchozí číslo. které načteme od uživatele je řetězec, proto musíme hodnotu konvertovat na číslo
let result = numberA + numberB;
console.log("A + B: " + result);