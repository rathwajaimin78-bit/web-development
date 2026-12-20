const express = require('express');
const blog = require("./routes/blog");
const shop = require("./routes/shop");
const app = express()
const port = 3000

app.use(express.static("public"));
app.use("/blog" , blog)
app.use("/shop" , shop)

// 2. Chaining of requests

app.get('/', (req, res) => {

  console.log("get request");
  res.send(`get request accepted`);

  res.send('Hello World!')
})


// app.post('/', (req, res) => {

//   console.log(" post request ");
//   res.send(`post request accepted`);

// }).put('/', (req, res) => {

//   console.log("put request ");
//   res.send(`put request accepted`);

// }).delete('/', (req, res) => {

//   console.log("delete request ");
//   res.send(`delete request accepted`);

// })


app.get('/about', (req, res) => {

  console.log("sending about.html");
  res.sendFile(`templates/about.html`, { root: __dirname });

})


app.get('/api', (req, res) => {

  console.log("sending api.json");
  res.sendFile(`templates/api.json`, { root: __dirname });

})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

