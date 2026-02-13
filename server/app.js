const express = require("express");
const PORT = 5000;
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/userRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();
app.use(express.json());
app.use(cors());

mongoose
    .connect("mongodb://localhost:27017/expence_db")
    .then(() => {
        console.log("Database connected")
    })
    .catch((err) => {
        console.log("Error in Database connection :", err)
    });

app.use("/auth" , authRoutes)
app.use("/" , transactionRoutes )
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});