const Student = require('./model');
require('./db');

// CREATE - Add a new student
exports.createStudent = async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const student = new Student({ name, email, age });
    const saved = await student.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// READ - Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ created_at: 1 });
    res.json(students);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// READ - Get student by ID
exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findById(id);
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// UPDATE - Update student by ID
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age } = req.body;
    
    const student = await Student.findByIdAndUpdate(
      id,
      { name, email, age },
      { new: true }
    );
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE - Delete student by ID
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndDelete(id);
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json({ message: 'Student deleted', student });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
