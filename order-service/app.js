const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

let orders = [];

app.post('/order', async (req, res) => {
    const user = await axios.get('http://user-service:3001/users');
    const product = await axios.get('http://product-service:3002/products');

    orders.push({
        user: user.data,
        product: product.data
    });

    res.send("Order Created");
});

app.get('/orders', (req, res) => {
    res.json(orders);
});

app.listen(3003, () => {
    console.log("Order service running on port 3003");
});
