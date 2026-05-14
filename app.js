function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.add('hidden');
        page.classList.remove('active');
    });

    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.remove('hidden');
        targetPage.classList.add('active');
    }
}

async function fetchProducts() {
    const container = document.getElementById('products-container');
    
    try {
        const response = await fetch('https://api.everrest.educata.dev/shop/products/all');
        const data = await response.json();
        
        container.innerHTML = '';
        
        const products = data.products.slice(0, 8);
        
        products.forEach(product => {
            const card = document.createElement('div');
            card.classList.add('product-card');
            
           
            const imageUrl = product.thumbnail || 'https://via.placeholder.com/200';
            
            card.innerHTML = `
                <img src="${imageUrl}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p class="product-price">$${product.price}</p>
                <button class="btn-outline" style="margin-top: 1rem; width: 100%;">ყიდვა</button>
            `;
            
            container.appendChild(card);
        });
        
    } catch (error) {
        container.innerHTML = '<p style="color: red;">შეცდომა პროდუქტების ჩატვირთვისას.</p>';
        console.error('API Error:', error);
    }
}


document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('ავტორიზაცია გაგზავნილია (აქ უნდა მივაერთოთ ბექენდი)');
});

document.getElementById('register-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('რეგისტრაცია გაგზავნილია (აქ უნდა მივაერთოთ ბექენდი)');
});


window.onload = () => {
    fetchProducts();
};