const express = require('express');
const app = express();
require("dotenv").config();
const port = process.env.PORT;


app.listen(port, () => {
    console.log(`Server is running in http://localhost:${port}`);
});

app.get("/", (req, res) => {
    res.send("My Express");
});

app.get("/hello", (req, res) => {
    res.send("Hello World!!");
});
