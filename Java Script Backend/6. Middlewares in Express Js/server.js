const express = require('express');
const fs = require("fs");
const blog = require("./routes/blog");
const app = express()
const port = 3000


app.use("/blog" , blog)



// Middleware 
app.use((req, res, next) => {
    fs.appendFileSync("log.txt" , `${Date.now()} is a ${req.method}\n`)
    console.log( `${Date.now()} is a ${req.method}`);
    
    console.log("Middleware");
    next()
    
})

// Middleware 2
app.use((req, res, next) => {
    console.log("Middleware 2");
    next()

})


app.get('/', (req, res) => {
    res.send('main page')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})