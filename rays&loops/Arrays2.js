
// arrays destructing/
const fruits=["apple","mango","avocado"];
const [first,second,third]= fruits;
console.log(first);
console.log(second);
console.log(third);
// in case you what to skip any array value
const [first, ,third]= fruits;
// (this will skip second)//apple,avocado

// distructing object

const products= {
    name:"sam",
    price: 2500,
    quantity: 15
}
const {name,price,quantity}= products;
console.log(name);
console.log(price);

// combining spread and destructing
const products = ["Rice", "Milk", "Bread", "Sugar"];
const[first,second,...remaining]= products;

console.log(first);
console.log(second);
console.log(remaining);

// array inside array 2d
const student=[
    ["peter",25],["John",30],["Marry",27]
];
console.log(student[0][0]);
console.log(students[0][1]);

// Exercise 1
const friends = ["John", "Alice", "Peter", "David", "Sarah"];

console.log(friends[0]);
console.log(friends[friends.length - 1]);
console.log(friends.length);


// Exercise 2
const friends = ["John", "Alice", "Peter"];

friends.push("David");
console.log(friends);

friends.unshift("Sarah");
console.log(friends);

friends.pop();
console.log(friends);


// Exercise 3
const fruits = ["apple", "mango", "kiwi"];

console.log(fruits.includes("mango"));
console.log(fruits.indexOf("mango"));


// Exercise 4
const fruits = ["Apple", "Mango", "Orange"];

// Using for
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Using for...of
for (const fruit of fruits) {
    console.log(fruit);
}

// Using forEach
fruits.forEach(function(fruit) {
    console.log(fruit);
});


// Exercise 5
const words = ["Kigali", "is", "clean"];

const sentence = words.join(" ");

console.log(sentence);


// Exercise 6
const original = ["Rice", "Milk", "Bread"];

const copy = [...original];

copy.push("Sugar");
copy[0] = "Beans";

console.log("Original:", original);
console.log("Copy:", copy);

// Exercise 7
const numbers = [3, 8, 15, 22, 7];

const squares = numbers.map(number => number ** 2);

console.log(squares);


// Exercise 8
const names = ["Aline", "John", "Peter", "Sarah"];

const greetings = names.map(name => `Hello, ${name}!`);

console.log(greetings);


// Exercise 9
const sentence = "JavaScript is a powerful programming language";

const words = sentence.split(" ");

const filteredWords = words.filter(word => word.length > 4);

console.log(filteredWords);


// Exercise 10
const marks = [85, 70, 90, 65, 80];

const total = marks.reduce((sum, mark) => sum + mark, 0);

const average = total / marks.length;

console.log(average);


// Exercise 11
const numbers = [25, 50, 75, 120, 150, 200];

const result = numbers.find(number => number > 100);

console.log(result !== undefined ? result : "none");

// Exercise 12
const marks = [75, 60, 45, 90, 100];

const everyPassed = marks.every(mark => mark >= 50);
const someGot100 = marks.some(mark => mark === 100);

console.log(everyPassed);
console.log(someGot100);


// Exercise 13
const prices = [5000, 1000, 3000, 2000, 4000];

const sortedPrices = [...prices].sort((a, b) => a - b);

console.log("Original:", prices);
console.log("Sorted:", sortedPrices);


// Exercise 15
const numbers = [5, 12, 8, 130, 44];

const total = numbers
    .filter(number => number > 10)
    .map(number => number * 2)
    .reduce((sum, number) => sum + number, 0);

console.log(total);

// Exercise 16
function range(start, end) {
    const numbers = [];

    for (let i = start; i <= end; i++) {
        numbers.push(i);
    }

    return numbers;
}

console.log(range(1,