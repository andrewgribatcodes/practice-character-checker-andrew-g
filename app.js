const readline = require('readline-sync');

let wordOrPhrase = readline.question("Please enter a word of phrase of your choice. ");
console.log("\n");

let numberForSearch = readline.questionInt("Please enter an index number less than the number of characters in your word/phrase. ");
console.log("\n The character in your string at position " + numberForSearch + " is " + wordOrPhrase[numberForSearch]);