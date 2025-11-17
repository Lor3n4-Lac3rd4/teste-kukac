const productInput = document.getElementById('productInput');
const addButton = document.getElementById('addButton');
const productList = document.getElementById('productList');
const clearButton = document.getElementById('clearButton');

const STORAGE_KEY = 'listaProdutos';

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
});

function loadProducts() {
    const savedProducts = localStorage.getItem(STORAGE_KEY);
    if (savedProducts) {
        const products = JSON.parse(savedProducts);
        products.forEach(product => {
            addProductToDOM(product.name, product.completed, false);
        });
    }
}

function saveProducts() {
    const products = [];
    const items = productList.querySelectorAll('.product-item');
    
    items.forEach(item => {
        const name = item.querySelector('.product-name').textContent;
        const completed = item.classList.contains('completed');
        products.push({ name, completed });
    });
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function addProduct() {
    const productName = productInput.value.trim();
    
    if (productName === '') {
        alert('Por favor, digite o nome do produto!');
        return;
    }
    
    addProductToDOM(productName, false, true);
    productInput.value = '';
    productInput.focus();
}

function addProductToDOM(name, completed = false, save = true) {
    // Criar elemento em li
    const listItem = document.createElement('li');
    listItem.className = 'product-item';
    
    if (completed) {
        listItem.classList.add('completed');
    }
    
    // Span para o nome do produto
    const productName = document.createElement('span');
    productName.className = 'product-name';
    productName.textContent = name;
    
    const productActions = document.createElement('div');
    productActions.className = 'product-actions';
    
    // Botão de remover
    const removeButton = document.createElement('button');
    removeButton.className = 'btn btn-remove';
    removeButton.textContent = 'Remover';
    removeButton.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevenir que o clique no botão marque como concluído
        removeProduct(listItem);
    });
    
    listItem.addEventListener('click', () => {
        toggleCompleted(listItem);
    });
    
    productActions.appendChild(removeButton);
    listItem.appendChild(productName);
    listItem.appendChild(productActions);
    productList.appendChild(listItem);
    
    if (save) {
        saveProducts();
    }
}

// Função para marcar/desmarcar como concluído task
function toggleCompleted(item) {
    item.classList.toggle('completed');
    saveProducts();
}

// Remover um produto
function removeProduct(item) {
    item.remove();
    saveProducts();
}

// Limpar toda a lista
function clearList() {
    if (productList.children.length === 0) {
        alert('A lista já está vazia!');
        return;
    }
    
    const confirmClear = confirm('Tem certeza que deseja limpar toda a lista?');
    if (confirmClear) {
        productList.innerHTML = '';
        localStorage.removeItem(STORAGE_KEY);
        productInput.focus();
    }
}

addButton.addEventListener('click', addProduct);

productInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addProduct();
    }
});

clearButton.addEventListener('click', clearList);

