
// 2,common Events
// A.click

const button= document.querrySelector("#myButton");
button.addEventListener("click",function(){

    console.log("clicked")
});

// B.Input
/* <input id="username" type="text"> */
const username= document.getElementById("username");
username.addEventListester("input",function(){
    console.log(username.value);

});

// c. change
/* <select id="category">

    <option>Drinks</option>
    <option>Snacks</option>
    <option>Dairy</option>

</select> */
const category = document.getElementById("category");
category.addEventListener("change",function(){

console.log("category.value")

});

// D.submiit
//Executes when a form is submitted.
Form.addEventListener("submit",function(event){

console.log("form submitted")

});

//E.keydown
//Executes when a keyboard is pressed
document.addEventListener("keydown",function(event){

    console.log(event.key)
});

//F.mousevore
//Executes when the mouse pointer moves over an element.
button.addEventListener("mouseover",function(){

    console.log("mouse is over the button")
});

// 4 the event object
button.addEventListener("click",function(event){

    console.log(event);
});

//A.event.target
//Identifies the element where the event originated.
button.addEventListener("click", function(event) {

    console.log(event.target)

});
// B.event.type
//Tells us which event happened.
button.addEventListener("click", function(event) {

    console.log(event.type);

});

//event.oreventDefault()
//Stops the browser's default action.

form.addEventListener("submit",function(event){

event.preventDefault();
console.log("event submission stopped!");

});


// 5. forms
// ex.html
/* <form id="orderForm">

    <input
        type="text"
        id="customerName"
        placeholder="Enter your name"
    >

    <input
        type="text"
        id="phone"
        placeholder="Enter phone number"
    >

    <button type="submit">
        Place Order
    </button>

</form> */
const from=document.getElementById("orderForm");
form.addEventListener("submit",function(event){
    event.preventDefault();

    const name= document.getElementById("customerName").value;
    const phone=document.getElementById("phone").value;

    console.log(name);
    console.log(phone);
})

//6 event delegation; one lister for many
//ex.html
/* <div id="products">

    <button>Add Rice</button>

    <button>Add Milk</button>

    <button>Add Bread</button>

</div> */
const products=document.getElementById("product");
product.addEventLister("click",function(event){
if(event.target.tagName==="BUTTON"){
    console.log(event.target.textContent);
}

});

//7 local storage;remember after a reload
//localStorage allows a website to store data in the browser so it remains available after refreshing or closing and reopening the browser

// A.localStorage.setItem()
//stores information
localStorage.setItem("usernamae","alex");

// B.localStorage.getItem()
//retrieves stored information
const username=localStorage.getItmem("usernamae");
console.log("username"); //Alex

// C. localStorage.emoveItem()
//remove one stored item
localStorage.removeItem("username");

// D. localStorage.Clear()
//Removes all localStorage items for the current website origin.
localStorage.clear();

//Nb local storage stores strings
//whatif it's object we use JSON methods
const savedCustomer = JSON.parse(
    localStorage.getItem("customer")
);

console.log(savedCustomer.name);

// 8. Full example: A counter app
const countDisplay= document.getElement("count");
const increaseButtom=document.getElementById("increase");
const decreaseButton= document.getElementById("decrease")
const resetButton= document.getElementById("reset");

// Get saved count from localStorage
let count= number(localStorage.getItem("count")) || 0;
//display count
countDisplay.textContent= count;
//function to update count
function updateCount(){

    countDisplay.textContent= count;
    locatStorage.getItem("count",count);
}
//increase count
increaseButton.addEventListener("click",function(){
    count++;
    updateCount();
});
//Decrease count
decreaseButton.addEventListener("click",function(){
    count--;
    updateCount();
});
//reset
resetButton.addEventListener("click",function(){
    count=0;
    updateCount()
});


//exercise 1
const colorButton = document.getElementById("colorButton");
const colorButton.addEventListener("click",function(){

const randomColor= "#" + Math.floor(
    Math.random() *16777215).toString(16).padStart(6,"0");

    document.body.style.backgroundColor= randomColor;


});

//Exercise 2
const toggleBtn= document.getElementById("toggleBtn");
const myParagraphy= document.getElementById("myParagraphy");
toggleBtn.addEventListener("click", function(){
    myParagraphy.classList.toggle("hidden");

});

//Exercise 3
const myInput= document.getElementById("myInput")
const output= document.getElementById("output");
myInput.addEventListener("input",function(){
output.textContent= myInput.value;

});
// exercise 4
const message = document.getElementById("message");
const counter= document.getElementById("counter");
message.addEventListener("input",function(){

const length= message.value.length
counter.texContent=$ `{lenth100}` / 100;
if(lenth>100){
    counter.style.color="red";

}else {
    counter.color="black";
}

});



