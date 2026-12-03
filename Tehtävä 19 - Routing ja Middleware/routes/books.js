const express = require('express');
const router = express.Router();

router.get('/books',
    function(request, response){
        response.send('List of books');
    }
);

router.post('/books',
    function(request, response){
        response.send('Add a new book');
    }
);

module.exports = router;
