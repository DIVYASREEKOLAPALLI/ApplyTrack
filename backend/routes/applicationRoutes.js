
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");

// All routes below require login
router.use(protect);

// Get all applications and create a new application
router.route("/")
  .get(getApplications)
  .post(createApplication);

// Get, update, or delete one application
router.route("/:id")
  .get(getApplicationById)
  .put(updateApplication)
  .delete(deleteApplication);

module.exports = router;
