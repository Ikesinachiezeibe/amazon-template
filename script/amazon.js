let productHtml = '';

product.forEach((product) => {
    productHtml +=`
          <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="./images/ratings/rating-${product.rating.stars * 10}.png">
            <div class="product-rating-count link-primary">
                ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            ${product.priceCents}
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <div class="display-message">
          <p class="js-display-message"></p>
          </div>

          <button class="button-primary add-to-cart-button js-add-to-cart" data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>    
    `;    
});
document.querySelector(".js-products-grid").innerHTML = productHtml;

document.querySelectorAll(".js-add-to-cart").forEach((button) => {
  let displayMessage = button.closest(".product-container").querySelector(".js-display-message");
  button.addEventListener("click", () => {
    let productId = button.dataset.productId;
    displayMessage.innerHTML = "Added";
    displayMessage.style.color = "Green";
    setTimeout(() =>{
      displayMessage.innerHTML = "";
    }, 2000);

    let matchingItem;
    cart.forEach((item) =>{
      if(matchingItem){
        matchingItem.quantity += 1;
      }else{
        cart.push({
          productId: productId,
          quantity: 1
        });
      }

      let cartQuantity = 0;
      cart.forEach((item) =>{
        cartQuantity += item.quantity;
      });
      document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
    })
  })
})