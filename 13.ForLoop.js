// for(initialization;condition;inc/decrement){
//     statment;
// }

// for(let i=1; i<=10; i++){
//     console.log(i);
// }

// natural no 
// for(let i=1; i<=100; i++){
//     console.log(i)
// }

// even no with total 
// let total=0;
// for(let a=1; a<=100; a++){
//     if(a%2==0){
//         console.log(a);
//         total+=a;
//     }
// }
// console.log(total)

// odd no total 
// let i=1;
// let total=0;
// for(i; i<=100; i++){
//     if(i%2!==0){
//         console.log(i);
//         total+=i;
//     }
// }
// console.log(total)

// reverse order 
// for(let i=500; i>=1; i--){
//     console.log(i);
// }

// table 15th print 
// let table=15;
// for(let i=1; i<=10; i++){
//     console.log(table+" * "+i+" = "+(table*i));
// }

var add=0;
for(let i=1; i<=10; i++){
    add+=10;
    console.log(add);
    for(let j=2; j<=10; j++){
        var c=i+j;
        console.log(c);
    }
}