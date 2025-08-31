let date = new Date("2023-01-11T15:24:00");
// console.log(date);
console.log(date.getDate());
console.log(date.getMonth()+1);
console.log(date.getFullYear());
console.log(date.getDate() +"/"+ date.getMonth()+1 +"/"+ date.getFullYear());

// console.log(date.getDay()+1);

// console.log(date.getTime())
// console.log(date.getHours())
// console.log(date.getMinutes())
// console.log(date.getSeconds())
// console.log(date.getMilliseconds())

// let date1 = new Date("August 15,2020 10:10:10:100");
// console.log(date1);

// Set 

let d = new Date();
d.setDate(11);
d.setMonth(4);
d.setFullYear(2021);
d.setHours(10);
d.setMinutes(5);
d.setSeconds(34);
d.setMilliseconds(1000);
console.log(d);