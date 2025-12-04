const nameInp = document.getElementById('productName');
const priceInp = document.getElementById('productPrice');
const descInp = document.getElementById('productDesc');
const imgInp = document.getElementById('productImage');
const addBtn = document.getElementById('addBtn');

let productList = JSON.parse(localStorage.getItem('products')) || [];

addBtn.addEventListener('click', (e) => {
    e.preventDefault();

     if (
        nameInp.value.trim() === '' ||
        priceInp.value.trim() === '' ||
        imgInp.value.trim() === '' ||
        descInp.value.trim() === ''
    ) {
        alert('Please fill in all fields!');
        return; 
    }

    const newProduct = {
        productName: nameInp.value,
        productPrice: parseFloat(priceInp.value),
        productDesc: descInp.value,
        productImage: imgInp.value
    };

    productList.push(newProduct);

    localStorage.setItem('products', JSON.stringify(productList));

    alert('Product added successfully!');

    nameInp.value = '';
    priceInp.value = '';
    descInp.value = '';
    imgInp.value = '';
});
