const express = require('express');
const app = express();


app.use('/example',
    function(req,res,next){
        console.log('The example middleware called');
        next();
    }
);

app.listen(3000);