const express = require("express");
const DB = require("./Config/Db");
const dotenv = require("dotenv").config();
const app = express();
const cors = require("cors");
const Blogerouter = require("./Bloge/BlogeRoute");
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use("/api/bloge", Blogerouter);
DB()

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});