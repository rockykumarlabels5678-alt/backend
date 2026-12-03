const express = require('express');

const app = express();

app.use(express.json());

let orders = [];

app.post('/add-orders', (req, res) => {
    const order = req.body;

    orders.push(order);

    res.json({
        message: "Order added successfully",
        order: order
    });
});

app.get('/show-orders', (req, res) => {
    res.json({
        message: "Recent Orders",
        orders: orders
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
}); 
     