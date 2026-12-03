const express = require('express');
const app = express();
const bookRouter = require('./routes/books');

app.use('/api', bookRouter);

app.listen(3000);