
// Using Method

const person={
    name: "Marry",
    age:30,

 greet:function(){
    console.log("hello");
}
};
person.greet();

// using this
// this refers to the object that is calling the method
const person={
    name: "Marry",
    age:30,

    greet:function(){
        console.log("my name is " + this.name);
    }
};
person.greet();

// Nested objects

const student={
    name: Alex,
    age: 25,
    
    Address:{
        country:"Rwanda",
        city:"kigali",
        district: "Gasabo"
    }
};
console.log(student.address.city);

// optional chaining
const customer = {
    name: "Samuel",
    email: "samuel@gmail.com",
  account:{
    deliveryAddress:{
    city:"Kigali",
      street:"Kn 503 road"
    }
  }
    
  };
console.log(customer.account.Address?.location);

// looping over an object
const product = {
    name: "Rice",
    price: 3000,
    quantity: 10,
    category: "Food"
};

for(const key in product){
  console.log(key);
  console.log(product[key]);
  console.log(key +": "+product[key]);
}
// distructing 
// Destructuring allows you to extract properties from an object and store them in variables.
const person = {
    name: "Alex",
    age: 25,
    country: "Rwanda"
};
const{name,age}= person;
console.log(name);
console.log(age);

// spread with objects
const product= {
    name: "Rice",
    price: 300,
};
const newProduct={...product, quantity:10};
console.log(newProduct);

// same Object(reference)

const person1={
  name: "Alex",
};
const person2=person1;
person2.name="John";

console.log(person2.name);
console.log(person1.name);

// creating a copy
const person1={
    name:"Alex",
    const person2={...person1};
    person2.name="John";

};

console.log(person1.name);
console.log(person2.name);


// Array of Object
const products = [
    {
        name: "Rice",
        price: 3000,
        quantity: 10
    },
    {
        name: "Milk",
        price: 1500,
        quantity: 20
    },
    {
        name: "Sugar",
        price: 2000,
        quantity: 15
    }
];
console.log(products[0].name);
// Looping through products
for (const product of products){
  console.log(product.name);
  
}
// Calculating the total inventory value
let total = 0;

for (const product of products) {
    total += product.price * product.quantity;
}

console.log(total);


// Convert object into JSON text
const product = {
    name: "Rice",
    price: 3000,
    quantity: 10

}
const jsonData = JSON.stringify(product);

console.log(jsonData);
// Convert JSON text back into an object
const result=JSON.parse(jsonData);
console.log(result);


// exercise
// Exercise 1
const phone = {
    brand: "Samsung",
    model: "Galaxy S24",
    price: 850000,
    storage: "256GB"
};

console.log(phone.brand);
console.log(phone.model);
console.log(phone.price);
console.log(phone.storage);


// Exercise 2
phone.color = "Black";
phone.price = 900000;
delete phone.model;

console.log(phone);


// Exercise 3
const dog = {
    name: "Rex",
    bark: function() {
        console.log(this.name + " says Woof!");
    }
};

dog.bark();


// Exercise 4
const person = {
    name: "Alex",
    age: 25,
    country: "Rwanda"
};

console.log(Object.keys(person));
console.log(Object.values(person));


// Exercise 5
const personInfo = {
    name: "John",
    age: 30,
    country: "Rwanda"
};

const { name, age } = personInfo;

console.log(name);
console.log(age);


// Exercise 6
const rectangle = {
    width: 10,
    height: 5,

    area: function() {
        return this.width * this.height;
    },

    perimeter: function() {
        return 2 * (this.width + this.height);
    }
};

console.log("Area:", rectangle.area());
console.log("Perimeter:", rectangle.perimeter());
