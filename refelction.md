## How did you dynamically create and append new elements to the DOM?
- I used `document.createElement` method to create an element and `<element>appendChild(<childElement>).`
## What steps did you take to ensure accurate updates to the total price?
 I did the following testcases to ensure accurate update on total price
   - On page load, total should be set to 0.
   - Once the first prodct added, the price shuold be updated to the total
   - when adding subsequent products, all the total prices should be reflected on the total
   - when removing the item, price should be deducted from the total.
## How did you handle invalid input for product name or price?
 - Added a new method in js file and checked for empty and -ve value for price .
 - If the method returns  the errorMsg, show the alert and dont create the list element.
 - Also, added a minimum value of 1 for price element in html.
## What challenges did you face when implementing the remove functionality?
 Initially, I didnt know about the datsset which is being used in the remove method, then gone through the mdn document and
 learnt about the custom atttributes which can be prefixed with any value , later that can be retrieved in as a dataset from the event. 
 This helped quickly to finish the remove item.