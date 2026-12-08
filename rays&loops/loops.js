
// for loops
for (let i=1; i<=5; i++){
    console.log(i);
}
for(let product=1;product<=10;product++){
    console.log(`product ${product}`);
}

// while lopps

let balance = 5000;
while (balance>0){
  console.log(`your balance is ${balance} RWF`);
  balance-=1000;
}

// do...while loops
let passwordAttempt =1;

do{
  console.log("Incorrect password");
  passwordAttempt++;
}
while(passwordAttempt<=3);

// for ......ofloops
let products =["milk","bread","biscuits","juice"]

    for(let product of products){
        console.log(product);
    }

    // for..in loops
    let customer = {
        name: "Sam",
        age :25,
        location:"kigali"
    };
      for(let key in customer){
     console.log(key);
     console.log(customer[key]);
      }

// Manipulating arrays
let productTWO= ["milk","juice","gum","soda"];
products.unshift("biscuits");
console.log(products);

// Combining arrays with loops


    


