

// 1. add7 function
function add7(number) {
    return number + 7;
}

console.log(add7(10));


// 2. multiply function
function multiply(num1, num2) {
    return num1 * num2;
}

console.log(multiply(3, 2));


// 3. capitalize function
function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}

console.log(capitalize("abcd"));
console.log(capitalize("ABCD"));
console.log(capitalize("aBcD"));


// 4. lastLetter function
function lastLetter(string) {
    return string.charAt(string.length - 1);
}

console.log(lastLetter("abcd"));

// use of switch condition with promp 

let payementMethod = prompt("Choose payment method: cash, MobileMoney, card");

switch(payementMethod) {
  case "cash":
    console.log("you selected cash");
    break;

  case "MobileMoney":
    console.log("you selected MobileMoney");
    break;

  case "card":
    console.log("you selected card");
    break;

  default:
    console.log("invalid payement");
}

// challeng
const number = 472;

const lastDigit = number % 10;

const middleDigit = Math.floor(number / 10) % 10;

const firstDigit = Math.floor(number / 100);

const sum = firstDigit + middleDigit + lastDigit;

console.log(sum);
