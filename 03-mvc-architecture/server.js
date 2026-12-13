const express = require("express");
const { connectDB } = require("./config/db");

const routes = require("./Routes");

const app = express();

app.use(express.json());
app.use(routes);

connectDB().then(() => {
    app.listen(3001, () => {
        console.log("Server running on http://localhost:3001");
    });
});