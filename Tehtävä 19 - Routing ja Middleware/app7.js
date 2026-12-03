const express = require('express');
const app = express();
const bookRouter = require('./routes/books');

app.use('/example',
    function(req,res,next){
        console.log('The example middleware called');
        next();
    }
);

app.listen(3000);