
const Application = require("../models/Application");

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;

    // Count applications by status
    const totalApplications = await Application.countDocuments({ userId });

    const applied = await Application.countDocuments({
      userId,
      status: "Applied",
    });

    const assessment = await Application.countDocuments({
      userId,
      status: "Assessment",
    });

    const interview = await Application.countDocuments({
      userId,
      status: "Interview",
    });

    const selected = await Application.countDocuments({
      userId,
      status: "Selected",
    });

    const rejected = await Application.countDocuments({
      userId,
      status: "Rejected",
    });

    // Get recent applications
    const recentApplications = await Application.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5);

    // Get upcoming interviews
    const upcomingInterviews = await Application.find({
      userId,
      interviewDate: { $gte: new Date() },
      status: "Interview",
    })
      .sort({ interviewDate: 1 })
      .limit(5);

    res.status(200).json({
      totalApplications,
      applied,
      assessment,
      interview,
      selected,
      rejected,
      recentApplications,
      upcomingInterviews,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch dashboard statistics",
    });
  }
};

module.exports = { getDashboardStats };
