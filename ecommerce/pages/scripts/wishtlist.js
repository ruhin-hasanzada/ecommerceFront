const wishlistContainer = document.querySelector('.wishlist-items');


let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];


if (wishlist.length === 0) {
    wishlistContainer.innerHTML = `<p class="empty-message">Your wishlist is empty</p>`;
} else {
 
    wishlistContainer.innerHTML = ''; 

    wishlist.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        productCard.innerHTML = `
            <img src="${product.productImage}" alt="${product.productName}" class="product-image">
            <div class="product-info">
                <h2 class="product-name">${product.productName}</h2>
                <p class="product-price">$${product.productPrice}</p>
                <p class="product-desc">${product.productDesc}</p>
                <button class="btn btn-danger remove-from-wishlist">Remove</button>
            </div>
        `;

        wishlistContainer.appendChild(productCard);
    });


    const removeBtns = document.querySelectorAll('.remove-from-wishlist');
    removeBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            wishlist.splice(index, 1); 
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            location.reload();
        });
    });
}
