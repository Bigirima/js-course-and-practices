// getElementById method

<h1> id="title">welcome</h>

let heading= document.getElementById("title");
console.log(heading);

// querrySelector Method

<h1 id="title">Welcome</h1>

<p class="click">Learning JavaScript</p>

let heading = document.guerrySelector("#tiltle");
let paragraph= document.querySelector(".click");

// changig Html element by "textContent"

heading.textContent="welcome to sixcode";

// changing HTML element by innerHTML
let content = document.querySelector("#content");

content.innerHTML = "<h2>Hello Student</h2>";

// changing css styles by js
let heading= document.getElemenyById("title")
heading.styles.colour=" bluer";
heading.styles.backgroundcolour="green";

// 7. Creating  elements

let container = document.getElementById("container");

let paragraph = document.createElement("p");

paragraph.textContent = "Welcome to SixCode Supermarket";

container.appendChild(paragraph);

// removing element

<p id="message">Hello Student</p>

let message = document.getElementById("message");

message.remove();

// event listeners


// Exercise seven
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

// Exercise eight
const word = "Programming is fun";
let vowelCount = 0;

for (const letter of word.toLowerCase()) {
    if ("aeiou".includes(letter)) {
        vowelCount++;
    }
}

console.log(vowelCount);

// Exercise nine
let factorial = 1;

for (let i = 6; i >= 1; i--) {
    factorial *= i;
}

console.log(factorial);

// Exercise ten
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

// Exercise eleven
const original = "ninja";
let reversed = "";

for (let i = original.length - 1; i >= 0; i--) {
    reversed += original[i];
}

console.log(reversed);

// Exercise twelve
let balance = 100000;
let years = 0;

while (balance < 200000) {
    balance *= 1.08;
    years++;
}

console.log("Years:", years);
console.log("Final balance:", balance.toFixed(2), "RWF");




