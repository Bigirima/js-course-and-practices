

// why not var
// problem 1 :var allows redeclaration
var name = "Alex";
var name = "John";

console.log(name);

// Problem 2: var ignores block scope
if(true){
  var age =25;
}
console.log(age);

// 3. Enhanced object literals

// old way
const name = "Alex";
const age = 25;

const person = {
    name: name,
    age: age
};

// modern way
const name = "Alex";
const age = 25;

const person = {
    name,
    age
};

console.log(person);
// This is called property shorthand.

// example 2 writting methods
// before ES6
const customer={
  name:"alex",

  greet: function(){
    console.log(`hello ${this.name}`);
  }
}
customer.greet();

// after ES6
const customer={
  name:"alex",

  greet(){
    console.log(`hello ${this.name}`);
  }
}
customer.greet();

// combining both shorthandsconst 
const name = "Rice";
const price = 2500;
const quantity = 10;

const product = {
    name,
    price,
    quantity,

    displayInfo() {
        console.log(`${this.name}: ${this.price} RWF`);
    }
};

product.displayInfo();

// use of map
// A Map stores information in key-value pairs, similar to an object.
const products = new Map();

products.set("rice", 2500);
products.set("sugar", 1800);
products.set("milk", 1200);

console.log(products.get("rice"));
// exp 2
const prices = new Map();

prices.set("Rice", 2500);
prices.set("Beans", 1800);
prices.set("Milk", 1200);

if (prices.has("Rice")) {
    console.log(`Rice costs ${prices.get("Rice")} RWF`);
}
//  use of set
// That means it automatically prevents duplicate values.

const numbers= new Set();
numbers.add(10);
numbers.add(20);
numbers.add(10);
numbers.add(30);

console.log(numbers);

// exercises
// Exercise 1

const greet = (n) => `Hi ${n}!`;

console.log(greet("Alex"));


// Exercise 2

const user = {
    city: "Kigali",
    age: 25
};

const { city: c, age: a } = user;

console.log(c);
console.log(a);


// Exercise 3

const first = [1, 2, 3];
const second = [4, 5, 6];

const all = [...first, ...second];

console.log(all);


// Exercise 4

function tip(p = 10) {
    return p;
}

console.log(tip());    // 10
console.log(tip(20));  // 20
console.log(tip(0));   // 0