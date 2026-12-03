const express = require('express');
const app = express();

app.get('/example2/:firstName/:lastName',
    function(request, response){
        response.send('Hello '+request.params.firstName+" "+request.params.lastName);
    }
);

app.listen(3000,
    function() {
        console.log('Server running on port 3000');
    }
);