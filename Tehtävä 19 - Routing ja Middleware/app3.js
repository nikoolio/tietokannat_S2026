const express = require('express');
const app = express();

app.get('/example/:name',
    function(request,response){
        response.send('Hello '+request.params.name);
    }
);

app.listen(3000,
    function() {
        console.log('Server running on port 3000');
    }
);