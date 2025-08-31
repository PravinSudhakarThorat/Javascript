// let str = 'Pravin';
// let str1 = "Thorat";
// console.log(str, typeof str);
// console.log(str1, typeof str1);
// console.log(str.length); //length start with 1

let str2 = 'Pravin\''; //Escape sequence character
// console.log(str2.length);
// console.log(str2.toUpperCase()) // all letter showing uppercase
// console.log(str2.toLowerCase()) // all letter showing lowercase
// console.log(str2.slice(2,5));   // start with 3 and end with 5
// console.log(str2.replace('vin','win')); // replace vin to win
// console.log(str2.concat(" Thorat"));    // add on last

let str3 = "  pravin   "
// console.log(str3)
// console.log(str3.length)
// console.log(str3.trim()); // trim method removing empty spaces

// let sentense = 'Ther quick brown fox jumps over the lazy dog';
// let word = 'fox';
// console.log(sentense.includes(word));       //means include ahe ka ha word in sentence madhe, return true false
// console.log(sentense.includes('over2'));

let str4 = 'Please given Rs 2000';
let amount = str4.slice('Please given Rs'.length);
console.log(amount);