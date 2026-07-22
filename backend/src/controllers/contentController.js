console.log("CONTENT CONTROLLER LOADED");
const Content = require("../models/Content");

// =======================
// Create Content
// =======================
const createContent = async (req, res) => {
  try {
    const content = await Content.create(req.body);

    res.status(201).json({
      success: true,
      message: "Content created successfully",
      data: content,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Get All Content
// =======================
const getAllContent = async (req, res) => {
  try {
    const content = await Content.find();

    res.status(200).json({
      success: true,
      data: content,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Get Content By Page
// =======================
const getContentByPage = async (req, res) => {
  try {
    const { page } = req.params;

    const content = await Content.find({ page });

    res.status(200).json({
      success: true,
      data: content,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Update Content
// =======================
const updateContent = async (req, res) => {
  try {
    console.log("===== UPDATE ROUTE =====");
    console.log("Params:", req.params);
    console.log("Body:", req.body);

    const updated = await Content.findByIdAndUpdate(
  req.params.id,
  { $set: req.body },
  {
    returnDocument: "after",
    runValidators: true,
  }
);

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Content not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Content updated successfully",
      data: updated,
    });
  } catch (error) {
    console.error("UPDATE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Delete Content
// =======================
const deleteContent = async (req, res) => {
  try {
    const deleted = await Content.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Content not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Content deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createContent,
  getAllContent,
  getContentByPage,
  updateContent,
  deleteContent,
};