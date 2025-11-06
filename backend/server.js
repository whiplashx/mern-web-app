require('dotenv').config();
const express = require('express');
const postRoutes = require('./routes/post');

const app = express();
const port = process.env.PORT;

app.use('/api/posts', postRoutes);

//middleware test 
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});