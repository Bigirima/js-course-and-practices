

// Products Discount

function calculateDiscount(amount){
  let discount =amount*15 /100;
  let newPrice = amount-discount;
    if(amount>=100000){
        console.log(`conglatulations you got discount of 15%  ${discount} , you'll pay ${newPrice} RWF`);
}
  else if(amount>=50000){
     let discountTwo =amount*10 /100;
    let newPrice = amount-discount;
    console.log(`conglatulations you got discount of 10%,you'll pay ${discountTwo} RWF`);
  }

     else{
        console.log("add more items to get discount");
      }
      }

  calculateDiscount(400);
calculateDiscount(500000);
calculateDiscount(60000);
    

// students Grading

function checkGrade(marks){
  if ( marks<=0 || marks>100){
    console.log("invalid marks");
  }
  else if(marks>=80){
    console.log("Grade A");
  }
  else if(marks>=70){
    console.log("Grade B");
    }
  else if(marks>=60){
    console.log("Grade C");
  }
  else if(marks>=50){
    console.log("Grade D");
  }
  else{
    console.log("Fail");
  }
}
checkGrade(0);
checkGrade(40);
checkGrade(80);
checkGrade(70);
checkGrade(60);
checkGrade(50);

// ATM withdrawal system

function withdrawMoney(balance,amount){

  // withdrawing
  if(amount>balance){
    console.log("insufficent funds");
  }
    else if(amount<=0){
    console.log("Invalid withdraw amount");
    
  }
  else{
    let newBalance = balance-amount;
    console.log(`you have successfully withdrawn ${amount} RWF your new balance is ${newBalance} Rwf`);
  }
    }

 withdrawMoney(6000,7000);
 withdrawMoney(6000,0);
withdrawMoney(6000,5000);