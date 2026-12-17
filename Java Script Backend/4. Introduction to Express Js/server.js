// Express js is a javascript framework that help to make web project easily
// advantages
// 1. not need to write code for basic function like get , post request
// 2. framework provide basic utilitys
// opne web browser : http://127.0.0.1:3000/resources/pageinfo?mode=dark&region=us

const express = require('express');
const app = express()
const port = 3000

app.use(express.static("public"))

// app.get is trigger ,when this request heppen function whill be executes 
// app.get or app.post or app.put or app.delete(path, handler)
app.get('/', (req, res) => {
    res.send('Hello World!')
})


app.get('/about', (req, res) => {
    res.send('about page')
})


app.get('/resources', (req, res) => {
    res.send('resources')
})

//  url paramtes : ":sulg" take url parts as variables
app.get('/resources/:sulg', (req, res) => {
    console.log(req.params); // output  { slug: "pageinfo"},
    console.log(req.query); // output  { mode :"dark" , region = "us"  },
    res.send(`geting ${req.params.sulg} data form database`)

})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})