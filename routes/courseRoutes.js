const express = require("express");
const router = express.Router();

const {
  getAllCourses,
  addCourse,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");

// BASE: /api/courses

router.get("/", getAllCourses);
router.post("/", addCourse);
router.patch("/:id", updateCourse);
router.delete("/:id", deleteCourse);

module.exports = router;