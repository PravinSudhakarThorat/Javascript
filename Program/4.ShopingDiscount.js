let total = 10000;
let dis=0;
if(total>0 && total<=5000){
    dis=0
}
if(total>5000 && total<=10000){
    dis=10
}
if(total>10000){
    dis=20
}
let dis1=total*dis/100
let net_total=total-dis1

console.log("Total Bill = "+total+" Rs.")
console.log("Total Discount ("+dis+"%) "+dis1+" Rs.")
console.log("Net Total = "+net_total+" Rs.")