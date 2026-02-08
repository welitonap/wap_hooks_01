const express = require("express");
const server = express();
require("dotenv").config({path:__dirname + "/.env"});
server.use(express.json())
const router = require("./container/cont_1");
server.use("/", router);
server.get("/", (req, res) => {
    res.status(200).send("Welcome in Home, WAP DEVELOPER")
});
server.listen(process.env.PORT, () => {
    console.log(`Server online - Port: ${process.env.PORT}`)
})
