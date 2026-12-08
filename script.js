
// function declaration

function sum(a,b) {
    return a + b;
}
console.log(sum(20,10));

const product = sum(30,40)*6+20;
console.log(product);

// function expression

const greet = function() {
    console.log("hello word")
};
greet();

// arrow function

const calculate = (a, b)  => {
    return a * b
};
console.log(calculate(5,7));

// anonyomous function

const add = function(a, b) {
    return a + b;
};

console.log(add(10, 20));

// conditional

function customer(age) {
  if (age>20) {
    return "you're welcome";
  }
  else if (age==20) {
     return " you're not allowed";
  }
  else {
    return "invalid ages";
  }
}
console.log(customer(20));



// use of switch condition with promp 

let payementMethod = "cash"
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



