const express = require('express');
const app = express();
require('dotenv').config();

const PORT = process.env.PORT || 3001;

app.use(express.json());

const postgresRoutes = require('./postgres/routes');
const mongodbRoutes = require('./mongodb/routes');
const redisRoutes = require('./redis/routes');

app.use('/postgres', postgresRoutes);
app.use('/mongo', mongodbRoutes);
app.use('/redis', redisRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({
    message: 'Express CRUD API with Multiple Databases',
    endpoints: {
      postgres: '/postgres/students',
      mongodb: '/mongo/students',
      redis: '/redis/students'
    }
  });
});

app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('  - /postgres/students (PostgreSQL)');
  console.log('  - /mongo/students (MongoDB)');
  console.log('  - /redis/students (Redis)');
});
