
import e from "express";
import express from "express";
const app = express()
const port = 3000

import fs from "fs/promises";

import path from "path";

app.use(express.static("public"))

let files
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


    console.log(file.split(".")[1]);
    console.log(await hasSubfolder(`./public/clear/`, `${file.split(".")[1]}`));

    if (! await hasSubfolder(`./public/clear/`, `${file.split(".")[1]}`)) {
        await fs.mkdir(`./public/clear/${file.split(".")[1]}`)
    }

    await fs.copyFile(`./public/clutter/${file}`, `./public/clear/${file.split(".")[1]}/${file}`, fs.constants.COPYFILE_EXCL)
}



app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})