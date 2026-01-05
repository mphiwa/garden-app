// Get user input for the season and plant type
let season = prompt("Enter the season between summer or winter");
let plantType = prompt("Enter the plant type between flower or vegetable");

// fix input to avoid case sensitivity problems
season = season ? season.toLowerCase().trim() : "";
plantType = plantType ? plantType.toLowerCase().trim() : "";

// Variable to hold gardening advice
let advice = "";

// Returns advice based on season
function getSeasonAdvice(season) {
  if (season === "summer") {
    return "Water your plants regularly and provide some shade.\n";
  } else if (season === "winter") {
    return "Protect your plants from frost with covers.\n";
  } else {
    return "No advice for this season.\n";
  }
}

// Returns advice based on plant type
function getPlantAdvice(plantType) {
  if (plantType === "flower") {
    return "Use fertiliser to encourage blooms.\n";
  } else if (plantType === "vegetable") {
    return "Keep an eye out for pests!\n";
  } else {
    return "No advice for this type of plant.\n";
  }
}

// Determine advice based on the season
advice += getSeasonAdvice(season);
advice += getPlantAdvice(plantType);

// Log the generated advice to the console
console.log(advice);

// TODO: Examples of possible features to add:
// - Add detailed comments explaining each block of code.
// - Refactor the code into functions for better readability and modularity.
// - Store advice in an object for multiple plants and seasons.
// - Suggest plants that thrive in the given season.
