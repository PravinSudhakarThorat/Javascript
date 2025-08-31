
function fruit(){
    console.log(name)
    console.log(price)

    var name = "apple"
    let price = 20;
}
fruit()

for(var i = 0; i < 3; i++){
    setTimeout(() => console.log(i), 1);
}

for(let i = 0; i < 3; i++){
    setTimeout(() => console.log(i), 1);
}

console.log(+true)
console.log(true)
console.log(typeof +true)


console.log(!"pravin")
console.log(!!"pravin")
console.log(typeof("pravin"))


let data = "size"
const bird = {
    size : "small"
}
console.log(bird[data])
console.log(bird["size"])
console.log(bird.size)
console.log(bird.data);


let c = {name:"Pravin"}
let d;
d = c;
c.name = "PravinThorat";
console.log(d.name);

// var x;
// var x=10;
// let yz;
// let yz=20;
// console.log(x);
// console.log(yz);


let a = 3;
let b = new Number(3)
console.log(typeof(b))
console.log(a==b)
console.log(a===b)


// let name;
// nmae = {}
// console.log(name);


let name;
nmae = {}
name = {}
console.log(name);


function fruit(){
    console.log("awoof")
}
fruit.name = "apple"
fruit();


function sum(a,b){
    return a+b
}
console.log(sum(1, "2"))
console.log(sum("1", 2))
console.log(sum(1, 2))


let Number = 0
console.log(Number++)
console.log(++Number)
console.log(Number++)


function getAge(...args){
    console.log(typeof args)
}
getAge(21)
getAge()


function getAge(){
    "use strict"
    age = 21;
    console.log(age)
}
getAge()


const sum = eval('10*10+5')
console.log(sum)

const abc = '10*10+5'
console.log(abc);

sessionStorage.setItem('cool_secret', 123)


const objs = {1:"a", 2:"b", 3:"c"}
console.log(objs.hasOwnProperty("1"))
console.log(objs.hasOwnProperty("Hello"))
console.log(objs.hasOwnProperty(1))
console.log(objs.hasOwnProperty("a"))
// not use string only use numeric value 
console.log(objs.hasOwnProperty(Hello))


const abcd = {a:"one", b:"two", a:"repeat"}
console.log(abcd)


for(let i=1; i<5; i++){
    if(i === 3) continue;
    console.log(i)
}


const foo = () =>console.log("first");
const bar = () =>setTimeout(() => console.log('Second'));
const baz = () =>console.log("Third")
bar();
foo();
baz();


const person = {name:"Pravin"}
function sayHi(age){
    return `${this.name} is ${age}`
}
console.log(sayHi.call(person, 22))
console.log(sayHi.bind(person, 23))


function sayHii(){
    return (() => "Sd")();
}
console.log(typeof sayHii())


function sayHii(){
    return (() => 0)();
}
console.log(typeof sayHii())


function sayH(){
    return (() => 0 );
}
console.log(typeof sayH())


console.log(typeof typeof 1)
console.log(typeof typeof "Hello")


const number = [1,2,3]
number[9]=11
console.log(number)


const number = [1,2,3]
number[3]=number
console.log(number)


console.log(!undefined)
console.log(!null)
console.log(!"")
console.log(!1)
console.log(!!null)
console.log(!!"")
console.log(!!1)


console.log(setInterval(() => console.log('Hi'), 1000))
console.log(setInterval(() => console.log('Hii'), 1000))
console.log(setInterval(() => console.log('Hiii'), 1000))


console.log(..."anil")


let datas = 3 + 4 + '5'
console.log(datas)
console.log(typeof datas)

let datass = 3 + 4 * '5'
console.log(datass)


console.log(typeof 3 + 4 + '5')
console.log(typeof '3' + 4 + 5)
console.log(typeof (3 + 4 + '5'))
console.log(typeof [])
console.log(typeof [] == [])


let dataArr = [1,2,3].map(num => {
    if(typeof num === 'number') return;
    return num * 2;
});
console.log(dataArr);


function getInfo(member){
    member.name = "Pravin"
}
const persons = {name : 'sarah'};
getInfo(persons);
console.log(persons)


function Car(){
    this.make = 'tata';
    return {make: 'kia'}
}
const myCar = new Car();
console.log(myCar.make)


(() => {
    let x = (y = 10);
})();
console.log(typeof x)

(() => {
    let x = y = 10;
})();
console.log(typeof x)
console.log(typeof y)

(() => {
    let x =  10;
})();
(() => {
    let x =  10;
})();
console.log(x)

let x = 100;
(() => {
    let x =  10;
})();
console.log(x)


console.log(true - true)
console.log(!true - true)
console.log(true + +"10")


console.log([] == "")
console.log([] == [])