//-------------------------------- Temporal Dead Zone-----------------------------------
// console.log(a);
// let a =10;

// console.log(x);
// const x = 20;

// console.log(y);
// var y = 20 ;
                                  
//-----------------------------------Exception Handling (try…catch)-----------------------------------Exception
// try {
//   console.log("Step 1");
//   let a = JSON.parse("abc"); 
//   console.log("Step 2");     
// } catch (e) {
//   console.log("Error handle cheythu:", e.message);
// }
// console.log("Step 3 (continue)");
//----------------------------------Shadowing ----------------------------------------------------
// let  a = 10;   

// {
//   let a = 20; 
//   console.log(a); 
// }

// console.log(a); 
 //-------------------------------------Illegal Shadowing-------------------------------------
// let x = 10;

// {
//   var x = 20; 
//   console.log(x);
// }
// console.log(x);
//---------------------------------Type Coercion------------------------------
// console.log("5"+2);
//(evde  numberine string akkunnu)
// console.log("5"-2);
//(evde stringine number akkunnu )
//---------------------------------memory leaks-------------------------------------
// function addData() {
//   let arr = new Array(1000).fill("data");
//   console.log("Data created and cleared automatically");
// }
// setInterval(addData, 1000);



      