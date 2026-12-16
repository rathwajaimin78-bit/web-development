const { error } = require("console");
const fs = require("fs")



console.log("starting");
// fs.writeFileSync("test.py", "print(\"file is cerated!\")\n") // this code block other task until this not completed

fs.writeFile("test.py", "print(\"file is modefied!\")\n" , ()=>{// this task is schedule
    console.log("done!");
    fs.readFile("test.py" ,(erorr , data)=>{
        console.log(erorr, data.toString());
        
    })
    
});


// alway give priority writeFile then writeFileSync


fs.appendFile("test.py", "print(\"new thing added\")\n", (e,d)=>{
    console.log(d);
    
})



console.log("ending");