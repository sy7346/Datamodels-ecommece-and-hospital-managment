require('dotenv').config();
const express = require('express');
const app = express();
const port = 4000;

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/sumit', (req, res) =>{
    res.send('ka haal ba yadav ji');
})



app.get('/heading', (req, res) => {
  res.send('<h1> this is heading </h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${port}`);
});