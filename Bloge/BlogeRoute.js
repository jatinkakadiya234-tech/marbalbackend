const express = require('express');
const BlogeController = require('./BlogeController');
const upload = require('../Config/multerConfig');
const Blogerouter = express.Router();

Blogerouter.post("/create",upload.single('image') ,BlogeController.CreateBloge);
Blogerouter.get("/getall", BlogeController.GetAllBloges);
Blogerouter.get("/thisweek", BlogeController.GetThisWeekBlogs);
Blogerouter.get("/get/:id", BlogeController.GetBloge);
Blogerouter.put("/update/:id",upload.single('image'), BlogeController.UpdateBloge);
Blogerouter.delete("/delete/:id", BlogeController.DeleteBloge);

module.exports = Blogerouter;