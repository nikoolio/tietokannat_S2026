const express = require('express');
const app = express();

app.get('/example',
    function(request,response){
        response.send('I am example');
        console.log('I am example');
    }
);

app.listen(3000,
    function() {
        console.log('Server running on port 3000');
    }
);