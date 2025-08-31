// object is non primitive data type
// let a={
//     "name":"Pravin",
//     "Address":"Javalke",
// Two type object construct and literal object 

//     "Phone": 95884786580,
//     "Status": true
// }
// // if you print document.write and alert to output is object object 
// console.log(a);
// console.log(a.Address);
// console.log(a.name);
// console.log(a.Phone);
// console.log(a.Status);


// Nested Object 

// let b={
//     "Name":"pravin",
//     "Address":"Nagar",
//     "Class":"MCA",
//     "Subject":['html','css','js'],
//     "Subject1":{"sub1":'HTML', "sub2":'CSS', "sub3":'JS'},
    // you can't space in onject key 
//     "Your Mail":"thoratpravin79412@gmail.com"
// }
// console.log(b);
// console.log(b.Subject);
// console.log(b.Subject[1]);
// console.log(b.Subject1.sub2);
// console.log(b.Subject1[1]);
// console.log(b.Subject1);
// console.log(b.Subject.sub1);
// // you can't space in onject key value 
// console.log(b.Your Mail)


// Second type object 

// let c=new Object();
// c.name="pravin";
// c.address="Kooperagaon";
// c.pincode=423605;
// c.type=null;
// // you can't use colon in object 
// // c.class:"MCA";

// console.log(c);
// console.log(c.name);
// console.log(c.pincode);


// Function in object - Anonymous 

// let d=new Object();
// d.fname="Pravin";
// d.lname="Thorat";
// d.fullName=function(){
//     return this.fname+" "+this.lname;
// }
// console.log(d);
// console.log(d.fname);
// console.log(d.fullName());

// Aroow-function on Object

// let e=new Object();
// e.fname="A2Z";
// e.lname="Infotech";
// e.fullName=()=>{
//     return this.fname+" "+this.lname;
// }
// console.log(e);
// console.log(e.fullName());

// print key and values 

// let x={
//     "sname":"Pravin",
//     "lname":"Thorat",
//     "pincode":423605,
//     "Class":"MCA",
//     "Address":"Nagar"
// }
// console.log(x);
// // console.log(x.pincode);

// for(let keys in x){
//     // print key 
//     // console.log(keys);
//     // print values 
//     console.log("--------------------------")
//     // console.log(x[keys]);
//     console.log("--------------------------")
//     console.log(keys+ " "+x[keys]);
// }

// let xy=[
//     {
//         'fname':'pravin',
//         'phone':'thorat',
//         'address':'nagar',
//         'pin':423605,
//     },
//     {
//         'fname':'Rahul',
//         'phone':'thorat',
//         'address':'nagar',
//         'pin':423605,
//     },
//     {
//         'fname':'Vishal',
//         'phone':'thorat',
//         'address':'nagar',
//         'pin':423605,
//     },
//     {
//         'fname':'Rushi',
//         'phone':'thorat',
//         'address':'nagar',
//         'pin':423605,
//     },
//     {
//         'fname':'Mahesh',
//         'phone':'thorat',
//         'address':'nagar',
//         'pin':423605,
//     },
//     {
//         'fname':'Prakash',
//         'phone':'thorat',
//         'address':'nagar',
//         'pin':423605,
//     },
//     {
//         'fname':'Sam',
//         'phone':'thorat',
//         'address':'nagar',
//         'pin':423605,
//     }
// ]
// console.log(xy);
// console.log(xy[0]['fname']);
// console.log(xy[1]['fname']);
// console.log(xy[3]['fname']);
// console.log(xy[1]['address']);