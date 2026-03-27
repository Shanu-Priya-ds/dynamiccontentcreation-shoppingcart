const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');

let totalPrice = 0;

//Add Event Listener to the addProductButton
addProductButton.addEventListener('click', handleAddProduct);
//delete item event listener
cart.addEventListener('click', handleListItems);

function handleListItems(e) {
  console.log(e);
  if (e.target.className == "deleteIcon") {
    console.log(e.target.closest('li').dataset.price);
    //remove the item & update the total
    removeItem(e);
  }
}

function handleAddProduct() {
  
  //1. validate productname and price
  let errorMsg = validateInput();
  console.log(errorMsg);
  //alert the error message if validation is failed
  if (errorMsg) {
    alert(errorMsg);
  }else{ //3. create list elemnt with the product name and price
    createListElement();
  }
  
}

// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}

//Check for empty input value and -ve values for price.
function validateInput() {
  if (productNameInput.value == "") 
    return "Poduct Name is empty. Make sure to enter the product name before adding a product to the cart.";
  if (productPriceInput.value == "") 
    return "Price is empty. Make sure to enter the price before adding a product to the cart."
  if(productPriceInput.value<0){
    return "Price cannot be in negative number."
  }
}

function createListElement(){
   //1. Create a list element
  let listElement = document.createElement('li');
  let deleteIcon = document.createElement('img');
   //2. update list content
    deleteIcon.src = "././images/cross.png"
    deleteIcon.className = "deleteIcon";

    //3. set the product item and price as an atribute to the li element.
    //neded while proceeeing the delete item and update count of product
    listElement.setAttribute("data-item", productNameInput.value);
    listElement.setAttribute("data-price", productPriceInput.value);

    listElement.textContent = `${productNameInput.value} - $${productPriceInput.value}`;
    listElement.appendChild(deleteIcon);

    //4. update total price
    updateTotalPrice(Number(productPriceInput.value));

    //5.attach the list element to the cart
    cart.appendChild(listElement);

}
