// deposite function

function deposite(balance,amount){33333
  let newBalance= balance + amount;
  if(amount<=0){
    console.log("you entered 0 RWF, add valid amount");
  }
    
 else{
  console.log(`you have successfully deposited ${amount} RWf, your new balance is ${newBalance} RWF`);
     }
     }

  // withdraw function
   function withdraw(balance,amount){
     let MinBalance=1000;
    let currentBalance =balance-amount;
   if(amount<=0){
    console.log("Enter valid amount");
  }
   else if(balance<amount){
    console.log(`amaount you're trying to withdraw is greater than your balance🤣, your balance is ${balance} RWF`)
  }
       
else if(balance-amount<MinBalance){
  console.log(`you have to leave minimum balance of 1000rwf on you account your current balance is ${balance} RWF`)
}
  
  else{
    console.log(`you have successfully withdrawn ${amount} RWF , your new balance is ${currentBalance} RWF`);
  }
  }
deposite(6000,0);
deposite(6000,5000);
withdraw(6000,7000);
withdraw(6000,5500);
withdraw(6000,4000);