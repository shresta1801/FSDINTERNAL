const Course = require("../models/courseModel");

// ✅ GET all courses
const getAllCourses = async (req, res) => {
  const courses = await Course.find();
  res.json({ data: courses });
};

// ✅ ADD course
const addCourse = async (req, res) => {
  const newCourse = new Course(req.body);
  const saved = await newCourse.save();
  res.json(saved);
};

// ✅ UPDATE course
const updateCourse = async (req, res) => {
  const updated = await Course.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

// ✅ DELETE course
const deleteCourse = async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: "Course deleted" });
};

module.exports = {
  getAllCourses,
  addCourse,
  updateCourse,
  deleteCourse,
};