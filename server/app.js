require("dotenv").config();
const express = require("express");

const app = express()

app.get("/", (req, res) => {
    res.status(200).json({ message: "Welcome to Home Route!" });
})


const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server Is Running on ${PORT}`);
})