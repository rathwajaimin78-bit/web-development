const express = require('express');
const app = express();
const port = 3000;

app.set("view engine" , "ejs");
// app.use(express.static("templates"));

app.get('/', (req, res) => {
    let sitename = "amazon";
    let searchtext = "search now";
    let list = ["Buy"  , "Sell" , "Support"]

    res.render("index" , {sitename:sitename , searchtext : searchtext , list});
});


app.get('/blog/:slug', (req, res) => {
    let blogtitle= "blog";
    let blogcontent = "content";

    res.render("blogpost", {blogTitle: blogtitle,blogContent: blogcontent})
});

app.listen(port, () => {
    console.log(`Example app listening on port port`);
});



// bootstrap : https://getbootstrap.com/docs/6.0/guides/quickstart/
// ejs : https://ejs.co/docs/
// for knowing more about 