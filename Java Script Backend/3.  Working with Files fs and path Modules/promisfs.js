import fs from "fs/promises"

let a = await fs.readFile("test.py");
console.log(a.toString());

let b = await fs.appendFile("test.py" , "# new line is here!");
console.log(b);
