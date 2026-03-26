const express = require("express");
require("dotenv").config();
const db = require("./models");


const routes = require("./routes");

const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

//  CORS middleware (should be first)
app.use(cors({
  origin: "http://localhost:3000",
  methods: ['GET', 'POST','PUT','PATCH', 'OPTIONS', 'DELETE'],
  credentials: true,
  allowedHeaders: [
    'Content-Type', 
    'Authorization', 
    'Cache-Control', 
    'x-access-token',
    'Pragma' 
  ],
}));



//  Core middleware
app.use(express.json());
app.use(cookieParser());

//  Routes

app.use("/",routes)

//  Database connection
db.sequelize.sync()
  .then(() => console.log("Db connected successfully"))
  .catch(err => console.log(err.message));

//  Start server
// const ip = "172.20.10.3";
app.listen(process.env.PORT, () => {
  console.log(`Server is running on ${process.env.PORT}`);
});
