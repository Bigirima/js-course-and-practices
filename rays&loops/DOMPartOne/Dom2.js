//1.selectin css elemnt

//h1>Welcome to SixCode Supermarket</h1>
document.querySelector("h1").textContent =
    "Welcome to Our Store!";


// methods of getting element
// A. getElementById
//Selects an element using its ID.
const heading= document.getElementById("heading");
console.log(heading);

// B.querrySelector
//Selects the first element matching a CSS selector.
const heading= document.querryElement("h1");
const desrcription= document.querySelector(".description");
const products= document.querrySelector("#products");

//C. querrySelectorsALl()
//Selects all elements matching a selector.
 const product= querrtSelectAll(".product");
 console.log(product);

 //looping through selector
 products.forEach(function(product){
    console.log(product);
 });

 // 4. chnaging text and html

 // A.textSelector
 //changes or reteieve text
 const heading= document.querrySelector("#heading")
 heading.textContect="Hello sixcode";

 //B. Inner Html
 const products=document.querrySelector("#products");
 products.InnerHTML="<h2>Rice</h2><P>3000</p>";


 // 5. changing stayles and classes
//A. changing CSS Styles
const heading = document.querrtSelector("#heading");
heading.style.colo= "blue";
heading.style.backgroundColor= "green";
heading.style.fontSize= "30Px";

//B. changing classes
//ex
//.active {
//    color: green;
 //   font-size: 30px;
//}
const heading= document.querrySelector("#heading");
heading.classList.add("active");
heading.classList.remove("active");
heading.classList.toggle("active");

//Attributes
//ex
//  <img id="productImage"
//      src="rice.jpg"
//      alt="Rice">
// }

//A. getAttribute()
const image =document.querrySelector("#productImage");
console.log(image.getAttribute(src));

// B. setAttribute(): addnor change attribute
image.setAttribute("sc","milk.jpg");
image.setAttribute("alt","fresh Milk");
// c. removeAttribute()
image.removeAttribute("src");
// D. hasaAttribute
console.log(image.hasAttribute("src"));

// 7.creatig removing elwment
// A.createElement()
// b. add content
//c.addnito web page
const products= document.querrySelector(".products")
const newProduct =documenet.createElement("div");
newProduct.textContent("sugar-2000 RWF");
products.appendChild(newProduct);

// D.removing element
newProduct.remove();
// or
produtcts.removeChild(newProduct);

//8.From data to page: the render pattern
//ex,
const products = [
    { name: "Rice", price: 3000 },
    { name: "Milk", price: 1500 },
    { name: "Sugar", price: 2000 }
];
//<div id="products"></div>

//displaying them automatically
const productContainer=document.querrySelector("#products");
products.forEach(function(product){
const card =document.createElement("div");
card.textContent=`${product.name}-${product.price}`;
productContainer.appendChild(card);


});
//walking the tree
//parentElement
connst heading= document.querrySelector("h1");
console.log(heading.child);
//Children
const parent=document.querrySelector("#parent");
console.log("parent.children");
//firstElementChild
console.lohg(parent.firstChildrenChild);
//lastElementChild
console.log(parent.lastChildrenChild);
//nextElementSiling
const heading= document.querrrySelector("h1");
console.log(heading.nextElementSibling);
//previuosElementSiblings
const paragraphy= docuyment.querrySelector("p")
console.log(paragraphy.previousElementSibling);
console.log(heading);

