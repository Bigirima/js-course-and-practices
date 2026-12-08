const name="welcome to sixcode  ";

// slices
console.log(name.slice(9));
console.log(name.slice(-3));
console.log(name.at(2));
console.log(name.length);
console.log(name[2]);
console.log(name[name.length-1]);

// trim
console.log(name.trim());
console.log(name.toUpperCase());
console.log(name.toLowerCase());
console.log(name.replace("sixcode","Ninjas"));
console.log(name.indexOf("c"));
console.log(name.includes("welcome"));
console.log("welcome ".repeat(10));

// number tools
console.log(Number("24.7"));
console.log((93764.696886).toFixed(2));
console.log(parseInt("67px"));
console.log(parseFloat("33.6kg"));
console.log(Number.isInteger(5,9));
console.log((500000).toLocaleString());

// Math objects
console.log(Math.round(4.5));
console.log(Math.ceil(4.5));
console.log(Math.max(4,5,6));
console.log(Math.min(4,5,6));
console.log(Math.floor(4.5));
console.log(Math.sqrt(25));
console.log(Math.abs(-3));

// exercises

// Exercise 1

const fullName = "Samuel Bigirima";

console.log("Length:", fullName.length);
console.log("First character:", fullName[0]);
console.log("Last character:", fullName[fullName.length - 1]);


// Exercise 2

let city = " kIGaLi ";

city = city.trim().toLowerCase();
city = city[0].toUpperCase() + city.slice(1);

console.log(city);


// Exercise 3

const email = "aline@sixcode.africa";

console.log(email.includes("@"));
console.log(email.endsWith(".africa"));


// Exercise 4

const number=7.4567;
console.log(number.toFixed(2));
console.log(Math.ceil(number));
console.log(Math.floor(number));

// Exercise 5

const randomNumber = Math.floor(Math.random() * 100) + 1;

console.log(randomNumber);


// Exercise 6

const Names="Uwase Marie Claire";
const nameSeparate= Names.split(" ");
const firstLatters=nameSeparate[0][0]+"."+nameSeparate[1][0]+"."+nameSeparate[2][0];
console.log(firstLatters);

// Exercise 7

const phoneNumber = "0788123456";

const maskedNumber = phoneNumber.slice(0, 4) + "****" + phoneNumber.slice(-2);

console.log("Masked number:", maskedNumber);


// Exercise 8

const sentence = "I love writing clean code";

const words = sentence.split(" ");

console.log(words.length);


// Exercise 9

const invoiceOne = 7;
const invoiceTwo=123;

const invoices= String(invoiceOne).padStart(5,"0");
const secondInvoices= String(invoiceTwo).padStart(5,"0");
console.log(invoices);
console.log(secondInvoices);


// Exercise 10

const email = "eric@gmail.com";

const domain = email.split("@")[1];

console.log(domain);
// console.log(email.split("@")[1]);


// Exercise 11

const word = "ninja";

const reversedWord = word.split("").reverse().join("");

console.log("Original word:", word);
console.log("Reversed word:", reversedWord);


// Exercise 12
const palindromeWord = "Level";

const organiseWord= palindromeWord.toLowerCase();

const reverseWord =  organiseWord.split("").reverse().join("");

const IsPalindromeWord = reverseWord===organiseWord;

console.log(IsPalindromeWord);

