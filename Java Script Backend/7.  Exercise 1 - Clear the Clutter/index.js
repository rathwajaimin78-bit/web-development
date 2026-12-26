// make two folder 1 clutter and 2 clear in same folder 
// and copy or move clutterd files on clutter folder
// then run this script 


import e from "express";
import express from "express";
import path from "path";
const app = express()
const port = 3000

import fs from "fs/promises";



app.use(express.static("public"))

let files = [];
try {
    files = await fs.readdir("./public/clutter");


} catch (err) {
    console.error('Error reading directory:', err);
}

async function hasSubfolder(parentDir, folderName) {
    const fullPath = path.join(parentDir, folderName);
    try {
        const stats = await fs.stat(fullPath);
        return stats.isDirectory();
    } catch {
        return false; // Path does not exist or is inaccessible
    }
}


for (const file of files) {

    if (! await hasSubfolder(`./public/clear/`, `${path.extname(file)}`)) {
        await fs.mkdir(`./public/clear/${path.extname(file)}`)
    }

    await fs.copyFile(`./public/clutter/${file}`, `./public/clear/${path.extname(file)}/${file}`, fs.constants.COPYFILE_EXCL)
}


app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})