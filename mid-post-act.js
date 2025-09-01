const express = require('express');
const app = express();

app.use(express.json());

const movies = [];

app.get('/api/movie',(req,res)=>{
    res.send(movies);
});

// Add a movie
app.post('/api/movie', (req, res) => {
    const movie = {
        id: movies.length + 1,
        title: req.body.title
    };
    movies.push(movie); 
    res.send(movies);
});

app.listen(5000, () => console.log('Listening to port 5000'));
