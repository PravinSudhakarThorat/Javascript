// let obj = {
//     "Name":"Pravin",
//     "class":"MCA",
//     "Address":"Nagar",
//     "Contact":9588476580,
//     "Adhar":"Yes",
//     "Friends":['Vishal','Rushi','Ganesh',"Dada","Rahul"],
//     "Teachers":[
//         {
//             "tName":'Rohit',
//             'Player':'Yes',
//             'Opener':'Yes',
//         },
//         {
//             'tName':'Rishabh',
//             "Player":"WicketKeeper",
//             "Opener":"no",
//         },
//     ]
// };
// console.log(obj);
// console.log(obj.Name);
// console.log(obj.Contact);

// console.log(obj.Friends.length);
// console.log(obj.Friends[0]);
// console.log(obj.Teachers[0]);
// console.log(obj.Teachers[0].tName);
// console.log(obj.Teachers[1].Opener);

// var a = ['dog', 'cat', 'hen']
// a[100] = 'fox';
// console.log(a.length)

// let cipherText = [..."YZOGUT QSDLFJLSDFJ ASDF SD F"]
// let plainText = "";
// console.log(cipherText)
// console.log(plainText)

// console.log(typeof(42))

// if(0){
//     console.log("A")
// }
// else if(null){
//     console.log("B")
// }
// else{
//     console.log("C")
// }

// function sum(num1, num2 = 2, num3 = 3){
//     return num1 + num2 + num3;
// }
// let values = [1,5]
// let total = sum(4, ...values)
// console.log(total)

// Spread Operator 
// const x = [1, 2]
// const y = [5, 7];
// const z = [...x, ...y]
// console.log(z)

// const arr1 = [1, 2, 3]
// const arr2 = [8, 5, 7]
// console.log([...arr1, [...arr2]])

// var function

// let c = true;
// let d = false;
// let s = 100;
// if(/*   sasd */){
//     ++s;
// }

// Named function in javascript

// function msg(){
//     console.log("Named function");
// }
// msg();

// Define Closer - Wnen a variable defined outside scope but access
//                 inner scope is called closer.
// var num = 10;
// function sum(){
//     console.log(num + num)
// }
// sum()

// Want to return the character from specific index 
// var str = "pravinThorat"
// console.log(str.charAt(4))

// Comment - Single line comment and multiline comment.
/* forward slash and asterisk symbol*/

// create a function 
// function fn(){
//     console.log("create a function")
// }
// fn(); // calling a function

// undefined - Data type is used defined variable but not assigned 
// var x;
// var y = undefined;  // both undefined data types
// Null - No value at all
// var a = null // Do Nothing

// Typeof operator - check the data types
// console.log(typeof(10))
// console.log(typeof("pravin"))
// console.log(typeof(true))
// console.log(typeof(NaN))

// Array - collection of similar value
// let arr = ["red", "green", "blue", "yellow", 'pink']
// console.log(arr)
// let arr1 = [1, 3, 5, "pravin"]
// console.log(arr1)

// console.log(10+20+"30")
// console.log("10"+20+30)

// Negative Infinity - Is a no derived by dividing the negative number by zero
// var num=-5;  
// function display()  
// {  
//   document.writeln(num/0);
// }  
// display();

// "use strict"; 
// x=10;
// console.log(x);

// Math Object - Is mathematical operation
// function display()
// {
//   console.log(Math.random())
// }
// display();

// Date 
// function display()
// {
//     var date = new Date()
//     var day = date.getDate()
//     var month = date.getMonth()+1
//     var year = date.getFullYear();
//     console.log(day+"/"+month+"/"+year)
// }
// display()

// function display()
// {  
//     var arr1= [1,2,3,4,5,6,7,8,9,10];
//     console.log(arr1)
//     arr1.copyWithin(3);  
//     console.log(arr1);    
// }  
// display();

// Map function - used to declare the first array and tya first array vrun kahi
// dusra array create kraycha asel tr map function use hote
// creates a new array by calling a function on every element of the original array and 
// storing the results in a new array. 
// let a = [1,2,3,4,5]
// let a1 = a.map((value)=>{
//     return value*2
// })
// console.log(a, a1)

// Filter - Means value filter kr deta he 
// koi array diya ho aur usme se koi value niklna ho to filter use hota he
// let a = [1,2,3,4,5]
// let a1 = a.filter((value)=>{
//     return value<=3
// })
// console.log(a, a1)

// Reduce - values ki addition krta hae reduce function and jin value ki addition
// ho jati hai o values reduce ho jati hai
// means - pahile 2 value add and then first 2 value reduce is tarah kam krta hai 
// let a = [1,2,3,4,5]
// let a1 = a.reduce((val, val1)=>{
//     return val+val1
// })
// console.log(a, a1)

// spread operator - used three dots.
// for ex ek array chi value ahet 4,5 and so many tr tya aaplyala jr spread operator madhe use
// kraychya asel tr aapn to array cha variable name deun with three dot deto
// var arr = [1,2,4,5,6]
// var arr1 = [...arr, 7,8]
// console.log(arr)
// console.log(arr1)
// let prod = ["mobile", "ipad", 'desktop'];
// let prodSpreed = [...prod, "laptop"]
// console.log(prod, prodSpreed);

// Asyncronuos
// console.log("pravin is good boy")                //run fist
// setTimeout(() => {
//     console.log("Used in settimeout function")
// }, 1000);                                        //run last
// console.log("Pravin is a bad boy")               //run second
// that means js or asyncronous konasathi thamabt nahi

// Promises/fileSystem 
// let fs = require("fs")
// fs.readFile("file.txt", "utf-8", (err, data)=>{  //run last
//     console.log(err, data)
// })
// console.log("This is read file")                 //run first

