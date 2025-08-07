let products = [
    {
    name: "Sample Product",
    price: 1350.00,
    description: "This is a sample product.",
    image: "https://placehold.co/300x200"
    }
];

let editIndex = null;

function renderProducts() {
    const leftContainer = document.getElementById("productCardsContainer");
    const tableBody = document.getElementById("productTableBody");
    leftContainer.innerHTML = "";
    tableBody.innerHTML = "";

    products.forEach((product, idx) => {
    leftContainer.innerHTML += `
        <div class="col-12 col-md-6 col-sm-6 mb-4">
        <div class="card h-100">
            <img src="${product.image}" class="card-img-top" style="max-width: 300px; max-height: 200px;" alt="">
            <div class="card-body">
                <h5 class="card-title">${product.name}</h5>
                <p class="card-text text-muted">${product.description}</p>
                <p class="fw-bold">₱ ${product.price.toLocaleString()}</p>
            </div>
            <div class="card-footer d-flex flex-column gap-2 bg-transparent border-top-0">
                <button class="btn btn-outline-dark w-100">Add to Cart</button>
                <button class="btn btn-dark w-100">Buy Now</button>
            </div>
        </div>
        </div>
    `;

    tableBody.innerHTML += `
        <tr>
        <td><img src="${product.image}" class="rounded" style="max-width: 60px; max-height: 40px;"></td>
        <td>${product.name}</td>
        <td>₱ ${product.price}</td>
        <td>${product.description}</td>
        <td>
            <button class="btn btn-warning btn-sm" onclick="openEditModal(${idx})" data-bs-toggle="modal" data-bs-target="#editProductModal">
                <i class="bi bi-pencil-square"></i>
            </button>
            <button class="btn btn-danger btn-sm" onclick="deleteProduct(${idx})">
                <i class="bi bi-trash-fill"></i>
            </button>
        </td>
        </tr>
    `;
    });
}

function addProduct() {
    const name = document.getElementById("addProductName").value.trim();
    const price = parseFloat(document.getElementById("addProductPrice").value);
    const description = document.getElementById("addProductDescription").value.trim();
    const image = document.getElementById("addProductImage").value.trim();

    if (name && !isNaN(price) && description) {
        products.push({ name, price, description, image });
        renderProducts();

        // Clear inputs
        document.getElementById("addProductName").value = "";
        document.getElementById("addProductPrice").value = "";
        document.getElementById("addProductDescription").value = "";
        document.getElementById("addProductImage").value = "";

        bootstrap.Modal.getOrCreateInstance(document.getElementById("addProductModal")).hide();

        showToast('success', 'Product Added', 'The product has been successfully added.');
    } else {
        showToast('error', 'Invalid Input', 'Please fill all fields with valid data!');
    }
}

function openEditModal(idx) {
    editIndex = idx;
    const product = products[idx];
    document.getElementById("editProductName").value = product.name;
    document.getElementById("editProductPrice").value = product.price;
    document.getElementById("editProductDescription").value = product.description;
    document.getElementById("editProductImage").value = product.image;
}

function updateProduct() {
    const name = document.getElementById("editProductName").value.trim();
    const price = parseFloat(document.getElementById("editProductPrice").value);
    const description = document.getElementById("editProductDescription").value.trim();
    const image = document.getElementById("editProductImage").value.trim();

    if (name && !isNaN(price) && description) {
        products[editIndex] = { name, price, description, image };
        renderProducts();
        bootstrap.Modal.getOrCreateInstance(document.getElementById("editProductModal")).hide();

        showToast('success', 'Product Updated', 'The product has been successfully updated.');
    } else {
        showToast('error', 'Invalid Input', 'Please fill all fields correctly.');
    }
}

function deleteProduct(idx) {
    showConfirmationToast("Delete Product", "Are you sure you want to delete this product?", () => {
        products.splice(idx, 1);
        renderProducts();
        showToast('success', 'Deleted', 'Product has been deleted successfully.');
    });
}

function showConfirmationToast(title, message, onConfirm) {
    iziToast.question({
        timeout: false,
        close: false,
        overlay: true,
        displayMode: 'once',
        title: title,
        message: message,
        position: 'topCenter',
        buttons: [
            ['<button><b>Yes</b></button>', function (instance, toast) {
                instance.hide({ transitionOut: 'fadeOut' }, toast, 'button');
                if (typeof onConfirm === 'function') onConfirm();
            }, true],
            ['<button>Cancel</button>', function (instance, toast) {
                instance.hide({ transitionOut: 'fadeOut' }, toast, 'button');
            }]
        ]
    });
}

document.addEventListener("DOMContentLoaded", renderProducts);