
// Import the express module
const express = require('express');
const mongoose = require('mongoose');
const authRouter = require('./routes/auth');
const bannerRouter = require('./routes/banner');
const categoryRouter = require('./routes/category');
const subcategoriesRouter = require('./routes/sub_category');
const productRouter = require('./routes/product');
const productReviewRouter = require('./routes/product_review');
const vendorRouter = require('./routes/vendor');
const orderRouter = require('./routes/order');
const cors = require('cors');
// Defined the port number the server will listen on
const PORT = 3000;

// Create an instance of an express application
// because it give us the starting point 

const app = express();
// mongodb string 
const DB = "mongodb+srv://zahooraup334:zahoorkhan@cluster0.knprl4k.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

// meddleware - to register routes or mounts routs
app.use(express.json());
app.use(cors()); // enable cors for all routes and origin(DOMAIN).
app.use(authRouter);
app.use(bannerRouter);
app.use(categoryRouter);
app.use(subcategoriesRouter);
app.use(productRouter);
app.use(productReviewRouter);
app.use(vendorRouter);
app.use(orderRouter);


mongoose.connect(DB).then(() => {
    console.log('mongodb connected');
})

// start the server and listen on the specified port 
app.listen(PORT, "0.0.0.0", function() {
    // LOG THE NUMBER 
    console.log(`server is running on port ${PORT}`);
});