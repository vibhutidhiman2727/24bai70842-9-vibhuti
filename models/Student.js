const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please add a name"],
  },
  email: {
    type: String,
    required: [true, "Please add an email"],
    unique: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      "Please add a valid email",
    ],
  },
  course: {
    type: String,
    required: [true, "Please add a course"],
  },
  age: {
    type: Number,
    required: [true, "Please add an age"],
  },
}, {
  timestamps: true
});

module.exports = mongoose.model("Student", studentSchema);
