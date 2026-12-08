
// functions

function greet() {
    console.log("hello");
}
greet();

// function with parameters

function greet(name) {
    console.log("hello " + name);
}
greet("Sam");

//function with multi parameters

function find(a,b) {
    let product = a * b;

console.log(product)
}
find(30,20);

// use return in function

function total(a,b) {
return a * b;
}

let result = total(10,20);
console.log(result);

// functions with conditions

function  customer(age) {
    if (age >20) {
        return "Welcome";
}
else{
    return "you're not allowed";
}
}

console.log(customer(10))

// function Expression

const hi = function() {
    console.log("good morning");
}
hi();

// arrow function

const add = (a,b) => {
    return a * b
};
console.log(add(3,6));

// switch condition

let payementMethod = "cash"

switch (payementMethod) {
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
        console.log("invalid payementMethod");
}

// object
let product = {
    name: "Rice",
    price: 2000,
    quantity: 10
};

console.log(product);

