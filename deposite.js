

let balance = 5000;
const minmumBalance = 1000;
// check account balance
function checkBalance(){
  console.log(`Your balance is ${balance} FRW `);
}
// deposit function
function deposit(amount){
  if(amount <= 0){
    console.log("please Enter a valid amount:");
  }else{
    balance += amount;
    console.log(`you have successfully deposited ${amount} FRW `);
    checkBalance();
    
  }
  
}
// withdraw function
function withdraw(amount){
  // const minmumBalance = 1000;
  if(amount <=0){
    console.log("please enter a valid amount");
  }else if(amount > balance){
  console.log("the money that you are trying to withdraw are greater than you balance😂");
    checkBalance();
    
  }
  else if(balance - amount < minmumBalance){
    console.log("Insufficient Fund!");
    console.log("you must have atleast 1000 frw on your");
   
    
  }
    else{
    balance -= amount;
    console.log(`you have successFully withdraw ${amount} FRW`);
    console.log(`remaining balance${balance} FRW `);
    checkBalance();
    
  }
  
}
withdraw(6000);
withdraw(4000);
withdraw(2000);
deposit(0);