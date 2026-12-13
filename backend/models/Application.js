
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    jobRole: {
      type: String,
      required: true,
      trim: true,
    },

    jobType: {
      type: String,
      enum: ["Internship", "Full-time"],
      required: true,
    },

    location: {
      type: String,
      trim: true,
    },

    salary: {
      type: String,
    },

    applicationDate: {
      type: Date,
      default: Date.now,
    },

    status: {
      type: String,
      enum: [
        "Applied",
        "Assessment",
        "Interview",
        "Selected",
        "Rejected",
        "On Hold",
      ],
      default: "Applied",
    },

    description: {
      type: String,
    },

    interviewDate: {
      type: Date,
    },

    followUpDate: {
      type: Date,
    },

    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
