const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('./config/db');
const createAdmin = require('./utils/admin');

// Connect to database
connectDB().then(() => {
  //creating admin (seeder)
  createAdmin();
});


const app = express();
const port = 3000;

app.use(express.json());

//importing  routes
const authRoutes = require('./routers/authRoutes');
const userRoutes = require('./routers/userRoutes');
const recordRoutes = require('./routers/recordRoutes');
const dashBoardRoutes = require('./routers/dashBoard');

app.get('/', (req, res) => {
  res.send('Hello World!');
});

// routers endpoints
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/records', recordRoutes);
app.use('/api/dashboard',dashBoardRoutes);


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
