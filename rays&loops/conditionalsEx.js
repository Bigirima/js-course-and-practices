//  EXERCISE 1 

let num1 = 10;

if (num1 > 0) {
    console.log("Positive");
} else if (num1 < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}


// EXERCISE 2 

let age = 16;

if (age >= 18) {
    console.log("You can vote");
} else {
    console.log(`You have ${18 - age} years left before voting`);
}


// EXERCISE 3 

let votingAge = 16;

let votingMessage = votingAge >= 18
    ? "You can vote"
    : `You have ${18 - votingAge} years left before voting`;

console.log(votingMessage);


// EXERCISE 4 

let num2 = 7;

let evenOrOdd = num2 % 2 === 0 ? "Even" : "Odd";

console.log(evenOrOdd);


//  EXERCISE 5 

let month = 3;

switch (month) {
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;
    case 5:
        console.log("May");
        break;
    case 6:
        console.log("June");
        break;
    case 7:
        console.log("July");
        break;
    case 8:
        console.log("August");
        break;
    case 9:
        console.log("September");
        break;
    case 10:
        console.log("October");
        break;
    case 11:
        console.log("November");
        break;
    case 12:
        console.log("December");
        break;
    default:
        console.log("Invalid month number");
}


// EXERCISE 6 

let a = 20;
let b = 45;
let c = 30;

if (a >= b && a >= c) {
    console.log(`${a} is the biggest`);
} else if (b >= a && b >= c) {
    console.log(`${b} is the biggest`);
} else {
    console.log(`${c} is the biggest`);
}


// EXERCISE 7

let distance = 7;
let fare;

if (distance < 0) {
    console.log("Invalid distance");
} else if (distance <= 2) {
    fare = 500;
    console.log(`Moto fare: ${fare} RWF`);
} else if (distance <= 5) {
    fare = 1000;
    console.log(`Moto fare: ${fare} RWF`);
} else {
    fare = 1000 + (distance - 5) * 200;
    console.log(`Moto fare: ${fare} RWF`);
}


// EXERCISE 8 

let password = "javascript";

if (password.length < 6) {
    console.log("Weak password");
} else if (password.length < 10) {
    console.log("Medium password");
} else {
    console.log("Strong password");
}


//EXERCISE 9 

let hour = 14;

if (hour < 0 || hour > 23) {
    console.log("Invalid hour");
} else if (hour < 12) {
    console.log("Good morning");
} else if (hour < 17) {
    console.log("Good afternoon");
} else if (hour < 21) {
    console.log("Good evening");
} else {
    console.log("Good night");
}


// \ EXERCISE 10 

let price = 60000;
let discount;

if (price > 50000) {
    discount = 0.15;
} else if (price > 20000) {
    discount = 0.10;
} else {
    discount = 0;
}

let finalPrice = price - (price * discount);

console.log(`Original price: ${price} RWF`);
console.log(`Discount: ${discount * 100}%`);
console.log(`Final price: ${finalPrice} RWF`);


//EXERCISE 11 

let num3 = 20;
let num4 = 5;
let operator = "/";

switch (operator) {
    case "+":
        console.log(num3 + num4);
        break;

    case "-":
        console.log(num3 - num4);
        break;

    case "*":
        console.log(num3 * num4);
        break;

    case "/":
        if (num4 === 0) {
            console.log("Cannot divide by zero");
        } else {
            console.log(num3 / num4);
        }
        break;

    default:
        console.log("Invalid operator");
}


// EXERCISE 12 /challenges

let side1 = 5;
let side2 = 5;
let side3 = 5;

if (
    side1 <= 0 ||
    side2 <= 0 ||
    side3 <= 0 ||
    side1 + side2 <= side3 ||
    side1 + side3 <= side2 ||
    side2 + side3 <= side1
) {
    console.log("Cannot form a triangle");
} else if (side1 === side2 && side2 === side3) {
    console.log("Equilateral triangle");
} else if (side1 === side2 || side1 === side3 || side2 === side3) {
    console.log("Isosceles triangle");
} else {
    console.log("Scalene triangle");
}


// EXERCISE 13

let player1 = "rock";
let player2 = "scissors";

if (player1 === player2) {
    console.log("It's a draw");
} else if (
    (player1 === "rock" && player2 === "scissors") ||
    (player1 === "paper" && player2 === "rock") ||
    (player1 === "scissors" && player2 === "paper")
) {
    console.log("Player 1 wins");
} else if (
    ["rock", "paper", "scissors"].includes(player1) &&
    ["rock", "paper", "scissors"].includes(player2)
) {
    console.log("Player 2 wins");
} else {
    console.log("Invalid choice");
}


//EXERCISE 14 

let weight = 70; // kilograms
let height = 1.75; // meters

let bmi = weight / height ** 2;

console.log(`Your BMI is ${bmi.toFixed(2)}`);

if (bmi < 18.5) {
    console.log("Underweight");
} else if (bmi < 25) {
    console.log("Normal weight");
} else if (bmi < 30) {
    console.log("Overweight");
} else {
    console.log("Obese");
}