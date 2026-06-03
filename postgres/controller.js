const pool = require('./db');

// CREATE - Add a new student
exports.createStudent = async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const query = 'INSERT INTO students (name, email, age) VALUES ($1, $2, $3) RETURNING *';
    const result = await pool.query(query, [name, email, age]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// READ - Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const query = 'SELECT * FROM students ORDER BY id';
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// READ - Get student by ID
exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = 'SELECT * FROM students WHERE id = $1';
    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// UPDATE - Update student by ID
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age } = req.body;
    
    const query = 'UPDATE students SET name = $1, email = $2, age = $3 WHERE id = $4 RETURNING *';
    const result = await pool.query(query, [name, email, age, id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE - Delete student by ID
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const query = 'DELETE FROM students WHERE id = $1 RETURNING *';
    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json({ message: 'Student deleted', student: result.rows[0] });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
