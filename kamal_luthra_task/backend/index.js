require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB =
require("./config/db");



const app = express();

connectDB();

app.use(cors());

app.use(express.json());

require("./routes")(app); 

app.listen(
 process.env.PORT,
 ()=>{
  console.log(
   `Server Running ${process.env.PORT}`
  );
 }
);