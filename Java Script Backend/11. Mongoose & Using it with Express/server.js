
import mongoose from "mongoose";
import express from "express";
import { musicapp } from "./models/musicapp.js";



let a = await mongoose.connect("mongodb://localhost:27017/musicapp");



const app = express();
const port = 3000;

app.get('/', (req, res) => {

  const music = new musicapp({ title: " song 1", albumes: "new songs", inalbumes: false });


  music.save();

  res.send('Hello World!');
});


app.get('/a', async (req, res) => {

  let song = await musicapp.findOne({})
  console.log(song);
  res.json(song)
  
  
});

app.listen(port, () => {
  console.log(`Example app listening on port port`);
});