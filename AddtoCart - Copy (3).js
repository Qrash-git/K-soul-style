let carts = document.querySelectorAll('.button');

let products = [
    {
        name: 'Long sleeve sweatshirt',
        tag: 'longsleevesweatshirt',
        price: 820.
        inCart: 0
    }
]

for (let i=0; i < carts.length; i++) {
    carts[i].addEventListener('click', () => {
        console.log("added to cart");
    })
}

function cartNumbers() {
    let productNumbers = localStorage.getItem('cartNumbers');

    productNumbers = parseInt(productNumbers);

    if( productNumbers ) {
        localStorage.setItem('cartNumbers', productNumbers + 1);
    } else {
        localStorage.setItem('cartNumbers', 1);
    }
    
}