const express = require('express');

const app = express();

app.use(express.json());

let orders = [];

// Add Order
app.post('/add-orders', (req, res) => {
    const order = req.body;

    orders.push(order);

    res.status(201).json({
        status: "success",
        message: "Order added successfully",
        data: order
    });
});

// Show Orders
app.get('/show-orders', (req, res) => {

    res.status(200).json({
        status: "success",
        message: "Orders retrieved successfully",
        count: orders.length,
        data: orders
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});