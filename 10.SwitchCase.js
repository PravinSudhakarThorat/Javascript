let a=20;
let b=10;
let data='-'
switch (data) {
    case '+':
        let c=a+b;
        console.log("Total="+c)
        break;
    case "-":
        let d=a-b;
        console.log("Total="+d);
        break;
    case '*':
        let e=a*b
        console.log("Total="+e)
        break;
    case '/':
        let f=a/b;
        console.log("Total="+f)
        break;
    default:
        console.log("Wrong Statment");
        break;
}