require('dotenv').config();
const express = require("express");
const connectDB = require("./src/config/db");
const userRoutes = require('./src/routes/auth.routes')
const categoryRoutes = require('./src/routes/category.routes')
const transactionRoutes = require('./src/routes/transaction.routes')
const CookieParser = require('cookie-parser');
const errorHandler = require('./src/middlewares/error.middleware');
const summaryRoutes = require('./src/routes/summary.routes');
const sessionRoutes = require('./src/routes/session.routes');

connectDB();

const app = express();

app.use(express.json());
app.use(CookieParser());

app.use('/api/auth', userRoutes)
app.use('/api/session', sessionRoutes)
app.use('/api/category', categoryRoutes)
app.use('/api/transaction', transactionRoutes)
app.use('/api/summary', summaryRoutes)

app.use(errorHandler);

app.listen(3000, ()=>{
    console.log("Server is Running!")
})