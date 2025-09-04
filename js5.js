
//------------------------------------------DAY5------------------------------------------------
//--------------------------------------Promises and handling Promise-based methods------------------------

// let promise = new Promise((resolve, reject) => {
//   let success = true;

//   if (success) {
//     resolve("Data fetched successfully!");
//   } else {
//     reject("Error while fetching data!");
//   }
// });

// promise
//   .then((result) => {
//     console.log("✅", result);
//   })
//   .catch((error) => {
//     console.log("❌", error);
//   })
//   .finally(() => {
//     console.log("Work finished!");
//   });
  

//-------------------------------Fetch API (using a public API like Weather or PokeAPI)-------------
 
//----------------------pokeAPL----------------------
// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//   .then(response => response.json())
//   .then(data => {
//     console.log("Name:", data.name);      // pikachu
//     console.log("Height:", data.height);  // 4
//     console.log("Weight:", data.weight);  // 60
//   })
//   .catch(error => console.log("Error:", error));
  
//-------------------weather examples-----------------------------------------------------

fetch("https://wttr.in/Kochi?format=j1")
  .then(res => res.json())
  .then(data => {
    console.log("Current Temp in Kochi:", data.current_condition[0].temp_C, "°C");
    
  })
  .catch(err => console.log("Error:", err));
//------------------------Async/Await syntax-------------------------------------
// async function getData() {
//   try {
//     let response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
//     let data = await response.json(); 
//     console.log("Pokemon Name:", data.name);
//   } catch (error) {
//     console.log("Error und:", error);
//   }
// }

// getData();


  