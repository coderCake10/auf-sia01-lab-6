const tableBody = document.getElementById('table-body');
const modal = document.getElementById('modal');
const modalDetails = document.getElementById('modal-details');
const closeBtn = document.querySelector('.close-btn');

async function getProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const products = await response.json();
        renderTable(products);
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

function renderTable(products) {
    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.title}</td>
            <td>${product.price}</td>
            <td>${product.category}</td>
            <td><img src="${product.image}" width="50"></td>
        `;
        // 3. Add Click Event for Popup
        row.addEventListener('click', () => showPopup(product));
        tableBody.appendChild(row);
    });
}

function showPopup(product) {
    modalDetails.innerHTML = `
        <h2>${product.title}</h2>
        <img src="${product.image}" style="max-width:200px">
        <p><strong>Category:</strong> ${product.category}</p>
        <p>${product.description}</p>
        <p><strong>Price:</strong> ${product.price}</p>
        <p><strong>Rating:</strong> ${product.rating.rate} (${product.rating.count} reviews)</p>
    `;
    modal.style.display = "block";
}

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; }

getProducts();