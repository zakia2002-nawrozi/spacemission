let playerName = prompt("Welcome Astronaut! Enter your name:");
let playerAge = Number(prompt("Enter your age:"));
let favoritePlanet = prompt("Enter your favorite planet:");
alert(`Welcome ${playerName}! At ${playerAge}, you're ready to explore ${favoritePlanet}!`);

let supplies = ['Fuel Tank', 'Oxygen Cylinder', 'Food Pack', 'Space Suit'];
let spaceship = {
  'Fuel Tank': { quantity: 3, status: 'full' },
  'Oxygen Cylinder': { quantity: 5, status: 'full' },
  'Food Pack': { quantity: 10, status: 'ready' },
  'Space Suit': { quantity: 2, status: 'ready' }
};

let missionPoints = 0;

for (let task = 1; task <= 3; task++) {
  let acceptTask = prompt(`Mission Task ${task} is available! Accept? (yes/no)`).toLowerCase();

  if (acceptTask === 'yes') {
    alert("Available supplies:\n" + supplies.map(item => `${item}: ${spaceship[item].quantity} (${spaceship[item].status})`).join("\n"));
    
    let chosenSupply = prompt("Which supply do you want to use?").toLowerCase();
    let foundSupply = supplies.find(item => item.toLowerCase() === chosenSupply);

    if (foundSupply && spaceship[foundSupply].quantity > 0) {
      spaceship[foundSupply].quantity--;
      missionPoints += 10;
      alert(`Used ${foundSupply}. Mission points +10!`);
    } else {
      alert("Not enough supplies!");
    }

  } else {
    alert("Task skipped.");
  }
}

function refillSupply(itemName, amount) {
  let foundSupply = supplies.find(item => item.toLowerCase() === itemName.toLowerCase());
  if (foundSupply) {
    spaceship[foundSupply].quantity += amount;
    alert(`${foundSupply} refilled by ${amount}. Total: ${spaceship[foundSupply].quantity}`);
  } else {
    alert("Supply not found!");
  }
}

for (let i = 0; i < 2; i++) {
  let supplyToRefill = prompt("Which supply do you want to refill?");
  let refillAmount = Number(prompt("How many units to add?"));
  refillSupply(supplyToRefill, refillAmount);
}

alert("Mission Completed! Here's your report:");

for (let item of supplies) {
  let { quantity, status } = spaceship[item]; // destructuring
  alert(`${item}: ${quantity} units remaining, Status: ${status}`);
}

alert(`Great job, ${playerName}! You completed 3 missions and earned ${missionPoints} points!`);
for (let i = 5; i > 0; i--) {
  alert(`Mission starts in ${i}...`);
}