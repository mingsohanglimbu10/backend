const express = require ('express'); //express: wave framework of nodejs to handle request and response (install: npm i express)
const config = require('./src/configs/config');
const db = require('./src/configs/db');
const authRoutes = require("./src/routes/authRoutes");

const app = express();

app.use(express.json()); // recieve data and convert in json form and send data in form that is received

const port = config.PORT;

//database connection
db.connect();

// routes

app.use("/api/auth/v1", authRoutes)

app.listen(port,()=>{ // arrow and call bac function
    console.log(`server is running on port ${port}`);
});