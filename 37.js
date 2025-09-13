function calculateFare(distance) {
  let fare = 0;

  if (distance <= 5) {
    fare = 10;
  } else if (distance <= 15) {
    fare = 15;
  } else {
    fare = 20;
  }

  return fare;
}

// Example:
let distance = 19.5;
console.log("Total fare for " + distance + " km = ₹" + calculateFare(distance));
