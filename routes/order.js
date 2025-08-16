const express = require('express');
const orderRouter = express.Router();
const Order = require('../models/order');
const e = require('express');


// Post route for creating order

orderRouter.post('/api/orders', async (req, res) => {
    try {
        const {
            fullName,
            email,
            state,
            city,
            locality,
            productName,
            productPrice,
            quantity,
            category, 
            image,
            vendorId,
            buyerId,

        } = req.body;

        const createdAt = new Date().getMilliseconds(); // Get the current date and time


        // Create new order instance with the expected field

        const order = new Order ({
            fullName,
            email,
            state,
            city,
            locality,
            productName,
            productPrice,
            quantity,
            category,
            image,
            vendorId,
            buyerId,
            createdAt,
        });
        
        await order.save();
        return res.status(201).json(order);
    } catch (e) {
        res.status(500).json({error: e.message});
    }
});

// Get route for fetching orders by buyers ID
orderRouter.get('/api/orders/:buyerId', async (req, res) => {
    try {
        // Extract the buyerid from the request parameters
        const {buyerId} = req.params;
        // find all the orders in the database that match the buyerid
        const orders = await Order.find({buyerId});
        // if no order are found, return a 404 status with a message
        if (orders.length == 0) {
            return res.status(404).json({msg: "No Order are found for this buyer"});
        }
        // if order are found, return them with a 200 status code
        return res.status(200).json(orders); 
    } catch (e) {
        // Handle any error that occur during the order retrieval process
        res.status(500).json({error: e.message}); 
    }
});

// Delete route for deleting a specific order by _id
orderRouter.delete('/api/orders/:id', async (req, res) => {
    try {
        // Extract the id from the request parameter
        const {id} = req.params;
        // find and delete the from the database using the extracted _id
        const deleteOrder = await Order.findByIdAndDelete(id);
        // check if an order was found and delete
        if (!deleteOrder) {
            // if no order was found with the provided _id return 404
            return res.status(404).json({msg: "Order not found"});
        } else {
             // if the order was delete successfully, return status (200) with a success message
             return res.status(200).json({msg: "Order was deleted successfully"}); 
        }
    } catch (e) {
        // if an error occures during the process, return a status code (500) with the error message
        res.status(500).json({error: e.message});
        
    }
}); 

// Get route for fetching orders by vendor ID
orderRouter.get('/api/orders/vendors:vendorId', async (req, res) => {
    try {
        // Extract the vendorId from the request parameters
        const {vendorId} = req.params;
        // find all the orders in the database that match the vendorId
        const orders = await Order.find({vendorId});
        // if no order are found, return a 404 status with a message
        if (orders.length == 0) {
            return res.status(404).json({msg: "No Order are found for this vendors"});
        }
        // if order are found, return them with a 200 status code
        return res.status(200).json(orders); 
    } catch (e) {
        // Handle any error that occur during the order retrieval process
        res.status(500).json({error: e.message}); 
    }
});

module.exports = orderRouter;