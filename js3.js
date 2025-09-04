//-------------------------------------DAY 3---------------------------------------
//------------------------------stackoverflow--------------------------------------
// // Stack Overflow Example (Infinite Recursion)
// function overflow() {
//   console.log("Adding to stack...");
//   overflow(); 
// }

// overflow(); 

//--------------------Deep copy----------------------------------
// let obj1 = { name: "Rahul", address: { city: "Kochi" } };
// let deep = JSON.parse(JSON.stringify(obj1));
// deep.address.city = "TVM";
// console.log(obj1.address.city);
//--------------------------shallow copy------------------------------------------

// let obj1 = { name: "Rahul", address: { city: "Kochi" } };
// let shallow = Object.assign({}, obj1); // Shallow Copy
// shallow.address.city = "TVM";
// console.log(obj1.address.city);
//---------------------------------Instances and Prototypes------------------------------

// Constructor function
// function Person(name) {
//   this.name = name;  //stance name
// }

// // Prototype common method 
// Person.prototype.sayHello = function() {
//   console.log("Hello, I am " + this.name);
// };

// // Instances (objects)
// let p1 = new Person("Rahul"); 
// let p2 = new Person("Anu");  

// // Call methods
// p1.sayHello(); 
// p2.sayHello();

// --------------------------------------memoization-----------------------------------
// function slowSquare(n) {
//   console.log("Calculating...");
//   return n * n;
// }

// function memoizeSquare() {
//   let cache = {};
//   return function(n) {
//     if (cache[n]) {
//       return cache[n];  
//     } else {
//       let result = slowSquare(n);
//       cache[n] = result; 
//       return result;
//     }
//   };
// }

// let square = memoizeSquare();

// console.log(square(5)); 
// console.log(square(5)); 
// console.log(square(6));