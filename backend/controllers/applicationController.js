
const Application = require("../models/Application");

// Fields users are allowed to create or update
const allowedFields = [
  "companyName",
  "jobRole",
  "jobType",
  "location",
  "salary",
  "applicationDate",
  "status",
  "description",
  "interviewDate",
  "followUpDate",
  "notes",
];

// Create a new application
const createApplication = async (req, res) => {
  try {
    const applicationData = {
      userId: req.user.id,
    };

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        applicationData[field] = req.body[field];
      }
    });

    const application = await Application.create(applicationData);

    res.status(201).json({
      message: "Application added successfully",
      application,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to add application",
      error: error.message,
    });
  }
};

// Get all applications of logged-in user
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch applications",
    });
  }
};

// Get one application
const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.status(200).json({ application });
  } catch (error) {
    res.status(400).json({
      message: "Invalid application ID",
    });
  }
};

// Update an application
const updateApplication = async (req, res) => {
  try {
    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const application = await Application.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.status(200).json({
      message: "Application updated successfully",
      application,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update application",
      error: error.message,
    });
  }
};

// Delete an application
const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.status(200).json({
      message: "Application deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete application",
    });
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
};
