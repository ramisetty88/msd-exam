const express = require('express');
const fs = require('fs');
const path = require('path');
const logRequest = require('../Modules/logger');

const router = express.Router();
const datapath = path.join(__dirname, '../Data/products.json');
function readProducts() {
    return JSON.parse(fs.readFileSync(datapath, 'utf8'));
}
function writeProducts(products) {
    fs.writeFileSync(datapath, JSON.stringify(products, null, 2));
}
router.use((req, res, next) => {
    logRequest(req.method, req.url);
    next();
});

router.get('/', (req, res) => {
    const products = readProducts();
    res.json(products);
});

router.post('/', (req, res) => {
    const products = readProducts();
    const newProduct = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        name: req.body.name,
        price: req.body.price,
        category: req.body.category
    };
    products.push(newProduct);
    writeProducts(products);
    res.status(201).json(newProduct);
});

module.exports = router;