
        // Données des produits
        let products = [];

        // Références aux éléments DOM
        const productForm = document.getElementById('productForm');
        const productTable = document.getElementById('productTable').querySelector('tbody');
        const filterCategory = document.getElementById('filterCategory');
        const filterBtn = document.getElementById('filterBtn');
        const resetBtn = document.getElementById('resetBtn');
        const totalValue = document.getElementById('totalValue');

        // Ajouter un produit
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const product = {
                id: document.getElementById('productId').value,
                name: document.getElementById('productName').value,
                price: parseFloat(document.getElementById('productPrice').value),
                category: document.getElementById('productCategory').value,
                stock: parseInt(document.getElementById('productStock').value)
            };
            
            products.push(product);
            updateProductTable();
            updateTotalValue();
            productForm.reset();
        });

        // Supprimer un produit
        function deleteProduct(id) {
            products = products.filter(product => product.id !== id);
            updateProductTable();
            updateTotalValue();
        }

        // Mettre à jour le tableau
        function updateProductTable(productsToShow = products) {
            productTable.innerHTML = '';
            
            productsToShow.forEach(product => {
                const row = productTable.insertRow();
                
                row.insertCell(0).textContent = product.id;
                row.insertCell(1).textContent = product.name;
                row.insertCell(2).textContent = product.price.toFixed(2);
                row.insertCell(3).textContent = product.category;
                row.insertCell(4).textContent = product.stock;
                
                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = 'Supprimer';
                deleteBtn.className = 'action-btn';
                deleteBtn.onclick = () => deleteProduct(product.id);
                row.insertCell(5).appendChild(deleteBtn);
            });
        }

        // Filtrer par catégorie
        filterBtn.addEventListener('click', function() {
            const category = filterCategory.value;
            if (category) {
                const filteredProducts = products.filter(product => product.category === category);
                updateProductTable(filteredProducts);
            } else {
                updateProductTable();
            }
        });

        // Réinitialiser le filtre
        resetBtn.addEventListener('click', function() {
            filterCategory.value = '';
            updateProductTable();
        });

        // Calculer la valeur totale
        function updateTotalValue() {
            const total = products.reduce((sum, product) => sum + (product.price * product.stock), 0);
            totalValue.textContent = total.toFixed(2);
        }

        // Initialisation
        updateProductTable();
    