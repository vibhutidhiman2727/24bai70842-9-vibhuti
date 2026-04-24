const express = require("express");
const {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

const router = express.Router();

router.route("/").get(getAllStudents).post(createStudent);
router.route("/:id").put(updateStudent).delete(deleteStudent);

module.exports = router;
