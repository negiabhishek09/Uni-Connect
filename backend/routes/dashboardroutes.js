const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const { adminDashboard } = require("../controllers/adminController");
const { teacherDashboard } = require("../controllers/teacherController");
const { studentDashboard } = require("../controllers/studentController");
const { alumniDashboard } = require("../controllers/alumniController");

router.get("/admin", auth, role(["admin"]), adminDashboard);
router.get("/teacher", auth, role(["teacher"]), teacherDashboard);
router.get("/student", auth, role(["student"]), studentDashboard);
router.get("/alumni", auth, role(["alumni"]), alumniDashboard);

module.exports = router;