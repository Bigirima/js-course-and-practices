

// Exercise 1
const action = function () {
    console.log("Action is running!");
};

action();


// Exercise 2
function runTwice(fn) {
    fn();
    fn();
}

runTwice(() => {
    console.log("Ninja!");
});


// Exercise 3
function sumAll(...nums) {
    let total = 0;

    for (const num of nums) {
        total += num;
    }

    return total;
}

function average(...nums) {
    let total = 0;

    for (const num of nums) {
        total += num;
    }

    return total / nums.length;
}

console.log(sumAll(10, 20, 30, 40));
console.log(average(10, 20, 30, 40));


// Exercise 4
const numbers = [14, 3, 27, 8];

console.log(Math.min(...numbers));


// Exercise 5
function countUp(n) {
    if (n < 1) {
        return;
    }

    countUp(n - 1);

    console.log(n);
}

countUp(5);


// Exercise 6
function calculate(a, b, operation) {
    return operation(a, b);
}

console.log(calculate(10, 5, (a, b) => a + b));
console.log(calculate(10, 5, (a, b) => a - b));
console.log(calculate(10, 5, (a, b) => a * b));
console.log(calculate(10, 5, (a, b) => a / b));


// Exercise 7
function makeGreeter(greeting) {
    return function (name) {
        return `${greeting}, ${name}!`;
    };
}

const kinyarwanda = makeGreeter("Muraho");
const english = makeGreeter("Hello");
const french = makeGreeter("Bonjour");

console.log(kinyarwanda("Aline"));
console.log(english("Aline"));
console.log(french("Aline"));


