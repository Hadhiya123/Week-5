//-----------------------------------------DAY 4----------------------------------------------
// ---------------------------------------Allocation------------------------------------------
// let a= 10;
// console.log(a);
//(Allocation → memory tharum (program use cheyyan).)
//------------------------------------------Deallocation---------------------------------------
// int *p (int*)malloc (sizeof(int));
// *p =50;
// free(p);

// let obj ={name :"Rahul"};
// obj = null
// console.log(obj);
//(Deallocation → memory thirichu edukka (waste aakathirikkan).)

//----------------------------------------constructors ----------------------------------------
// class Person {
//   constructor(name, age) {
//     this.name = name;  
//     this.age = age;
//   }

//   greet() {
//     console.log("Hi, I am " + this.name + " and I am " + this.age + " years old.");
//   }
// }

// let p1 = new Person("Rahul", 22); 
// p1.greet(); 


//-----------------------------------------------Generator function (function*)---------------------------------------
// function* numbers() {
//   yield 1;
//   yield 2;
//   yield 3;
// }

// let gen = numbers();

// console.log(gen.next().value); 
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().done);  

//-------------------------------------Currying examples-----------------------------------------------------
// function add(a){
//   return function (b){
//     return function (c){
//     return a+b+c;
//   };
//   };
// };
// console.log(add(5)(4)(2));
      //------------------Arrow function--------------
// const add =x=>y=>z=>x+y+z;
// console.log(add(6)(7)(5));

//-------------------------------------------Call back function---------------------------------
// function greet(name,callback){
//   console.log("HELLO !"+name);
//   callback();
// }
// function bye(){
//   console.log("GOOD BYE !");
// }
// greet("Rahul",bye);