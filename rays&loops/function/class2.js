
// example of class

class Product {
    constructor(name, price, quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }
}

const product1 = new Product("Rice", 3000, 10);
const product2 = new Product("Sugar", 2000, 5);

console.log(product1);
console.log(product2);

// private field(#)
class Product {
    #price;

    constructor(name, price) {
        this.name = name;
        this.#price = price;
    }
}

const product1 = new Product("Rice", 3000);

console.log(product1.name); 
// Rice

console.log(product1.#price);
// SyntaxError: Private field

// B getters
// getter allows us to read private data
class Product {
    #price;

    constructor(name, price) {
        this.name = name;
        this.#price = price;
    }

    get price() {
        return this.#price;
    }
}

const product1 = new Product("Rice", 3000);

console.log(product1.price);

// setter
// A setter allows us to update private data while applying rules.

class Product {
    #price;

    constructor(name, price) {
        this.#price = price;
    }

    get price() {
        return this.#price;
    }

    set price(newPrice) {
        if (newPrice > 0) {
            this.#price = newPrice;
        } else {
            console.log("Invalid price");
        }
    }
}

const product1 = new Product("Rice", 3000);

product1.price = 4000;

console.log(product1.price);

product1.price = -500;


// static and Normal Methods
class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    showDetails() {
        console.log(`${this.name} costs ${this.price} RWF`);
    }

    static supermarketName() {
        console.log("Welcome to SixCode Supermarket");
    }
}

const product1 = new Product("Rice", 3000);
const product2 = new Product("Milk", 1500);

// Normal methods
product1.showDetails();
product2.showDetails();

// Static method
Product.supermarketName();

// calculate total by static
class Product {
    static totalProducts = 0;

    constructor(name, price) {
        this.name = name;
        this.price = price;

        Product.totalProducts++;
    }

    static getTotalProducts() {
        return Product.totalProducts;
    }
}

const product1 = new Product("Rice", 3000);
const product2 = new Product("Sugar", 2000);
const product3 = new Product("Milk", 1500);

console.log(Product.getTotalProducts());

// why static
class Delivery {
    static calculateFee(distance) {
        return distance * 500;
    }
}

console.log(Delivery.calculateFee(5)); 
console.log(Delivery.calculateFee(10)); 


// inheritance( extends and super)
class product{
  constructor(name,price){
    this.name=name;
    this.price=price;
    
  
}
displayInfo(){
  console.log(`${this.name}: ${this.price} RWF`);
}
}

class food extends product{
  constructor(name,price,exp){
    super(name,price);
      this.exp=exp;
    }
  // displayInfo(){
  //   super.displayInfo();
  //   console.log(`exp:Date: ${this.exp}`);
  // }
  }
  class electronics extends product{
    constructor(name,price,year){
    super(name,price);
      this.year=year;
      
    }
    }
  const rice= new food("rice",2300,"07-08-2027");
  const phone= new electronics("iphone",1000000,2005);

  rice.displayInfo();
  phone.displayInfo();
  console.log(rice.exp);
console.log(phone.year);
