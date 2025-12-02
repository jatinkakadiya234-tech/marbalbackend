const BlogeModel = require("./BlogeModel");
const fs = require("fs");
const { uploadToCloudinary } = require("../Config/cloudinaryConfig");

const BlogeController = {
  CreateBloge: async (req, res) => {
    try {
      const { title, description } = req.body;
      let imageUrl = null;

      if (req.file) {
        imageUrl = await uploadToCloudinary(req.file.path);
      }

      if (!title || !description) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const newBloge = new BlogeModel({
        title,
        description,
        image: imageUrl,
      });
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }

      await newBloge.save();
      res
        .status(201)
        .json({ message: "Blog created successfully", blog: newBloge });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Server error" });
    }
  },
  GetAllBloges: async (req, res) => {
    try {
      const bloges = await BlogeModel.find().sort({ date: -1 });
      res.status(200).json(bloges);
    } catch (error) {
      console.log(error);
    }
  },
  GetThisWeekBlogs: async (req, res) => {
    try {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);

      const thisWeekBlogs = await BlogeModel.find({
        date: { $gte: weekAgo },
      }).sort({ date: -1 });

      res.status(200).json(thisWeekBlogs);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Server error" });
    }
  },
  GetBloge: async (req, res) => {
    try {
      const bloge = await BlogeModel.findById(req.params.id);
      res.status(200).json(bloge);
    } catch (error) {
      console.log(error);
    }
  },
  UpdateBloge: async (req, res) => {
    try {
      const { title, description } = req.body;
      let updateData = { title, description };

      if (req.file) {
        const imageUrl = await uploadToCloudinary(req.file.path);
        updateData.image = imageUrl;
      }

      if (!title || !description) {
        return res
          .status(400)
          .json({ message: "Title and description are required" });
      }

      const updatedBlog = await BlogeModel.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      );
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      res
        .status(200)
        .json({ message: "Blog updated successfully", blog: updatedBlog });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Server error" });
    }
  },
  DeleteBloge: async (req, res) => {
    try {
      await BlogeModel.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: "Bloge deleted successfully" });
    } catch (error) {
      console.log(error);
    }
  },
};

module.exports = BlogeController;
