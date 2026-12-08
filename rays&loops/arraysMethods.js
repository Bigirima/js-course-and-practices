
// methods of arrays

// use of map()

let prices = [1000, 2000, 3000, 4000];
let newPrices= prices.map(function(price){
  return price + 500;
});

console.log(newPrices);

// use of Filter()
let pricesTwo = [2000, 8000, 3000, 12000, 4000];
let expensivePrice = pricesTwo.filter(function(price){
              return price>=5000;
});
console.log(expensivePrice);

// use of reduce
let prices = [2000, 5000, 3000, 4000];
let total = prices.reduce(function(sum,price){

  return sum+price;
},0);
console.log(total);
                        
