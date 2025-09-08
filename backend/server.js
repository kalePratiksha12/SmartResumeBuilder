const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const authRoutes = require('./routes/auth');
const resumeRoutes = require('./routes/resume');
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/resumes', resumeRoutes);
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/smart_resume_db';
mongoose.connect(MONGODB_URI).then(()=> {
  console.log('Connected to MongoDB');
  app.listen(PORT, ()=> console.log('Server running on port', PORT));
}).catch(err => console.error(err));
