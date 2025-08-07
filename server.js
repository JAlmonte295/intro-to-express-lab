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
    // if (isNaN(req.params.num))
    //     res.send('<h1>Please enter a valid positive number.</h1>');
    // else
    //     res.send(`<h1>You rolled a ${Math.floor(Math.random() * req.params.num)}!</h1>`);
    // console.log(req.params.num);
    const max = Number(req.params.num);
    if (isNaN(max) || max <= 0) { // stop someone from enetering zero or a negative number
        res.send('<h1>Please enter a valid positive number.</h1>');
    }
    const roll = Math.floor(Math.random() * (max + 1)); //better range from 0 to given number
    res.send(`<h1>You rolled a ${roll}!</h1>`);
    console.log(req.params.num);
});


//3. I want that one!
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

  app.get('/collectibles/:index', (req,res) => {
    // if (isNaN(req.params.index) || req.params.index >= collectibles.length)
    //     res.send('<h1>This item is not yet in stock. Check back soon!</h1>');
    // else
    //     res.send(`<h1>So you want the ${collectibles[req.params.index].name}? For $${collectibles[req.params.index].price}, it can be yours!</h1>`);
    // console.log(req.params.index);
    const index = Number(req.params.index);
    if (isNaN(index) || index < 0 || index >= collectibles.length) { //avoid negative number
        return res.send('<h1>This item is not yet in stock. Check back soon!</h1>');
    }
    res.send(`<h1>So you want the ${collectibles[index].name}? For $${collectibles[index].price}, it can be yours!</h1>`);
});

//Query Parameters

app.get('/hello', (req, res) => {
    res.send(`<h1>Hello there, ${req.query.name}! I hear you are ${req.query.age} years old!</h1>`);
});

//4. Filter Shoes by query parameters

  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];

  app.get('/shoes', (req,res) => {
    let filteredShoes = [...shoes];
    if (req.query.type) {
        const typeParam = req.query.type.toLowerCase(); //check for lower case
        filteredShoes = filteredShoes.filter(shoe => shoe.type.toLowerCase() === typeParam);
    }
    if (req.query.minPrice) {
        const min = Number(req.query.minPrice); //conver to number
        if (!isNaN(min)) {
            filteredShoes = filteredShoes.filter(shoe => shoe.price >= min);
        }
    }
    if (req.query.maxPrice) {
        const max = Number(req.query.maxPrice);
        if (!isNaN(max)) {
            filteredShoes = filteredShoes.filter(shoe => shoe.price <= max);
        }
    }
    res.send(filteredShoes);
    console.log(req.query);
  });

  //remember URL - http://localhost:3000/shoes?minPrice=0&maxPrice=150