require("dotenv").config();
//this configures the .env file to the application , the data inside the .env fill will be accessible throughtout the application the process global object

require("./dbConfig");
const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const server = new express();

// Middleware to allow resourse sharing between diffrent origins
server.use(cors());
//Middleware to parse json , provided by express
server.use(express.json());

server.use("/uploads", express.static("./uploads"));

server.use(routes);

const port = 3000;
server.listen(port, () => {
  console.log("Server is listening to port : ", port);
});
