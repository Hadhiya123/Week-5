// //---------------------Synchronous--------------------
// console.log("1");
// console.log("2");
// console.log("3");

// //---------------------Asynchronous--------------------
// console.log("1");
// setTimeout(() => {
//   console.log("2"); // 2 second mint leter
// }, 2000);
// console.log("3");

// //------------------Execution Context ----------------

// let x = 10;
// function add(a, b){
//   let sum = a + b;
//   return sum;
// }
// let result = add(5, 7);
// console.log(result);

// // ------------------------Strict mode --------------------
// "use strict";
//   x=10;
// console.log(x);

// //--------------------Call Stack visualization in DevTools------------
// function a() {
//   b();
// }
// function b() {
//   c();
// }
// function c() {
//   console.log("Hi");
// }
// a();

