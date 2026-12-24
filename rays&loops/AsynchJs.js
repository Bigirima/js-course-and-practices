

// example 1
console.log("first");

setTimeout(()=>{
    console.log("second");
},2000);
console.log("third");

// Timers
// 1.setTimeout
// Executes a function once after a specified delay.
console.log("Order placed");

setTimeout(() => {
    console.log("Your order is confirmed");
}, 3000);

console.log("Waiting for confirmation...");

// Ex2 with clearTimout
let logoutTimer;

function resetLogoutTimer() {
    clearTimeout(logoutTimer);

    logoutTimer = setTimeout(() => {
        console.log("You have been logged out!");
    }, 30000);
}

// Customer activity
resetLogoutTimer();


// 2,setInterval 
// Executes a function repeatedly after a specified interval.
let seconds = 10;
const timer= setInterval(()=>{
  console.log(`offer will expire in ${seconds}`)
  seconds--;

  if(seconds<0){
    clearInterval(timer);
    console.log(`offer expired`);
  }
  
},1000);

// promise
const order= new Promise((resolve, reject)=>{
  const orderAvailable= true;

  if (orderAvailable){
    resolve("you order is confirmed")
  }
  else{
    reject("rejected, unvailable items");
  }
  
});
order
.then((message)=>{
  console.log(message);
})
.catch((error)=>{
  console.log("error");
})

// 4. async and await
// ex one
function getOrder(){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve("order received");
      
    },3000);
  });
}
async function displayOrder(){
  console.log("odrer is processing.....");
  const result= await getOrder();
  console.log(result);
}
displayOrder();

// ex two
function prepareFood(){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve("you order is ready");
      
    },3000)
  });
}
async function order(){
  console.log("I ordered food")

const food= await prepareFood();
console.log(food);
  console.log("I'm eating now")
}
order();

// 5. Errors:try,catch,finally
// ex1
async function getOrder(){

  try{

  const order= await Promise.reject("payement failed");
    console.log(order);
}
catch(error){
  console.log("ERROR!:",error);
}
finally {
  console.log("your order placed succesfully")
}
}
getOrder();

// Big Example
function processPayment(amount){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
    
    let payementApplied=true;

    if(payementApplied){
      resolve(`${amount} RWF paid successfully!`);
    }
    else{
      reject("payement failed");
    }
    }, 5000);
  });
}

async function makePayment(){
  console.log("payement is pending.....!");
  try{

  const result = await processPayment(5000);
  console.log(result);
}
  catch(error){
    console.log("ERROR!:",error);
  }
  finally {
    console.log("you payement is completed");
  }
}

makePayment();

// 6.fetch: get data from internet
async function getUsers() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    const users = await response.json();

    console.log(users);

}

getUsers();