
// check discounted prices

function checkDiscount(price){
  for(let i=0; i<price.length; i++){

    if(price[i]>=10000){
      console.log(`${price[i]} RWF:eligebe for discount.`)
      }
    else{
      console.log(`${price[i]} RWF: Not eligeble for discount.`);
    }
  }
}
let productPrice=[10000,20000,30000,5000,6000,7000];
 checkDiscount(productPrice);

// student marks challenge

 let marks=[85,45,70,35,90,55];
let totalPassed=0;
let totalFailed=0;

for (let i=0; i<marks.length; i++){

  if(marks[i]>=50){
    console.log(`passed: ${marks[i]}`);
    totalPassed++;
  }

else{
  console.log(`failed: ${marks[i]}`);
  totalFailed++;
}
}
console.log(`total passed: ${totalPassed}`);
console.log(`total Failed: ${totalFailed}`);