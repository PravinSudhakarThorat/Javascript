// 1. What would be the output of following code?
var strA = "hi there";
var strB = strA;
strB="bye there!";
console.log (strA)
console.log (strB)

// output= hi there
// 2. What would be the output of following code?
var objA = {prop1: 42};
var objB = objA; 
objB.prop1 = 90;
console.log(objA) 

// Output:- prop1:90

// 3. What would be the output of following code?
var objA = {prop1: 42};
var objB = objA;
objB = {};
console.log(objA)

// output:{prop1:42}

// 4. What would be the output of following code?
var arrA = [0,1,2,3,4,5];
var arrB = arrA;
arrB[0]=42;
console.log(arrA)

// output:(6) [42,1,2,3,4,5]

// 5. What would be the output of following code?
var arrA = [0,1,2,3,4,5];
var arrB = arrA.slice();
arrB[0]=42;
console.log(arrA)

// Output :(6) [0,1,2,3,4,5]

// 6. What would be the output of following code?
var arrA = [{prop1: "value of array A!!"}, {someProp: "also value of array A!"}, 3,4,5];
var arrB = arrA;
arrB[0].prop1=42;
console.log(arrA);

// Output:-(5) [{…}, {…}, 3, 4, 5]

// 7. What would be the output of following code?

var arrA = [{prop1: "value of array A!!"}, {someProp: "also value of array A!"},3,4,5];
var arrB = arrA.slice();
arrB[0].prop1=42;
arrB[3] = 20;
console.log(arrA);

// Output:- (5) [{…}, {…}, 3, 4, 5]

// Hoisting Question List

// console.log(employeeId);
// Choose following option:
// Some Value
// Undefined
// Type Error
// Output: ReferenceError: employeeId is not defined

// 2. What would be the output of following code?
console.log(employeeId);
var employeeId = '19000';
// Choose following option:
// Some Value
// Output: undefined
// Type Error
// ReferenceError: employeeId is not defined

// 3. What would be the output of following code?
var employeeId = '1234abe';
(function(){
    console.log(employeeId);
    var employeeId = '122345';
})();
// Choose following option:
// '122345'
// Output: undefined
// Type Error
// ReferenceError: employeeId is not defined

// 4. What would be the output of following code?
var employeeId = '1234abe';
(function() {
console.log(employeeId);
var employeeId = '122345';
(function() {
var employeeId = 'abc1234';
}());
}());

// Choose following option:
// '122345'
// Output: undefined
// '1234abe'
// ReferenceError: employeeId is not defined

// 5.What would be the output of following code?
(function() {
    console.log(typeof displayFunc);
    var displayFunc = function(){
    console.log("Hi I am inside displayFunc");
}
}());
// Choose following option:
// Output:undefined
// function
// 'Hi I am inside displayFunc'
// ReferenceError: displayFunc is not defined

// 6. What would be the output of following code?
var employeeId = 'abc123';
function foo(){
employeeId = '123bcd';
return;
}
foo();
console.log(employeeId);
// Choose following option:
// undefined
// output:'123bcd'
// 'abc123'
// ReferenceError: employeeId is not defined

// 7. What would be the output of following code?
let employeeId = 'abc123';
function foo() {
employeeId = '123bcd';
return;
function employeeId() {}
}
foo();
console.log(employeeId);
// Choose following option:
// undefined
// '123bcd'
// 'abc123'
// Output: ReferenceError: employeeId is not defined

// 8. What would be the output of following code?
var employeeId = 'abc123';
function foo() {
    employeeId();
    return;
    function employeeId() {
        console.log(typeof employeeId);
    }
}
foo();
// Choose following option:
// undefined
// output: function
// string
// ReferenceError: employeeId is not defined

// 9.What would be the output of following code?
function foo() {
    employeeId();
    var product = 'Car'; 
    return;
    function employeeId() {
        console.log(product);
    }
}
foo();
// Choose following option:
// Output: undefined
// Type Error
// 'Car'
// ReferenceError: product is not defined

// 10. What would be the output of following code?
(function foo() {
bar();
function bar() {
abc();
console.log(typeof abc);
}
function abc() {
console.log(typeof bar);
}
}());
// Choose following option:
// undefined undefined
// Type Error
// Output: function function
// ReferenceError: bar is not defined
// Objects Question List

// 1.What would be the output of following code ?
(function() {
'use strict';
var person = {
name: 'John'
};
person.salary = '10000$';
person['country'] = 'USA';
Object.defineProperty(person, 'phoneNo', {
value: '8888888888',
enumerable: true
})
console.log(Object.keys(person)); 
})();
// Choose following option:
// Type Error
// undefined
// output: ["name", "salary", "country", "phoneNo"]
// ["name", "salary", "country"]

// 2. What would be the output of following code ?
(function() {
'use strict';
var person = {
name: 'John'
};
person.salary = '10000$';
person['country'] = 'USA';
Object.defineProperty(person, 'phoneNo', {
value: '8888888888',
enumerable: false
})
console.log(Object.keys(person)); 
})();
// Choose following option:
// Type Error
// undefined
// ["name", "salary", "country", "phoneNo"]
// Output: ["name", "salary", "country"]

// 3. What would be the output of following code ?
(function() {
var objA = {
foo: 'foo',
bar: 'bar'
};
var objB = {
foo: 'foo',
bar: 'bar'
};
console.log(objA == objB);
console.log(objA === objB);
}());
// Choose following option:
// false true
// output: false false
// true false
// true true

// 4. What would be the output of following code ?
(function() {
var objA = new Object({foo: "foo"});
var objB = new Object({foo: "foo"});
console.log(objA == objB);
console.log(objA === objB);
}());
// Choose following option:
// false true
// output: false false
// true false
// true true

// 4. What would be the output of following code ?
(function() {
var objA = new Object({foo: "foo"});
var objB = new Object({foo: "foo"});
console.log(objA == objB);
console.log(objA === objB);
}());
// Choose following option:
// false true
// output: false false
// true false
// true true

// 5. What would be the output of following code ?
(function() {
var objA = Object.create({
foo: 'foo'
});
var objB = Object.create({
foo: 'foo'
});
console.log(objA == objB);
console.log(objA === objB);
}());
// Choose following option:
// false true
// output: false false
// true false
// true true

// 6. What would be the output of following code ?
(function() {
var objA = Object.create({
foo: 'foo'
});
var objB = Object.create(objA);
console.log(objA == objB);
console.log(objA === objB);
}());
// Choose following option:
// false true
// output: false false
// true false
// true true

// 7. What would be the output of following code ?
(function() {
var objA = Object.create({
foo: 'foo'
});
var objB = Object.create(objA);
console.log(objA.toString() == objB.toString());
console.log(objA.toString() === objB.toString());
}());
// Choose following option:
// false true
// false false
// true false
// output: true true

// 8. What would be the output of following code ?
(function() {
var objA = Object.create({
foo: 'foo'
});
var objB = objA;
console.log(objA == objB);
console.log(objA === objB);
console.log(objA.toString() == objB.toString());
console.log(objA.toString() === objB.toString());
}());
// Choose following option:
// true true true false
// true false true true
// output: true true true true
// true true false false

// 9. What would be the output of following code ?
(function() {
var objA = Object.create({
foo: 'foo'
});
var objB = objA;
objB.foo = 'bar';
console.log(objA.foo);
console.log(objB.foo);
}());
// Choose following option:
// foo bar
// output: bar bar
// output: foo foo
// bar foo

// 11. What would be the output of following code ?
(function() {
var objA = {
foo: 'foo'
};
var objB = objA;
objB.foo = 'bar';
delete objA.foo;
console.log(objA.foo);
console.log(objB.foo);
}());
// Choose following option:
// foo bar
// output: undefined undefined
// foo foo
// undefined bar
// Arrays Question List

// 1. What would be the output of following code?
(function() {
var array = new Array('100');
console.log(array);
console.log(array.length);
}());
// Choose following option:
// undefined undefined
// [undefined × 100] 100
// Output: ["100"] 1
// ReferenceError: array is not defined

// 2. What would be the output of following code?
(function() {
var array1 = [];
var array2 = new Array(100);
var array3 = new Array(['1',2,'3',4,5.6]);
console.log(array1);
console.log(array2);
console.log(array3);
console.log(array3.length);
}());
// Choose following option:
// [] [] [Array[5]] 1
// Output: [] [undefined × 100] Array[5] 1
// [] [] ['1',2,'3',4,5.6] 5
// [] [] [Array[5]] 5

// 3. What would be the output of following code?
(function () {
 var array = new Array('a', 'b', 'c', 'd', 'e');
 array[10] = 'f';
 delete array[10];
 console.log(array.length);
}());
// Choose following option:
// Output: 11
// 5
// 6
// Undefined

// 4. What would be the output of following code?
(function(){
var animal = ['cow','horse'];
animal.push('cat');
animal.push('dog','rat','goat');
console.log(animal.length);
})();
// Choose following option:
// 4
// 5
// Output: 6
// Undefined

// 5. What would be the output of following code?
(function(){
var animal = ['cow','horse'];
animal.push('cat');
animal.unshift('dog','rat','goat');
console.log(animal);
})();
// Choose following option:
// Output: [ 'dog', 'rat', 'goat', 'cow', 'horse', 'cat' ]
// [ 'cow', 'horse', 'cat', 'dog', 'rat', 'goat' ]
// Type Error
// Undefined

// 6. What would be the output of following code?
(function(){
var array = [1,2,3,4,5];
console.log(array.indexOf(1));
console.log([{name: 'John'},{name : 'John'}].indexOf({name:'John'}));
console.log([[1],[2],[3],[4]].indexOf([3]));
console.log("abcdefgh".indexOf('e'));
})();
// Choose following option:
// Output: 1 -1 -1 4
// 1 0 -1 4
// 1 -1 -1 -1
// 1 undefined -1 4

// 7. What would be the output of following code?
(function(){
var array = [1,2,3,4,5,1,2,3,4,5,6];
console.log(array.indexOf(2));
console.log(array.indexOf(2,3));
console.log(array.indexOf(2,10));
})();
// Choose following option:
// 1 -1 -1
// Output: 1 6 -1
// 1 1 -1
// 1 undefined undefined

// 8. What would be the output of following code?
(function(){
var numbers = [2,3,4,8,9,11,13,12,16];
var even = numbers.filter(function(element, index){
return element % 2 === 0; 
});
console.log(even);
var containsDivisibleby3 = numbers.some(function(element, index){
return element % 3 === 0;
});
console.log(containsDivisibleby3);
})();
// Choose following option:
// [ 2, 4, 8, 12, 16 ] [ 0, 3, 0, 0, 9, 0, 12]
// [ 2, 4, 8, 12, 16 ] [ 3, 9, 12]
// Output: [ 2, 4, 8, 12, 16 ] true
// [ 2, 4, 8, 12, 16 ] false

// 9. What would be the output of following code?
(function(){
var containers = [2,0,false,"", '12', true];
var containers = containers.filter(Boolean);
console.log(containers);
var containers = containers.filter(Number);
console.log(containers);
var containers = containers.filter(String);
console.log(containers);
var containers = containers.filter(Object);
console.log(containers);
})();
// Choose following option:
// Output: [ 2, '12', true ] [ 2, '12', true ] [ 2, '12', true ] [ 2, '12', true ]
// [false, true] [ 2 ] ['12'] [ ]
// [2,0,false,"", '12', true] [2,0,false,"", '12', true] [2,0,false,"", '12', true] [2,0,false,"", '12', true]
// [ 2, '12', true ] [ 2, '12', true, false ] [ 2, '12', true,false ] [ 2, '12', true,false]

// 10. What would be the output of following code?
(function(){
var list = ['foo','bar','john','ritz'];
 console.log(list.slice(1));
 console.log(list.slice(1,3));
 console.log(list.slice());
 console.log(list.slice(2,2));
 console.log(list);
})();
// Choose following option:
// Output-: [ 'bar', 'john', 'ritz' ] [ 'bar', 'john' ] [ 'foo', 'bar', 'john', 'ritz' ] [] [ 'foo', 'bar', 'john', 'ritz' ]
// [ 'bar', 'john', 'ritz' ] [ 'bar', 'john','ritz ] [ 'foo', 'bar', 'john', 'ritz' ] [] [ 'foo', 'bar', 'john', 'ritz' ]
// [ 'john', 'ritz' ] [ 'bar', 'john' ] [ 'foo', 'bar', 'john', 'ritz' ] [] [ 'foo', 'bar', 'john', 'ritz' ]
// [ 'foo' ] [ 'bar', 'john' ] [ 'foo', 'bar', 'john', 'ritz' ] [] [ 'foo', 'bar', 'john', 'ritz' ]

// 11. What would be the output of following code?
(function(){
var list = ['foo','bar','john'];
 console.log(list.splice(1));
 console.log(list.splice(1,2));
 console.log(list);
})();
// Choose following option:
// Output: [ 'bar', 'john' ] [] [ 'foo' ]
// [ 'bar', 'john' ] [] [ 'bar', 'john' ]
// [ 'bar', 'john' ] [ 'bar', 'john' ] [ 'bar', 'john' ]
// [ 'bar', 'john' ] [] []

// 12. What would be the output of following code?
(function(){
var arrayNumb = [2, 8, 15, 16, 23, 42];
arrayNumb.sort();
console.log(arrayNumb);
})();
// Choose following option:
// [2, 8, 15, 16, 23, 42]
// [42, 23, 26, 15, 8, 2]
// Output: [ 15, 16, 2, 23, 42, 8 ]
// [ 2, 8, 15, 16, 23, 42 ]
// Functions Question List

// 1. What would be the output of following code ?
function funcA(){
console.log("funcA ", this);
(function innerFuncA1(){
console.log("innerFunc1", this);
(function innerFunA11(){
console.log("innerFunA11", this);
})();
})();
}
console.log(funcA());
// Choose following option:
// Output: funcA Window {...} innerFunc1 Window {...} innerFunA11 Window {...}
// undefined
// Type Error
// ReferenceError: this is not defined

// 2. What would be the output of following code ?
var obj = {
message: "Hello",
innerMessage: !(function() {
console.log(this.message);
})()
};
console.log(obj.innerMessage);
// Choose following option:
// ReferenceError: this.message is not defined
// undefined
// Type Error
// Output- undefined true

// 3. What would be the output of following code ?
var obj = {
message: "Hello",
innerMessage: function() {
return this.message;
}
};
console.log(obj.innerMessage());
// Choose following option:
// Output: Hello
// undefined
// Type Error
// ReferenceError: this.message is not defined

// 4. What would be the output of following code ?
var obj = {
 message: 'Hello',
 innerMessage: function () {
 (function () {
 console.log(this.message);
 }());
 }
};
console.log(obj.innerMessage());
// Choose following option:
// Type Error
// Hello
// Output: undefined
// ReferenceError: this.message is not defined

// 5. What would be the output of following code ?
var obj = {
 message: 'Hello',
 innerMessage: function () {
 var self = this;
 (function () {
 console.log(self.message);
 }());
 }
};
console.log(obj.innerMessage());
// Choose following option:
// Type Error
// Output: 'Hello'
// undefined
// ReferenceError: self.message is not defined

// 6. What would be the output of following code ?
function myFunc(){
console.log(this.message);
}
myFunc.message = "Hi John";
console.log(myFunc());
// Choose following option:
// Type Error
// 'Hi John'
// Output: undefined
// ReferenceError: this.message is not defined

// 7. What would be the output of following code ?
function myFunc(){
console.log(myFunc.message);
}
myFunc.message = "Hi John";
console.log(myFunc());
// Choose following option:
// Type Error
// Output: 'Hi John'
// undefined
// ReferenceError: this.message is not defined

// 8. What would be the output of following code ?
function myFunc() {
 myFunc.message = 'Hi John';
 console.log(myFunc.message);
}
console.log(myFunc());
// Choose following option:
// Type Error
// Output: 'Hi John'
// undefined
// ReferenceError: this.message is not defined

// 9. What would be the output of following code ?
function myFunc(param1,param2) {
 console.log(myFunc.length);
}
console.log(myFunc());
console.log(myFunc("a","b"));
console.log(myFunc("a","b","c","d"));
// Choose following option:
// Output: 2 2 2
// 0 2 4
// undefined
// ReferenceError

// 10. What would be the output of following code ?
function myFunc() {
 console.log(arguments.length);
}
console.log(myFunc());
console.log(myFunc("a","b"));
console.log(myFunc("a","b","c","d"));
// Choose following option:
// 2 2 2
// Output: 0 2 4
// undefined
// ReferenceError

a=10
b=3
console.log(a%b);
console.log(b%a);
console.log(a/b);