// Exercise 1
function sayHello() {
    console.log("Hello, world");
}

sayHello();
sayHello();
sayHello();


// Exercise 2
function greet(name) {
    return `Good morning, ${name}`;
}

console.log(greet("Sam"));


// Exercise 3
function square(n) {
    return n * n;
}

function cube(n) {
    return n * n * n;
}

console.log(square(3) + cube(2));


// Exercise 4
function isEven(n) {
    return n % 2 === 0;
}

console.log(isEven(10));
console.log(isEven(7));


// Exercise 5

// Function declaration
function area(width, height) {
    return width * height;
}

console.log(area(5, 4));

// Function expression
const areaExpression = function(width, height) {
    return width * height;
};

console.log(areaExpression(5, 4));

// One-line arrow function
const areaArrow = (width, height) => width * height;

console.log(areaArrow(5, 4));


// Exercise 6
function fullName(first, last) {
    return first + " " + last.toUpperCase();
}

console.log(fullName("john", "musoni"));

// Exercise 7
function celsiusToFahrenheit(c) {
    return (c * 9 / 5) + 32;
}

function fahrenheitToCelsius(f) {
    return (f - 32) * 5 / 9;
}

let fahrenheit = celsiusToFahrenheit(30);
let celsius = fahrenheitToCelsius(fahrenheit);

console.log(fahrenheit);
console.log(celsius);


// Exercise 8
function max3(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    }

    if (b >= a && b >= c) {
        return b;
    }

    return c;
}

console.log(max3(10, 20, 15));


// Exercise 9
function grade(marks) {
    if (marks >= 80) return "A";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    if (marks >= 50) return "D";
    return "F";
}

console.log(grade(85));


// Exercise 10
function discount(price, percent = 10) {
    return price - (price * percent / 100);
}

console.log(discount(10000));
console.log(discount(10000, 20));


// Exercise 11
function countVowels(text) {
    let count = 0;

    for (let letter of text.toLowerCase()) {
        if ("aeiou".includes(letter)) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("Programming"));


// Exercise 12
function capitalize(word) {
    return word[0].toUpperCase() + word.slice(1).toLowerCase();
}

function titleCase(sentence) {
    let words = sentence.split(" ");

    let result = words.map(word => capitalize(word));

    return result.join(" ");
}

console.log(capitalize("kigali"));
console.log(titleCase("welcome to sixcode supermarket"));


// Exercise 13
function isAdult(age) {
    return age >= 18;
}

function canDrive(age, hasLicence) {
    return isAdult(age) && hasLicence;
}

function canRentCar(age, hasLicence) {
    return age >= 23 && canDrive(age, hasLicence);
}

console.log(isAdult(20));
console.log(canDrive(20, true));
console.log(canRentCar(25, true));


// Exercise 14
function momoFee(amount) {
    if (amount <= 1000) {
        return 0;
    }

    if (amount <= 10000) {
        return 20;
    }

    if (amount <= 150000) {
        return 100;
    }

    return 250;
}

function totalToPay(amount) {
    return amount + momoFee(amount);
}

console.log(momoFee(500));
console.log(momoFee(5000));
console.log(momoFee(50000));
console.log(momoFee(200000));

console.log(totalToPay(50000));


// Exercise 15
function f() {
    console.log("A");
}

const r = f();
console.log(r);


// Exercise 16
function sum(a, b) {
    return a + b;
}

console.log(sum(2, 3));


// Exercise 17
function isPrime(n) {
    if (n < 2) {
        return false;
    }

    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

function primesUpTo(limit) {
    let primes = [];

    for (let i = 2; i <= limit; i++) {
        if (isPrime(i)) {
            primes.push(i);
        }
    }

    return primes;
}

console.log(primesUpTo(20));


// Exercise 18
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function daysInMonth(month, year) {
    if (month === 2) {
        return isLeapYear(year) ? 29 : 28;
    }

    if (month === 4 || month === 6 || month === 9 || month === 11) {
        return 30;
    }

    if (month >= 1 && month <= 12) {
        return 31;
    }

    return "Invalid month";
}

console.log(daysInMonth(2, 2024));


// Exercise 19
function changeFor(amount) {
    const AmountsList = [5000, 2000, 1000, 500, 100];

    for (const note of AmountsList) {
        let count = Math.floor(amount / note);

        if (count > 0) {
            console.log(`${count} x ${note} RWF`);
        }

        amount = amount % note;
    }

    if (amount > 0) {
        console.log(`Remaining amount: ${amount} RWF`);
    }
}

changeFor(8600);


// Exercise 20
function hasEightCharacters(pw) {
    return pw.length >= 8;
}

function hasCapitalLetter(pw) {
    return /[A-Z]/.test(pw);
}

function hasDigit(pw) {
    return /[0-9]/.test(pw);
}

function hasNoSpaces(pw) {
    return !pw.includes(" ");
}

function isValidPassword(pw) {
    return hasEightCharacters(pw) &&
           hasCapitalLetter(pw) &&
           hasDigit(pw) &&
           hasNoSpaces(pw);
}

console.log(isValidPassword("Samuel123"));
