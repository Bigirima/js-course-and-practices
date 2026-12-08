

// exercise1
// calculate Area of room
const length=6;
const width=4;
const area= length * width;
console.log(`Area of room is: ${area}m²`);

// Calculate perimeter of room
const total= length+width;
const perimeter=2*total;
console.log(`perimeter of room is:${perimeter}m`);

// exercise 2
const num1=17;
const num2=4;
console.log(`reminder is :${num1%num2}`);
console.log(num1%2===0);

// exercise 3;
let score = 0;

score+=10;
console.log(score);

score*=2;
console.log(score);

score-=5;
console.log(score);

score++;
console.log(score);

// exercise 4;
console.log(7==="7");
console.log(7=="7");
console.log("a"<"b");
console.log(10>9>8);

// exercise 5
console.log(true && false);
console.log(true || false);
console.log(!true);
console.log(!(5>3));

// exercise 6
let firstMins=100;
let hours= Math.floor( firstMins / 60 );
let  secondMins= firstMins % 60;
console.log(`${hours}h ${secondMins} min`);


// exercise 7
const priceOne = 1000;
const pricePerKm = 300;
const distance = 7;
const pricePer7Km= pricePerKm* distance;

let totalPrice = priceOne+ pricePer7Km;

console.log(`price for 7km is:${totalPrice} RWF`);

// exercise 8
let age =19;
let hasTicket=true;
let Allowed  = age>=18 || hasTicket;
console.log(Allowed);

// exercise 9

const celcius=30;
const Fahrenheit =celcius*9/5+32;
console.log(`${Fahrenheit} ℉`);

// exercise 10 A
console.log(Boolean(false));
console.log(Boolean(0));
console.log(Boolean(-0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));
// exercise 10 B
console.log(Boolean("0"));
console.log(Boolean([]));
console.log(Boolean({}));

// challenges1/ 11


// challenge2 /12
const year = 2024;

const LeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

console.log(LeapYear);
