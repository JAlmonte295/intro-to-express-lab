// Intro to Express Lab

const express = require('express');
const app = express();

app.listen(3000, () => {
    console.log('Server is listening on port 3000');
});

app.get('/', (req, res) => {
    res.send('<h1>Hello World! This is my project lab using Express.</h1>');
});

//1. BE POLITE, GREET THE USER

app.get('/greetings/:username', (req,res) => {
    res.send(`<h1>Good Evening, ${req.params.username}!</h1>`);
    console.log(req.params.username);
});

//2. Rolling the dice

app.get('/roll/:num', (req,res) => {
    if (isNaN(req.params.num))
        res.send('<h1>Please enter a valid positive number.</h1>');
    else
        res.send(`<h1>You rolled a ${Math.floor(Math.random() * req.params.num)}!</h1>`);
    console.log(req.params.num);

});

//3. I want that one!
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

  app.get('/collectibles/:index', (req,res) => {
    if (isNaN(req.params.index) || req.params.index >= collectibles.length)
        res.send('<h1>This item is not yet in stock. Check back soon!</h1>');
    else
        res.send(`<h1>So you want the ${collectibles[req.params.index].name}? For $${collectibles[req.params.index].price}, it can be yours!</h1>`);
    console.log(req.params.index);
});
