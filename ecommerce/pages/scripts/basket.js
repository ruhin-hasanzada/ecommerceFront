const basketContainer = document.querySelector('.basket-items');
const totalItemsEl = document.querySelector('.basket-summary .summary-row:nth-child(1) span:last-child');
const totalPriceEl = document.querySelector('.basket-summary .summary-row:nth-child(2) span:last-child');


let basket = JSON.parse(localStorage.getItem('basket')) || [];


if (basket.length === 0) {
    basketContainer.innerHTML = `<p class="empty-message">Your basket is empty</p>`;
    totalItemsEl.textContent = 0;
    totalPriceEl.textContent = '$0.00';
} else {
    basketContainer.innerHTML = '';
    let totalPrice = 0;

    basket.forEach((product, index) => {
        totalPrice += product.productPrice;

        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        productCard.innerHTML = `
            <img src="${product.productImage}" alt="${product.productName}" class="product-image">
            <div class="product-info">
                <h2 class="product-name">${product.productName}</h2>
                <p class="product-price">$${product.productPrice.toFixed(2)}</p>
                <p class="product-desc">${product.productDesc}</p>
                <button class="btn btn-danger remove-from-basket">Remove</button>
            </div>
        `;

        basketContainer.appendChild(productCard);
    });

    totalItemsEl.textContent = basket.length;
    totalPriceEl.textContent = `$${totalPrice.toFixed(2)}`;

    const removeBtns = document.querySelectorAll('.remove-from-basket');
    removeBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            basket.splice(index, 1); 
            localStorage.setItem('basket', JSON.stringify(basket));
            location.reload();
        });
    });
}
