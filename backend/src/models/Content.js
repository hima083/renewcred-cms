const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema(
  {
    page: {
      type: String,
      required: true,
    },

    section: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      default: "text",
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    content: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Content", contentSchema);