// Generate a dummy data in this format in a collection called employees in a db called company

// {


//     name: "Harry",
//     salary: 45000000,
//     language: "Python",
//     city: "New York",
//     isManager: true
// }

// Generate 10 such records when a button called generate data is clicked!
// Create an Express app with mongoose to acheive it
// Everytime the button is clicked, you should clear the collection


const express = require('express');
const mongoose = require("mongoose");
const app = express();
const port = 3000;

app.set("view engine", "ejs");

app.get('/', (req, res) => {
    console.log("get requset");

    res.render("index");
});


app.put('/', (req, res) => {
    console.log("put req");
    res.send("200");

    let obj;

});



app.listen(port, () => {
    console.log(`Example app listening on port port`);
});