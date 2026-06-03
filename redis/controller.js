const client = require('./db');

let studentIdCounter = 1;

// CREATE - Add a new student
exports.createStudent = async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const id = studentIdCounter++;
    
    const studentKey = `student:${id}`;
    const studentData = {
      id: id.toString(),
      name,
      email,
      age: age.toString(),
      created_at: new Date().toISOString()
    };
    
    await client.hSet(studentKey, studentData);
    
    // Add ID to students list
    await client.lPush('students:ids', id.toString());
    
    res.status(201).json(studentData);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// READ - Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const ids = await client.lRange('students:ids', 0, -1);
    
    if (ids.length === 0) {
      return res.json([]);
    }
    
    const students = [];
    for (const id of ids) {
      const studentKey = `student:${id}`;
      const student = await client.hGetAll(studentKey);
      if (Object.keys(student).length > 0) {
        students.push(student);
      }
    }
    
    res.json(students);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// READ - Get student by ID
exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const studentKey = `student:${id}`;
    const student = await client.hGetAll(studentKey);
    
    if (Object.keys(student).length === 0) {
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
    
    const studentKey = `student:${id}`;
    const exists = await client.exists(studentKey);
    
    if (!exists) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    const updatedData = {
      name,
      email,
      age: age.toString()
    };
    
    await client.hSet(studentKey, updatedData);
    
    const student = await client.hGetAll(studentKey);
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE - Delete student by ID
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const studentKey = `student:${id}`;
    
    const student = await client.hGetAll(studentKey);
    
    if (Object.keys(student).length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    await client.del(studentKey);
    await client.lRem('students:ids', 0, id);
    
    res.json({ message: 'Student deleted', student });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
