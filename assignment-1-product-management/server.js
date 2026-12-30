const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to receive JSON data
app.use(express.json());

// Temporary product database
let products = [
    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 50000,
        quantity: 10
    },
    {
        id: 2,
        name: "Mobile",
        category: "Electronics",
        price: 20000,
        quantity: 15
    },
    {
        id: 3,
        name: "Chair",
        category: "Furniture",
        price: 3000,
        quantity: 20
    }
];

// 1. GET - Display all products
app.get('/products', (req, res) => {
    res.status(200).json(products);
});

// 2. GET - Display a particular product
app.get('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
});

// 3. POST - Add a new product
app.post('/products', (req, res) => {
    const { name, category, price, quantity } = req.body;

    if (!name || !category || price == null || quantity == null) {
        return res.status(400).json({
            message: "All product fields are required"
        });
    }

    const newProduct = {
        id: products.length > 0
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name,
        category,
        price,
        quantity
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });
});

// 4. PUT - Update an existing product
app.put('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, category, price, quantity } = req.body;

    products[index] = {
        id,
        name,
        category,
        price,
        quantity
    };

    res.status(200).json({
        message: "Product updated successfully",
        product: products[index]
    });
});

// 5. DELETE - Delete a product
app.delete('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(index, 1);

    res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct[0]
    });
});

// 6. GET - Filter products by category
app.get('/products/category/:category', (req, res) => {
    const category = req.params.category;

    const filteredProducts = products.filter(
        p => p.category.toLowerCase() === category.toLowerCase()
    );

    if (filteredProducts.length === 0) {
        return res.status(404).json({
            message: "No products found in this category"
        });
    }

    res.status(200).json(filteredProducts);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
