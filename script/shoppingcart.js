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

function handleAddProduct(e) {
  //1. Create a list element
  let listElement = document.createElement('li');
  let deleteIcon = document.createElement('img');

  // console.log(e);
  // console.log(productNameInput.value);
  // console.log(productPriceInput.value);

  //2. Add validation for the productname and price values

  //3. update list content
  deleteIcon.src = "././images/cross.png"
  deleteIcon.className = "deleteIcon";

  //set the product item and price as an atribute to the li element.
  //neded while proceeeing the delete item and update count of product
  listElement.setAttribute("data-item", productNameInput.value);
  listElement.setAttribute("data-price", productPriceInput.value);
  
  listElement.textContent = `${productNameInput.value} - $${productPriceInput.value}`;
  listElement.appendChild(deleteIcon);

  //4. update total price
  updateTotalPrice(Number(productPriceInput.value));

  //4.attach the list element to the cart
  cart.appendChild(listElement);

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

