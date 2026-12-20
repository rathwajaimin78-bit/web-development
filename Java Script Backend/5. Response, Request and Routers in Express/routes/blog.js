const express = require('express');
const app = express();
const router = express.Router();

router.get('/', (req, res) => {

    console.log("get request for blog");
    res.send(`blog is loading`);

    //   res.send('Hello World!')
})


router.get('/about', (req, res) => {

    console.log("sending blog/about");
    res.send(`About the blog`);

})


router.get('/blogpost/:slug', (req, res) => {
    res.send(`fetch the blogpost for ${req.params.slug}`)

})



module.exports = router;