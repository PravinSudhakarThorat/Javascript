let A = [1, 2, 3, 4, 5];
let B = [...A, ...A];
console.log(B);


function name() {
    return { name: "Pravin" }
}
console.log(name())


console.log(ab);
let ab = 19;


console.log(...'Pravin', ..."he LLo")


function main() {
    console.log("A")
    setTimeout(function print() { console.log('B'); }, 0);
    setTimeout(function print() { console.log('Z'); }, 4000);
    setTimeout(function print() { console.log('Y'); }, 2000);
    setTimeout(function print() { console.log('D'); }, 1000);
    new Promise((resolve) => { console.log("hello"); resolve(); })
    console.log("C");
}
main();


let lang = [
    { name: "C", age: 24 },
    { name: "Java", age: 24 },
    { name: "Python", age: 24 }
]

let newLang = lang.map((obj, index) => (
    { id: index + 1, ...obj }
))

console.log(newLang);


// Hoisting normal function ke sath work krti h. Arrow function ke sath hoisting work nahi krti.
console.log(printName())
function printName(){
    return "Hello this is hoisting"
}

console.log(printNameArrow())
const printNameArrow = () => {
    return "Hello this is hoisting with arrow function";
}


console.log(NaN === NaN)


if(0){
    console.log("A")
}
else if(null){
    console.log("B")
}


function sum(num1, num2 = 2, num3 = 3){
    return num1 + num2 + num3;
}
let values = [1,5]
let total = sum(4, ...values)
console.log(total)

// Pass by values
let a = 5;
let b = a;
b = a + 5;        // change only b value this is pass by value
console.log(a, b)

// Pass by reference 
let obj1={name: "Pravin"}
let obj2 = obj1;
obj1.name ="Thorat";      // change both name this is pass by reference
console.log(obj1, obj2)


console.log(typeof(null))


// Higher and Lower Element
let arr = [4, 5, 6, 7, 9, 11, 4, 2];

let max = Math.max(...arr);
let min = Math.min(...arr);

console.log("Highest:", max); // 11
console.log("Lowest:", min);  // 2


// Give me second highest value 
const arr1 = [1, 4, 7, 2, 1, 1, 9];

// Step 1: Remove duplicates
const uniqueArr = [...new Set(arr1)];

// Step 2: Sort in descending order
uniqueArr.sort((a, b) => b - a);

// Step 3: Get the second largest
const secondLargest = uniqueArr[1];

console.log("Second largest:", secondLargest);


// Product API in react 
fetch("https://dummyjson.com/products")
  .then(response => response.json())
  .then(data => {
    const productNames = data.products.map(product => product.title);
    console.log("Product Names:", productNames);
  })
  .catch(error => console.error("Error fetching data:", error));


// How much time to print a 
const str = "PravinThorat";
const count = str.split('')
.filter(char => char.toLowerCase() === 'a').length;

console.log("Count of 'a':", count);


// Seperate Number and string values 
const mixedArray = [1, "apple", 42, "banana", 3.14, "cat", 100];

// Separate numbers and strings
const numbers = mixedArray.filter(item => typeof item === "number");
const strings = mixedArray.filter(item => typeof item === "string");

console.log("Numbers:", numbers); // [1, 42, 3.14, 100]
console.log("Strings:", strings); // ["apple", "banana", "cat"]

