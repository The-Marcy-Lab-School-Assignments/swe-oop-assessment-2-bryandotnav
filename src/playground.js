 const { Pokemon } = require('./pokemon');

 const charizard = new Pokemon("Charizard", "Fire");
 const squirtle = new Pokemon("Squirtle", "Water");
 
 // 1. Checking instance properties
 console.log(charizard); // Pokemon { name: "Charizard", type: "Fire" }
 console.log(squirtle); // Pokemon { name: "Squirtle", type: "Water" }
 
 // 2. Leveling up a Pokemon
 squirtle.levelUp(); // Squirtle leveled up to level 2!
 squirtle.levelUp(); // Squirtle leveled up to level 3!
 squirtle.levelUp(); // Squirtle leveled up to level 4!
 
 // 3. Checking the level
 //console.log(squirtle.getLevel()); // 2
 // OR if you use the get syntax
 console.log(squirtle.level); // 2
 
 
 // 4. Checking on health
 //console.log(squirtle.getHealth());   // Should be 100
 // OR if you use the get syntax
 console.log(squirtle.health);   // Should be 100
 
 
 // 5. Attacking until one faints
 /*while (!charizard.isFainted()) {
   squirtle.attack(charizard);  
 }
 console.log("Squirtle has fainted!");
 */
 
 // 6. Finding a Pokemon instance
 console.log(Pokemon.findByName("Charizard")); // Pokemon { name: "Charizard", type: "Fire" }
 
 
 // 7. Viewing count of all Pokemon
 console.log("Total Pokemon:", Pokemon.getTotalPokemon()); // 2