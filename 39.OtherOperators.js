// spread operator - is represent as three dots(...)

// let sp = [1,2,4,5,6,7,9,8];
// let re = [...sp, 10,11,12,13,14,15];
// console.log(sp);
// console.log(re);
// let ed = [16,17,18,...re,19,20];
// console.log(ed);

// Filter - if we have many data but we want return to perticular data to use filter method

// let fil = [1,2,3,4,5,6,7,8];
// let ter = fil.filter((v)=>{
//     return v>=3;
// });
// console.log(ter);

let a = [1,2,3,4,5]
let a1 = a.filter((value)=>{
    return value<=3
})
console.log(a, a1)

// Reduce - 

// let red = [1,2,3,4,5,6,7,8,9,10];
// let uce = red.reduce((v, v1)=>{
//     return v+v1;
// });
// console.log(uce);

call
const sayHello = {
    fullName: function(){
        return "Hello " + this.name;
    }
}
var obj = {name: "Sandy"};       
sayHello.fullName.call(obj);