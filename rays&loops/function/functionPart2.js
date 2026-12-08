// function as value

function sayHello() {
    console.log("Hello!");
}

const greet = sayHello;

greet();

// callback function
function sayHello() {
    console.log("Hello!");
}

function process(callback) {
    callback();
}

process(sayHello);

// ex2
function prepareOrder(){
  console.log("your order is processing");
}
function notifyCustomer(callback){
  console.log("your order is ready");
  callback();
}
notifyCustomer(prepareOrder);

// High Order function
// ex 1
function calculate(a, b, operation) {
    return operation(a, b);
}

function add(x, y) {
    return x + y;
}

console.log(calculate(10, 20, add));

// ex 2
function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

function calculate(a, b, operation) {
    return operation(a, b);
}

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, multiply));

// function that return onother function
function greet(){
  return function(){
    console.log("hello sam")
  }
};
const result = greet();
result();

// ex2(with parameter)
function createDiscount(discount) {

    return function(price) {
        return price - (price * discount / 100);
    };

}

const studentDiscount = createDiscount(10);

console.log(studentDiscount(10000));

// closure function

function outer() {

    let name = "SixCode";

    function inner() {
        console.log(name);
    }

    return inner;
}

const result = outer();

result();

// closure counter
function createCounter() {

    let count = 0;

    return function() {
        count++;
        console.log(count);
    };

}

const counter = createCounter();

counter();
counter();
counter();

// rest parameter
function addNumbers(...numbers) {

    console.log(numbers);

}

addNumbers(10, 20, 30, 40, 50);

// ex 2
function calculateTotal(...prices) {

    let total = 0;

    for (const price of prices) {
        total += price;
    }

    return total;

}

console.log(calculateTotal(1000, 2000, 3000, 4000));

// spread parameters
const numbers = [10, 20, 30];

console.log(...numbers);

// spread on objects
let customer={
  name:"sam",
  email:"sma23@gmail.com",
location:"gasabo"
};
let updatedCustomer={
  ...customer, location:"kicukiro"
};
console.log(updatedCustomer);


// ex2
function add(a, b, c) {
    return a + b + c;
}

const numbers = [10, 20, 30];

console.log(add(...numbers));


// mixing spead and rest parameters

let products = ["Rice", "Milk", "Sugar"];

function addProducts(...newItems) {
    products = [...products, ...newItems];

    console.log(products);
}

addProducts("Bread", "Juice");
addProducts("Meat", "Eggs");
addProducts("Apples");


// recursion function
// ex1
function count(number){
  if(number===5){
    return;
  }
  console.log(number);
  count(number+1);
}
count(1);

// IIFE
// ex1;
(function(){
    console.log("Hello")
})();
// ex2
(function() {

    let price = 5000;
    let quantity = 3;

    let total = price * quantity;

    console.log(total);

})();