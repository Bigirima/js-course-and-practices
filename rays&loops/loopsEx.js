// Exercise 1
for (let i = 1; i <= 20; i++) {
    console.log(i);
}

// Exercise 2
for (let i = 20; i >= 1; i--) {
    console.log(i);
}

// Exercise 3

// for (let i = 2; i <= 30; i += 2) {
//     console.log(i);
// }

for (let i = 2; i <= 30; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Exercise 4
for (let i = 1; i <= 12; i++) {
    console.log(`7 x ${i} = ${7 * i}`);
}

// Exercise 5
const name = "Samuel";

for (const letter of name) {
    console.log(letter);
}

// Exercise 6
let sum = 0;

for (let i = 1; i <= 1000; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
        sum += i;
    }
}

console.log(sum);

// Exercise 7
for (let i = 1; i <= 50; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

// Exercise 8
const word = "Programming is fun";
let vowels = 0;

for (let i = 0; i < word.length; i++) {
    let letter = word[i].toLowerCase();

    if ("aeiou".includes(letter)) {
        vowels++;
    }
}

console.log(vowels);

// Exercise 9
let factorial = 1;

for (let i = 6; i >= 1; i--) {
    factorial *= i;
}

console.log(factorial);

// Exercise 10
const prices = [1000, 2500, 1500, 3000, 500];
let total = 0;
let smallest = prices[0];
let biggest = prices[0];

for (let i = 0; i < prices.length; i++) {
    total += prices[i];

    if (prices[i] < smallest) {
        smallest = prices[i];
    }

    if (prices[i] > biggest) {
        biggest = prices[i];
    }
}

let average = total / prices.length;

console.log("Total:", total);
console.log("Average:", average);
console.log("Smallest:", smallest);
console.log("Biggest:", biggest);

// Exercise 11
const original = "ninja";
let reversed = "";

for (let i = original.length - 1; i >= 0; i--) {
    reversed += original[i];
}

console.log(reversed);

// real life example of loops

let correctPassword="00000";
let passwordAttempt=0;
let password="";

while(password !== correctPassword && passwordAttempt<3){
  password=prompt("Enter your password:");
  

passwordAttempt++;

if(password !==correctPassword){
  console.log("Enter correct password");
}

else{
  console.log("you have logged in successfully");
}

if(passwordAttempt===3 && password !==correctPassword){
  console.log("too many attempts, account Locked!🤪");
}
}
let products = [
    { name: "Rice", price: 2500, quantity: 10 },
    { name: "Sugar", price: 1800, quantity: 20 },
    { name: "Milk", price: 1200, quantity: 15 },
    { name: "Bread", price: 1000, quantity: 30 },
    { name: "Cooking Oil", price: 5000, quantity: 8 },
    { name: "Eggs", price: 300, quantity: 50 },
    { name: "Biscuits", price: 800, quantity: 25 },
    { name: "Soap", price: 1500, quantity: 12 },
    { name: "Juice", price: 2000, quantity: 18 },
    { name: "Salt", price: 500, quantity: 40 }
];

for (let i = 0; i < products.length; i++) {

    console.log("Product: " + products[i].name);
    console.log("Price: " + products[i].price + " RWF");
    console.log("Quantity: " + products[i].quantity);
    console.log("----------------------");

}

