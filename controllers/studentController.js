const students = require("../data/students");

exports.getStudents = (req, res) => {
  res.json(students);
};

exports.getStudentById = (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);
  res.json(student);
};

exports.addStudent = (req, res) => {
  const newStudent = req.body;
  students.push(newStudent);
  res.json({ message: "Student added", students });
};

exports.updateStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);
  student.name = req.body.name;
  student.dept = req.body.dept;
  res.json({ message: "Student updated", student });
};

exports.deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);
  students.splice(index, 1);
  res.json({ message: "Student deleted" });
};