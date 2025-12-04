const container = document.querySelector('.products-grid');

let productList = [
  {
    "productName": "Nike Air Max 90",
    "productPrice": 129.99,
    "productImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8uEOS8uYlatW8JM75ZjtdK1GfArI3ZtEAgQ&s",
    "productDesc": "High-quality sneakers with premium comfort."
  },
  {
    "productName": "Adidas Ultraboost",
    "productPrice": 149.50,
    "productImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfKxlo6xl5HtBiIaYwwL4v9a1gOTBRUsqzAA&s",
    "productDesc": "Maximum cushioning and lightweight feel."
  },
  {
    "productName": "Puma RS-X",
    "productPrice": 115.00,
    "productImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBSOZpqmtN5TbnAiNot69idzXPQ_AGcFWgBg&s",
    "productDesc": "Modern chunky design with stylish color mix."
  }
];



// localStorage.setItem('products', JSON.stringify(productList));




let savedProducts = JSON.parse(localStorage.getItem('products')) || [];

let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

let basket = JSON.parse(localStorage.getItem('basket')) || []; 
savedProducts.forEach((product, index) => {
    container.innerHTML += `
        <div class="product-card">
            <img src="${product.productImage}" alt="${product.productName}" class="product-image">
            <div class="product-info">
                <h2 class="product-name">${product.productName}</h2>
                <p class="product-price">$${product.productPrice}</p>
                <p class="product-desc">${product.productDesc}</p>
                <div class="product-actions">
                    <button class="btn btn-primary add-to-basket" data-index="${index}">Add to Basket</button>
                    <button class="btn btn-secondary add-to-wishlist" data-index="${index}">Add to Wishlist</button>
                </div>
            </div>
        </div>
    `;
});


const wishlistBtns = document.querySelectorAll('.add-to-wishlist');

wishlistBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const index = e.target.getAttribute('data-index');
        const product = savedProducts[index];

        if (!wishlist.some(item => item.productName === product.productName)) {
            wishlist.push(product);
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            alert(`${product.productName} added to wishlist!`);
        } else {
            alert(`${product.productName} is already in your wishlist!`);
        }
    });
});


const basketBtns = document.querySelectorAll('.add-to-basket');
basketBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const index = e.target.getAttribute('data-index');
        const product = savedProducts[index];

        if (!basket.some(item => item.productName === product.productName)) {
            basket.push(product);
            localStorage.setItem('basket', JSON.stringify(basket));
            alert(`${product.productName} added to basket!`);
        } else {
            alert(`${product.productName} is already in your basket!`);
        }
    });
});