const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
 
let totalPrice = 0;
 
//Add Event Listener to the addProductButton
addProductButton.addEventListener('click', handleAddProduct);


function handleAddProduct(e){
  //1. Create a list element
  let listElement = document.createElement('li');
  
  console.log(e);
  console.log(productNameInput.value);
  console.log(productPriceInput.value);

  //2. Add validation for the productname and price values

  //3. update list content
  listElement.textContent = `${productNameInput.value} - $${productPriceInput.value}`;

  //4. update total price
  updateTotalPrice(Number(productPriceInput.value));

  //4.attach to the cart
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

